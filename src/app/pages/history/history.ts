import { Component, OnInit, ChangeDetectorRef } from '@angular/core'; // 1. Buraya ChangeDetectorRef eklendi
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ApiService } from '../../services/api';

@Component({
  selector: 'app-history',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './history.html',
})
export class HistoryComponent implements OnInit {
  historyList: any[] = [];

  // 2. Constructor içine cdr eklendi
  constructor(
    private router: Router,
    private apiService: ApiService,
    private cdr: ChangeDetectorRef,
  ) {}

  ngOnInit() {
    this.loadData();
  }

  loadData() {
    this.apiService.getHistory().subscribe({
      next: (res: any) => {
        console.log('NET VERİ:', res);
        if (Array.isArray(res)) {
          this.historyList = res;

          // 3. Angular'a "Veri geldi, ekranı hemen güncelle!" emrini veriyoruz
          this.cdr.detectChanges();
        } else {
          this.historyList = [];
        }
      },
      error: (err) => {
        console.error('Hata:', err);
      },
    });
  }

  viewDetails(item: any) {
    this.router.navigate(['/result'], { state: { data: item } });
  }

  deleteItem(id: number) {
    if (confirm('Silmek istediğinize emin misiniz?')) {
      this.apiService.deleteHistory(id).subscribe({
        next: () => {
          this.loadData();
        },
        error: (err) => {
          console.error('Silinemedi:', err);
        },
      });
    }
  }

  deleteAllHistory() {
    if (
      confirm('DİKKAT: Veritabanındaki TÜM analiz geçmişi kalıcı olarak silinecek. Emin misin?')
    ) {
      this.apiService.deleteAllHistory().subscribe({
        next: () => {
          this.historyList = [];
        },
        error: (err) => {
          console.error('Toplu silme hatası detayı:', err); // F12 konsolunda tam hatayı burada göreceksin
          alert('Silme işlemi başarısız oldu! Konsolu kontrol et.');
        },
      });
    }
  }

  goBack() {
    this.router.navigate(['/']);
  }
}
