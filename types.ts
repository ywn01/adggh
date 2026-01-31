export interface SearchResult {
  id: string;
  title: string;
  description: string;
  severity?: 'low' | 'medium' | 'high' | 'info';
  timestamp: string;
  type: 'analysis' | 'leak' | 'log' | 'database_link';
  metadata?: {
    source?: string;
    username?: string;
    email?: string;
    password?: string; // Redacted/Hashed in UI
    url?: string;
    ip?: string;
    hash?: string;
    actionUrl?: string; // For clickable database links
  };
}

export type SearchMode = 'bulk' | 'smart' | 'stealer' | 'database';
export type AutomationMode = 'automated' | 'manual';

export interface LogEntry {
  source: string;
  status: 'secure' | 'leaked' | 'unknown';
  count: number;
}