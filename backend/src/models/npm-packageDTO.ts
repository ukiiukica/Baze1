import { LibraryDto } from "./libraryDTO.js";

export class NpmPackageDto extends LibraryDto {
  readonly source = 'npm' as const;
  
  version: string;
  downloads: number;
  repositoryUrl?: string;
}