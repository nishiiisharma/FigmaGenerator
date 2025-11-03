const express = require('express');
const multer = require('multer');
const cors = require('cors');
const path = require('path');
const fs = require('fs-extra');
const { exec } = require('child_process');
const { promisify } = require('util');
const execAsync = promisify(exec);
const AdmZip = require('adm-zip');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('client/build'));

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadDir = path.join(__dirname, 'uploads');
    fs.ensureDirSync(uploadDir);
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, uniqueSuffix + '-' + file.originalname);
  }
});

const upload = multer({ 
  storage: storage,
  fileFilter: (req, file, cb) => {
    // Get extension and normalize it
    let ext = path.extname(file.originalname || '').toLowerCase().trim();
    
    // Remove leading dot if present (for comparison)
    const extWithoutDot = ext.startsWith('.') ? ext.substring(1) : ext;
    
    // Define allowed extensions
    const allowedExtensions = ['pdf', 'docx', 'txt', 'md'];
    const allowedExtensionsWithDot = allowedExtensions.map(e => `.${e}`);
    
    // Define allowed MIME types as fallback
    const allowedMimeTypes = [
      'application/pdf',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'text/plain',
      'text/markdown',
      'text/x-markdown'
    ];
    
    // Check extension
    const hasValidExtension = ext && (allowedExtensions.includes(extWithoutDot) || allowedExtensionsWithDot.includes(ext));
    
    // Check MIME type as additional validation (some files might not have correct extension)
    const hasValidMimeType = file.mimetype && allowedMimeTypes.includes(file.mimetype);
    
    if (hasValidExtension || hasValidMimeType) {
      // Log for debugging successful uploads
      if (!hasValidExtension && hasValidMimeType) {
        console.log('File accepted by MIME type:', {
          originalName: file.originalname,
          detectedExtension: ext,
          mimeType: file.mimetype
        });
      }
      cb(null, true);
    } else {
      // Log for debugging
      console.error('File upload rejected:', {
        originalName: file.originalname,
        detectedExtension: ext,
        mimeType: file.mimetype
      });
      cb(new Error(`Invalid file type. Only PDF, DOCX, TXT, and MD files are allowed. Received: ${ext || 'no extension'} (MIME: ${file.mimetype || 'unknown'}) from file: ${file.originalname}`));
    }
  },
  limits: {
    fileSize: 50 * 1024 * 1024 // 50MB limit
  }
});

// API Routes
app.post('/api/upload', upload.single('document'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    const filePath = req.file.path;
    const fileName = req.file.originalname;
    const fileId = path.basename(filePath, path.extname(filePath));

    res.json({
      success: true,
      fileId: fileId,
      fileName: fileName,
      filePath: filePath,
      message: 'File uploaded successfully'
    });
  } catch (error) {
    console.error('Upload error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Centralized error handler to ensure JSON responses (e.g., Multer errors)
app.use((err, req, res, next) => {
  if (err) {
    const status = err.code === 'LIMIT_FILE_SIZE' ? 413 : 400;
    return res.status(status).json({ success: false, error: err.message || 'Upload error' });
  }
  next();
});

app.post('/api/process', async (req, res) => {
  try {
    const { fileId, fileName, filePath, apiHost, chatflowId, mode } = req.body;

    if (!fileId || !filePath) {
      return res.status(400).json({ error: 'File information missing' });
    }

    // Create output directory
    const outputDir = path.join(__dirname, 'outputs', fileId);
    await fs.ensureDir(outputDir);

    // Build the command
    let command = `node "${path.join(__dirname, '..', 'generate.js')}" --input "${filePath}" --out "${outputDir}"`;
    
    if (apiHost) command += ` --apiHost "${apiHost}"`;
    if (chatflowId) command += ` --chatflowid "${chatflowId}"`;
    if (mode) command += ` --mode "${mode}"`;
    command += ' --noPrompt';

    console.log('Executing command:', command);

    // Execute the processing
    const { stdout, stderr } = await execAsync(command, { 
      cwd: path.join(__dirname, '..'),
      timeout: 600000 // 10 minutes timeout
    });

    // Check if processing was successful
    const outputExists = await fs.pathExists(outputDir);
    if (!outputExists) {
      throw new Error('Processing failed - no output generated');
    }

    // Create zip file
    const zipPath = path.join(__dirname, 'downloads', `${fileId}.zip`);
    await fs.ensureDir(path.dirname(zipPath));
    
    const zip = new AdmZip();
    zip.addLocalFolder(outputDir);
    zip.writeZip(zipPath);

    res.json({
      success: true,
      fileId: fileId,
      outputDir: outputDir,
      zipPath: zipPath,
      message: 'Document processed successfully',
      stdout: stdout,
      stderr: stderr
    });

  } catch (error) {
    console.error('Processing error:', error);
    res.status(500).json({ 
      error: error.message,
      stderr: error.stderr || ''
    });
  }
});

app.get('/api/download/:fileId', (req, res) => {
  try {
    const fileId = req.params.fileId;
    const zipPath = path.join(__dirname, 'downloads', `${fileId}.zip`);
    
    if (!fs.existsSync(zipPath)) {
      return res.status(404).json({ error: 'File not found' });
    }

    res.download(zipPath, `processed-${fileId}.zip`);
  } catch (error) {
    console.error('Download error:', error);
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/preview/:fileId/*', (req, res) => {
  try {
    const fileId = req.params.fileId;
    const filePath = path.join(__dirname, 'outputs', fileId, req.params[0]);
    
    if (!fs.existsSync(filePath)) {
      return res.status(404).json({ error: 'File not found' });
    }

    res.sendFile(filePath);
  } catch (error) {
    console.error('Preview error:', error);
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/files/:fileId', async (req, res) => {
  try {
    const fileId = req.params.fileId;
    const outputDir = path.join(__dirname, 'outputs', fileId);
    
    if (!await fs.pathExists(outputDir)) {
      return res.status(404).json({ error: 'Output not found' });
    }

    const files = await getFileTree(outputDir);
    res.json({ files: files });
  } catch (error) {
    console.error('File listing error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Helper function to get file tree
async function getFileTree(dir, basePath = '') {
  const items = await fs.readdir(dir);
  const result = [];

  for (const item of items) {
    const fullPath = path.join(dir, item);
    const relativePath = path.join(basePath, item);
    const stats = await fs.stat(fullPath);

    if (stats.isDirectory()) {
      const children = await getFileTree(fullPath, relativePath);
      result.push({
        name: item,
        type: 'directory',
        path: relativePath,
        children: children
      });
    } else {
      result.push({
        name: item,
        type: 'file',
        path: relativePath,
        size: stats.size
      });
    }
  }

  return result;
}

// Serve React app for all other routes
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'client/build/index.html'));
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📁 Upload directory: ${path.join(__dirname, 'uploads')}`);
  console.log(`📦 Output directory: ${path.join(__dirname, 'outputs')}`);
  console.log(`💾 Download directory: ${path.join(__dirname, 'downloads')}`);
});
