import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';

@Component({
  selector: 'app-directory-component',
  imports: [CommonModule, RouterLink],
  templateUrl: './directory-component.html',
  styleUrl: './directory-component.css',
})
export class DirectoryComponent {
  activeTab: string = 'directory';

  constructor(private route: ActivatedRoute) {}

  ngOnInit() {
    this.route.queryParams.subscribe((params) => {
      this.activeTab = params['type'] || 'directory';
    });
  }

  directoryData = [
    {
      name: 'B.D.O., Bisfi',
      department: 'Block Development Officers',
      phone: '9031071613',
      email: 'bdo[dot]bis-mb-bih[at]nic[dot]in',
    },

    {
      name: 'BEO Bisfi',
      department: 'Block Education Officers',
      phone: '9934274718',
      email: 'N/A',
    },

    {
      name: 'C.O, Bisfi',
      department: 'Circle Level Officers',
      phone: '9031671534',
      email: 'cobisfi1[at]gmail[dot]com',
    },

    {
      name: 'SHO, Patauna',
      department: 'Police Station',
      phone: '9031827536',
      email: 'shopatauna[dot]md[at]bihar[dot]gov[dot]in',
    },

    {
      name: 'Shahnaj Begam',
      department: 'Persent Mukhiya',
      phone: ' 9170466331',
      email: 'N/A',
    },
  ];

  helplineData = [
    {
      service: 'JIGYASA (General Information)',
      contact: '0612-2233333',
    },
    {
      service: 'KRISHI (Healthcare)',
      contact: '0612-2200814',
    },
    {
      service: 'KRISHI (Farmer Call Centre)',
      contact: '1551 / 18001801551',
    },
    {
      service: 'Bihar Krishak Aayog',
      contact: '0612-6452289 / 2232062',
    },
    {
      service: 'Chief Electoral Officer',
      contact: '0612-2215106',
    },
    {
      service: 'Chief Minister Public Grievance Office',
      contact: '0612-2205800',
    },
    {
      service: 'Vigilance',
      contact: '1800110180',
    },
    {
      service: 'Child Helpline Centre',
      contact: '1098',
    },
    {
      service: 'Health Department',
      contact: '1911 / 102',
    },
    {
      service: 'Mahadalit Commission Patna',
      contact: '0612-2521111',
    },
    {
      service: 'MNREGA e-Shakti',
      contact: '18003452245',
    },
    {
      service: 'Road Construction Department',
      contact: '18003456161',
    },
    {
      service: 'Right to Information',
      contact: '155311 / 18003456777',
    },
    {
      service: 'Rural Development',
      contact: '0612-2210000',
    },
    {
      service: 'Women Helpline Centre',
      contact: '18003456247 / 0612-2320047 / 2214318',
    },
    {
      service: 'Scheduled Caste & Scheduled Tribe Welfare',
      contact: '18003456345',
    },
  ];
}
