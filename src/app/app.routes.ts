import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home';
import { ResultComponent } from './pages/result/result';
import { HistoryComponent } from './pages/history/history'; // Yeni sayfamızı içeri aktardık

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'result', component: ResultComponent },
  { path: 'history', component: HistoryComponent }, // Yeni adresi ekledik
];
