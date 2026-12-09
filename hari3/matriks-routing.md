# Draft Matriks Routing Model

Satu blok = satu tugas AI. Isi sesudah titik dua di baris **✏️** (baris lain = keterangan). **Model** = yang benar-benar tersedia (di kantor: gateway); **Bukti** = angka sendiri (H3S1, H3S2), bukan brosur. Ganti model = ubah 2 nilai (alamat + nama model), tanpa ubah kode.

## Triage: pesan/error → tiket
- Tahap ② · ringan · diatur di `triage/.env` `MODEL_NAME`
- ✏️ Model sekarang: deepseek-v4.1-flash-1017 (gateway PINTER, `MODEL_BASE_URL=https://api.pupuk.ai/api/agents/openai/v1`)
- ✏️ Batas token/run: tidak dibatasi (kode triage tidak mengirim batas token)
- ✏️ Bukti: H3S1-2: 3 pesan, rata-rata masuk 1229 / keluar 908 token, 88% berpikir · jenis benar 3/3
- ✏️ Keputusan: turunkan tingkat (kandidat) · 88% token untuk berpikir pada tugas ringan (klasifikasi pesan) → uji model ringan dulu sebelum diganti

## Agent: tiket → kode → PR
- Tahap ④ · sedang/kuat (+ tool calling) · diatur di `opencode.jsonc` `model` + secret `MODEL_API_KEY`
- ✏️ Model sekarang: deepseek-v4.1-flash-1017 (`opencode.jsonc` → `deepseek/deepseek-v4.1-flash-1017`)
- ✏️ Batas token/run: `timeout-minutes` = 20 menit per langkah agent (job 30 menit)
- ✏️ Bukti: H3S2: PR #24 — masuk 60.860, cache baca 168.320, keluar 3.462 (berpikir 1.004 = 29%) · mutu: diff sesuai kriteria (404 kasus kosong), merged tanpa revisi manusia
- ✏️ Keputusan: tetap · porsi 91% dari cost per merged PR tapi mutu bagus (merged tanpa revisi); penghematan nyata ada di proses (cegah run gagal), bukan ganti model

## AI review: diff → saran
- Tahap ⑤ · sedang · diatur di variabel `AI_REVIEW_MODEL`, `AI_REVIEW_BASE_URL`, `AI_REVIEW_PARAM`
- ✏️ Model sekarang: deepseek-v4.1-flash-1017 (variabel `AI_REVIEW_MODEL`, base url gateway PINTER)
- ✏️ Batas token/run: `MAX_TOKENS` = 16000 · timeout 8 menit
- ✏️ Bukti: footer PR #21: masuk 2384, keluar 1092 (berpikir 516 = 47%) · mutu: menemukan bug panic data kosong + test kasus kosong yang hilang (4 temuan nyata)
- ✏️ Keputusan: tetap · menemukan bug nyata (bukan noise); jangan matikan berpikir tanpa uji mutu dulu (data trainer: −53% token, putusan review berubah)

## Spec / desain (agent IDE, Hari 1)
- Tahap ③ · kuat · Kiro / Antigravity · batas = kredit, tidak terukur per token
- ✏️ Model sekarang: Kiro (agent IDE Hari 1)
- ✏️ Keputusan: tetap · kredit cukup, belum ada bukti perlu ganti

## Aturan eskalasi
- Mulai dari tingkat terendah yang lolos; naik satu tingkat bila gagal 2× berturut-turut (CI merah / ditolak reviewer).
- Turun tingkat bila N PR berturut-turut lolos tanpa rework dan biaya > ambang.
- Kurangi berpikir (`reasoning_effort`) **hanya** setelah mutu dibandingkan (contoh trainer: keluaran −53%, putusan review berubah).
- Model baru untuk agent wajib lolos uji tool calling (contoh trainer: 4 model gateway gagal).
- ✏️ Aturan tim Anda: ganti model triage ke yang lebih ringan/murah hanya bila hasil uji pesan berlabel sama atau lebih baik (jenis% dan skor%) **dan** biaya per 1.000 pesan lebih rendah dari model sekarang
