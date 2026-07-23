import { Component } from '@angular/core';
import { RouterModule } from '@angular/router'; // Yönlendirme motorunu ekledik

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterModule], // router-outlet'i tanıması için buraya ekledik
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class AppComponent {
  // Projenin ana kapısı artık burası.
  // İşlem mantıklarını (ts kodlarını) ilgili sayfalara (home ve result) böleceğiz.
}
