import React, { useState } from 'react';
import { Toaster } from 'react-hot-toast';
import Header from './components/Header';
import FileUpload from './components/FileUpload';
import ProcessingConfig from './components/ProcessingConfig';
import ProcessingStatus from './components/ProcessingStatus';
import Results from './components/Results';
import './App.css';

function App() {
  const [currentStep, setCurrentStep] = useState(1);
  const [uploadedFile, setUploadedFile] = useState(null);
  const [processingConfig, setProcessingConfig] = useState({
    apiHost: 'http://localhost:3000',
    chatflowId: 'f83d82fe-d422-47fa-b344-da660a3e93c9',
    mode: 'flowise'
  });
  const [processingStatus, setProcessingStatus] = useState(null);
  const [results, setResults] = useState(null);

  const handleFileUpload = (file) => {
    setUploadedFile(file);
    setCurrentStep(2);
  };

  const handleConfigSubmit = (config) => {
    setProcessingConfig(config);
    setCurrentStep(3);
  };

  const handleProcessingComplete = (status) => {
    setProcessingStatus(status);
    setCurrentStep(4);
  };

  const handleResultsReady = (resultData) => {
    setResults(resultData);
    setCurrentStep(5);
  };

  const resetProcess = () => {
    setCurrentStep(1);
    setUploadedFile(null);
    setProcessingConfig({
      apiHost: 'http://localhost:3000',
      chatflowId: 'f83d82fe-d422-47fa-b344-da660a3e93c9',
      mode: 'flowise'
    });
    setProcessingStatus(null);
    setResults(null);
  };

  return (
    <div className="App">
      <Toaster 
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: '#363636',
            color: '#fff',
          },
        }}
      />
      
      <Header />
      
      <main className="main-content">
        <div className="container">
          {/* Progress Steps */}
          <div className="progress-steps">
            {[1, 2, 3, 4, 5].map((step) => (
              <div 
                key={step}
                className={`step ${currentStep >= step ? 'active' : ''} ${currentStep > step ? 'completed' : ''}`}
              >
                <div className="step-number">
                  {currentStep > step ? '✓' : step}
                </div>
                <div className="step-label">
                  {step === 1 && 'Upload'}
                  {step === 2 && 'Configure'}
                  {step === 3 && 'Process'}
                  {step === 4 && 'Generate'}
                  {step === 5 && 'Results'}
                </div>
              </div>
            ))}
          </div>

          {/* Step Content */}
          <div className="step-content">
            {currentStep === 1 && (
              <FileUpload onFileUpload={handleFileUpload} />
            )}
            
            {currentStep === 2 && (
              <ProcessingConfig 
                config={processingConfig}
                onConfigSubmit={handleConfigSubmit}
                onBack={() => setCurrentStep(1)}
              />
            )}
            
            {currentStep === 3 && (
              <ProcessingStatus 
                file={uploadedFile}
                config={processingConfig}
                onProcessingComplete={handleProcessingComplete}
                onBack={() => setCurrentStep(2)}
              />
            )}
            
            {currentStep === 4 && (
              <div className="text-center">
                <div className="spinner mx-auto mb-4"></div>
                <h2 className="text-2xl font-bold text-gray-800 mb-2">Generating Amazing UI</h2>
                <p className="text-gray-600">Creating beautiful, modern interfaces...</p>
              </div>
            )}
            
            {currentStep === 5 && (
              <Results 
                results={results}
                onStartNew={resetProcess}
              />
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
