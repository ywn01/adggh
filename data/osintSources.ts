export interface OsintSource {
  id: string;
  name: string;
  description: string;
  urlTemplate: string; // Use {query} as placeholder
  icon?: string; // Optional icon name
  category: 'breach' | 'social' | 'domain' | 'general';
  isFree: boolean;
}

export const osintSources: OsintSource[] = [
  {
    id: 'leakcheck',
    name: 'LeakCheck.io',
    description: 'Search through billions of leaked records. Checks usernames, emails, and more.',
    urlTemplate: 'https://leakcheck.io/search?query={query}',
    category: 'breach',
    isFree: true
  },
  {
    id: 'intelx',
    name: 'Intelligence X',
    description: 'Search engine and data archive. Searches darknet, pastebins, and leaks.',
    urlTemplate: 'https://intelx.io/?s={query}',
    category: 'general',
    isFree: true
  },
  {
    id: 'hibp',
    name: 'Have I Been Pwned',
    description: 'Check if your email or phone is in a data breach.',
    urlTemplate: 'https://haveibeenpwned.com/account/{query}',
    category: 'breach',
    isFree: true
  },
  {
    id: 'breachdirectory',
    name: 'BreachDirectory',
    description: 'Search engine for data breaches.',
    urlTemplate: 'https://breachdirectory.org/', // No direct query param easily accessible without API, usually. 
    // Actually, let's try to see if we can pass it or just link.
    // Let's use Google Dork for it as fallback or just the main site.
    // Better: DeHashed
    category: 'breach',
    isFree: true
  },
  {
    id: 'dehashed',
    name: 'DeHashed',
    description: 'Free and paid search for compromised assets.',
    urlTemplate: 'https://dehashed.com/search?query={query}',
    category: 'breach',
    isFree: false
  },
  {
    id: 'google-dork',
    name: 'Google Dorking',
    description: 'Advanced Google search for exposed files.',
    urlTemplate: 'https://www.google.com/search?q=site:pastebin.com+"{query}"+OR+site:github.com+"{query}"',
    category: 'general',
    isFree: true
  },
  {
    id: 'snusbase',
    name: 'Snusbase',
    description: 'Data breach search engine.',
    urlTemplate: 'https://snusbase.com/search?term={query}&type=email',
    category: 'breach',
    isFree: false
  },
  {
    id: 'emailrep',
    name: 'EmailRep.io',
    description: 'Email reputation and risk scoring.',
    urlTemplate: 'https://emailrep.io/query/{query}',
    category: 'social',
    isFree: true
  },
  {
    id: 'whatsmyname',
    name: 'WhatsMyName',
    description: 'Username enumeration tool.',
    urlTemplate: 'https://whatsmyname.app/', // Manual input
    category: 'social',
    isFree: true
  }
];
