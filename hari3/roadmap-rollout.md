# Draft Blueprint 3 Lensa + Tangga Otonomi + Roadmap Rollout 15 → 80

Status: **draft**. Dasar: `docs/blueprint-software-factory.md` (8 tahap, Hari 2) + angka Hari 3.

## 1. Tangga otonomi (per tahap, bukan per orang)
| Tingkat | Arti |
|---|---|
| 0 | Manusia penuh |
| 1 | Agent menyarankan, manusia mengerjakan |
| 2 | Agent mengerjakan, gerbang manusia wajib |
| 3 | Gerbang hanya untuk risiko tinggi atau sampling |
| 4 | Otomatis dengan guardrail |

**Naik** = ada bukti dari lensa 📊 (mis. N PR berturut-turut tanpa rework, biaya di bawah ambang). **Turun otomatis** bila rework/biaya melewati ambang.

## 2. Blueprint 3 lensa (isi tiap sel dari angka/pengalaman latihan)
| Tahap | 💰 Biaya (model, token) | 🛡️ Risiko + gerbang ✋ | 📊 Bukti untuk naik | Tingkat sekarang (latihan) | Target 3 bulan | Syarat naik |
|---|---|---|---|---|---|---|
| ① Intake | ~0 | data sensitif di laporan | % laporan lengkap | | | |
| ② Triage | | salah klasifikasi, prioritas berubah antar-run | akurasi label vs koreksi manusia | | | |
| ③ Spec | | kriteria tiket menebak (contoh "4xx") | % tiket siap-agent tanpa dilengkapi manusia | | | |
| ④ Implement | ~$0.01–0.03/PR (91% dari cost per merged PR, masuk ±55-60rb token + cache ±127-168rb, keluar ±3rb) | scope creep (ditahan: "file dalam scope" review) · hasil tidak deterministik (2 run beda hasil, data trainer) · tiket salah (ditahan: validasi tiket H3S3-4, baru dipasang) | accept rate 60% (3/5, n kecil) · rework formal 0% tapi 1 PR full-redo gara-gara proses (bentrok trigger, bukan kode agent) · $0.01-0.03/PR | **2** (gerbang manusia wajib, PR draft) | tetap 2 (butuh data lebih banyak dulu) | accept rate ≥ 90% dari ≥ 15 PR berturut-turut **dan** 0 PR full-redo karena proses (bukan cuma kode) |
| ⑤ Verify | | positif palsu, jawaban kosong | temuan benar vs positif palsu | | | |
| ⑥ Review ✋ | waktu manusia | gerbang wajib | waktu review, rework | | | |
| ⑦ Merge & deploy ✋ | ~0 | persetujuan produksi | change failure rate | | | |
| ⑧ Monitor | ~0 langsung, tapi rework proses besar (run gagal PPK-10 = $0.0118, ±35% biaya PR itu) | kriteria bot sering menebak penyebab salah (contoh nyata: "4xx"/"respons jelas" tanpa status pasti) → gerbang manusia wajib (`SENTRY_BUTUH_MANUSIA=true`) | % tiket Sentry yang kriterianya **gak diedit** manusia (hari ini: 100%, 1/1 — **tapi itu temuan buruk**, bukan bagus: kriteria gak diedit karena gak diperiksa, bukan karena udah benar) | **2** (gerbang wajib, turun dari 4 di Hari 2) | tetap 2 — benerin dulu **praktik** pemeriksaan kriteria sebelum mikir naik tangga | ≥ 9 dari 10 tiket Sentry kriterianya **diperiksa dan** (tidak perlu diedit **atau** diedit dengan benar) **dan** PR-nya merged tanpa revisi |

## 3. Maturity ladder squad
| Level | Nama | Ciri | Bukti naik level |
|---|---|---|---|
| 1 | Co-pilot | AI di IDE, manusia memandu tiap langkah | — |
| 2 | Agent per tiket | AGENTS.md + spec, agent sampai PR, review checklist | ≥ 10 PR agent merged, accept rate ≥ __% |
| 3 | Pipeline | triage + agent di CI + gerbang otomatis | berjalan ≥ 2 minggu, cost per merged PR terukur |
| 4 | Terkelola | routing model, budget per squad, dashboard rutin | laporan bulanan biaya + metrik |

## 4. Komponen rollout
- **Champion:** 1 orang per squad (peserta pelatihan) memegang keputusan naik tangga di squadnya.
- **Golden path:** repo template (AGENTS.md, steering, DoD, checklist, CI, `agent.yml`, `hari3/`) = syarat masuk level 2.
- **Enablement kit:** panduan ini, rekaman demo, contoh tiket, FAQ.
- **Multi project (pekerjaan platform):** workflow reusable · bot triage di server · GitHub App untuk bot · gateway model kantor.

## 5. Gelombang (isi)
| Gelombang | Squad | Mulai | Level target | Tahap yang dinaikkan | Ukuran berhasil | Champion |
|---|---|---|---|---|---|---|
| 1 | squad pilot (tim latihan ini) | setelah pelatihan, bulan 1 | 2 | tahap ④ (pertahankan 2, kumpulkan data accept rate lebih banyak) · tahap ⑧ (benerin praktik pemeriksaan kriteria, tetap level 2) | ≥ 15 PR agent, accept rate ≥ 80%, 0 run gagal karena proses (bentrok trigger dsb), `LINEAR_AGENT_CI_KEY` terisi + audit 0 ❌ selain branch protection | (isi nama champion squad) |
| 2 | | | 2 | | | |
| 3 | | | 2 | | | |
