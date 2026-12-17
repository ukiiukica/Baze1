export abstract class Library {
  constructor(
    public id: string,
    public name: string,
    public description: string,
    public similarity: number,
    public url: string,
    public documentationUrl?: string,
    public license?: string,
    public lastUpdated?: string
  ) {}

  abstract getSource(): string;
  abstract getAdditionalInfo(): string;
}

