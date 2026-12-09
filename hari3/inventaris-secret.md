# Draft Inventaris Secret

Status: **draft**. Diisi dari `~/catatan_peserta/catatan-akun.md` **tanpa nilai** (nama + izin + pemilik saja).
⚠️ Sebelum commit: `grep -rnE 'github_pat_[A-Za-z0-9]{10}|ghp_[A-Za-z0-9]{20}|sk[-_][A-Za-z0-9]{20}|lin_api_[A-Za-z0-9]{10}|xox[abp]-[0-9]|xapp-[0-9]|dapi[0-9a-f]{20}' hari3/ || echo "✓ bersih"`

| # | Nama | Disimpan di | Dipakai oleh | Izin (cakupan) | Pemilik | Kedaluwarsa | Cara cabut |
|---|---|---|---|---|---|---|---|
| 1 | `AGENT_BOT_TOKEN` (fine-grained PAT, `agent-bot-pupuk`) | GitHub secret | `agent.yml` (push + PR) | repo `pupuk-factory` saja: Contents RW, Pull requests RW | pemilik akun GitHub (1 orang) | 30 hari · **Jan 7 2027** | GitHub → Settings → Developer settings → Fine-grained tokens → Delete |
| 2 | `MODEL_API_KEY` (gateway PINTER, peran "agent CI + AI review") | GitHub secret | agent (+ AI review bila `AI_REVIEW_API_KEY` kosong) | gateway PINTER, scope model gateway | pemilik akun gateway (1 orang) | **tidak ada** (⚠️ temuan) | dashboard PINTER → cabut/rotasi key |
| 2b | `AI_REVIEW_API_KEY` (opsional, Hari 3) | GitHub secret | AI review (key terpisah per tugas) | — **belum dibuat** di latihan ini (masih fallback ke `MODEL_API_KEY`) | | | dashboard penyedia model |
| 3 | `LINEAR_AGENT_CI_KEY` (Linear key, `agent-ci`) | GitHub secret | `agent.yml` (kabar gagal, validasi tiket H3S3-4) | Read + Create comments · team Pupuk Factory saja | pemilik akun Linear (1 orang) | **tidak ada** (⚠️ temuan) | Linear → Settings → Security & access → Revoke |
| 4 | `GITHUB_DISPATCH_TOKEN` | `triage/.env` (laptop) | bot → picu agent | | | | |
| 5 | `LINEAR_API_KEY` | `triage/.env` | bot → buat/lengkapi tiket | | | | |
| 6 | `MODEL_API_KEY` (triage) | `triage/.env` | bot → klasifikasi | | | | |
| 7 | `SLACK_BOT_TOKEN`, `SLACK_APP_TOKEN` | `triage/.env` | bot Slack | | | | |
| 8 | `SENTRY_TOKEN` | `triage/.env` | bot → baca stack trace | `event:read` saja | | | |
| 9 | DSN Sentry | shell (tidak disimpan) | api-go | kirim error saja | | | |
| 10 | Integrasi pihak ketiga (Linear Code, Sentry ↔ Linear/Slack, Slack app) | akun SaaS | | izin diminta vs dibutuhkan: | | | |

## Temuan (isi)
- Token tanpa tanggal kedaluwarsa: `MODEL_API_KEY` (gateway PINTER) dan key Linear `agent-ci`/`triage-pupuk` — hanya `AGENT_BOT_TOKEN`/`GITHUB_DISPATCH_TOKEN` (fine-grained PAT, 30 hari) punya kedaluwarsa otomatis.
- **Key sudah dibuat tapi secret-nya gak pernah diisi**: key Linear `agent-ci` (izin Read+Create comments) dibuat sejak H2S3-7, tapi `gh secret list` nunjukin `LINEAR_AGENT_CI_KEY` **gak ada** di repo sampai hari ini — akibatnya fitur "kabar gagal ke tiket Linear" (H2S3-7) dan calon guardrail validasi tiket (H3S3-4) diam-diam gagal-terbuka (jalan tanpa validasi, cuma warning di log) sejak awal dibuat. Baru ketahuan karena dicek manual di sini, bukan dari alert otomatis.
- Secret yang hanya ada di laptop satu orang (risiko bila orang itu cuti/keluar): semua token Linear/Slack/Sentry/model di `triage/.env` — cuma di 1 laptop, gak ada cadangan; bot juga gak nyimpen log ke file (celah sama yang dicatat di H3S3-1 baris Audit).
- Contoh nyata latihan: token/key lama **terikat repo/team lama** → 403/"tidak ditemukan" saat repo/team berganti → rotasi = bagian rencana, bukan kejutan.
