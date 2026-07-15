export interface VegaResult {
  id: string;
  target: string;
  startTime: Date;
  endTime?: Date;
  duration?: number;
  vulnerabilities: VegaVulnerability[];
  status: 'running' | 'completed' | 'stopped' | 'error';
  progress: number;
  error?: string;
}

export interface VegaVulnerability {
  id: string;
  name: string;
  severity: 'critical' | 'high' | 'medium' | 'low';
  description: string;
  url: string;
  parameter?: string;
  solution?: string;
  references?: string[];
  timestamp: Date;
}

export interface VegaOptions {
  target: string;
  modules?: string[];
  scope?: string;
  authentication?: {
    type: 'basic' | 'form';
    username: string;
    password: string;
  };
  proxy?: string;
  verbose?: boolean;
}

