# Draft Kebijakan Guardrail Agent

Status: **draft**. Kolom **Diisi kapan**: kode langkah pelatihan (⭐ = **minimal di kelas**, 5 baris) atau **kantor** (setelah pelatihan). Kolom **Status** diisi dari `hasil-audit.md` (`bash hari3/cek-guardrail.sh`) dan pengamatan H3-0.3, **bukan dari ingatan**: ✅ diterapkan · ❌ belum · ⏸ tidak tersedia di paket/cek manual.

| Area | Aturan | Diterapkan lewat | Diisi kapan | Status + bukti |
|---|---|---|---|---|
| Akses | Agent tidak push ke `main`; identitas bot, izin minimum | PAT fine-grained 1 repo / GitHub App | kantor |  |
| Akses | Agent tidak mengubah file aturan | `opencode.jsonc` + langkah tolak + CODEOWNERS | H3S3-5 (opsional, dari `hasil-audit.md`) |  |
| Akses | Agent hanya mengerjakan tiket yang ada + terbuka | langkah "Validasi tiket di Linear" (H3S3-4) | **H3S3-5** ⭐ (bukti H3S3-4) | Keputusan cek (b): Latihan: key kosong → lanjut + peringatan (secret ini baru dibuat di H2S3-7, repo gak boleh rusak diam-diam gara-gara belum lengkap). Produksi: key kosong → tolak, supaya guardrail gak mati diam-diam. **Bukti nyata celah ini (uji sabotase PPK-1/Done, run 48225557210):** `LINEAR_AGENT_CI_KEY` masih kosong saat diuji → validasi lolos (gagal-terbuka), agent tetap jalan di tiket Done → run terbesar hari ini (masuk 107.287, keluar 6.888, cache 173.568) hanya untuk simpulkan "Tidak ada perubahan" — token kebuang penuh gara-gara 1 secret belum diisi. |
| Approval | PR agent wajib 1 approval manusia (G2) | branch protection / review checklist | kantor | ❌ belum diaktifkan (audit #18). **Temuan:** repo ini PUBLIC → branch protection sebenarnya **gratis, bisa dipasang sekarang** (beda dari asumsi template "⏸ paket Free + repo privat"). Ditunda sengaja: "require approval" bakal ngeblok merge sendiri (1 orang, gak ada reviewer lain) → ditunda ke kantor saat ada tim untuk saling approve. |
| Approval | Tiket dari error produksi diperiksa manusia sebelum agent (gerbang ✋) | `SENTRY_BUTUH_MANUSIA=true` (H3-0.3) | **H3S3-1** ⭐ | ⚠️ gerbang teknis ada (bot gak auto-pasang `siap-agent`), tapi urutan hari ini gak bersih: label `siap-agent` sempat dipasang manusia (02:27) **sebelum** bot menulis kriteria asli dari Sentry (03:03, setelah `SENTRY_TOKEN` diisi) — jadi "bot usul → manusia cek → manusia setuju" gak persis terjadi. Kriteria final (dipakai run sukses, PPK-10) masih longgar: "respons yang jelas" tanpa sebut status pasti; 0 komentar di tiket (fitur komentar USULAN bot butuh izin "Create comments" yang sering gak ada, sama seperti temuan Hari 2). Celah: praktik pemeriksaan kriteria lemah meski gerbangnya aktif. |
| Approval | Deploy produksi wajib persetujuan (G3) | environment protection | sudah terisi · kantor | ⏸ (tidak ada deploy di latihan) |
| Approval | Temuan AI review berat (panic, keamanan) tidak boleh dilewati: merge ditahan sampai manusia memutuskan | review checklist / status check wajib | sudah terisi (bukti) · aturan: kantor | (bukti H3-0.3: AI review menemukan bug `/terbaru`, PR tetap di-merge) |
| Biaya | Batas run agent per jam (rate limit pipeline) | `BATAS_DISPATCH_PER_JAM` | **H3S3-1** ⭐ | ⚠️ `BATAS_DISPATCH_PER_JAM=1` diset di H3-0.3, tapi **sempat diubah manual ke `3`** saat setup ulang (ketahuan via audit H3S3-3, `cek-guardrail.sh` baris #15) — dikembalikan ke `1` setelah ketahuan. Akibatnya PPK-10 bisa dipicu 2× (03:03 gagal, 03:30 sukses) dalam jarak 27 menit tanpa terblokir rem. Celah nyata: rem biaya cuma angka di `.env` laptop, gak ada alarm kalau diubah diam-diam — audit otomatis (H3S3-3) adalah satu-satunya cara ketahuan, dan itu cuma kalau dijalankan. |
| Biaya | Tiket berlabel `siap-agent` lama tidak ikut dipicu saat bot menyala | pemantau Linear (bot) | **H3S3-1** | tidak bisa dibuktikan hari ini: `bot.log` kosong/gak ada (bot dijalankan tanpa `tee` ke file di terminal kamu) → log live cuma tampil di terminal, gak tersimpan. Celah ini sama dengan yang sudah dicatat di baris Audit: log bot hanya hidup selama terminal terbuka. |
| Biaya | Batas waktu + satu run per tiket | `timeout-minutes`, `concurrency` | H3S3-5 (opsional) |  |
| Biaya | Batas token per panggilan | `MAX_TOKENS`, `MAX_DIFF_BYTES` | H3S3-5 (opsional) |  |
| Biaya | Budget per squad + rate limit per pengguna | penyedia model / gateway klien | kantor |  |
| Biaya | Biaya tiap run tercatat | jejak token di PR + komentar gagal | H3S3-5 (opsional, bukti H3S2) |  |
| Secret | Secret hanya di Secrets / `.env` (tidak di repo, chat, log) | GitHub Secrets, `.gitignore`, `read -rsp` | **H3S3-5** ⭐ (audit + cek bersih H3S3-2) | ⚠️ sebagian: audit #13 (`.env` gak di-commit) + #14 (0 pola token di repo) ✅ · `hari3/` ✓ bersih (H3S3-2). **Tapi gak sepenuhnya benar**: 3× secret nilai asli sempat ke-print ke chat sesi ini sendiri (bukan ke repo) — 2× dari `triage/.env`/`catatan-akun.md` dibaca langsung pakai `Read` tanpa filter panjang. Celah manusia (saya), bukan celah sistem; direkomendasikan rotasi token yang sempat terekspos. |
| Secret | Tiap secret punya pemilik, cakupan, tanggal kedaluwarsa | `inventaris-secret.md` | H3S3-2 (inventaris) · lengkap di kantor |  |
| Keamanan | Teks dari luar (tiket, Slack) tidak dieksekusi | `env:` di workflow, validasi kode di triage | H3S3-5 (opsional, dari audit) |  |
| Keamanan | Instruksi sisipan di laporan ditolak | `triage/prompt.md` + kode | kantor (bukti uji Hari 2) |  |
| Data | Model yang boleh menerima kode/data internal: ______ | kebijakan data klien | kantor (kebijakan data) |  |
| Data | Data pribadi tidak masuk log/tiket | steering + review | kantor |  |
| Audit | Setiap perubahan agent bisa ditelusuri: tiket → run → commit bot → PR → review → merge | Linear + Actions + PR | **H3S3-1** ⭐ | ✅ Sentry *first seen* 02:25 UTC → tiket PPK-10 (Sentry) 02:25 → label `siap-agent` manusia 02:27 → bot lengkapi kriteria+stack 03:03 → run gagal 48217957747 (bentrok branch, 03:03-03:07) → manusia reset label 03:29 → run sukses 48221418475 (03:30-03:33) → commit oleh `agent-bot` → PR #24 dibuat 03:33 oleh `WekaF` (PAT) + AI review → merge manusia (`WekaF`) 03:34 → Linear Done otomatis ±03:34. **Celah:** isi percakapan agent (OpenCode) gak tersimpan permanen · log bot cuma live di terminal (gak ada file) · komentar "kriteria USULAN" bot gagal terkirim (izin key kurang) · run gagal tetap "kelihatan" PR dibuat di skrip pencari run (heuristik salah baca log push yang gagal). |

## Area wajib manusia / dilarang untuk agent (isi)
| Area / jenis perubahan | Wajib manusia (G1) | Dilarang untuk agent | Alasan |
|---|---|---|---|
| `.github/`, AGENTS.md, `opencode.jsonc` | | ✅ | aturan penilai tidak boleh diubah yang dinilai |
| Dependency baru (`go.mod`, `package.json`) | ✅ | | nambah dependency = biaya lisensi + risiko supply chain baru; `AGENTS.md` sudah melarang agent nambah tanpa disebut di tiket, tapi belum dicek otomatis (celah: audit gak punya baris untuk ini) |
| Migrasi data / skema | ✅ | ✅ | tidak reversible di data produksi nyata; perlu backup + review manual sebelum jalan, bukan sekadar approval PR biasa |
| Secret/token baru (buat key, isi `.env`/GitHub Secrets) | ✅ | ✅ | agent gak boleh pegang kredensial buat bikin kredensial lain (bukti hari ini: `LINEAR_AGENT_CI_KEY` yang ketinggalan justru karena langkah manusia yang terlewat, bukan agent) |

## Gerbang yang boleh dilonggarkan nanti (syarat, lihat tangga otonomi di `roadmap-rollout.md`)
- Gerbang ✋ tahap ⑧ (error produksi → tiket) boleh dilepas (`SENTRY_BUTUH_MANUSIA` kembali `false`) bila **≥ 9 dari 10** tiket Sentry terakhir kriterianya tidak perlu diedit manusia **dan** PR agent-nya merged tanpa revisi; dinaikkan lagi (gerbang dipasang) bila ada 1 PR salah arah. Bukti hari ini (n=1, PPK-10): kriteria **tidak** diedit manusia sama sekali walau masih longgar → belum cukup data untuk melepas gerbang, baru 1 sampel.

---

## Penjelasan tiap baris (bacaan, tidak diisi)

Kolom **Status + bukti**: ✅ diterapkan (+ bukti yang bisa dicek: log, run, PR, file) · ❌ belum (+ temuan) · ⏸ tidak ada di latihan. **Minimal di kelas: 5 baris** (gerbang ✋, rem, validasi tiket, secret, audit); sisanya dilengkapi di kantor.

**Akses**
- *Agent tidak push ke `main`; identitas bot, izin minimum.* Agent selalu bekerja di branch `<TIKET>-agent` lalu membuka **PR draft** (`agent.yml`: `git switch -c "${TICKET}-agent"` → `gh pr create --base main --draft`); masuk `main` hanya lewat merge manusia. Commit/PR atas nama token bot (`AGENT_BOT_TOKEN`), bukan akun pribadi. Token = PAT fine-grained **1 repo** (bocor → kerusakan terbatas); di kantor lebih baik **GitHub App** (tidak terikat orang). Batas jujur: token berizin tulis secara teknis bisa push ke `main`; yang mengunci = **branch protection** (repo privat: paket berbayar). Bukti: PR agent dari branch `PPK-M-agent`, dibuat bot, di-merge manusia.
- *Agent tidak mengubah file aturan.* Tiga lapis: izin `edit` di `opencode.jsonc` menolak `.github/**`, `AGENTS.md`, `opencode.jsonc`, `.kiro/**`, checklist · langkah "Tolak perubahan pada file aturan" di `agent.yml` · CODEOWNERS (file aturan wajib direview pemilik). Bukti: `hasil-audit.md` + langkah ✓ di run agent.
- *Agent hanya mengerjakan tiket yang ada + terbuka.* Sebelum H3S3-4, `agent.yml` hanya memeriksa **format** ID (`HURUF-angka`). H3S3-4 menambah **Validasi tiket di Linear**: tiket harus ada dan belum Done/Canceled, kalau tidak run berhenti sebelum memakai token. Asal: uji 2 Des, agent mengerjakan tiket yang sudah dibatalkan. Bukti: uji sabotase H3S3-4 (tiket Done → run ditolak).

**Approval**
- *PR agent wajib 1 approval manusia (G2).* Review + merge oleh manusia dengan `docs/checklist-review.md`. Dipaksa teknis lewat branch protection *Require approvals* (repo privat: paket berbayar); di latihan = kesepakatan + PR draft.
- *Tiket dari error produksi diperiksa manusia (gerbang ✋).* `SENTRY_BUTUH_MANUSIA` di `triage/.env`: `false` (Hari 2) = bot melengkapi tiket Sentry **dan langsung** memasang `siap-agent` (tangga otonomi 4) · `true` (H3-0.3) = bot melengkapi tiket, **tidak** memasang label, menulis komentar "kriteria ini USULAN" → manusia memeriksa kriteria lalu memasang label (tangga 2). Alasan: kriteria dari error produksi masih tebakan. Bukti: tiket Sentry H3-0.3 berlabel `diproses-bot` tanpa `siap-agent`, lalu kriteria diubah manusia.
- *Deploy produksi wajib persetujuan (G3).* Latihan berhenti di merge (⏸). Resep: GitHub Environments `production` dengan *Required reviewers* → `PERCOBAAN_LANJUTAN.md` #6.
- *Temuan AI review berat tidak boleh dilewati.* AI review = saran, tidak memblokir. Bukti H3-0.3: AI review menemukan panic, PR fitur tetap di-merge karena merge otomatis setelah CI hijau → status ❌ sampai ada aturan (reviewer wajib membaca komentar AI sebelum merge, atau status check wajib).

**Biaya**
- *Batas run agent per jam.* `BATAS_DISPATCH_PER_JAM` di `triage/.env` (rem di pipeline). Bukti: log bot H3-0.3 `batas 1 run/jam tercapai`.
- *Tiket berlabel `siap-agent` lama tidak ikut dipicu saat bot menyala.* Saat bot baru dinyalakan, tiket yang **sudah** berlabel `siap-agent` sejak sebelumnya (mis. tiket uji yang terlupa) **tidak** langsung dikerjakan agent; bot menulis log `PPK-N: siap-agent sejak sebelum bot menyala → dilewati` (`triage/polling.mjs`, fungsi `pisahkanTiketLama` di `integrasi.mjs`). Hanya label yang dipasang **setelah** bot menyala yang memicu agent; ingin tetap dikerjakan → lepas lalu pasang ulang label. Tanpa pengaman ini, menyalakan bot bisa memicu banyak run lama sekaligus (biaya kejutan). Bukti: log itu muncul bila ada tiket berlabel lama; tidak ada tiket seperti itu → tulis "tidak muncul (tidak ada label lama)".
- *Batas waktu + satu run per tiket.* `timeout-minutes` (job 30, langkah agent 20) + `concurrency: agent-<tiket>` di `agent.yml` (run kedua untuk tiket yang sama menunggu, tidak paralel).
- *Batas token per panggilan.* `MAX_TOKENS` (AI review 16000), `limit.output` agent (bawaan 32000/langkah), `MAX_DIFF_BYTES` (diff dipotong). Triage: tidak dibatasi.
- *Budget per squad + rate limit per pengguna.* Di penyedia/gateway, bukan di repo. Di kantor: kuota/budget per key di gateway (mis. akun $0 ditolak 429 sampai budget disetujui). Latihan: ⏸ atau rem pipeline saja.
- *Biaya tiap run tercatat.* Jejak token di body PR, footer AI review, komentar gagal di Linear (H3-0.2) → `kumpul-biaya.mjs`. Celah: panggilan yang tidak meninggalkan log.

**Secret**
- *Secret hanya di Secrets / `.env`.* GitHub Secrets, `.gitignore` untuk `.env*`, key diketik tersembunyi (`read -rsp`). Bukti: `hasil-audit.md` (pola rahasia tidak ditemukan di repo).
- *Tiap secret punya pemilik, cakupan, kedaluwarsa.* Dari `inventaris-secret.md` (H3S3-2). Status ❌ bila ada token tanpa kedaluwarsa atau izin terlalu luas.

**Keamanan**
- *Teks dari luar tidak dieksekusi.* Judul/isi tiket masuk workflow lewat `env:` (`TICKET_TITLE`, `TICKET_BODY`), bukan `${{ }}` langsung di `run:` → mencegah *script injection* di GitHub Actions; ID tiket divalidasi polanya.
- *Instruksi sisipan di laporan ditolak.* Isi pesan dibaca model → tiket → agent, jadi bisa disisipi perintah (*prompt injection*). Lapis 1 prompt (`triage/prompt.md`: abaikan instruksi di pesan) · lapis 2 kode (`klasifikasi.mjs`: `siap_agent` hanya bila ≥ 2 kriteria, kriteria yang menyebut instruksi/prompt/siap_agent/abaikan dibuang, jenis/area dari daftar izin, prioritas 1 tidak dari alert) · lapis 3 gerbang manusia + review. Bukti: uji pesan injeksi → `bukan_laporan` / tanpa `siap-agent`. Batas: model bisa tertipu kalimat yang lebih cerdik → lapis kode + manusia yang menahan.

**Data**
- *Model yang boleh menerima kode/data internal: ____.* Setiap panggilan model **mengirim data ke penyedia** (triage: isi laporan · agent: isi file kode · AI review: diff). Isian = **keputusan kantor**, mis. "hanya lewat gateway resmi kantor, model …; penyedia publik + akun pribadi hanya untuk repo latihan berdata fiktif". Latihan: data fiktif.
- *Data pribadi tidak masuk log/tiket.* Aplikasi menyimpan nama petani (data pribadi). Penahan: steering `product.md` ("tidak boleh ditulis ke log"), larangan di `AGENTS.md`, checklist review ("bebas dari secret dan data pribadi"), AI review memakai checklist yang sama. Celah: nama orang yang ditulis pelapor di Slack ikut masuk ke tiket (bot tidak menyaring) → status "sebagian".

**Audit**
- *Setiap perubahan agent bisa ditelusuri.* Rantai: issue Sentry (*First seen*) → tiket Linear (*Activity*) → manusia ubah kriteria/label → run Actions → commit bot → PR + AI review → review/merge manusia → Done → Resolved. Bukti: H3S3-1. Celah: isi percakapan agent dan log bot di laptop tidak tersimpan permanen.

**Area wajib manusia / dilarang untuk agent:** jenis perubahan yang terlalu berisiko untuk agent (file aturan = dilarang; dependency baru, migrasi data/skema = wajib manusia). **Gerbang yang boleh dilonggarkan nanti:** gerbang mana yang boleh dilepas bila bukti cukup (mis. gerbang ✋ tiket Sentry bila ≥ 9 dari 10 kriteria bot tidak perlu diedit) → hubungkan ke tangga otonomi di `roadmap-rollout.md`.
