# ADR 0001: Monorepo untuk api-go dan web-react

**Status:** Diterima
**Tanggal:** 2026-12-07

## Konteks
Repo ini berisi `api-go/` (backend) dan `web-react/` (frontend) dalam satu repo git, dengan satu `AGENTS.md` di root yang mengatur aturan kerja kedua stack. Template PR (`.github/pull_request_template.md`) mencantumkan cara uji untuk kedua folder dalam satu PR yang sama (`cd api-go && go test ./...` dan `cd web-react && npm test`).

## Keputusan
`api-go` dan `web-react` disimpan dalam satu repo, dengan satu `AGENTS.md` di root sebagai sumber aturan bersama, bukan dipisah jadi dua repo.

## Konsekuensi
✅ Satu PR bisa mengubah backend dan frontend sekaligus — perlu, karena AGENTS.md mewajibkan pesan error identik di kedua sisi.
✅ Satu `AGENTS.md` jadi satu sumber aturan kerja/larangan/konvensi untuk kedua stack, tidak dobel dan tidak bisa saling beda.
⚠️ CI (`ci.yml`) harus menjalankan job terpisah per stack (`go`, `web`, `sast-go`) dengan `working-directory` masing-masing dalam satu pipeline.
⚠️ Kontributor yang hanya kerja di satu sisi tetap clone seluruh repo, termasuk kode stack yang tidak disentuh.

## Alternatif yang ditolak
Dua repo terpisah (`api-go` dan `web-react` masing-masing repo sendiri) — ditolak karena perlu dua `AGENTS.md` dan mekanisme tambahan untuk menjaga pesan error tetap sama di dua repo berbeda.
