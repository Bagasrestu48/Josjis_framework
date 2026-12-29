
require('dotenv').config();

const express = require('express');
const cors = require('cors');
const { Pool } = require('pg');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const app = express();
const port = process.env.PORT || 3000;
const JWT_SECRET = process.env.JWT_SECRET;
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '1h';

if (!JWT_SECRET) {
    console.warn('PERINGATAN: JWT_SECRET belum di-set. Login dan endpoint admin tidak dapat digunakan.');
}

if (!process.env.DB_PASSWORD) {
    console.warn('PERINGATAN: DB_PASSWORD belum di-set, koneksi database kemungkinan gagal.');
}

// =====================================================
// KONEKSI DATABASE TAPAKE
// =====================================================

const pool = new Pool({
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT) || 5432,
    user: process.env.DB_USER || 'postgres',
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME || 'TAPAKE'
});

const SAMBUTAN = 'Selamat datang di TAPAKE, koleksi sepatu casual dan sport pilihan.';

const INFO_TOKO = {
    tentang_kami: 'Selamat datang di TAPAKE, toko sepatu casual dan sport.',
    kontak: 'Silakan hubungi kami melalui halaman kontak TAPAKE.'
};

// =====================================================
// MIDDLEWARE
// =====================================================

app.use(cors({
    origin: '*',
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization', 'ngrok-skip-browser-warning']
}));

app.use(express.json());

// Alias alamat lama
const ALAMAT_LAMA = ['/katalog', '/tentang-kami', '/kontak'];

app.use((req, res, next) => {
    if (ALAMAT_LAMA.some((p) => req.path === p || req.path.startsWith(p + '/'))) {
        req.url = '/api' + req.url;
    }
    next();
});

const ok = (res, data, status = 200) =>
    res.status(status).json({ success: true, data });

const fail = (res, status, message) =>
    res.status(status).json({ success: false, message });

const wrap = (fn) =>
    (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);

const isId = (v) => /^\d+$/.test(v) && Number(v) <= 2147483647;

const KOLOM_PUBLIK =
    'id_sepatu, nama_produk, kategori, harga, ukuran, warna, gambar, deskripsi';

// =====================================================
// LOGIN ADMIN
// Tabel admin_tapake:
// id_admin, username, password_hash
// =====================================================

app.post('/api/admin/login', wrap(async (req, res) => {
    const { username, password } = req.body || {};

    if (
        typeof username !== 'string' ||
        typeof password !== 'string' ||
        !username.trim() ||
        !password
    ) {
        return fail(res, 400, 'Username dan password wajib diisi.');
    }

    if (!JWT_SECRET) {
        return fail(res, 500, 'Konfigurasi JWT belum tersedia.');
    }

    const result = await pool.query(
        `SELECT id_admin, username, password_hash
         FROM admin_tapake
         WHERE username = $1`,
        [username.trim()]
    );

    if (result.rows.length === 0) {
        return fail(res, 401, 'Username atau password salah.');
    }

    const admin = result.rows[0];

    const passwordValid = await bcrypt.compare(
        password,
        admin.password_hash
    );

    if (!passwordValid) {
        return fail(res, 401, 'Username atau password salah.');
    }

    const token = jwt.sign(
        {
            id_admin: admin.id_admin,
            username: admin.username
        },
        JWT_SECRET,
        { expiresIn: JWT_EXPIRES_IN }
    );

    return ok(res, {
        message: 'Login berhasil.',
        token,
        admin: {
            id_admin: admin.id_admin,
            username: admin.username
        }
    });
}));

// =====================================================
// MIDDLEWARE AUTENTIKASI ADMIN MENGGUNAKAN JWT
// =====================================================

function adminOnly(req, res, next) {
    if (!JWT_SECRET) {
        return fail(res, 500, 'Konfigurasi JWT belum tersedia.');
    }

    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return fail(res, 401, 'Token autentikasi diperlukan.');
    }

    const token = authHeader.slice(7).trim();

    if (!token) {
        return fail(res, 401, 'Token autentikasi diperlukan.');
    }

    try {
        req.admin = jwt.verify(token, JWT_SECRET);
        next();
    } catch (error) {
        return fail(res, 401, 'Token tidak valid atau sudah kedaluwarsa.');
    }
}

