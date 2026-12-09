import { useEffect, useState } from "react";
import { KOMODITAS, TINGKAT_HARA } from "./lib/validasi.mjs";
import { kirimRekomendasi } from "./lib/rekomendasi.mjs";
import { susunKartu } from "./lib/kartu.mjs";
import { susunCatatan } from "./lib/catatan.mjs";
import { Input } from "./components/ui/input.jsx";
import { Select } from "./components/ui/select.jsx";
import { Button } from "./components/ui/button.jsx";
import { Card, CardHeader, CardTitle, CardContent } from "./components/ui/card.jsx";

const API = import.meta.env.VITE_API_URL || "http://localhost:8080";
const FORM_KOSONG = { nama_petani: "", komoditas: "padi", luas_ha: "", hara_tanah: { n: "sedang", p: "sedang", k: "sedang" } };

const gayaBidang = { display: "grid", gap: 4 };
const gayaLabel = { fontSize: 14, fontWeight: 600 };

export default function App() {
  const [form, setForm] = useState(FORM_KOSONG);
  const [pesan, setPesan] = useState("");
  const [rekomendasi, setRekomendasi] = useState(null);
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
    const { galat, pesan: pesanHasil, data } = await kirimRekomendasi({ api: API, form });
    if (galat) {
      setPesan(galat);
      setRekomendasi(null);
      return;
    }
    setPesan(pesanHasil);
    setRekomendasi(data);
    setForm(FORM_KOSONG);
    muat();
  }

  const ubah = (k) => (e) => setForm({ ...form, [k]: e.target.value });
  const ubahHara = (k) => (e) => setForm({ ...form, hara_tanah: { ...form.hara_tanah, [k]: e.target.value } });
  const kartu = susunKartu(rekomendasi);
  const catatan = susunCatatan();

  return (
    <main>
      <h1>Rekomendasi Dosis Pupuk</h1>
      <Card
        role="note"
        aria-label={catatan.judul}
        style={{ borderColor: "#f0c36d", background: "#fffbeb", marginBottom: 24 }}
      >
        <CardHeader>
          <CardTitle style={{ color: "#8a5a00" }}>{catatan.judul}</CardTitle>
        </CardHeader>
        <CardContent>
          <p style={{ margin: 0, color: "#8a5a00" }}>{catatan.teks}</p>
        </CardContent>
      </Card>
      <form onSubmit={kirim} style={{ display: "grid", gap: 16, marginBottom: 24 }}>
        <div style={{ display: "grid", gap: 12, gridTemplateColumns: "1fr 1fr" }}>
          <label style={gayaBidang}>
            <span style={gayaLabel}>Nama petani</span>
            <Input placeholder="Contoh: Pak Tani" value={form.nama_petani} onChange={ubah("nama_petani")} />
          </label>
          <label style={gayaBidang}>
            <span style={gayaLabel}>Komoditas</span>
            <Select value={form.komoditas} onChange={ubah("komoditas")}>
              {KOMODITAS.map((k) => (
                <option key={k}>{k}</option>
              ))}
            </Select>
          </label>
        </div>
        <label style={gayaBidang}>
          <span style={gayaLabel}>Luas lahan (ha)</span>
          <Input placeholder="Contoh: 1.5" inputMode="decimal" value={form.luas_ha} onChange={ubah("luas_ha")} />
        </label>
        <fieldset style={{ border: "1px solid #ddd", borderRadius: 8, padding: 12 }}>
          <legend style={gayaLabel}>Hara tanah (N / P / K)</legend>
          <div style={{ display: "grid", gap: 12, gridTemplateColumns: "repeat(3, 1fr)" }}>
            {["n", "p", "k"].map((unsur) => (
              <label key={unsur} style={gayaBidang}>
                <span style={gayaLabel}>{unsur.toUpperCase()}</span>
                <Select value={form.hara_tanah[unsur]} onChange={ubahHara(unsur)}>
                  {TINGKAT_HARA.map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </Select>
              </label>
            ))}
          </div>
        </fieldset>
        <Button type="submit">Hitung rekomendasi</Button>
      </form>
      {pesan && <p role="alert">{pesan}</p>}
      {kartu.length > 0 && (
        <section aria-label="Rekomendasi pupuk" style={{ display: "grid", gap: 12, marginBottom: 24 }}>
          {kartu.map((k) => (
            <Card key={k.nama}>
              <CardHeader>
                <CardTitle>{k.nama}</CardTitle>
              </CardHeader>
              <CardContent>
                <p style={{ margin: 0 }}>
                  Dosis: <strong>{k.dosisKg} kg</strong>
                </p>
                <p style={{ margin: 0 }}>
                  Jumlah: <strong>{k.karung} karung</strong> (50 kg)
                </p>
              </CardContent>
            </Card>
          ))}
        </section>
      )}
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
