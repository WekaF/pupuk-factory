// Menyusun data kartu rekomendasi pupuk dari respons API.
// Dipisah dari App.jsx agar bisa dites dengan node --test tanpa browser.

const JENIS = [
  { nama: "Urea", dosis: "urea_kg", karung: "urea" },
  { nama: "SP-36", dosis: "sp36_kg", karung: "sp36" },
  { nama: "KCl", dosis: "kcl_kg", karung: "kcl" },
];

// Mengembalikan daftar { nama, dosisKg, karung } atau [] bila data tidak lengkap.
export function susunKartu(data) {
  if (!data || !data.dosis || !data.karung) return [];
  return JENIS.map(({ nama, dosis, karung }) => ({
    nama,
    dosisKg: data.dosis[dosis],
    karung: data.karung[karung],
  }));
}