// =====================================================
// DASHBOARD ADMIN
// =====================================================

app.get('/api/admin/dashboard', adminOnly, wrap(async (req, res) => {

    // Total seluruh sepatu
    const totalSepatu = await pool.query(
        'SELECT COUNT(*)::int AS total FROM sepatu'
    );

    // Total seluruh supplier
    const totalSupplier = await pool.query(
        'SELECT COUNT(*)::int AS total FROM supplier'
    );

    // Total kategori sepatu
    const totalKategori = await pool.query(
        'SELECT COUNT(DISTINCT kategori)::int AS total FROM sepatu'
    );

    // Jumlah sepatu berdasarkan kategori
    const sepatuPerKategori = await pool.query(`
        SELECT kategori, COUNT(*)::int AS jumlah
        FROM sepatu
        GROUP BY kategori
        ORDER BY kategori
    `);

    // Lima sepatu terbaru
    const sepatuTerbaru = await pool.query(`
        SELECT id_sepatu, nama_produk, kategori, harga, gambar
        FROM sepatu
        ORDER BY id_sepatu DESC
        LIMIT 5
    `);

    return ok(res, {
        total_sepatu: totalSepatu.rows[0].total,
        total_supplier: totalSupplier.rows[0].total,
        total_kategori: totalKategori.rows[0].total,
        sepatu_per_kategori: sepatuPerKategori.rows,
        sepatu_terbaru: sepatuTerbaru.rows
    });

}));

// =====================================================
// VALIDASI DATA SEPATU
// =====================================================

function validasiSepatu(b, parsial = false) {
    const err = [];

    const teks = [
        ['nama_produk', 100],
        ['kategori', 50],
        ['ukuran', 50],
        ['warna', 50],
        ['gambar', 255],
        ['deskripsi', 100]
    ];

    for (const [k, max] of teks) {
        if (parsial && b[k] === undefined) continue;

        if (typeof b[k] !== 'string' || !b[k].trim()) {
            err.push(`${k} wajib diisi`);
        } else if (b[k].length > max) {
            err.push(`${k} maksimal ${max} karakter`);
        }
    }

    if (!parsial || b.harga !== undefined) {
        if (!Number.isInteger(b.harga) || b.harga < 0) {
            err.push('harga harus bilangan bulat >= 0');
        }
    }

    if (
        b.id_supplier !== undefined &&
        b.id_supplier !== null &&
        !Number.isInteger(b.id_supplier)
    ) {
        err.push('id_supplier harus angka atau null');
    }

    return err;
}

const RINGKASAN_KATEGORI = `
    SELECT kategori, COUNT(*)::int AS jumlah,
           (array_agg(gambar ORDER BY id_sepatu DESC))[1] AS gambar_sampul
    FROM sepatu
    GROUP BY kategori
    ORDER BY kategori
`;

// =====================================================
// ENDPOINT PUBLIK (READ-ONLY)
// =====================================================

// BERANDA
app.get('/api/beranda', wrap(async (req, res) => {
    const kategori = (await pool.query(RINGKASAN_KATEGORI)).rows;

    const terbaru = (await pool.query(
        `SELECT ${KOLOM_PUBLIK}
         FROM sepatu
         ORDER BY id_sepatu DESC
         LIMIT 8`
    )).rows;

    ok(res, {
        sambutan: SAMBUTAN,
        kategori,
        sepatu_terbaru: terbaru
    });
}));

// TENTANG KAMI
app.get('/api/tentang-kami', (req, res) =>
    ok(res, { isi: INFO_TOKO.tentang_kami })
);

// KONTAK
app.get('/api/kontak', (req, res) =>
    ok(res, { isi: INFO_TOKO.kontak })
);

// =====================================================
// KATALOG
// =====================================================

// Pilihan kategori
app.get('/api/katalog', wrap(async (req, res) => {
    ok(res, (await pool.query(RINGKASAN_KATEGORI)).rows);
}));

