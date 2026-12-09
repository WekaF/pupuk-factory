# Run agent untuk PPK-11

Mode dummy: pipa CI → branch → commit → PR berhasil. Ganti AGENT_MODE ke openai untuk agent sungguhan.

# PPK-11: [Fitur] Perbaiki desain form rekomendasi di web-react

## Laporan asli (Slack)

> perbaiki form di web react nya, dengan desain yang bagus

Pelapor: Slack user U0CQ89WBVPF

## Kriteria penerimaan

- [X] Form rekomendasi di web-react menampilkan field nama petani, komoditas, luas lahan, dan hara N/P/K dengan tata letak yang rapi.
- [X] Submit form dengan luas lahan kosong atau 0 ditolak dengan pesan validasi dan tidak mengirim POST /rekomendasi.
- [X] Submit form dengan data valid (nama petani, komoditas padi, luas 1.5 ha, N/P/K rendah) tetap mengirim POST /rekomendasi dan menampilkan dosis Urea, SP-36, KCl, serta jumlah karung.

*Area: web-react. Dibuat oleh triage agent (llm). Periksa sebelum dikerjakan.*
