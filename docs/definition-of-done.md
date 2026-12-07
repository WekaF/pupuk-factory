# Definition of Done (DoD) v1 — PR buatan agent

PR dianggap **selesai (boleh di-merge)** kalau SEMUA butir terpenuhi. Butir yang tidak berlaku untuk tiket ini → tulis *tidak berlaku*, bukan dihapus.

1. [ ] Semua kriteria penerimaan di tiket terpenuhi, dicek satu per satu.
2. [ ] CI di PR hijau: build, lint, dan semua test lulus.
3. [ ] Ada test baru untuk perilaku baru; untuk bug, ada test yang **gagal dulu** sebelum perbaikan, lalu lulus sesudahnya.
4. [ ] Tidak ada test lama yang diubah atau dihapus tanpa alasan tertulis di PR.
5. [ ] Tidak ada perubahan di luar lingkup tiket.
6. [ ] Tidak ada secret, token, atau data pribadi di kode, log, test, maupun deskripsi PR.
7. [ ] Deskripsi PR lengkap: Tiket, Apa yang berubah, Kenapa, Cara menguji, Dibuat oleh.
8. [ ] Direview dan di-approve minimal satu manusia memakai `docs/checklist-review.md`.
9. [ ] Tiket tertaut (ID tiket ada di nama branch atau judul PR).

Cara mengecek butir-butir ini tidak disalin ulang: butir 2, 3, 9 ada di bagian **Gerbang DoD** pada `docs/checklist-review.md`; butir lain tersebar di kelompok checklist lainnya. Komentar review di PR = bukti butir 8.
