export class SearchDto {
  query: string;
  sources: ('npm' | 'github')[];
}