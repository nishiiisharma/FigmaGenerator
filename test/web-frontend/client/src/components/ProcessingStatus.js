import React, { useState, useEffect } from 'react';
import { ArrowLeft, CheckCircle, AlertCircle, Download, Eye } from 'lucide-react';
import axios from 'axios';
import toast from 'react-hot-toast';

const ProcessingStatus = ({ file, config, onProcessingComplete, onBack }) => {
  const [status, setStatus] = useState('processing');
  const [progress, setProgress] = useState(0);
  const [logs, setLogs] = useState([]);
  const [result, setResult] = useState(null);

  useEffect(() => {
    processDocument();
  }, []);

  const processDocument = async () => {
    try {
      setStatus('processing');
      setLogs(prev => [...prev, 'Starting document processing...']);
      
      // Simulate progress updates
      const progressInterval = setInterval(() => {
        setProgress(prev => {
          if (prev >= 90) {
            clearInterval(progressInterval);
            return prev;
          }
          return prev + Math.random() * 10;
        });
      }, 1000);

      const response = await axios.post('/api/process', {
        fileId: file.fileId,
        fileName: file.fileName,
        filePath: file.filePath,
        ...config
      });

      clearInterval(progressInterval);
      setProgress(100);
      setStatus('completed');
      setResult(response.data);
      setLogs(prev => [...prev, 'Processing completed successfully!']);
      
      toast.success('Document processed successfully!');
      onProcessingComplete(response.data);
      
    } catch (error) {
      console.error('Processing error:', error);
      setStatus('error');
      setLogs(prev => [...prev, `Error: ${error.response?.data?.error || error.message}`]);
      toast.error('Processing failed. Please try again.');
    }
  };

  const getStatusIcon = () => {
    switch (status) {
      case 'processing':
        return <div className="spinner"></div>;
      case 'completed':
        return <CheckCircle className="w-8 h-8 text-green-500" />;
      case 'error':
        return <AlertCircle className="w-8 h-8 text-red-500" />;
      default:
        return null;
    }
  };

  const getStatusText = () => {
    switch (status) {
      case 'processing':
        return 'Processing your document...';
      case 'completed':
        return 'Processing completed successfully!';
      case 'error':
        return 'Processing failed. Please try again.';
      default:
        return '';
    }
  };

  const getStatusColor = () => {
    switch (status) {
      case 'processing':
        return 'text-blue-600';
      case 'completed':
        return 'text-green-600';
      case 'error':
        return 'text-red-600';
      default:
        return 'text-gray-600';
    }
  };

  return (
    <div className="processing-container">
      <div className="processing-header">
        <h2 className="processing-title">Processing Document</h2>
        <p className="processing-subtitle">
          Generating beautiful UI components from your document
        </p>
      </div>

      <div className="processing-content">
        {/* File Info */}
        <div className="file-info-card">
          <div className="file-icon">📄</div>
          <div className="file-details">
            <h3 className="file-name">{file.fileName}</h3>
            <p className="file-size">{file.fileSize ? `${(file.fileSize / 1024 / 1024).toFixed(2)} MB` : 'Unknown size'}</p>
          </div>
        </div>

        {/* Status */}
        <div className="status-card">
          <div className="status-header">
            <div className="status-icon">
              {getStatusIcon()}
            </div>
            <div className="status-text">
              <h3 className={`status-title ${getStatusColor()}`}>
                {getStatusText()}
              </h3>
              <p className="status-subtitle">
                {status === 'processing' && 'This may take a few minutes...'}
                {status === 'completed' && 'Your UI components are ready!'}
                {status === 'error' && 'Please check the logs below for details.'}
              </p>
            </div>
          </div>

          {/* Progress Bar */}
          {status === 'processing' && (
            <div className="progress-container">
              <div className="progress-bar">
                <div 
                  className="progress-fill"
                  style={{ width: `${progress}%` }}
                ></div>
              </div>
              <p className="progress-text">{Math.round(progress)}% complete</p>
            </div>
          )}
        </div>

        {/* Processing Steps */}
        <div className="steps-container">
          <h3 className="steps-title">Processing Steps</h3>
          <div className="steps-list">
            <div className={`step-item ${progress > 0 ? 'completed' : ''}`}>
              <div className="step-icon">1</div>
              <div className="step-content">
                <h4>Upload Complete</h4>
                <p>File uploaded and validated</p>
              </div>
            </div>
            <div className={`step-item ${progress > 25 ? 'completed' : ''}`}>
              <div className="step-icon">2</div>
              <div className="step-content">
                <h4>Document Analysis</h4>
                <p>Extracting content and structure</p>
              </div>
            </div>
            <div className={`step-item ${progress > 50 ? 'completed' : ''}`}>
              <div className="step-icon">3</div>
              <div className="step-content">
                <h4>AI Processing</h4>
                <p>Generating UI components with AI</p>
              </div>
            </div>
            <div className={`step-item ${progress > 75 ? 'completed' : ''}`}>
              <div className="step-icon">4</div>
              <div className="step-content">
                <h4>UI Enhancement</h4>
                <p>Applying modern styling and animations</p>
              </div>
            </div>
            <div className={`step-item ${progress === 100 ? 'completed' : ''}`}>
              <div className="step-icon">5</div>
              <div className="step-content">
                <h4>Finalization</h4>
                <p>Creating downloadable package</p>
              </div>
            </div>
          </div>
        </div>

        {/* Logs */}
        {logs.length > 0 && (
          <div className="logs-container">
            <h3 className="logs-title">Processing Logs</h3>
            <div className="logs-content">
              {logs.map((log, index) => (
                <div key={index} className="log-item">
                  <span className="log-time">{new Date().toLocaleTimeString()}</span>
                  <span className="log-message">{log}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="actions-container">
          <button
            onClick={onBack}
            className="btn-secondary"
            disabled={status === 'processing'}
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </button>

          {status === 'completed' && result && (
            <div className="success-actions">
              <button
                onClick={() => window.open(`/api/download/${result.fileId}`, '_blank')}
                className="btn-primary"
              >
                <Download className="w-4 h-4" />
                Download Results
              </button>
              <button
                onClick={() => window.open(`/api/files/${result.fileId}`, '_blank')}
                className="btn-secondary"
              >
                <Eye className="w-4 h-4" />
                Preview Files
              </button>
            </div>
          )}

          {status === 'error' && (
            <button
              onClick={processDocument}
              className="btn-primary"
            >
              Try Again
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProcessingStatus;
