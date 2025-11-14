export interface Startup {
  name: string;
  slug: string; // derived from name
  logo: string; // path or external URL
  sector: string;
  funding: number; // total funding in USD millions
  hq: string;
  website: string;
  description: string;
  tags: string[];
  founded: number;
}

export interface StartupQueryParams {
  search?: string;
  sector?: string;
  sort?: 'funding-desc' | 'funding-asc' | 'name-asc' | 'name-desc';
}
