import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-result',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './result.html',
  styleUrl: './result.scss',
})
export class ResultComponent {
  result: any = null;

  constructor(private router: Router) {
    // Home sayfasından yönlendirilirken yollanan veriyi (data) havada yakalıyoruz
    const navigation = this.router.getCurrentNavigation();
    if (navigation?.extras.state?.['data']) {
      this.result = navigation.extras.state['data'];
    }
  }

  // Yeni bir analiz yapmak için Home sayfasına geri dönme fonksiyonu
  goBack() {
    this.router.navigate(['/']);
  }
}
