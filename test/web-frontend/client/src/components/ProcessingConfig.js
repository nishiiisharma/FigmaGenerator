import React, { useState } from 'react';
import { Settings, ArrowLeft, ArrowRight, Zap, Globe, Key } from 'lucide-react';
import toast from 'react-hot-toast';

const ProcessingConfig = ({ config, onConfigSubmit, onBack }) => {
  const [formData, setFormData] = useState({
    apiHost: config.apiHost || 'http://localhost:3000',
    chatflowId: config.chatflowId || 'f83d82fe-d422-47fa-b344-da660a3e93c9',
    mode: config.mode || 'flowise'
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.apiHost || !formData.chatflowId) {
      toast.error('Please fill in all required fields');
      return;
    }

    onConfigSubmit(formData);
  };

  const processingModes = [
    {
      value: 'flowise',
      label: 'AI Processing',
      description: 'Use Flowise AI to generate modern UI components',
      icon: '🤖',
      recommended: true
    },
    {
      value: 'parse-only',
      label: 'Parse Only',
      description: 'Parse existing markdown files without AI processing',
      icon: '📝'
    },
    {
      value: 'zip-only',
      description: 'Create zip files from existing outputs',
      icon: '📦'
    }
  ];

  return (
    <div className="config-container">
      <div className="config-header">
        <h2 className="config-title">Configure Processing</h2>
        <p className="config-subtitle">
          Set up your API credentials and processing options
        </p>
      </div>

      <form onSubmit={handleSubmit} className="config-form">
        <div className="form-section">
          <h3 className="section-title">
            <Globe className="w-5 h-5" />
            API Configuration
          </h3>
          
          <div className="form-group">
            <label htmlFor="apiHost" className="form-label">
              API Host URL *
            </label>
            <input
              type="url"
              id="apiHost"
              name="apiHost"
              value={formData.apiHost}
              onChange={handleInputChange}
              className="form-input"
              placeholder="http://localhost:3000"
              required
            />
            <p className="form-hint">
              The URL where your Flowise API is running
            </p>
          </div>

          <div className="form-group">
            <label htmlFor="chatflowId" className="form-label">
              Chatflow ID *
            </label>
            <input
              type="text"
              id="chatflowId"
              name="chatflowId"
              value={formData.chatflowId}
              onChange={handleInputChange}
              className="form-input"
              placeholder="f83d82fe-d422-47fa-b344-da660a3e93c9"
              required
            />
            <p className="form-hint">
              Your Flowise chatflow identifier
            </p>
          </div>
        </div>

        <div className="form-section">
          <h3 className="section-title">
            <Zap className="w-5 h-5" />
            Processing Mode
          </h3>
          
          <div className="mode-grid">
            {processingModes.map((mode) => (
              <div
                key={mode.value}
                className={`mode-card ${formData.mode === mode.value ? 'selected' : ''} ${mode.recommended ? 'recommended' : ''}`}
                onClick={() => setFormData(prev => ({ ...prev, mode: mode.value }))}
              >
                <div className="mode-icon">{mode.icon}</div>
                <div className="mode-content">
                  <h4 className="mode-title">
                    {mode.label}
                    {mode.recommended && <span className="recommended-badge">Recommended</span>}
                  </h4>
                  <p className="mode-description">{mode.description}</p>
                </div>
                <div className="mode-radio">
                  <input
                    type="radio"
                    name="mode"
                    value={mode.value}
                    checked={formData.mode === mode.value}
                    onChange={handleInputChange}
                    className="radio-input"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="form-actions">
          <button
            type="button"
            onClick={onBack}
            className="btn-secondary"
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </button>
          
          <button
            type="submit"
            className="btn-primary"
          >
            Continue
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </form>
    </div>
  );
};

export default ProcessingConfig;
