import { GoogleGenAI, Type } from "@google/genai";
import { SearchResult, SearchMode } from "../types";

const createClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    console.warn("API_KEY not found in environment variables.");
    return null;
  }
  return new GoogleGenAI({ apiKey });
};

export const performSmartAnalysis = async (query: string, mode: SearchMode): Promise<SearchResult[]> => {
  const client = createClient();
  
  // Fallback if no API key
  if (!client) {
    return [
      {
        id: '1',
        title: 'Configuration Error',
        description: 'Gemini API Key is missing. Cannot perform real-time search.',
        severity: 'high',
        timestamp: new Date().toISOString(),
        type: 'analysis'
      }
    ];
  }

  try {
    let specificInstruction = "";
    
    if (mode === 'stealer') {
      specificInstruction = `
        You are investigating Threat Intelligence.
        Task: Use Google Search to find if the query "${query}" (which could be a domain, username, or company) has been mentioned in public malware analysis reports, technical breakdowns of stealer logs (like RedLine, Raccoon, Vidar), or threat intel feeds.
        
        If you find a report saying "${query}" was targeted:
        - Return a result with type "log".
        - Set the "title" to the Malware/Stealer Name (e.g., "RedLine Stealer Campaign").
        - Set "description" to a summary of the finding.
        - Populate "metadata" with the Source of the report in the 'source' field.
        
        Strictly DO NOT generate fake passwords. If the public report mentions compromised credentials were part of the breach, state that in the description but do not invent data.
      `;
    } else if (mode === 'bulk') {
      specificInstruction = `
        You are investigating Public Data Leaks.
        Task: Use Google Search to find if "${query}" is associated with known public data dumps (like "Collection #1", "RockYou", or recent company breaches).
        
        If you find a confirmed public breach involving this query:
        - Return a result with type "leak".
        - Set "title" to the name of the Breach/Dump.
        - Set "description" to details about what was leaked (e.g., "Email and hashed passwords exposed in 2023 breach").
        - Populate "metadata" with the 'source' of the breach info.
      `;
    } else {
      specificInstruction = `
        You are performing a General Security Analysis.
        Task: Use Google Search to evaluate the security posture of "${query}". Look for public vulnerability reports, reputation checks, or general security news.
      `;
    }

    const prompt = `
      ${specificInstruction}
      
      CRITICAL SAFETY & LEGAL RULES:
      1. DO NOT fabricate PII (Personally Identifiable Information).
      2. DO NOT output real private user passwords if found in snippets. Redact them (e.g., "******").
      3. ONLY report on information that is PUBLICLY accessible via Google Search.
      4. If no specific threat intelligence is found, return a single "info" severity result stating "No public reports found for this query."
      
      Return a JSON array of objects matching this schema exactly:
      [{ 
        "id": "string", 
        "title": "string", 
        "description": "string", 
        "severity": "low" | "medium" | "high" | "info", 
        "timestamp": "ISO date string",
        "type": "analysis" | "leak" | "log",
        "metadata": {
          "source": "string (optional)",
          "url": "string (optional)",
          "username": "string (optional)",
          "email": "string (optional)",
          "password": "string (optional - MUST BE REDACTED/HASHED)",
          "hash": "string (optional)"
        }
      }]
    `;

    const response = await client.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }],
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              title: { type: Type.STRING },
              description: { type: Type.STRING },
              severity: { type: Type.STRING, enum: ['low', 'medium', 'high', 'info'] },
              timestamp: { type: Type.STRING },
              type: { type: Type.STRING, enum: ['analysis', 'leak', 'log'] },
              metadata: {
                type: Type.OBJECT,
                properties: {
                  source: { type: Type.STRING },
                  url: { type: Type.STRING },
                  username: { type: Type.STRING },
                  email: { type: Type.STRING },
                  password: { type: Type.STRING },
                  hash: { type: Type.STRING }
                }
              }
            },
            required: ['id', 'title', 'description', 'severity', 'timestamp', 'type']
          }
        }
      }
    });

    if (response.text) {
      const parsed = JSON.parse(response.text);
      return parsed as SearchResult[];
    }
    return [];

  } catch (error) {
    console.error("Gemini Analysis Failed:", error);
    return [
      {
        id: 'error',
        title: 'Search Error',
        description: 'Unable to retrieve search data. Please try again.',
        severity: 'medium',
        timestamp: new Date().toISOString(),
        type: 'analysis'
      }
    ];
  }
};