import { test } from "node:test";
import assert from "node:assert/strict";
import { susunKartu } from "./kartu.mjs";
import { kirimRekomendasi } from "./rekomendasi.mjs";

const API = "http://localhost:8080";

const formBudi = {
  nama_petani: "Budi",
  komoditas: "padi",
  luas_ha: "1.5",
  hara_tanah: { n: "rendah", p: "sedang", k: "tinggi" },
};

const responsBudi = {
  id: 12,
  nama_petani: "Budi",
  komoditas: "padi",
  luas_ha: 1.5,
  hara_tanah: { n: "rendah", p: "sedang", k: "tinggi" },
  dosis: { urea_kg: 469, sp36_kg: 150, kcl_kg: 84 },
  karung: { urea: 10, sp36: 3, kcl: 2 },
};

function fetchPalsu(body) {
  const panggilan = [];
  const fetchFn = async (url, opsi) => {
    panggilan.push({ url, opsi });
    return { ok: true, json: async () => body };
  };
  return { fetchFn, panggilan };
}

test("kartu memakai nilai dosis dan karung dari respons API", () => {
  assert.deepEqual(susunKartu(responsBudi), [
    { nama: "Urea", dosisKg: 469, karung: 10 },
    { nama: "SP-36", dosisKg: 150, karung: 3 },
    { nama: "KCl", dosisKg: 84, karung: 2 },
  ]);
});

test("submit form Budi valid menghasilkan data kartu sesuai respons API", async () => {
  const { fetchFn, panggilan } = fetchPalsu(responsBudi);
  const hasil = await kirimRekomendasi({ api: API, form: formBudi, fetchFn });

  assert.equal(hasil.galat, undefined);
  assert.equal(panggilan.length, 1);
  const dikirim = JSON.parse(panggilan[0].opsi.body);
  assert.deepEqual(dikirim, {
    nama_petani: "Budi",
    komoditas: "padi",
    luas_ha: 1.5,
    hara_tanah: { n: "rendah", p: "sedang", k: "tinggi" },
  });
  assert.deepEqual(susunKartu(hasil.data), susunKartu(responsBudi));
});

test("nama petani kosong tidak mengirim POST dan tidak menghasilkan data kartu", async () => {
  const { fetchFn, panggilan } = fetchPalsu(responsBudi);
  const hasil = await kirimRekomendasi({ api: API, form: { ...formBudi, nama_petani: "   " }, fetchFn });

  assert.equal(hasil.galat, "Nama petani wajib diisi");
  assert.equal(hasil.data, undefined);
  assert.equal(panggilan.length, 0);
});

test("luas lahan 0 tidak mengirim POST dan tidak menghasilkan data kartu", async () => {
  const { fetchFn, panggilan } = fetchPalsu(responsBudi);
  const hasil = await kirimRekomendasi({ api: API, form: { ...formBudi, luas_ha: "0" }, fetchFn });

  assert.equal(hasil.galat, "Luas lahan harus lebih dari 0");
  assert.equal(hasil.data, undefined);
  assert.equal(panggilan.length, 0);
});

test("susunKartu aman untuk data kosong", () => {
  assert.deepEqual(susunKartu(null), []);
  assert.deepEqual(susunKartu({}), []);
});
