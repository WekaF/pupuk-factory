import { test } from "node:test";
import assert from "node:assert/strict";
import { formatHasil, kirimRekomendasi } from "./rekomendasi.mjs";

const API = "http://localhost:8080";
const formValid = {
  nama_petani: "Pak Tani",
  komoditas: "padi",
  luas_ha: "1.5",
  hara_tanah: { n: "rendah", p: "rendah", k: "rendah" },
};

function fetchPalsu(hasil) {
  const panggilan = [];
  const fn = async (url, opsi) => {
    panggilan.push({ url, opsi });
    return { ok: hasil.ok, json: async () => hasil.body };
  };
  return { fn, panggilan };
}

test("luas lahan kosong ditolak dan tidak mengirim POST", async () => {
  const { fn, panggilan } = fetchPalsu({ ok: true, body: {} });
  const hasil = await kirimRekomendasi({ api: API, form: { ...formValid, luas_ha: "" }, fetchFn: fn });
  assert.equal(hasil.galat, "Luas lahan harus lebih dari 0");
  assert.equal(panggilan.length, 0);
});

test("luas lahan 0 ditolak dan tidak mengirim POST", async () => {
  const { fn, panggilan } = fetchPalsu({ ok: true, body: {} });
  const hasil = await kirimRekomendasi({ api: API, form: { ...formValid, luas_ha: "0" }, fetchFn: fn });
  assert.equal(hasil.galat, "Luas lahan harus lebih dari 0");
  assert.equal(panggilan.length, 0);
});

test("data valid mengirim POST dan menampilkan dosis serta jumlah karung", async () => {
  const body = {
    id: 1,
    dosis: { urea_kg: 469, sp36_kg: 188, kcl_kg: 141 },
    karung: { urea: 10, sp36: 4, kcl: 3 },
  };
  const { fn, panggilan } = fetchPalsu({ ok: true, body });
  const hasil = await kirimRekomendasi({ api: API, form: formValid, fetchFn: fn });

  assert.equal(panggilan.length, 1);
  assert.equal(panggilan[0].url, `${API}/rekomendasi`);
  assert.equal(panggilan[0].opsi.method, "POST");
  const dikirim = JSON.parse(panggilan[0].opsi.body);
  assert.equal(dikirim.nama_petani, "Pak Tani");
  assert.equal(dikirim.komoditas, "padi");
  assert.equal(dikirim.luas_ha, 1.5);

  assert.match(hasil.pesan, /Urea 469 kg \(10 karung\)/);
  assert.match(hasil.pesan, /SP-36 188 kg \(4 karung\)/);
  assert.match(hasil.pesan, /KCl 141 kg \(3 karung\)/);
});

test("balasan error backend ditampilkan apa adanya", async () => {
  const { fn } = fetchPalsu({ ok: false, body: { error: "Luas lahan harus lebih dari 0" } });
  const hasil = await kirimRekomendasi({ api: API, form: formValid, fetchFn: fn });
  assert.equal(hasil.galat, "Gagal: Luas lahan harus lebih dari 0");
});

test("formatHasil memuat dosis kg dan jumlah karung ketiga pupuk", () => {
  const pesan = formatHasil({
    id: 7,
    dosis: { urea_kg: 469, sp36_kg: 188, kcl_kg: 141 },
    karung: { urea: 10, sp36: 4, kcl: 3 },
  });
  assert.match(pesan, /#7/);
  assert.match(pesan, /Urea 469 kg \(10 karung\)/);
  assert.match(pesan, /SP-36 188 kg \(4 karung\)/);
  assert.match(pesan, /KCl 141 kg \(3 karung\)/);
});
