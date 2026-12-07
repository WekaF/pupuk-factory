# Tasks: PPK-1 · Nama petani wajib diisi

- [x] 1. Test backend dulu
  - [x] 1.1 Tambah kasus di `TestBuatRekomendasiDitolak` (`api-go/handler_test.go`): tanpa field `nama_petani`, `""`, `"   "` → 400 + `{"error":"Nama petani wajib diisi"}`.
  - [x] 1.2 Jalankan `cd api-go && go test ./...` → **harus GAGAL** (bukti test menguji perilaku baru, bukan kebetulan lulus).
- [x] 2. Perbaikan backend
  - [x] 2.1 Di `buatRekomendasi` (`api-go/handler.go`), setelah decode JSON: tolak nama kosong/spasi dengan `writeError(w, http.StatusBadRequest, "Nama petani wajib diisi")`.
  - [x] 2.2 Jalankan `cd api-go && gofmt -l . && go vet ./... && go test ./...` → semua lulus, termasuk `TestBuatRekomendasi` (nama "Pak Tani" → 201).
- [x] 3. Test frontend dulu
  - [x] 3.1 Tambah test di `web-react/src/lib/validasi.test.mjs`: `nama_petani` tidak ada, `""`, `"   "` → `"Nama petani wajib diisi"`.
  - [x] 3.2 Jalankan `cd web-react && npm test` → **harus GAGAL**.
- [x] 4. Perbaikan frontend
  - [x] 4.1 Di `validasiForm` (`web-react/src/lib/validasi.mjs`), periksa `nama_petani` lebih dulu sebelum komoditas.
  - [x] 4.2 Jalankan `cd web-react && npm test && npm run lint` → semua lulus.
- [x] 5. Verifikasi akhir
  - [x] 5.1 Jalankan semua perintah wajib di `AGENTS.md` (bagian Build & test): `go test ./...`, `gofmt -l .`, `go vet ./...` di `api-go`; `npm test`, `npm run lint`, `npm run build` di `web-react`.
  - [x] 5.2 `git status` — pastikan hanya 4 file berubah (`handler.go`, `handler_test.go`, `validasi.mjs`, `validasi.test.mjs`).
