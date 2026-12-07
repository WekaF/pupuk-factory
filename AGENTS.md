# AGENTS.md — pupuk-factory

> Draf dibuat dengan membaca seluruh repo. Belum pernah ada `AGENTS.md`/`.kiro` sebelumnya di sini — ini draf pertama, sesuaikan kalau ada keputusan tim yang beda.

## Tentang proyek

Repo latihan pelatihan **"From Copilot to Software Factory"**: aplikasi rekomendasi dosis pupuk. Backend Go (stdlib saja) menghitung dosis Urea/SP-36/KCl + jumlah karung dari komoditas, luas lahan, dan hasil uji hara tanah; frontend React mengirim form dan menampilkan riwayat. **Angka dosis FIKTIF untuk latihan, bukan rekomendasi agronomi resmi.**

| Folder | Isi | Build/test |
|---|---|---|
| `pupuk-factory/api-go/` | API Go — endpoint, hitung dosis, penyimpanan di memori | `go test ./...` |
| `pupuk-factory/web-react/` | Frontend React (Vite) — form + riwayat | `npm test` |
| `pupuk-factory/.github/` | CI (`ci.yml`), template PR | — |

**Catatan struktur (ditemukan saat baca repo, bukan desain):** root git repo ini (`E:\dokumen_peserta\pupuk-factory`, tempat `AGENTS.md` ini berada) berisi satu subfolder bernama **`pupuk-factory/`** yang isinya baru `api-go/`, `web-react/`, `.github/`, `README.md`. Jadi semua path kerja nyata berawalan `pupuk-factory/...` dari root — bukan `api-go/` langsung. Semua perintah di bawah sudah memperhitungkan ini.

Detail per aplikasi (file, endpoint/fungsi, alur): `pupuk-factory/api-go/README.md`, `pupuk-factory/web-react/README.md`. Jangan duplikasi isi README itu di sini — rujuk saja.

## Build & test

**api-go** (Go ≥ 1.23, stdlib saja kecuali Sentry opsional di balik build tag):
```bash
cd pupuk-factory/api-go
go run .                     # http://localhost:8080
go test ./...                # semua test
gofmt -l . && go vet ./...   # wajib bersih, CI juga menjalankan ini
```

**web-react** (Node ≥ 22.12):
```bash
cd pupuk-factory/web-react
npm ci                        # sekali, pasang dependency
npm run dev                   # http://localhost:3000 (api-go harus jalan duluan)
npm test                      # node --test atas src/lib/*.test.mjs
npm run lint && npm run build # wajib bersih, CI juga menjalankan ini
```

CI (`pupuk-factory/.github/workflows/ci.yml`) jalan di tiap PR dan push ke `main`, 3 job: `go` (gofmt + vet + test), `web` (npm ci + lint + test + build), `sast-go` (gosec, versi dikunci `2.30.0` — temuan = job gagal, gate sungguhan, bukan contoh).

## Aturan kerja

- Satu tiket = satu branch = satu PR. Buka PR lewat template (`pupuk-factory/.github/pull_request_template.md`): isi `Tiket`, `Apa yang berubah`, `Kenapa` (kaitkan ke kriteria penerimaan tiket), `Cara menguji`, `Dibuat oleh`. Jangan biarkan placeholder `<!-- ... -->` tanpa isi.
- Jalankan perintah test+lint wajib di atas (keduanya, api-go dan web-react) sebelum commit/push — sama dengan yang CI jalankan, supaya gagal ketahuan di lokal dulu.
- Pesan error untuk pengguna selalu bahasa Indonesia, lewat `writeError` di backend (`{"error": "pesan"}`) dan dikembalikan apa adanya oleh frontend (`Gagal: ${data.error}`) — backend adalah **sumber kebenaran**, frontend hanya mengulang pesan yang sama untuk kenyamanan (lihat `web-react/src/lib/validasi.mjs` baris komentar pembuka).
- Template PR merujuk `docs/checklist-review.md` dan `docs/definition-of-done.md` — **belum ada di repo ini saat draf ini ditulis**. Kalau belum dibuat tim, jangan asal isi checklist reviewer di PR; tandai di deskripsi PR bahwa dokumen itu belum tersedia.
- Test baru menyertai kode baru di PR yang sama (lihat pola existing: tiap fungsi logika punya test table-driven/Indonesian case name di sampingnya).

## Larangan

- Jangan commit `.env`, secret, token, atau data pribadi (nama petani, dll) — ke kode, commit message, maupun log. `withRecover` di `handler.go` sengaja hanya mencatat pesan panic, bukan data request (cegah log injection / gosec G706) — jangan ubah itu jadi mencatat body request.
- Jangan tambah dependency baru tanpa alasan kuat. `api-go` sengaja stdlib-only (Sentry pun opsional di balik build tag `-tags sentry`, lihat `sentry_enabled.go`/`sentry_disabled.go`); `web-react` dependency-nya sengaja minim (React + Vite saja).
- Jangan taruh logika yang perlu dites (validasi, parsing, hitung-hitungan) di `App.jsx` — taruh di `src/lib/*.mjs` supaya bisa dites tanpa browser lewat `node --test`.
- Jangan ubah pesan error di satu sisi (backend/frontend) tanpa menyamakan di sisi lain — keduanya harus identik persis (string sama, bukan cuma makna sama).
- Jangan hapus atau ubah test lama demi menambah fitur baru; tambah test baru di sampingnya. Kalau test lama memang salah, jelaskan kenapa di PR.
- Jangan edit `web-react/package-lock.json` manual — biarkan `npm install`/`npm ci` yang generate ulang.
- Jangan commit file hasil build (`api-go/api-go`, `web-react/dist/`, `node_modules/`) — sudah di `.gitignore`, jangan dipaksa `git add -f`.
- Jangan nyalakan `-tags sentry` di `go run`/`go build` kecuali `SENTRY_DSN` memang disediakan untuk environment itu.

## Konvensi kode

**Go (`api-go/`):**
- Format `gofmt`, lolos `go vet`, tanpa dependency eksternal (kecuali Sentry opsional).
- Handler HTTP tipis: validasi input → panggil fungsi hitung murni (`dosis.go`) → `writeJSON`/`writeError`. Status code pakai konstanta `http.StatusXxx`.
- Test table-driven: slice struct bernama `kasus`, tiap kasus punya field `nama` (Indonesia, deskriptif) dan dijalankan lewat `t.Run(k.nama, ...)`. Request HTTP palsu lewat helper `kirim()` di `handler_test.go`, bukan `http.Client` sungguhan.
- Komentar fungsi/tipe pendek, bahasa Indonesia, jelaskan kenapa bukan apa (lihat komentar di `withRecover`, `withCORS`, `jumlahKarung`).

**JavaScript/React (`web-react/`):**
- Tidak ada TypeScript, ESLint, atau Prettier terpasang — `npm run lint` saat ini hanya `node --check` (cek syntax) atas file di `src/lib/`. Jangan asumsikan aturan linting di luar itu tanpa menambah tooling (dan kalau ditambah, update bagian ini).
- File logika (`src/lib/*.mjs`) adalah fungsi murni, diuji dengan `node:test` + `node:assert/strict`, tanpa framework test tambahan.
- Komponen (`App.jsx`) hanya orkestrasi: pegang state, panggil `validasiForm()`/`bacaAngka()` dari `src/lib/`, panggil `fetch` ke API. Logika pindah ke `src/lib/` begitu butuh dites.
- Konfigurasi runtime lewat env Vite (`VITE_API_URL`, bawaan `http://localhost:8080`), bukan hardcode URL.