// Daftar sepatu berdasarkan kategori
app.get('/api/katalog/:kategori', wrap(async (req, res) => {
    const { q, warna, harga_min, harga_max, urut } = req.query;

    const params = [req.params.kategori];
    const where = ['kategori ILIKE $1'];

    const add = (sql, val) => {
        params.push(val);
        where.push(sql.replace('$?', '$' + params.length));
    };

    if (q) add('nama_produk ILIKE $?', `%${q}%`);
    if (warna) add('warna ILIKE $?', `%${warna}%`);

    if (harga_min && isId(harga_min)) {
        add('harga >= $?', parseInt(harga_min));
    }

    if (harga_max && isId(harga_max)) {
        add('harga <= $?', parseInt(harga_max));
    }

    const urutan = {
        harga_asc: 'harga ASC',
        harga_desc: 'harga DESC',
        terbaru: 'id_sepatu DESC'
    }[urut] || 'id_sepatu ASC';

    const r = await pool.query(
        `SELECT ${KOLOM_PUBLIK}
         FROM sepatu
         WHERE ${where.join(' AND ')}
         ORDER BY ${urutan}`,
        params
    );

    if (!r.rows.length) {
        const ada = await pool.query(
            'SELECT 1 FROM sepatu WHERE kategori ILIKE $1 LIMIT 1',
            [req.params.kategori]
        );

        if (!ada.rows.length) {
            return fail(res, 404, 'Kategori tidak ditemukan.');
        }
    }

    ok(res, {
        kategori: req.params.kategori,
        jumlah: r.rows.length,
        sepatu: r.rows
    });
}));

// Detail sepatu berdasarkan kategori dan ID
app.get('/api/katalog/:kategori/detail/:id', wrap(async (req, res) => {
    if (!isId(req.params.id)) {
        return fail(res, 400, 'ID tidak valid.');
    }

    const r = await pool.query(
        `SELECT ${KOLOM_PUBLIK}
         FROM sepatu
         WHERE id_sepatu = $1 AND kategori ILIKE $2`,
        [req.params.id, req.params.kategori]
    );

    if (!r.rows.length) {
        return fail(res, 404, 'Sepatu tidak ditemukan di kategori ini.');
    }

    ok(res, r.rows[0]);
}));

// =====================================================
// ENDPOINT UMUM
// =====================================================

// Daftar kategori
app.get('/api/kategori', wrap(async (req, res) => {
    const r = await pool.query(
        'SELECT DISTINCT kategori FROM sepatu ORDER BY kategori'
    );

    ok(res, r.rows.map((x) => x.kategori));
}));

// Semua sepatu dengan pagination
app.get('/api/sepatu', wrap(async (req, res) => {
    const { kategori, q, warna, harga_min, harga_max, urut } = req.query;

    const page = Math.max(parseInt(req.query.page) || 1, 1);
    const limit = Math.min(
        Math.max(parseInt(req.query.limit) || 12, 1),
        100
    );

    const where = [];
    const params = [];

    const add = (sql, val) => {
        params.push(val);
        where.push(sql.replace('$?', '$' + params.length));
    };

    if (kategori) add('kategori ILIKE $?', kategori);
    if (warna) add('warna ILIKE $?', `%${warna}%`);
    if (q) add('nama_produk ILIKE $?', `%${q}%`);

    if (harga_min && isId(harga_min)) {
        add('harga >= $?', parseInt(harga_min));
    }

    if (harga_max && isId(harga_max)) {
        add('harga <= $?', parseInt(harga_max));
    }

    const clause = where.length
        ? 'WHERE ' + where.join(' AND ')
        : '';

    const urutan = {
        harga_asc: 'harga ASC',
        harga_desc: 'harga DESC',
        terbaru: 'id_sepatu DESC'
    }[urut] || 'id_sepatu ASC';

    const total = (await pool.query(
        `SELECT COUNT(*)::int AS n
         FROM sepatu ${clause}`,
        params
    )).rows[0].n;

    const rows = (await pool.query(
        `SELECT ${KOLOM_PUBLIK}
         FROM sepatu ${clause}
         ORDER BY ${urutan}
         LIMIT $${params.length + 1}
         OFFSET $${params.length + 2}`,
        [...params, limit, (page - 1) * limit]
    )).rows;

    res.json({
        success: true,
        data: rows,
        meta: {
            page,
            limit,
            total,
            total_halaman: Math.ceil(total / limit)
        }
    });
}));

