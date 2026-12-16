import {LibraryDto} from './libraryDTO.js'

export class GithubRepositoryDto extends LibraryDto {
  readonly source = 'github' as const;

  stars: number;
  language: string;
  topics: string[];
}