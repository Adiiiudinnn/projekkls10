const express = require('express');
const app = express();
const port = 3000;

// Middleware untuk parsing JSON
app.use(express.json());

// Data jam tangan (sebagai contoh, bisa diganti dengan database)
let watches = [
    { id: 1, brand: 'Rolex', model: 'Submariner', price: 8000 },
    { id: 2, brand: 'Omega', model: 'Speedmaster', price: 5000 },
    { id: 3, brand: 'Seiko', model: '5', price: 150 },
];

// Endpoint untuk mendapatkan semua jam tangan
app.get('/api/watches', (req, res) => {
    res.json(watches);
});

// Endpoint untuk mendapatkan jam tangan berdasarkan ID
app.get('/api/watches/:id', (req, res) => {
    const watch = watches.find(w => w.id === parseInt(req.params.id));
    if (!watch) return res.status(404).send('Jam tangan tidak ditemukan.');
    res.json(watch);
});

// Endpoint untuk menambahkan jam tangan baru
app.post('/api/watches', (req, res) => {
    const { brand, model, price } = req.body;
    const newWatch = {
        id: watches.length + 1,
        brand,
        model,
        price
    };
    watches.push(newWatch);
    res.status(201).json(newWatch);
});

// Endpoint untuk mengupdate jam tangan berdasarkan ID
app.put('/api/watches/:id', (req, res) => {
    const watch = watches.find(w => w.id === parseInt(req.params.id));
    if (!watch) return res.status(404).send('Jam tangan tidak ditemukan.');

    const { brand, model, price } = req.body;
    watch.brand = brand;
    watch.model = model;
    watch.price = price;

    res.json(watch);
});

// Endpoint untuk menghapus jam tangan berdasarkan ID
app.delete('/api/watches/:id', (req, res) => {
    const watchIndex = watches.findIndex(w => w.id === parseInt(req.params.id));
    if (watchIndex === -1) return res.status(404).send('Jam tangan tidak ditemukan.');

    watches.splice(watchIndex, 1);
    res.status(204).send();
});

// Menjalankan server
app.listen(port, () => {
    console.log(`API jam tangan berjalan di http://localhost:${port}`);
});
