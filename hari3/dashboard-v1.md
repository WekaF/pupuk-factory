# Dashboard metrik v1 (draft)

Dibuat 2026-12-09 dari `hari3/pr.json` (25 PR). Ulangi: `node hari3/metrik.mjs hari3/pr.json > hari3/dashboard-v1.md`.

> **⚠️ n kecil:** angka ini menunjukkan **cara mengukur**, belum membuktikan 2–3x. Lead time ikut menghitung jam tunggu manusia (istirahat, malam).

| Metrik | agent CI | tiket lain (manusia / IDE / kunci) |
|---|---|---|
| Jumlah PR | 5 | 2 |
| Merged / ditutup / terbuka | 3 / 2 / 0 | 2 / 0 / 0 |
| Accept rate (merged ÷ selesai) | 60% (3/5) | 100% (2/2) |
| Rework rate (commit setelah review manusia) | 0% (0/5) | 0% (0/2) |
| Median lead time PR (dibuka → merge) | 13 mnt | 3 mnt |
| Cost per merged PR (agent + AI review + triage) | $0.0223 (n=1) | tidak terukur (kredit IDE) |

PR tidak dihitung di tabel: **uji** 7 · **infra** 11 (patch, konfigurasi, dokumen).

## Biaya per komponen

| Komponen | Run | Token masuk | Cache baca | Token keluar (berpikir) | Biaya USD |
|---|---|---|---|---|---|
| ai-review | 11 | 80007 | 0 | 42465 (90%) | 0.0375 |
| agent | 2 | 103889 | 231040 | 4658 (23%) | 0.0191 |
| triage | 3 | 3687 | 0 | 2724 (88%) | 0.0022 |

## DORA (belum bisa dihitung di latihan)

| Metrik | Data yang dibutuhkan | Sumber di Pupuk |
|---|---|---|
| Frekuensi deploy | catatan deploy per hari/minggu | pipeline deploy |
| Lead time perubahan | commit → berjalan di produksi | git + deploy |
| Change failure rate | deploy yang memicu error/rollback | deploy + Sentry |
| Waktu pemulihan (MTTR) | error pertama → Resolved | Sentry (contoh manual di bawah) |

## Catatan manual (isi sendiri)

- Lead time tiket (Linear: dibuat → Done) untuk PPK-10 (H3-0.3, UTC): dibuat 02:25:55 → Done ±03:34:25 = **±68 menit**. Tiket Hari 2 pembanding: *belum diisi (opsional, di kantor)*.
- MTTR 1 issue Sentry: *belum diisi (opsional, di kantor — perlu buka Sentry Activity manual)*. Perkiraan dari potongan yang sudah ada: gerbang manusia 02:27→03:03 (bot baru proses stack trace lengkap, ±36 mnt, termasuk 1× siklus retry gagal) · agent (run sukses) 03:30→03:33 (±3 mnt) · review+merge 03:33→03:34 (±1 mnt) · **lain-lain terbesar**: run gagal + reset label manual 03:03→03:30 (±27 mnt, rework proses). Potongan terbesar = gerbang/rework proses, bukan agent.
- Membaca angka (2–3 kalimat):
  1. **Agent CI vs tiket lain, lead time:** tiket lain lebih pendek (median 3 mnt vs 13 mnt) — kebalikan dari ekspektasi "agent lebih cepat". Sebabnya: "tiket lain" di sini kebanyakan PR kunci/infra yang langsung merge begitu CI hijau tanpa drama review, sedangkan PR agent ikut menunggu AI review + manusia baca diff (jam tunggu manusia ikut terhitung). n kecil (2 vs 5), jangan disimpulkan "agent lebih lambat" secara umum.
  2. **Rework:** metrik otomatis bilang 0% (0/5) — tapi itu cuma hitung "commit tambahan setelah review". Rework nyata ada di PPK-10: PR #23 ditutup total dan diganti PR #24 (bukan direvisi, tapi diulang dari nol) gara-gara bentrok branch (trigger ganda manual+bot), bukan kesalahan kode agent. Rework jenis ini **tidak terbaca** metrik PR biasa — celah pengukuran.
  3. **Gerbang ✋ H3-0.3:** overhead langsungnya kecil (~2 menit, tiket dibuat 02:25 → label `siap-agent` dipasang manusia 02:27), tapi risiko yang seharusnya dicegah (kriteria vague "4xx"/"respons jelas" tanpa status pasti) **gak benar-benar diperiksa** sebelum label dipasang (lihat kebijakan-guardrail.md baris Approval). Jadi: gerbangnya murah, tapi manfaatnya hari ini belum terbukti — baru berfungsi sebagai sakelar manual, bukan pemeriksaan sungguhan.
  4. **DORA:** 3 dari 4 metrik (frekuensi deploy, lead time perubahan ke produksi, change failure rate) butuh catatan **deploy** yang gak ada di latihan (pipeline berhenti di merge, "produksi" cuma `go run` laptop). MTTR bisa dihitung dari Sentry tapi `metrik.mjs` cuma baca `pr.json`, bukan Sentry API. Di kantor: pemilik pipeline (platform team) update dashboard mingguan dari 3 sumber (PR + catatan rilis + Sentry).

**Hari 1 vs pipeline Hari 2 (bukti dari Hari 3):** 2 kelebihan terpenting buat tim kami — (1) **biaya per tiket terukur presisi** (token per komponen di `biaya-run.csv`, bukan kredit IDE buta rata) · (2) **aturan dipaksakan teknis**, bukan cuma permintaan ke agent yang bisa terlewat (bukti: `hasil-audit.md` + uji sabotase PPK-1 ditolak tanpa token terpakai *setelah* guardrail dipasang). 1 hal yang tetap lebih cocok di IDE: **tiket yang belum jelas/eksploratif** (desain awal, spec) — pipeline CI linear gak cocok buat kerja iteratif cepat yang butuh banyak bolak-balik interaktif seperti di Kiro (Hari 1).

