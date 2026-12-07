# ADR 0002: Validasi wajib di backend

**Status:** Diterima
**Tanggal:** 2026-12-07

## Konteks
`api-go/handler.go` sudah memvalidasi input (komoditas, hara, dll) lewat `writeError`, membalas `{"error": "pesan"}`. `web-react/src/lib/validasi.mjs` mengulang aturan yang sama di frontend, dengan komentar eksplisit "Backend (api-go) tetap sumber kebenaran". `App.jsx` menampilkan `data.error` dari backend apa adanya (`Gagal: ${data.error}`), tanpa mengubah teksnya.

## Keputusan
Setiap aturan validasi wajib ada di `api-go`. Validasi di form frontend boleh mengulang aturan yang sama demi pengalaman pengguna (sesuai AGENTS.md: frontend "hanya mengulang pesan yang sama untuk kenyamanan"), tapi frontend tidak boleh jadi satu-satunya tempat validasi. Pesan error `{"error": "..."}` dari backend ditampilkan apa adanya di frontend, tidak diparafrase.

## Konsekuensi
✅ Request yang tidak lewat form (curl, klien lain) tetap tervalidasi — backend tidak bisa dilewati.
⚠️ Aturan validasi harus dirawat di dua tempat (`handler.go`/`dosis.go` dan `validasi.mjs`); AGENTS.md melarang mengubah pesan di satu sisi tanpa menyamakan sisi lain.
⚠️ Teks pesan error jadi kontrak antar-stack — ubah pesan di backend berarti frontend ikut berubah di PR yang sama.

## Alternatif yang ditolak
Validasi hanya di frontend (`validasi.mjs`) tanpa pengecekan di `api-go` — ditolak karena endpoint `POST /rekomendasi` bisa dipanggil langsung tanpa lewat form, sehingga data tidak valid tetap bisa masuk ke `Store`.
