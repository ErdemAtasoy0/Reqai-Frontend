import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app'; // "App" yazan yeri "AppComponent" yaptık

bootstrapApplication(AppComponent, appConfig) // Buradaki "App" yazısını da "AppComponent" yaptık
  .catch((err) => console.error(err));
