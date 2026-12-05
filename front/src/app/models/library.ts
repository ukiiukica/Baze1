export interface Library {
  id: string;
  name: string;
  description: string;
  version: string;
  repository: string;
  npmUrl: string;
  language: string;
  topics: string[];
  stars: number;
  downloads: number;
  lastUpdated: string;
  similarity: number;
}