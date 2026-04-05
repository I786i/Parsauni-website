import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home-component',
  imports: [CommonModule],
  templateUrl: './home-component.html',
  styleUrl: './home-component.css',
})
export class HomeComponent {
  constructor(private router: Router) {}

  goTo(type: string) {
    this.router.navigate(['/directory'], {
      queryParams: { type: type },
    });
  }
  testimonials = [
    {
      name: 'CHANDRA KALA DEVI',
      ward: 'Ward No.-1',
      gender: 'Female',
      edu: 'Illiterate',
      cat: 'SC',
    },
    {
      name: 'NUJHAT PARWEEN',
      ward: 'Ward No.-2',
      gender: 'Female',
      edu: 'Illiterate',
      cat: 'GEN',
    },
    {
      name: 'Najreen',
      ward: 'Ward No.-3',
      gender: 'Female',
      edu: 'Illiterate',
      cat: 'General',
    },
    {
      name: 'NAUSAVA NASREEN',
      ward: 'Ward No.-4',
      gender: 'Female',
      edu: 'Illiterate',
      cat: 'General',
    },
    {
      name: 'JANNAT KHATUN',
      ward: 'Ward No.-5',
      gender: 'Female',
      edu: 'Literate',
      cat: 'General',
    },
    {
      name: 'MOHAMMAD MANJAR',
      ward: 'Ward No.-6',
      gender: 'Female',
      edu: 'BelowPrimary',
      cat: 'General',
    },
    {
      name: 'MOHAMMAD KASAR ALI',
      ward: 'Ward No.-7',
      gender: 'Male',
      edu: 'BelowPrimary',
      cat: 'General',
    },
    {
      name: 'SAUD NADAF',
      ward: 'Ward No.-8',
      gender: 'Male',
      edu: 'Literate',
      cat: 'OBC',
    },
    {
      name: 'ALLAUDDIN SAH',
      ward: 'Ward No.-9',
      gender: 'Male',
      edu: 'Literate',
      cat: 'OBC',
    },
    {
      name: 'SAMMI HAIDAR',
      ward: 'Ward No.-10',
      gender: 'Male',
      edu: 'Literate',
      cat: 'OBC',
    },
    {
      name: 'JYOTI DEVI',
      ward: 'Ward No.-11',
      gender: 'Female',
      edu: 'Illiterate',
      cat: 'OBC',
    },
    {
      name: 'GHANSHYAM KUMAR MAHTO',
      ward: 'Ward No.-12',
      gender: 'Male',
      edu: 'Illiterate',
      cat: 'OBC',
    },
    {
      name: 'KHADIZA KHATUN',
      ward: 'Ward No.-13',
      gender: 'Female',
      edu: 'Illiterate',
      cat: 'OBC',
    },
    {
      name: 'VASIRUL',
      ward: 'Ward No.-14',
      gender: 'Male',
      edu: 'Illiterate',
      cat: 'OBC',
    },
  ];

  groupedTestimonials: any = [];

  ngOnInit() {
    this.createSlidingGroups();
  }

  createSlidingGroups() {
    const visibleCards = 6; // show 6 at a time

    for (let i = 0; i < this.testimonials.length; i++) {
      const group: any[] = [];

      for (let j = 0; j < visibleCards; j++) {
        group.push(this.testimonials[(i + j) % this.testimonials.length]);
      }

      this.groupedTestimonials.push(group);
    }
  }
}
