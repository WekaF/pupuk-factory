# Structure (repo map)

```
api-go/
  main.go            → entry point, port dari env PORT (bawaan 8080)
  handler.go         → NewRouter (semua endpoint), buatRekomendasi, hitungRingkasan, middleware withRecover/withCORS
  dosis.go           → tabel dosis dasar + faktor hara, hitungDosis, hitungKarung, jumlahKarung
  store.go           → tipe Rekomendasi + Store (penyimpanan di memori)
  handler_test.go, dosis_test.go → test
  sentry_enabled.go / sentry_disabled.go → integrasi Sentry (build tag "sentry")
web-react/
  src/App.jsx        → form + riwayat (UI tipis, tidak ada logika)
  src/lib/validasi.mjs (+ .test.mjs) → validasi form
  src/lib/angka.mjs (+ .test.mjs)    → baca angka dari input form
docs/adr/            → keputusan arsitektur
.github/             → CI (ci.yml), template PR
```

Peta jenis tiket → file (pengetahuan; aturannya di `AGENTS.md`, alasannya di ADR 0002):
- Validasi input form (`POST /rekomendasi`) → `api-go/handler.go` + `api-go/handler_test.go` **dan** `web-react/src/lib/validasi.mjs` + `web-react/src/lib/validasi.test.mjs`.
