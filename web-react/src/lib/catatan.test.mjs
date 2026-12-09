import { test } from "node:test";
import assert from "node:assert/strict";
import { susunCatatan } from "./catatan.mjs";

const TEKS = "Angka dosis FIKTIF untuk latihan, bukan rekomendasi agronomi resmi.";

test("catatan memuat teks disclaimer dosis fiktif secara persis", () => {
  assert.equal(susunCatatan(null).teks, TEKS);
});

test("catatan tetap tampil saat belum ada data rekomendasi", () => {
  for (const data of [null, undefined, [], {}]) {
    const catatan = susunCatatan(data);
    assert.equal(catatan.teks, TEKS);
    assert.ok(catatan.judul);
  }
});

test("catatan tetap tampil saat sudah ada data rekomendasi", () => {
  const data = [{ nama: "Urea", dosisKg: 469, karung: 10 }];
  assert.equal(susunCatatan(data).teks, TEKS);
});
