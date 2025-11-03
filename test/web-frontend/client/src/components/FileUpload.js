import React, { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { Upload, FileText, CheckCircle, AlertCircle } from 'lucide-react';
import toast from 'react-hot-toast';
import axios from 'axios';

const FileUpload = ({ onFileUpload }) => {
  const [uploading, setUploading] = useState(false);
  const [uploadedFile, setUploadedFile] = useState(null);

  const onDrop = useCallback(async (acceptedFiles) => {
    const file = acceptedFiles[0];
    if (!file) return;

    // Client-side extension validation to avoid server HTML errors
    const allowedExts = ['pdf', 'docx', 'txt', 'md'];
    const ext = (file.name.split('.').pop() || '').toLowerCase().trim();
    
    // Check if it's an older .doc file
    if (ext === 'doc') {
      toast.error('Please convert your .doc file to .docx format. Older Word (.doc) files are not supported.');
      return;
    }
    
    if (!allowedExts.includes(ext)) {
      toast.error(`Unsupported file type: .${ext}. Please upload PDF, DOCX, TXT, or MD files only.`);
      return;
    }

    setUploading(true);
    
    try {
      const formData = new FormData();
      formData.append('document', file);

      const response = await axios.post('/api/upload', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      if (response.data.success) {
        setUploadedFile(response.data);
        toast.success('File uploaded successfully!');
        onFileUpload(response.data);
      } else {
        throw new Error(response.data.error || 'Upload failed');
      }
    } catch (error) {
      console.error('Upload error:', error);
      const serverMsg = error?.response?.data?.error;
      // Handle server sending HTML (e.g., reverse proxy/404) gracefully
      if (typeof serverMsg === 'string') {
        toast.error(serverMsg);
      } else if (typeof error?.response?.data === 'string' && error.response.data.startsWith('<!DOCTYPE')) {
        toast.error('Server returned HTML instead of JSON. Check server URL.');
      } else {
        toast.error('Upload failed. Please try again.');
      }
    } finally {
      setUploading(false);
    }
  }, [onFileUpload]);

  const { getRootProps, getInputProps, isDragActive, isDragReject } = useDropzone({
    onDrop,
    accept: {
      'application/pdf': ['.pdf'],
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
      'text/plain': ['.txt'],
      'text/markdown': ['.md']
    },
    maxFiles: 1,
    maxSize: 50 * 1024 * 1024, // 50MB
  });

  const getFileIcon = (fileName) => {
    const ext = fileName.split('.').pop().toLowerCase();
    switch (ext) {
      case 'pdf':
        return '📄';
      case 'docx':
        return '📝';
      case 'txt':
        return '📃';
      case 'md':
        return '📋';
      default:
        return '📄';
    }
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <div className="file-upload-container">
      <div className="upload-header">
        <h2 className="upload-title">Upload Your Document</h2>
        <p className="upload-subtitle">
          Upload a PDF, DOCX, TXT, or MD file to generate beautiful UI components
        </p>
      </div>

      <div
        {...getRootProps()}
        className={`dropzone ${isDragActive ? 'active' : ''} ${isDragReject ? 'reject' : ''} ${uploadedFile ? 'uploaded' : ''}`}
      >
        <input {...getInputProps()} />
        
        {uploading ? (
          <div className="upload-content">
            <div className="spinner mx-auto mb-4"></div>
            <p className="upload-text">Uploading your file...</p>
          </div>
        ) : uploadedFile ? (
          <div className="upload-content">
            <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
            <div className="file-info">
              <div className="file-icon">{getFileIcon(uploadedFile.fileName)}</div>
              <div className="file-details">
                <p className="file-name">{uploadedFile.fileName}</p>
                <p className="file-size">{formatFileSize(uploadedFile.fileSize || 0)}</p>
              </div>
            </div>
            <p className="upload-success">File uploaded successfully!</p>
          </div>
        ) : (
          <div className="upload-content">
            <Upload className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <p className="upload-text">
              {isDragActive
                ? 'Drop the file here...'
                : 'Drag & drop a file here, or click to select'}
            </p>
            <p className="upload-hint">
              Supports PDF, DOCX, TXT, and MD files up to 50MB
            </p>
          </div>
        )}
      </div>

      <div className="upload-features">
        <div className="feature-grid">
          <div className="feature-card">
            <FileText className="w-8 h-8 text-blue-500" />
            <h3>Multiple Formats</h3>
            <p>PDF, DOCX, TXT, and Markdown files</p>
          </div>
          <div className="feature-card">
            <CheckCircle className="w-8 h-8 text-green-500" />
            <h3>Secure Processing</h3>
            <p>Your files are processed securely</p>
          </div>
          <div className="feature-card">
            <Upload className="w-8 h-8 text-purple-500" />
            <h3>Easy Upload</h3>
            <p>Drag & drop or click to upload</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FileUpload;
