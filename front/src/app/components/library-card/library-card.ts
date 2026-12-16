import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Library } from '../../models/library';
import { Observable, of } from 'rxjs';
import { MatCard, MatCardHeader, MatCardTitle, MatCardContent } from '@angular/material/card';

@Component({
  selector: 'app-library-card',
  imports: [MatCard, MatCardHeader, MatCardTitle, MatCardContent],
  templateUrl: './library-card.html',
  styleUrl: './library-card.css',
})
export class LibraryCard {
  @Input()
  library: Library | null = null;
  @Output()
  onClick : EventEmitter<Library> = new EventEmitter<Library>();
  
}
