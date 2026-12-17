import { Injectable } from '@nestjs/common';
import { SearchDto } from '../models/searchDTO.js';
import { LibraryDto } from '../models/libraryDTO.js';
import { NpmService } from '../sources/npm/npm.service.js';
import { GithubService } from '../sources/github/github.service.js';

@Injectable()
export class SearchService {
  constructor(
    private readonly npmService: NpmService,
    private readonly githubService: GithubService,
  ) {}

  async search(dto: SearchDto): Promise<LibraryDto[]> {
    const tasks: Promise<LibraryDto[]>[] = [];

    if (dto.sources.includes('npm')) {
      tasks.push(this.npmService.search(dto.query));
    }

    if (dto.sources.includes('github')) {
      tasks.push(this.githubService.search(dto.query));
    }

    const results = await Promise.all(tasks);

    return results.flat();
  }}
