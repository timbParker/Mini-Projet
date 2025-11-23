import { Injectable } from '@angular/core';

export interface Image {
  id: number;
  src: string;
  alt: string;
}

@Injectable({
  providedIn: 'root'
})
export class ImageService {
  
  private images: Image[] = [
    {
      id: 1,
      src: 'site_0008_0014-1000-750-20250109104900.jpg',
      alt: 'Image 1'
    },
    {
      id: 2,
      src: 'site_0008_0001-1000-750-20160808152501.jpg',
      alt: 'Image 2'
    },
    {
      id: 3,
      src: 'site_0008_0006-1000-750-20151105160115.jpg',
      alt: 'Image 3'
    },
    {
      id: 4,
      src: 'site_0008_0008-1000-660-20250109104838.jpg',
      alt: 'Image 4'
    },
    {
      id: 5,
      src: 'site_0008_0011-1000-669-20250109104840.jpg',
      alt: 'Image 5'
    },
    {
      id: 6,
      src: 'site_0008_0001-1200-630-20160808152501.jpg',
      alt: 'Image 6'
    }
  ];

  getImages(): Image[] {
    return this.images;
  }

  getImageById(id: number): Image | undefined {
    return this.images.find(img => img.id === id);
  }

  addImage(image: Image): void {
    this.images.push(image);
  }

  deleteFirstImage(): void {
    this.images.shift();
  }
}
