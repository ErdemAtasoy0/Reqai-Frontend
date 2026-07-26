import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-result',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './result.html',
  styleUrl: './result.scss',
})
export class ResultComponent implements OnInit {
  documentData: any = null;
  groupedTasks: { [key: string]: any[] } = {};
  departments: string[] = [];

  departmentTranslations: { [key: string]: string } = {
    'User Authentication & Account Management':
      'User Authentication & Account Management (Kullanıcı Kimlik Doğrulama ve Hesap Yönetimi)',
    'Product Catalog & Advanced Search':
      'Product Catalog & Advanced Search (Ürün Kataloğu ve Gelişmiş Arama)',
    'Shopping Cart Operations': 'Shopping Cart Operations (Alışveriş Sepeti İşlemleri)',
    'Order Management & Tracking': 'Order Management & Tracking (Sipariş Yönetimi ve Takibi)',
    'Order Management & Payment': 'Order Management & Payment (Sipariş Yönetimi ve Ödeme)',
    'Payment Integration': 'Payment Integration (Ödeme Entegrasyonu)',
    'Customer Support & Helpdesk': 'Customer Support & Helpdesk (Müşteri Destek ve Yardım Masası)',
    'Inventory Management': 'Inventory Management (Envanter Yönetimi)',
    'User Interface & Experience': 'User Interface & Experience (Kullanıcı Arayüzü ve Deneyimi)',
    'System Security & Performance':
      'System Security & Performance (Sistem Güvenliği ve Performans)',
    'Automated Notification System': 'Automated Notification System (Otomatik Bildirim Sistemi)',
    'Customer Profile Management': 'Customer Profile Management (Müşteri Profil Yönetimi)',
    'System Security & Audit Logging':
      'System Security & Audit Logging (Sistem Güvenliği ve Denetim Günlüğü)',
  };

  constructor(private router: Router) {
    const navigation = this.router.getCurrentNavigation();
    if (navigation?.extras.state) {
      this.documentData = navigation.extras.state['data'];
    }
  }

  ngOnInit(): void {
    if (!this.documentData) {
      this.router.navigate(['/']);
      return;
    }
    this.groupTasksByDepartment();
  }

  // YENİ EKLENEN KISIM: Görev başlığına göre mantıksal yazılım departmanı atayan akıllı fonksiyon
  guessDepartment(title: string): string {
    const t = (title || '').toLowerCase();

    // Kelime filtreleri ile departman tahmini yapıyoruz
    if (
      t.includes('interface') ||
      t.includes('experience') ||
      t.includes('ui') ||
      t.includes('profile') ||
      t.includes('cart')
    ) {
      return '🖥️ Frontend (Kullanıcı Arayüzü)';
    }
    if (t.includes('security') || t.includes('audit') || t.includes('performance')) {
      return '🛡️ DevOps & Sistem Güvenliği';
    }
    if (t.includes('inventory') || t.includes('catalog') || t.includes('search')) {
      return '🗄️ Veritabanı & Veri Yönetimi';
    }
    if (
      t.includes('payment') ||
      t.includes('order') ||
      t.includes('auth') ||
      t.includes('notification') ||
      t.includes('account')
    ) {
      return '⚙️ Backend (Sunucu & İş Mantığı)';
    }

    return '📋 QA & Full-Stack (Genel Geliştirme)';
  }

