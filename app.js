require('dotenv').config();
const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Rute Beranda Utama
app.get('/', (req, res) => {
  throw new Error('Simulasi Bug Produksi');
  res.json({
    aplikasi: process.env.APP_NAME || 'Portal Katalog TI',
    status: 'Server Aktif',
    versi: '1.0.0'
  });
});

// === AREA PENDAFTARAN RUTE MODUL TIM ===
// (Rute modul buku dan anggota akan ditambahkan di bawah baris ini)
const bukuRoutes = require('./routes/bukuRoutes');
const anggotaRoutes = require('./routes/anggotaRoutes');

app.use('/api/buku', bukuRoutes);
app.use('/api/anggota', anggotaRoutes);

app.listen(PORT, () => {
  console.log(`Server berjalan pada http://localhost:${PORT}`);
});