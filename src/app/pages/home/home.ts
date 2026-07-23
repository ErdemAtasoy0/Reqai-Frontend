import { Component, ChangeDetectorRef, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ApiService } from '../../services/api';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class HomeComponent implements OnInit {
  rawText: string = '';
  isLoading: boolean = false;
  selectedFile: File | null = null;
  recentHistory: any[] = []; // Son 2 kaydı tutacak dizimiz

  constructor(
    private apiService: ApiService,
    private cdr: ChangeDetectorRef,
    private router: Router,
  ) {}

  // Sayfa açıldığında geçmişi yükle
  ngOnInit() {
    this.loadRecentHistory();
  }

  // Veritabanından veriyi çekip son 2'sini alıyoruz
  loadRecentHistory() {
    this.apiService.getHistory().subscribe({
      next: (res: any) => {
        if (Array.isArray(res) && res.length > 0) {
          // Listeyi ters çevirip (en yeniler) ilk 2 elemanı alıyoruz
          this.recentHistory = [...res].reverse().slice(0, 2);
        } else {
          this.recentHistory = [];
        }
        this.cdr.detectChanges(); // Ekranı güncelle
      },
      error: (err) => {
        console.error('Geçmiş çekilemedi:', err);
      },
    });
  }

  onAnalyze() {
    if (!this.rawText.trim()) return;
    this.isLoading = true;

    this.apiService.analyzeText(this.rawText).subscribe({
      next: (response) => {
        this.isLoading = false;
        this.router.navigate(['/result'], { state: { data: response } });
      },
      error: (err) => {
        console.error('Bağlantı hatası:', err);
        this.isLoading = false;
        this.cdr.detectChanges();
      },
    });
  }

  onFileSelected(event: any) {
    const file: File = event.target.files[0];
    if (file) {
      this.selectedFile = file;
    }
  }

  onFileUpload() {
    if (!this.selectedFile) return;
    this.isLoading = true;

    this.apiService.uploadFile(this.selectedFile).subscribe({
      next: (response) => {
        this.isLoading = false;
        this.selectedFile = null;
        this.router.navigate(['/result'], { state: { data: response } });
      },
      error: (err) => {
        console.error('Yükleme hatası:', err);
        this.isLoading = false;
        this.cdr.detectChanges();
      },
    });
  }

  // Gerçek veriyi detay sayfasına taşıyan fonksiyon
  viewDetails(item: any) {
    this.router.navigate(['/result'], { state: { data: item } });
  }

  goToAllHistory() {
    this.router.navigate(['/history']);
  }
}
