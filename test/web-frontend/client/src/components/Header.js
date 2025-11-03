import React from 'react';
import { Sparkles, FileText, Zap } from 'lucide-react';

const Header = () => {
  return (
    <header className="header">
      <div className="header-content">
        <div className="logo-section">
          <div className="logo-icon">
            <Sparkles className="w-8 h-8" />
          </div>
          <div className="logo-text">
            <h1 className="logo-title">Figma Processor</h1>
            <p className="logo-subtitle">AI-Powered UI Generation</p>
          </div>
        </div>
        
        <div className="header-features">
          <div className="feature-item">
            <FileText className="w-5 h-5" />
            <span>Document Processing</span>
          </div>
          <div className="feature-item">
            <Zap className="w-5 h-5" />
            <span>AI Generation</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