// Detail sepatu berdasarkan ID
app.get('/api/sepatu/:id', wrap(async (req, res) => {
    if (!isId(req.params.id)) {
        return fail(res, 400, 'ID tidak valid.');
    }

    const r = await pool.query(
        `SELECT ${KOLOM_PUBLIK}
         FROM sepatu
         WHERE id_sepatu = $1`,
        [req.params.id]
    );

    if (!r.rows.length) {
        return fail(res, 404, 'Sepatu tidak ditemukan.');
    }

    ok(res, r.rows[0]);
}));

// =====================================================
// CRUD SEPATU (KHUSUS ADMIN)
// =====================================================

// READ: semua sepatu beserta nama supplier
app.get('/api/admin/sepatu', adminOnly, wrap(async (req, res) => {
    const r = await pool.query(`
        SELECT s.*, p.nama_supplier
        FROM sepatu s
        LEFT JOIN supplier p ON p.id_supplier = s.id_supplier
        ORDER BY s.id_sepatu
    `);

    ok(res, r.rows);
}));

// CREATE: tambah sepatu
app.post('/api/admin/sepatu', adminOnly, wrap(async (req, res) => {
    const b = req.body;
    const err = validasiSepatu(b);

    if (err.length) {
        return fail(res, 400, err.join(', '));
    }

    try {
        const r = await pool.query(
            `INSERT INTO sepatu
             (nama_produk, kategori, harga, ukuran, warna, gambar, deskripsi, id_supplier)
             VALUES ($1,$2,$3,$4,$5,$6,$7,$8)
             RETURNING *`,
            [
                b.nama_produk,
                b.kategori,
                b.harga,
                b.ukuran,
                b.warna,
                b.gambar,
                b.deskripsi,
                b.id_supplier ?? null
            ]
        );

        ok(res, r.rows[0], 201);

    } catch (e) {
        if (e.code === '23503') {
            return fail(res, 400, 'id_supplier tidak ditemukan.');
        }
        throw e;
    }
}));

// UPDATE: ubah data sepatu
app.put('/api/admin/sepatu/:id', adminOnly, wrap(async (req, res) => {
    if (!isId(req.params.id)) {
        return fail(res, 400, 'ID tidak valid.');
    }

    const lama = (await pool.query(
        'SELECT * FROM sepatu WHERE id_sepatu = $1',
        [req.params.id]
    )).rows[0];

    if (!lama) {
        return fail(res, 404, 'Sepatu tidak ditemukan.');
    }

    const err = validasiSepatu(req.body, true);

    if (err.length) {
        return fail(res, 400, err.join(', '));
    }

    const n = { ...lama, ...req.body };

    try {
        const r = await pool.query(
            `UPDATE sepatu
             SET nama_produk=$1, kategori=$2, harga=$3, ukuran=$4,
                 warna=$5, gambar=$6, deskripsi=$7, id_supplier=$8
             WHERE id_sepatu=$9
             RETURNING *`,
            [
                n.nama_produk,
                n.kategori,
                n.harga,
                n.ukuran,
                n.warna,
                n.gambar,
                n.deskripsi,
                n.id_supplier ?? null,
                lama.id_sepatu
            ]
        );

        ok(res, r.rows[0]);

    } catch (e) {
        if (e.code === '23503') {
            return fail(res, 400, 'id_supplier tidak ditemukan.');
        }
        throw e;
    }
}));

// DELETE: hapus sepatu
app.delete('/api/admin/sepatu/:id', adminOnly, wrap(async (req, res) => {
    if (!isId(req.params.id)) {
        return fail(res, 400, 'ID tidak valid.');
    }

    const r = await pool.query(
        'DELETE FROM sepatu WHERE id_sepatu = $1',
        [req.params.id]
    );

    if (!r.rowCount) {
        return fail(res, 404, 'Sepatu tidak ditemukan.');
    }

    ok(res, { pesan: 'Sepatu berhasil dihapus.' });
}));

// =====================================================
// CRUD SUPPLIER (KHUSUS ADMIN)
// =====================================================

// READ: semua supplier
app.get('/api/admin/supplier', adminOnly, wrap(async (req, res) => {
    ok(res, (await pool.query(
        'SELECT * FROM supplier ORDER BY id_supplier'
    )).rows);
}));

