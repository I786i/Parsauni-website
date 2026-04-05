import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-gallery-component',
  imports: [CommonModule, RouterLink],
  templateUrl: './gallery-component.html',
  styleUrl: './gallery-component.css',
})
export class GalleryComponent {
  galleries = [
    { name: 'Bari Masjid', tola: 'Purav Mohalla', image: 'bari-masjid.jpeg' },
    { name: 'Markaj Masjid', tola: 'Laheriya Chok', image: 'masjid-1.jpg' },
    { name: 'Abu Bakar Masjid', tola: 'Pashchim Mohalla', image: 'abubakar-masjid.jpeg' },
    { name: 'Eidgah Masjid', tola: 'Dakshin Mohalla', image: 'edigah-masjid.jpeg' },
    { name: 'N/A', tola: 'N/A', image: 'N/A' },
    { name: 'N/A', tola: 'N/A', image: 'N/A' },
    { name: 'N/A', tola: 'N/A', image: 'N/A' },
    { name: 'N/A', tola: 'N/A', image: 'N/A' },
  ];
}
