import { Injectable } from '@angular/core';
import { Library } from '../models/library';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment.development';
import { GithubRepository } from '../models/github-repo';
import { NpmPackage } from '../models/npm-package';
import { map } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class LibraryService {
  constructor(private http: HttpClient){  }
  search(query: string, sources: string[]) {
    return this.http.post<any[]>(
      `${environment.apiUrl}/search`,
      {
        query,
        sources,
      }
    ).pipe(
      map(libraries => libraries.map(mapToLibrary))
    );
  }
}

export function mapToLibrary(dto: any): Library {
  switch (dto.source) {
    case 'npm':
      return new NpmPackage(
        dto.id,
        dto.name,
        dto.description,
        dto.similarity,
        dto.url,
        dto.documentationUrl,
        dto.license,
        dto.lastUpdated,
        dto.version,
        dto.downloads,
        dto.repositoryUrl
      );

    case 'github':
      return new GithubRepository(
        dto.id,
        dto.name,
        dto.description,
        dto.similarity,
        dto.url,
        dto.documentationUrl,
        dto.license,
        dto.lastUpdated,
        dto.stars,
        dto.language,
        dto.topics
      );

    default:
      throw new Error(`Unknown library source: ${dto.source}`);
  }
}
