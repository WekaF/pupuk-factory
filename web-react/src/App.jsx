import { useEffect, useState } from "react";
import { KOMODITAS, TINGKAT_HARA } from "./lib/validasi.mjs";
import { kirimRekomendasi } from "./lib/rekomendasi.mjs";

const API = import.meta.env.VITE_API_URL || "http://localhost:8080";
const FORM_KOSONG = { nama_petani: "", komoditas: "padi", luas_ha: "", hara_tanah: { n: "sedang", p: "sedang", k: "sedang" } };

const gayaBidang = { display: "grid", gap: 4 };
const gayaLabel = { fontSize: 14, fontWeight: 600 };
const gayaKontrol = { padding: "8px 10px", borderRadius: 6, border: "1px solid #bbb", fontSize: 15 };

export default function App() {
  const [form, setForm] = useState(FORM_KOSONG);
  const [pesan, setPesan] = useState("");
  const [daftar, setDaftar] = useState([]);

  async function muat() {
    try {
      const res = await fetch(`${API}/rekomendasi`);
      setDaftar(await res.json());
    } catch {
      setPesan("API tidak bisa dihubungi. Pastikan api-go berjalan.");
    }
  }

  useEffect(() => {
    muat();
  }, []);

  async function kirim(e) {
    e.preventDefault();
    const { galat, pesan: pesanHasil } = await kirimRekomendasi({ api: API, form });
    if (galat) {
      setPesan(galat);
      return;
    }
    setPesan(pesanHasil);
    setForm(FORM_KOSONG);
    muat();
  }

  const ubah = (k) => (e) => setForm({ ...form, [k]: e.target.value });
  const ubahHara = (k) => (e) => setForm({ ...form, hara_tanah: { ...form.hara_tanah, [k]: e.target.value } });

  return (
    <main>
      <h1>Rekomendasi Dosis Pupuk</h1>
      <p style={{ color: "#a00" }}>Angka dosis FIKTIF untuk latihan, bukan rekomendasi agronomi resmi.</p>
      <form onSubmit={kirim} style={{ display: "grid", gap: 16, marginBottom: 24 }}>
        <div style={{ display: "grid", gap: 12, gridTemplateColumns: "1fr 1fr" }}>
          <label style={gayaBidang}>
            <span style={gayaLabel}>Nama petani</span>
            <input
              style={gayaKontrol}
              placeholder="Contoh: Pak Tani"
              value={form.nama_petani}
              onChange={ubah("nama_petani")}
            />
          </label>
          <label style={gayaBidang}>
            <span style={gayaLabel}>Komoditas</span>
            <select style={gayaKontrol} value={form.komoditas} onChange={ubah("komoditas")}>
              {KOMODITAS.map((k) => (
                <option key={k}>{k}</option>
              ))}
            </select>
          </label>
        </div>
        <label style={gayaBidang}>
          <span style={gayaLabel}>Luas lahan (ha)</span>
          <input
            style={gayaKontrol}
            placeholder="Contoh: 1.5"
            inputMode="decimal"
            value={form.luas_ha}
            onChange={ubah("luas_ha")}
          />
        </label>
        <fieldset style={{ border: "1px solid #ddd", borderRadius: 8, padding: 12 }}>
          <legend style={gayaLabel}>Hara tanah (N / P / K)</legend>
          <div style={{ display: "grid", gap: 12, gridTemplateColumns: "repeat(3, 1fr)" }}>
            {["n", "p", "k"].map((unsur) => (
              <label key={unsur} style={gayaBidang}>
                <span style={gayaLabel}>{unsur.toUpperCase()}</span>
                <select style={gayaKontrol} value={form.hara_tanah[unsur]} onChange={ubahHara(unsur)}>
                  {TINGKAT_HARA.map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
              </label>
            ))}
          </div>
        </fieldset>
        <button type="submit" style={{ padding: "10px 16px", fontSize: 15, cursor: "pointer" }}>
          Hitung rekomendasi
        </button>
      </form>
      {pesan && <p role="alert">{pesan}</p>}
      <h2>Riwayat</h2>
      <ul>
        {daftar.map((r) => (
          <li key={r.id}>
            #{r.id} {r.nama_petani || "(tanpa nama)"} · {r.komoditas} {r.luas_ha} ha · Urea {r.dosis.urea_kg} kg
          </li>
        ))}
      </ul>
    </main>
  );
}
