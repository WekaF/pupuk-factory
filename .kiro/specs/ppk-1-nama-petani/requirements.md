# PPK-1 · Nama Petani Wajib Diisi — Requirements

**Requirement 1 (validasi backend)**
KETIKA klien mengirim POST /rekomendasi tanpa field `nama_petani`, dengan `nama_petani` berisi string kosong (`""`), atau hanya berisi spasi, MAKA sistem HARUS menolak permintaan dengan status 400 dan body `{"error": "Nama petani wajib diisi"}`.

**Requirement 2 (permintaan valid tetap diterima)**
KETIKA klien mengirim POST /rekomendasi dengan `nama_petani` terisi (misal "Pak Tani") dan data lain valid, MAKA sistem HARUS menerima permintaan dan mengembalikan status 201.

**Requirement 3 (validasi form web)**
KETIKA pengguna submit form web dengan nama petani kosong, MAKA sistem HARUS menolak pengiriman dan menampilkan pesan "Nama petani wajib diisi" sebelum request dikirim ke POST /rekomendasi.

## Di luar lingkup
Batas panjang nama, format/regex nama, endpoint lain selain POST /rekomendasi, data riwayat lama yang sudah tersimpan tanpa nama, tata letak form.
