//HttpClient: Angular'ın kuryesidir. İstekleri paketler ve Java sunucumuza taşır.
//
// analyzeText: Senin tasarladığın arayüzdeki o büyük metin kutusuna yazılan yazıları alır,
// arka planda o sonsuz döngüsünü çözdüğümüz /analyze uç noktasına yollar.
//
// uploadFile: Seçilen .txt belgesini alır, tıpkı Swagger'daki o "Choose File" butonunun
// yaptığı gibi FormData formatına çevirip /upload uç noktasına iletir.

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ApiService {
  // Spring Boot backend'imizin adresi (Swagger'da test ettiğimiz o linkler)
  private baseUrl = 'http://localhost:8080/api/v1/requirements';

  // Angular'ın internete çıkış kuryesi olan HttpClient'i projemize dahil ediyoruz
  constructor(private http: HttpClient) {}

  // 1. Kapı: Sadece metin kutusuna yazılan yazıyı JSON olarak gönderen metod
  analyzeText(rawText: string): Observable<any> {
    return this.http.post(`${this.baseUrl}/analyze`, { rawText });
  }

  // 2. Kapı: Txt dosyasını "form verisi" olarak backend'e yükleyen metod
  uploadFile(file: File): Observable<any> {
    const formData = new FormData();
    formData.append('file', file);
    return this.http.post(`${this.baseUrl}/upload`, formData);
  }
  // Geçmiş analizleri Backend'den getiren fonksiyon
  getHistory(): Observable<any> {
    return this.http.get('http://localhost:8080/api/v1/requirements/history');
  }


  deleteAllHistory() {
    return this.http.delete(`${this.baseUrl}/history/all`);
  }

  // İstenmeyen geçmiş kaydını silen fonksiyon
  deleteHistory(id: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}/${id}`);
  }
}
