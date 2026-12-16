export class LibraryDto {
  id: string;
  name: string;
  description: string;
  similarity: number;
  url: string;
  documentationUrl?: string;
  license?: string;
  lastUpdated?: string;
  source: string;
}

//json ne prenosi klase pa cu morati da \
//u efektu proverim source i da napravim odgovarajuci model
//za entity