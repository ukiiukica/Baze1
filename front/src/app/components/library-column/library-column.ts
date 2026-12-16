import { Component, Input } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Library } from '../../models/library';
import { AsyncPipe } from '@angular/common';
import { LibraryCard } from '../library-card/library-card';

@Component({
  selector: 'app-library-column',
  imports: [LibraryCard],
  templateUrl: './library-column.html',
  styleUrl: './library-column.css',
})
export class LibraryColumn {
  @Input()
  title: string = "";
  @Input()
  libraries: Library[] = [];


}
