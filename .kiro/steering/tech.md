# Tech

- Backend: Go, hanya standard library (`net/http`, `encoding/json`). Tidak ada framework web.
- Frontend: React + Vite (JavaScript). Logika murni di `src/lib/*.mjs`, dites dengan `node --test`.
- Perintah wajib, aturan kerja, larangan: lihat `AGENTS.md`.

## Pola error handling
- Input pengguna salah → `writeError(w, http.StatusBadRequest, "pesan")`. Data tidak ditemukan → `http.StatusNotFound`. **Jangan panic** untuk input pengguna.
- Panic tak terduga ditangkap middleware `withRecover` (500); log hanya pesan panic, bukan data request.

## Test
- Go: table-driven (`handler_test.go`, `dosis_test.go`), nama kasus bahasa Indonesia, lewat `t.Run`.
- Setiap bug wajib punya test yang **gagal sebelum perbaikan** dan **lulus sesudahnya**, termasuk kasus berhasil (input benar tetap diterima).