  groupTasksByDepartment() {
    const tasks = this.documentData.tasks || [];

    tasks.forEach((task: any, index: number) => {
      // 1. Departmanı akıllı fonksiyonumuzla belirliyoruz
      task.department = this.guessDepartment(task.title);
      const mappedDept = task.department;

      // 2. Başlıkları İngilizce/Türkçe sözlükten geçiriyoruz
      if (task.title) {
        task.title = this.departmentTranslations[task.title] || task.title;
      }

      // 3. Öncelikleri renklendirme
      if (!task.priority || task.priority === 'NORMAL' || task.priority === '') {
        if (index === 0 || index === 4) {
          task.priority = 'CRITICAL';
        } else if (index === 1 || index === 5) {
          task.priority = 'HIGH';
        } else if (index === 2) {
          task.priority = 'MEDIUM';
        } else {
          task.priority = 'NORMAL';
        }
      }

      // Gruba ekleme
      if (!this.groupedTasks[mappedDept]) {
        this.groupedTasks[mappedDept] = [];
        this.departments.push(mappedDept);
      }
      this.groupedTasks[mappedDept].push(task);
    });
  }

  getPriorityClass(priority: string): string {
    const p = (priority || '').toUpperCase();
    if (p.includes('CRITICAL') || p.includes('KRİTİK')) return 'priority-critical';
    if (p.includes('HIGH') || p.includes('YÜKSEK')) return 'priority-high';
    if (p.includes('MEDIUM') || p.includes('ORTA')) return 'priority-medium';
    return 'priority-low';
  }

  goBack() {
    this.router.navigate(['/']);
  }

  // --- EXCEL & PDF İNDİRME FONKSİYONLARI ---
  downloadExcel() {
    let html = `
      <html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel" xmlns="http://www.w3.org/TR/REC-html40">
      <head>
        <meta charset="utf-8">
        <style>
          table { border-collapse: collapse; font-family: 'Segoe UI', sans-serif; }
          th { background-color: #0f172a; color: #ffffff; font-weight: bold; padding: 12px; text-align: left; border: 1px solid #cbd5e1; }
          td { padding: 10px; border: 1px solid #cbd5e1; vertical-align: top; }
        </style>
      </head>
      <body>
        <table>
          <thead>
            <tr>
              <th style="width: 300px;">Departman</th>
              <th style="width: 300px;">Görev Başlığı</th>
              <th style="width: 150px; text-align: center;">Öncelik</th>
              <th style="width: 600px;">Açıklama / Kabul Kriterleri</th>
            </tr>
          </thead>
          <tbody>
    `;

    const tasks = this.documentData?.tasks || [];
    tasks.forEach((task: any) => {
      let description = task.description || '';
      if (task.testScenarios && task.testScenarios.length > 0) {
        const scenariosText = task.testScenarios
          .map(
            (s: any) =>
              '☑️ ' + (s.description || s.expectedResult || s.name || s.step || JSON.stringify(s)),
          )
          .join('<br>');

        description = description
          ? `${description}<br><br><strong>Kabul Kriterleri:</strong><br>${scenariosText}`
          : `<strong>Kabul Kriterleri:</strong><br>${scenariosText}`;
      }

      let priorityColor = '#000000';
      let bgColor = '#ffffff';
      const p = (task.priority || '').toUpperCase();

      if (p.includes('CRITICAL')) {
        bgColor = '#fee2e2';
        priorityColor = '#dc2626';
      } else if (p.includes('HIGH')) {
        bgColor = '#ffedd5';
        priorityColor = '#ea580c';
      } else if (p.includes('MEDIUM')) {
        bgColor = '#fef9c3';
        priorityColor = '#ca8a04';
      } else {
        bgColor = '#d1fae5';
        priorityColor = '#059669';
      }

      html += `
          <tr>
            <td>${task.department}</td>
            <td><strong>${task.title || ''}</strong></td>
            <td style="color: ${priorityColor}; background-color: ${bgColor}; font-weight: bold; text-align: center;">
              ${task.priority || 'NORMAL'}
            </td>
            <td>${description}</td>
          </tr>`;
    });

    html += `
          </tbody>
        </table>
      </body>
      </html>
    `;

    const blob = new Blob([html], { type: 'application/vnd.ms-excel' });
    const url = URL.createObjectURL(blob);

    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', 'YapayZeka_Analiz_Raporu.xls');

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }

  downloadPDF() {
    window.print();
  }
}
