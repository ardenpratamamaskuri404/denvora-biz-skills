# Contoh Output: `pricing-strategy`

*Contoh kasus fiktif: Menghitung tarif per jam dan batas bawah proyek tetap untuk freelancer web developer di Indonesia.*

---

# Strategi & Perhitungan Tarif Mandiri

## 1. Ringkasan Input Pengguna & Placeholder
- **Kebutuhan hidup bulanan (take-home):** Rp 6.000.000
- **Biaya operasional usaha per bulan (internet, cloud tools, cadangan laptop):** Rp 1.500.000
- **Target tabungan / margin profit bulanan:** Rp 2.500.000
- **Cadangan pajak pilihan pengguna:** `[ISI: % pajak pilihan Anda, mis. sesuai ketentuan pajak usaha yang berlaku]`
- **Kapasitas kerja realistis:** 25 jam billable/minggu × 4 minggu efektif/bulan = **100 jam billable/bulan** (6 jam billable/hari)

## 2. Perhitungan Langkah demi Langkah
1. **Target Pendapatan Bersih Bulanan (Net Monthly Target):**  
   `Rp 6.000.000 + Rp 1.500.000 + Rp 2.500.000 = Rp 10.000.000 / bulan`
2. **Tarif Dasar Per Jam (Sebelum Cadangan Pajak):**  
   `Rp 10.000.000 / 100 jam billable = Rp 100.000 / jam`
3. **Tarif Break-Even (Hanya Menutup Biaya Hidup + Operasional):**  
   `(Rp 6.000.000 + Rp 1.500.000) / 100 jam = Rp 75.000 / jam`
4. **Tarif Harian (Day Rate, 6 jam billable/hari):**  
   `Rp 100.000 × 6 jam = Rp 600.000 / hari`

*Verifikasi Matematika:*  
`Rp 100.000 × 100 jam = Rp 10.000.000 (sesuai Net Monthly Target). Break-even: Rp 75.000 × 100 = Rp 7.500.000.`

## 3. Patokan Paket Proyek Tetap (Fixed-Project Floor Formula)
Jika mengerjakan proyek dengan estimasi **40 jam kerja**, cadangan risiko **15%**, dan biaya plugin pihak ketiga **Rp 500.000** (input pengguna):
- Biaya kerja dasar: `40 jam × Rp 100.000 = Rp 4.000.000`
- Cadangan risiko (15%): `0,15 × Rp 4.000.000 = Rp 600.000`
- Biaya langsung pihak ketiga: `Rp 500.000`
- **Batas Bawah Proyek:** `Rp 4.000.000 + Rp 600.000 + Rp 500.000 = Rp 5.100.000`

## 4. Guardrail Saat Klien Menawar
- Jangan menurunkan tarif per jam di bawah tarif break-even (`Rp 75.000/jam`) karena artinya Anda mensubsidi proyek klien dari tabungan pribadi.
- Jika anggaran klien lebih kecil dari batas bawah proyek, kurangi cakupan fitur (buat Fase 1 dan Fase 2) alih-alih memotong tarif sambil tetap mengerjakan seluruh fitur.

> **Catatan Penting:** Perhitungan tarif ini merupakan alat bantu perencanaan internal dan **bukan nasihat keuangan, akuntansi, atau perpajakan profesional**. Konsultasikan kewajiban pajak dan struktur biaya usaha Anda dengan akuntan atau konsultan pajak.

**Langkah Selanjutnya:** Isi persentase cadangan pajak sesuai kondisi usaha Anda jika diperlukan, lalu masukkan tarif per jam terpilih ke `quote-builder` saat menyusun penawaran resmi untuk klien.
