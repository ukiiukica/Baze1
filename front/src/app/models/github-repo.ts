import { Library } from "./library";

export class GithubRepository extends Library {
  constructor(
    id: string,
    name: string,
    description: string,
    similarity: number,
    url: string,
    documentationUrl: string | undefined,
    license: string | undefined,
    lastUpdated: string | undefined,
    public stars: number,
    public language: string,
    public topics: string[]
  ) {
    super(id,name,description,similarity,url,documentationUrl,license,lastUpdated);
  }

  getSource(): string {
    return 'github';
  }

  getAdditionalInfo(): string {
    return `${this.stars} stars | ${this.language}`;
  }
}