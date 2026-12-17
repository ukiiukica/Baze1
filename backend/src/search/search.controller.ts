import { Body, Controller, Post } from '@nestjs/common';
import { SearchService } from './search.service.js';
import { SearchDto } from '../models/searchDTO.js';
import { LibraryDto } from '../models/libraryDTO.js';

@Controller('search')
export class SearchController {
  constructor(private readonly searchService: SearchService) {}

  @Post()
  search(@Body() dto: SearchDto): Promise<LibraryDto[]> {
    return this.searchService.search(dto);
  }}