// READ: supplier berdasarkan ID
app.get('/api/admin/supplier/:id', adminOnly, wrap(async (req, res) => {
    if (!isId(req.params.id)) {
        return fail(res, 400, 'ID tidak valid.');
    }

    const r = await pool.query(
        'SELECT * FROM supplier WHERE id_supplier = $1',
        [req.params.id]
    );

    if (!r.rows.length) {
        return fail(res, 404, 'Supplier tidak ditemukan.');
    }

    ok(res, r.rows[0]);
}));

// CREATE: tambah supplier
app.post('/api/admin/supplier', adminOnly, wrap(async (req, res) => {
    const { nama_supplier, alamat, no_hp } = req.body;

    if (
        !nama_supplier ||
        typeof nama_supplier !== 'string' ||
        nama_supplier.length > 100
    ) {
        return fail(
            res,
            400,
            'nama_supplier wajib diisi (maksimal 100 karakter).'
        );
    }

    if (no_hp && String(no_hp).length > 15) {
        return fail(res, 400, 'no_hp maksimal 15 karakter.');
    }

    const r = await pool.query(
        `INSERT INTO supplier (nama_supplier, alamat, no_hp)
         VALUES ($1,$2,$3)
         RETURNING *`,
        [nama_supplier, alamat ?? null, no_hp ?? null]
    );

    ok(res, r.rows[0], 201);
}));

// UPDATE: ubah supplier
app.put('/api/admin/supplier/:id', adminOnly, wrap(async (req, res) => {
    if (!isId(req.params.id)) {
        return fail(res, 400, 'ID tidak valid.');
    }

    const lama = (await pool.query(
        'SELECT * FROM supplier WHERE id_supplier = $1',
        [req.params.id]
    )).rows[0];

    if (!lama) {
        return fail(res, 404, 'Supplier tidak ditemukan.');
    }

    const n = { ...lama, ...req.body };

    if (!n.nama_supplier || n.nama_supplier.length > 100) {
        return fail(res, 400, 'nama_supplier tidak valid.');
    }

    if (n.no_hp && String(n.no_hp).length > 15) {
        return fail(res, 400, 'no_hp maksimal 15 karakter.');
    }

    const r = await pool.query(
        `UPDATE supplier
         SET nama_supplier=$1, alamat=$2, no_hp=$3
         WHERE id_supplier=$4
         RETURNING *`,
        [
            n.nama_supplier,
            n.alamat ?? null,
            n.no_hp ?? null,
            lama.id_supplier
        ]
    );

    ok(res, r.rows[0]);
}));

// DELETE: hapus supplier
app.delete('/api/admin/supplier/:id', adminOnly, wrap(async (req, res) => {
    if (!isId(req.params.id)) {
        return fail(res, 400, 'ID tidak valid.');
    }

    try {
        const r = await pool.query(
            'DELETE FROM supplier WHERE id_supplier = $1',
            [req.params.id]
        );

        if (!r.rowCount) {
            return fail(res, 404, 'Supplier tidak ditemukan.');
        }

        ok(res, { pesan: 'Supplier berhasil dihapus.' });

    } catch (e) {
        if (e.code === '23503') {
            return fail(
                res,
                409,
                'Supplier masih dipakai oleh sepatu. Ubah atau hapus sepatunya dulu.'
            );
        }
        throw e;
    }
}));

// ======================================
// HEALTH CHECK
// ======================================

app.get('/health', (req, res) => {
    res.status(200).json({
        status: 'ok',
        message: 'Backend TAPAKE is running'
    });
});

// =====================================================
// 404 & ERROR HANDLER
// =====================================================

app.use((req, res) => {
    fail(res, 404, 'Endpoint tidak ditemukan.');
});

app.use((err, req, res, next) => {
    if (err.type === 'entity.parse.failed') {
        return fail(res, 400, 'JSON tidak valid.');
    }

    console.error(err);
    fail(res, 500, 'Terjadi kesalahan pada server.');
});

// =====================================================
// MENJALANKAN SERVER
// =====================================================

app.listen(port, () => {
    console.log(`API TAPAKE berjalan di http://localhost:${port}`);
});
