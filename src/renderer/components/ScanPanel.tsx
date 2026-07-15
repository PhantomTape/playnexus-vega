import React, { useState } from 'react';
import './ScanPanel.css';

interface ScanPanelProps {
  onScanStart: (options: any) => void;
  onScanStop: () => void;
  isScanning: boolean;
  progress: number;
}

export const ScanPanel: React.FC<ScanPanelProps> = ({ onScanStart, onScanStop, isScanning, progress }) => {
  const [target, setTarget] = useState('https://example.com');
  const [modules, setModules] = useState<string[]>([]);
  const [scope, setScope] = useState('folder');
  const [authType, setAuthType] = useState<'basic' | 'form'>('basic');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [proxy, setProxy] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isScanning) {
      onScanStop();
    } else {
      onScanStart({
        target,
        modules: modules.length > 0 ? modules : undefined,
        scope: scope !== 'folder' ? scope : undefined,
        authentication: username && password ? { type: authType, username, password } : undefined,
        proxy: proxy || undefined
      });
    }
  };

  const toggleModule = (module: string) => {
    setModules(prev => 
      prev.includes(module) 
        ? prev.filter(m => m !== module)
        : [...prev, module]
    );
  };

  return (
    <div className="scan-panel glass-panel">
      <h2 className="panel-title">Vega Configuration</h2>
      <form onSubmit={handleSubmit} className="scan-form">
        <div className="form-group">
          <label className="form-label">Target URL</label>
          <input type="text" value={target} onChange={(e) => setTarget(e.target.value)} placeholder="https://example.com" className="glass-input neon-input" disabled={isScanning} />
        </div>
        <div className="form-group">
          <label className="form-label">Modules</label>
          <div className="checkbox-group">
            {['xss', 'sql', 'file', 'exec', 'crlf', 'ssrf'].map(module => (
              <label key={module} className="checkbox-label">
                <input type="checkbox" checked={modules.includes(module)} onChange={() => toggleModule(module)} disabled={isScanning} className="neon-checkbox" />
                <span>{module}</span>
              </label>
            ))}
          </div>
        </div>
        <div className="form-group">
          <label className="form-label">Scope</label>
          <select value={scope} onChange={(e) => setScope(e.target.value)} className="glass-input neon-input" disabled={isScanning}>
            <option value="folder">Folder</option>
            <option value="page">Page</option>
            <option value="url">URL</option>
          </select>
        </div>
        <div className="form-group">
          <label className="form-label">Authentication Type</label>
          <select value={authType} onChange={(e) => setAuthType(e.target.value as 'basic' | 'form')} className="glass-input neon-input" disabled={isScanning}>
            <option value="basic">Basic</option>
            <option value="form">Form</option>
          </select>
        </div>
        <div className="form-group">
          <label className="form-label">Username</label>
          <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} placeholder="username" className="glass-input neon-input" disabled={isScanning} />
        </div>
        <div className="form-group">
          <label className="form-label">Password</label>
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="password" className="glass-input neon-input" disabled={isScanning} />
        </div>
        <div className="form-group">
          <label className="form-label">Proxy (optional)</label>
          <input type="text" value={proxy} onChange={(e) => setProxy(e.target.value)} placeholder="http://proxy:8080" className="glass-input neon-input" disabled={isScanning} />
        </div>
        {isScanning && (
          <div className="progress-container">
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: `${progress}%` }}></div>
            </div>
            <span className="progress-text">{progress}%</span>
          </div>
        )}
        <button type="submit" className={`scan-button neon-button ${isScanning ? 'pulsing' : ''}`}>
          {isScanning ? 'Stop Scan' : 'Start Vega Scan'}
        </button>
      </form>
    </div>
  );
};
