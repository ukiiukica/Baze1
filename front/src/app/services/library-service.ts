import { Injectable } from '@angular/core';
import { Library } from '../models/library';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment.development';

@Injectable({
  providedIn: 'root',
})
export class LibraryService {
  constructor(private http: HttpClient){

  }
  search(query: string){
    return this.http.get<Library[]>(environment.apiUrl);
  }
}
