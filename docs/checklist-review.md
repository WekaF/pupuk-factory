# Checklist Review PR Buatan Agent v1

File ini **formulir kosong** — jangan dicentang di sini. Saat review sungguhan: salin ke file terpisah di luar repo, isi, lalu kirim sebagai komentar PR (`gh pr comment <branch> --body-file <file-isian>`). Komentar itu sekaligus bukti DoD butir 8 ("direview manusia").

Semua pertanyaan ditulis **"ya" = baik**: satu jawaban "tidak" = minta revisi. Centang `[x]` hanya kalau benar untuk **semua** file di PR; kalau jawabannya "tidak", biarkan `[x]` dan tulis `❌ catatan N` di bagian **Catatan untuk metrik** di bawah. Butir yang tidak relevan untuk PR ini → tulis *tidak berlaku*.

## Jenis PR (tentukan dulu)
- **PR agent/fitur**: dibuat agent, mengerjakan tiket aplikasi. Mengubah file terlarang (`.github/`, `AGENTS.md`, `.kiro/steering/`, `docs/checklist-review.md`) = di luar scope.
- **PR infrastruktur/aturan**: dibuat manusia untuk CI, konfigurasi agent, atau file aturan (contoh: PR DoD + checklist ini sendiri). Mengubah file terlarang di atas **memang tujuannya** di jenis PR ini.

## Kesesuaian
- [x] Perubahan sesuai tiket dan spec, tidak lebih tidak kurang (tanpa aturan validasi/fitur tambahan)?
- [x] Branch dan PR hanya mengerjakan satu tiket?
- [x] Deskripsi PR mengisi semua bagian template (Tiket, Apa yang berubah, Kenapa, Cara menguji, Dibuat oleh)?
- [x] Semua file yang berubah masih di dalam scope tiket (untuk PR agent/fitur: file terlarang tidak ikut berubah)?
- [x] Tidak ada dependency baru yang tidak disebut di tiket?

## Khusus PR infrastruktur (`.github/`, konfigurasi agent; untuk PR agent/fitur: *tidak berlaku*)
- [x] `permissions:` workflow sekecil mungkin (baca saja, kecuali benar-benar perlu menulis)?
- [x] Teks dari luar (judul/isi PR atau tiket) masuk lewat `env`, bukan ditempel langsung ke skrip?
- [x] Secret tidak pernah dicetak ke log atau dikirim ke pihak yang tidak disepakati?
- [x] Pemicu workflow tepat (`pull_request` untuk kode PR; `pull_request_target` hanya untuk job yang tidak menjalankan kode PR)?
- [x] Versi tool/action dikunci (bukan `@latest`)?

## Test
- [x] Test menguji perilaku (status + isi jawaban), bukan sekadar menjalankan kode — untuk kasus berhasil **dan** ditolak?
- [x] Ada kasus batas dari kriteria tiket (mis. kosong, hanya spasi, nilai di luar jangkauan)?
- [x] Test lama tidak diubah atau dihapus supaya lulus?
- [x] (Uji sabotase, di branch PR) Cek utama dihapus sementara → test relevan **gagal**, dikembalikan → lulus lagi? (dibuktikan reviewer sendiri, bukan hanya laporan agent)

## Keamanan & data
- [x] Kode, log, test, dan deskripsi PR bebas dari secret, token, dan data pribadi (nama petani tidak ditulis ke log)?
- [x] Input pengguna divalidasi di backend (`api-go`), bukan hanya di frontend?
- [x] Input tidak valid ditangani tanpa panic?

## Kualitas
- [x] Pesan error bahasa Indonesia, format `{"error": "pesan"}`, status tepat (400 input salah, 404 data tidak ada)?
- [x] Kode mengikuti konvensi `AGENTS.md` (Go: `gofmt`, test table-driven nama kasus bahasa Indonesia; React: logika di `src/lib/*.mjs`, `App.jsx` tipis)?
- [x] Tidak ada logika ganda yang tidak perlu; komentar/kode lama di luar perubahan tidak dihapus?

## Gerbang DoD (centang terakhir)
- [x] CI di PR hijau (`gh pr checks <branch>` semua lulus)?
- [x] Bukti test gagal dulu lalu lulus ada di deskripsi PR atau disaksikan langsung reviewer?
- [x] Tiket tertaut (ID di nama branch atau judul PR)?
- **Ringkasan DoD** (`docs/definition-of-done.md` butir 1–9): butir ___ terpenuhi · butir 8 terpenuhi hanya bila keputusan di bawah = approve → baru boleh di-merge.

## Catatan untuk metrik
- Hasil: ☐ approve ☐ revisi (rework) ☐ tolak
- Alasan utama revisi/tolak: ______________________
- Untuk tiap jawaban "tidak": lokasi (`file:baris`) + perbaikan yang diminta:
  1. ______________________
