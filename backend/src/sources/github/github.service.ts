import { HttpService } from '@nestjs/axios';
import { Injectable } from '@nestjs/common';
import { GithubRepositoryDto } from '../../models/github-repoDTO.js';
import { firstValueFrom } from 'rxjs';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class GithubService {
constructor(
    private readonly http: HttpService,
    private readonly config: ConfigService,
    ) {}
    
  async search(query: string): Promise<GithubRepositoryDto[]> {
    const token = this.config.getOrThrow<string>('GITHUB_TOKEN');

    const response = await firstValueFrom(
      this.http.get('https://api.github.com/search/repositories', {
        params: {
          q: query,
          per_page: 20,
          sort: 'stars',
          order: 'desc',
        },
        headers: {
          Accept: 'application/vnd.github+json',
          Authorization: `Bearer ${token}`,
          'X-GitHub-Api-Version': '2022-11-28',
        },
      }),
    );

    return response.data.items.map((repo: any) => ({
      id: String(repo.id), //github ID repoa
      name: repo.full_name,
      description: repo.description ?? '',
      similarity: 0,
      url: repo.html_url,
      documentationUrl: repo.homepage || undefined,
      license: repo.license?.spdx_id ?? undefined,
      lastUpdated: repo.updated_at,
      source: 'github',
      stars: repo.stargazers_count,
      language: repo.language ?? '',
      topics: repo.topics ?? [],
    }));
  }

}
