# Draft Action Plan Pasca Pelatihan (30/60/90 hari)

Status: **draft**. Dijalankan tim sendiri. Tiap aksi punya pemilik + ukuran selesai yang bisa dicek.

| # | Hari | Aksi | Tahap / lensa | Pemilik | Target tanggal | Ukuran selesai |
|---|---|---|---|---|---|---|
| 1 | 30 | AGENTS.md + steering + checklist di repo pilot | ③ ⑥ | | | file di-merge ke `main` |
| 2 | 30 | 10 tiket pertama dikerjakan agent + review checklist | ④ ⑥ · 📊 | | | 10 PR, accept/rework tercatat |
| 3 | 30 | Isi `LINEAR_AGENT_CI_KEY` ke GitHub secret (key udah dibuat, baru ketahuan belum disetor hari ini) + rotasi token yang sempat terekspos di sesi latihan | 🛡️ | Wahyu | 2027-01-08 | `gh secret list` nunjukin `LINEAR_AGENT_CI_KEY` · `hasil-audit.md` 0 ❌ selain branch protection |
| 4 | 60 | Benerin praktik gerbang ✋: manusia beneran baca+edit kriteria sebelum pasang `siap-agent` (hari ini kriteria gak diedit karena gak diperiksa, bukan karena udah bagus) + kumpulkan ≥15 PR agent buat accept rate valid | ④ ⑧ · 📊 | Wahyu | 2027-02-07 | ≥ 15 PR agent, accept rate ≥ 80%, 0 PR full-redo karena bentrok proses |
| 5 | 60 | Model per tugas lewat gateway kantor + budget/rate limit | 💰 | | | matriks v2 + alert budget aktif |
| 6 | 60 | `metrik.mjs` + `hitung-biaya.mjs` tiap minggu | 📊 | | | dashboard v2 rutin |
| 7 | 90 | Tinjau tangga otonomi: tahap ④+⑧ naik/turun, pakai syarat angka di `roadmap-rollout.md` | semua | Wahyu (champion) | 2027-03-09 | keputusan tertulis + bukti (dashboard v2, bukan n=1 lagi) |
| 8 | 90 | Gelombang 2 squad mulai | rollout | | | squad di level 2 |
