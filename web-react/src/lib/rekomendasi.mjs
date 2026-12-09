// Alur kirim form rekomendasi: validasi → POST → pesan hasil/error.
// Dipisah dari App.jsx agar bisa dites dengan node --test tanpa browser.

import { bacaAngka } from "./angka.mjs";
import { validasiForm } from "./validasi.mjs";

export function formatHasil(data) {
  const ureaKg = data.dosis?.urea_kg;
  const sp36Kg = data.dosis?.sp36_kg;
  const kclKg = data.dosis?.kcl_kg;
  const urea = data.karung?.urea;
  const sp36 = data.karung?.sp36;
  const kcl = data.karung?.kcl;
  return (
    `Rekomendasi #${data.id}: ` +
    `Urea ${ureaKg} kg (${urea} karung), ` +
    `SP-36 ${sp36Kg} kg (${sp36} karung), ` +
    `KCl ${kclKg} kg (${kcl} karung)`
  );
}

// Mengembalikan { pesan } bila berhasil atau { galat } bila gagal.
// Validasi dijalankan dulu sehingga form tidak valid tidak memicu POST /rekomendasi.
export async function kirimRekomendasi({ api, form, fetchFn = fetch }) {
  const galat = validasiForm(form);
  if (galat) {
    return { galat };
  }

  let res;
  try {
    res = await fetchFn(`${api}/rekomendasi`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...form, luas_ha: bacaAngka(form.luas_ha) }),
    });
  } catch {
    return { galat: "API tidak bisa dihubungi. Pastikan api-go berjalan." };
  }

  const data = await res.json();
  if (!res.ok) {
    return { galat: `Gagal: ${data.error}` };
  }
  return { pesan: formatHasil(data), data };
}
