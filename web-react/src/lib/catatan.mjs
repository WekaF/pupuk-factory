// Menyusun catatan/disclaimer dosis fiktif untuk ditampilkan sebagai card.
// Dipisah dari App.jsx agar bisa dites dengan node --test tanpa browser.

export const TEKS_CATATAN = "Angka dosis FIKTIF untuk latihan, bukan rekomendasi agronomi resmi.";

// Catatan selalu tersedia, baik saat ada data rekomendasi maupun belum ada,
// sehingga tidak bergantung pada isi respons GET /rekomendasi atau /ringkasan.
export function susunCatatan() {
  return {
    judul: "Catatan",
    teks: TEKS_CATATAN,
  };
}
