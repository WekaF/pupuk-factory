# Draft Model Biaya per PR

Status: **draft**. Angka dari `node hari3/hitung-biaya.mjs` (H3S2). n kecil → **cara menghitung**, bukan perkiraan biaya Pupuk.
Yang diisi: (1) tabel *Angka dari latihan* · (2) 3 baris di bawahnya · (3) *Yang belum terhitung* (tambah temuan sendiri, opsional) · (4) *Dua cara hemat*. Contoh terisi + cara menghitung: 🔑 `~/dokumen_peserta/kunci/H3S2/model-biaya.md`.

## Rumus
```
biaya panggilan  = masuk × harga input + cache baca × harga cache + keluar (termasuk berpikir) × harga output
biaya PR         = agent (semua run, termasuk yang gagal) + AI review (semua run, termasuk rerun)
cost per merged PR = Σ biaya PR (merged + ditutup) ÷ jumlah PR merged + triage per pesan
biaya bulanan    = cost per merged PR × PR agent per developer per bulan × jumlah developer
```

## Angka dari latihan (isi)
Salin bagian **"Tabel siap tempel"** dari keluaran `node hari3/hitung-biaya.mjs` (H3S2-3) → **timpa tabel kosong di bawah ini** (kolomnya sama persis).

| Komponen | Run | Token rata-rata | % berpikir | Biaya/run (USD) | Porsi dari biaya PR |
|---|---|---|---|---|---|
| triage | 3 | masuk 1.229, keluar 908 | 88% | $0.0007/pesan | 2% |
| agent | 3 | masuk 55.035 + cache 126.891, keluar 2.738 | 31% | $0.0103 | 91% |
| AI review | 10 | masuk 7.761, keluar 3.963 | 90% | $0.0035 | 7% |
| **Cost per merged PR** | | | | **$0.0340 ≈ Rp619** | 100% |

Harga dari `harga.csv` (sumber + tanggal): deepseek-v4.1-flash-1017 · 2026-11-24 · contoh trainer: halaman harga SumoPod (harga diskon)
Asumsi proyeksi: 8 PR agent/developer/bulan · kurs 18200
Proyeksi: 15 developer = $4,08 ≈ Rp74.299/bulan · 80 developer = $21,77 ≈ Rp396.262/bulan.

## Yang belum terhitung
- Run agent gagal tanpa PR (angka ada di komentar ⚠️ tiket Linear / Job summary) → tambahkan baris manual di `biaya-run.csv`.
- Kredit agent IDE (Kiro, Antigravity) Hari 1: satuan kredit, bukan token.
- Waktu manusia (review, melengkapi tiket): biasanya **lebih mahal** dari token.
- 5 run agent tanpa angka token (PR sebelum pencatat token H3-0.2 dipasang) → tidak masuk hitungan di atas.

## Dua cara hemat untuk repo ini (isi, dengan alasan dari angka)
Pilih komponen yang porsinya besar atau token/berpikirnya boros (lihat tabel di atas), lalu isi 5 kolom: cara · komponen · perkiraan hemat (pakai angka) · risiko ke mutu · cara membuktikan.

| Cara | Komponen | Perkiraan hemat | Risiko ke mutu | Cara membuktikan |
|---|---|---|---|---|
| 1. Cegah run gagal karena bentrok proses (branch sudah ada / dispatch ganda) | agent | run gagal H3-0.3 ($0.0118) = ±35% dari total biaya run saat ini, murni rework tanpa kode terpakai → bisa ke $0 | tidak ada (proses, bukan model) | hitung ulang COST PER MERGED PR minggu berikutnya; target 0 baris "gagal" di `biaya-run.csv` |
| 2. Uji `reasoning_effort` lebih rendah di AI review | AI review | porsi 7% dari cost per merged PR; 90% token-nya berpikir, 2 dari 10 run kena plafon `MAX_TOKENS`=16000 (kehabisan token sebelum selesai) → potensi hemat besar di komponen ini | tinggi: data trainer sendiri −53% token tapi putusan review berubah (H3S1-3) → **wajib bandingkan mutu dulu**, jangan ganti langsung | jalankan N PR yang sama dengan `reasoning_effort` default vs rendah, bandingkan temuan (jumlah + nyata/tidak), baru putuskan |

Pilihan yang dibahas di kelas: prompt caching (kolom cache baca) · context pruning (`MAX_DIFF_BYTES`, AGENTS.md ringkas) · batching (triage beberapa pesan sekaligus) · sub-agent (tugas kecil → model murah) · tiket lebih jelas (rework berkurang) · `reasoning_effort`.
