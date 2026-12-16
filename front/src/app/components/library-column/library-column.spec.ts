import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LibraryColumn } from './library-column';

describe('LibraryColumn', () => {
  let component: LibraryColumn;
  let fixture: ComponentFixture<LibraryColumn>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LibraryColumn],
    }).compileComponents();

    fixture = TestBed.createComponent(LibraryColumn);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
