# Design: PPK-1 · Nama petani wajib diisi

## Ringkasan
Tambah satu pemeriksaan di awal `buatRekomendasi` (backend, sumber kebenaran — ADR 0002) dan di awal `validasiForm` (frontend, **wajib** untuk form, bukan opsional — Requirement 3, AGENTS.md). Pesan error **sama persis** di kedua tempat: `Nama petani wajib diisi`.

## File yang diubah
| File | Perubahan |
|---|---|
| `api-go/handler.go` | Di `buatRekomendasi`, setelah decode JSON dan sebelum `hitungDosis`: bila `strings.TrimSpace(in.NamaPetani) == ""` → `writeError(w, http.StatusBadRequest, "Nama petani wajib diisi")`, lalu `return`. |
| `api-go/handler_test.go` | Tambah kasus di `TestBuatRekomendasiDitolak` (table-driven): tanpa field `nama_petani`, `""`, `"   "` → 400 + pesan di atas. Kasus `"Pak Tani"` (Requirement 2, 201) sudah ada di `TestBuatRekomendasi`, tetap lulus. |
| `web-react/src/lib/validasi.mjs` | Tambah parameter `nama_petani` di `validasiForm`; pemeriksaan **pertama** sebelum cek komoditas: kosong/spasi → `"Nama petani wajib diisi"`. |
| `web-react/src/lib/validasi.test.mjs` | Test baru: `nama_petani` kosong, hanya spasi, dan tidak ada → ditolak dengan pesan yang sama. |

## Urutan validasi backend
JSON valid → **nama petani** → komoditas → hara (di `hitungDosis`). Nama dicek paling dulu: paling murah dihitung, dan pesan errornya paling jelas buat pengguna dibanding gagal di validasi lain.

## Keputusan
- Tidak membuat fungsi validasi baru di Go: satu kondisi `strings.TrimSpace` cukup, sesuai lingkup tiket.
- **Nama petani tidak ditulis ke log** — data pribadi (steering `product.md`). `withRecover` sudah hanya mencatat pesan panic, bukan body request; guard baru ini tidak menambah log apa pun.

## Strategi test
Test ditulis **dulu**, dijalankan, dan harus **GAGAL** sebelum perbaikan (status 201 tersimpan tanpa nama, bukan 400 yang diharapkan). Setelah perbaikan, test baru lulus dan semua test lama (termasuk kasus nama terisi) tetap lulus.
