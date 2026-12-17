import { HttpService } from '@nestjs/axios';
import { Injectable } from '@nestjs/common';
import { NpmPackageDto } from '../../models/npm-packageDTO.js';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class NpmService {
    constructor(private readonly http: HttpService) {}

  async search(query: string): Promise<NpmPackageDto[]> {
    const response = await firstValueFrom(
      this.http.get('https://registry.npmjs.org/-/v1/search', {
        params: {
          text: query,
          size: 20,
        },
      }),
    );

    return response.data.objects.map((item: any) => {
      const pkg = item.package;

      return {
        id: pkg.name,
        name: pkg.name,
        description: pkg.description ?? '',
        similarity: 0,
        url: pkg.links?.npm ?? `https://www.npmjs.com/package/${pkg.name}`,
        documentationUrl: pkg.links?.homepage,
        license: pkg.license,
        lastUpdated: pkg.date,
        source: 'npm',
        version: pkg.version,
        downloads: 0, //ovaj api ne vraca downloads, mora poseban api za to
        repositoryUrl: pkg.links?.repository,
      };
    });
  }
}
