import { Library } from "./library";

export class NpmPackage extends Library {
  constructor(
    id: string,
    name: string,
    description: string,
    similarity: number,
    url: string,
    documentationUrl: string | undefined,
    license: string | undefined,
    lastUpdated: string | undefined,
    public version: string,
    public downloads: number,
    public repositoryUrl?: string
  ) {
    super(id,name,description,similarity,url,documentationUrl,license,lastUpdated);
  }

  getSource(): string {
    return 'npm';
  }

  getAdditionalInfo(): string {
    return `${this.version} | ${this.downloads} downloads`;
  }
}