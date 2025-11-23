import { TestBed } from '@angular/core/testing';

import { Image } from './images';

describe('Images', () => {
  let service: Image;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Image);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
