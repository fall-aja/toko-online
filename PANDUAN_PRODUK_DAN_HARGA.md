# 📦 Panduan Pengelolaan Produk, Harga, & Kategori — RupaKala (Fashion & Pakaian)

File-file data sudah dipisahkan ke dalam folder khusus agar Anda **sangat mudah menemukan dan mengedit harga jual pakaian**, stok, pilihan ukuran, varian warna, deskripsi, foto, maupun kategori fashion.

---

## 📁 Struktur Folder Data

```text
toko-online/
├── docs/
│   ├── ERD Toko-Online.png                Diagram relasi 7 tabel database
│   ├── Flowchart Toko-Online.png          Diagram 5 tahap alur belanja
│   └── STRUKTUR_KATEGORI_FASHION.md       Penjelasan cakupan kategori & pemetaan ERD/Flowchart
├── database/
│   ├── data/                              FOLDER UTAMA DATA (SANGAT MUDAH DICARI)
│   │   ├── produk.php                     Tempat mengatur NAMA PRODUK, HARGA (Rp), UKURAN, WARNA, STOK
│   │   ├── kategori.php                   Tempat mengatur DAFTAR KATEGORI PAKAIAN
│   │   └── pengguna.php                   Tempat data AKUN PENGGUNA DEMO
│   └── seeders/
│       ├── ProdukSeeder.php               Seeder khusus produk & harga
│       ├── KategoriSeeder.php             Seeder khusus kategori
│       ├── UserSeeder.php                 Seeder khusus user
│       ├── TransaksiSeeder.php            Seeder khusus riwayat transaksi
│       └── DatabaseSeeder.php             Seeder induk yang memanggil semuanya
│
└── resources/
    └── js/
        └── data/
            └── productPhotos.js           Daftar link foto katalog produk
```

---

## 👕 Daftar Kategori Aktif (Khusus Pakaian / Busana)

1. **Kaos & Polo** — Kaos kasual dan polo shirt berbahan katun premium.
2. **Kemeja** — Kemeja linen dan oxford untuk gaya kasual maupun semi-formal.
3. **Hoodie & Sweater** — Hoodie fleece heavyweight, crewneck, dan sweater rajut.
4. **Jaket & Outerwear** — Jaket harrington, varsity, suede biker, dan luaran.
5. **Celana & Bawahan** — Celana chino, celana cargo, dan bawahan kasual.

---

## 🏷️ 1. Cara Mengubah Harga Produk

Buka file: **`database/data/produk.php`**

Cari nama produk yang ingin diubah harganya, lalu ganti nilai pada bagian `'harga'`:

```php
[
    'nama_produk' => 'Polo Shirt Retro Hitam Kerah Putih',
    'kategori'    => 'Kaos & Polo',
    'harga'       => 185000, // Untuk ganti harga (Rupiah)
    'stok'        => 35,     // Untuk mengubah jumlah stok
    'berat'       => 280,
    'deskripsi'   => 'Kaos polo retro premium warna hitam dengan kerah kontras putih gading...',
    'foto'        => '/images/baju/baju1.png',
    'ukuran'      => ['S', 'M', 'L', 'XL', 'XXL'],
    'warna'       => [
        ['nama' => 'Hitam Retro', 'hex' => '#18181b', 'foto' => '/images/baju/baju1.png'],
        ['nama' => 'Charcoal Dark', 'hex' => '#27272a', 'foto' => '/images/baju/baju1_charcoal.png'],
    ],
    'is_active'   => 1,
],
```

---

## ➕ 2. Cara Menambah Produk Pakaian Baru

1. Buka **`database/data/produk.php`** dan tambahkan blok data produk baru (pastikan `'kategori'` cocok dengan salah satu nama di `database/data/kategori.php`):

```php
[
    'nama_produk' => 'Celana Chino Slim Fit Stretch',
    'kategori'    => 'Celana & Bawahan',
    'harga'       => 219000,
    'stok'        => 40,
    'berat'       => 420,
    'deskripsi'   => 'Celana panjang chino katun twill stretch dengan potongan rapi.',
    'foto'        => '/images/celana/celana1.png',
    'ukuran'      => ['S', 'M', 'L', 'XL', 'XXL'],
    'warna'       => [
        ['nama' => 'Khaki Beige', 'hex' => '#c8b08e', 'foto' => '/images/celana/celana1.png'],
        ['nama' => 'Jet Black', 'hex' => '#18181b', 'foto' => '/images/celana/celana1_black.png'],
    ],
    'is_active'   => 1,
],
```

2. Daftarkan juga nama produk dan URL foto utamanya di **`resources/js/data/productPhotos.js`**, lalu jalankan `npm run build` agar bundel frontend diperbarui.

---

## 🔄 3. Menerapkan Perubahan ke Database MySQL

Setelah mengubah file `database/data/kategori.php` atau `database/data/produk.php`, jalankan perintah berikut di terminal:

```bash
php artisan db:seed --class=KategoriSeeder
php artisan db:seed --class=ProdukSeeder
```

> **Tips Aman:** `ProdukSeeder` menggunakan `updateOrCreate` sehingga perubahan harga, stok, ukuran, warna, dan kategori langsung terupdate ke MySQL tanpa menghapus riwayat transaksi yang sudah ada!
