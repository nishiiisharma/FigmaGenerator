import React, { useState, useEffect } from 'react';
import { Download, Eye, RefreshCw, CheckCircle, FileText, Code, Palette } from 'lucide-react';
import axios from 'axios';
import toast from 'react-hot-toast';

const Results = ({ results, onStartNew }) => {
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewContent, setPreviewContent] = useState('');

  useEffect(() => {
    if (results?.fileId) {
      fetchFiles();
    }
  }, [results]);

  const fetchFiles = async () => {
    try {
      const response = await axios.get(`/api/files/${results.fileId}`);
      setFiles(response.data.files);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching files:', error);
      toast.error('Failed to load files');
      setLoading(false);
    }
  };

  const handlePreview = async (filePath) => {
    try {
      const response = await axios.get(`/api/preview/${results.fileId}/${filePath}`);
      setPreviewContent(response.data);
      setSelectedFile(filePath);
    } catch (error) {
      console.error('Error previewing file:', error);
      toast.error('Failed to preview file');
    }
  };

  const handleDownload = () => {
    window.open(`/api/download/${results.fileId}`, '_blank');
  };

  const getFileIcon = (fileName) => {
    const ext = fileName.split('.').pop().toLowerCase();
    switch (ext) {
      case 'html':
        return <Code className="w-5 h-5 text-blue-500" />;
      case 'css':
        return <Palette className="w-5 h-5 text-pink-500" />;
      case 'js':
        return <Code className="w-5 h-5 text-yellow-500" />;
      case 'md':
        return <FileText className="w-5 h-5 text-gray-500" />;
      default:
        return <FileText className="w-5 h-5 text-gray-400" />;
    }
  };

  const formatFileSize = (bytes) => {
    if (!bytes) return 'Unknown';
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const renderFileTree = (files, level = 0) => {
    return files.map((file, index) => (
      <div key={index} className="file-tree-item" style={{ paddingLeft: `${level * 1}rem` }}>
        <div 
          className={`file-item ${file.type === 'directory' ? 'directory' : 'file'}`}
          onClick={() => file.type === 'file' && handlePreview(file.path)}
        >
          <div className="file-icon">
            {file.type === 'directory' ? '📁' : getFileIcon(file.name)}
          </div>
          <div className="file-info">
            <span className="file-name">{file.name}</span>
            {file.type === 'file' && (
              <span className="file-size">{formatFileSize(file.size)}</span>
            )}
          </div>
        </div>
        {file.children && renderFileTree(file.children, level + 1)}
      </div>
    ));
  };

  if (loading) {
    return (
      <div className="results-container">
        <div className="loading-state">
          <div className="spinner mx-auto mb-4"></div>
          <h2 className="loading-title">Loading Results...</h2>
          <p className="loading-subtitle">Preparing your generated files</p>
        </div>
      </div>
    );
  }

  return (
    <div className="results-container">
      <div className="results-header">
        <div className="success-icon">
          <CheckCircle className="w-12 h-12 text-green-500" />
        </div>
        <div className="success-content">
          <h2 className="success-title">🎉 Processing Complete!</h2>
          <p className="success-subtitle">
            Your document has been transformed into beautiful, modern UI components
          </p>
        </div>
      </div>

      <div className="results-content">
        <div className="results-grid">
          {/* File Tree */}
          <div className="file-tree-section">
            <div className="section-header">
              <h3 className="section-title">Generated Files</h3>
              <p className="section-subtitle">
                {files.length} files generated with modern UI components
              </p>
            </div>
            
            <div className="file-tree">
              {files.length > 0 ? (
                renderFileTree(files)
              ) : (
                <div className="empty-state">
                  <FileText className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                  <p className="empty-text">No files found</p>
                </div>
              )}
            </div>
          </div>

          {/* Preview */}
          <div className="preview-section">
            <div className="section-header">
              <h3 className="section-title">Preview</h3>
              <p className="section-subtitle">
                {selectedFile ? `Previewing: ${selectedFile}` : 'Select a file to preview'}
              </p>
            </div>
            
            <div className="preview-content">
              {selectedFile ? (
                <div className="preview-frame">
                  <iframe
                    src={`/api/preview/${results.fileId}/${selectedFile}`}
                    title="File Preview"
                    className="preview-iframe"
                  />
                </div>
              ) : (
                <div className="preview-placeholder">
                  <Eye className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <p className="placeholder-text">Select a file to preview</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="actions-section">
          <div className="action-cards">
            <div className="action-card">
              <Download className="w-8 h-8 text-blue-500" />
              <h3>Download All Files</h3>
              <p>Get a complete zip package with all generated files</p>
              <button onClick={handleDownload} className="btn-primary">
                <Download className="w-4 h-4" />
                Download ZIP
              </button>
            </div>

            <div className="action-card">
              <RefreshCw className="w-8 h-8 text-green-500" />
              <h3>Process Another Document</h3>
              <p>Upload and process a new document</p>
              <button onClick={onStartNew} className="btn-secondary">
                <RefreshCw className="w-4 h-4" />
                Start New
              </button>
            </div>
          </div>
        </div>

        {/* Features */}
        <div className="features-section">
          <h3 className="features-title">What You Got</h3>
          <div className="features-grid">
            <div className="feature-item">
              <Palette className="w-6 h-6 text-pink-500" />
              <h4>Modern Styling</h4>
              <p>Beautiful Tailwind CSS with glass morphism effects</p>
            </div>
            <div className="feature-item">
              <Code className="w-6 h-6 text-blue-500" />
              <h4>Clean Code</h4>
              <p>Well-structured HTML, CSS, and JavaScript</p>
            </div>
            <div className="feature-item">
              <Eye className="w-6 h-6 text-purple-500" />
              <h4>Responsive Design</h4>
              <p>Mobile-first design that works on all devices</p>
            </div>
            <div className="feature-item">
              <CheckCircle className="w-6 h-6 text-green-500" />
              <h4>Interactive Elements</h4>
              <p>Hover effects, animations, and smooth transitions</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Results;
