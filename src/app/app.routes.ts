import { Routes } from '@angular/router';
import { HomeComponent } from '../components/home-component/home-component';
import { AboutComponent } from '../components/about-component/about-component';
import { BlogComponent } from '../components/blog-component/blog-component';
import { DirectoryComponent } from '../components/directory-component/directory-component';
import { GalleryComponent } from '../components/gallery-component/gallery-component';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: HomeComponent },
  { path: 'about', component: AboutComponent },
  { path: 'blog', component: BlogComponent },
  { path: 'directory', component: DirectoryComponent },
  { path: 'gallery', component: GalleryComponent },
];
