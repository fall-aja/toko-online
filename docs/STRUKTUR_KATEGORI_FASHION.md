# Struktur Kategori & Arsitektur Toko Online Pakaian (Fashion)

Dokumen ini merangkum penyesuaian toko online **RupaKala** agar berfokus **100% pada produk pakaian/busana (fashion)**, tanpa kategori buku, elektronik, maupun perlengkapan rumah tangga.

---

## 1. Cakupan Kategori Pakaian & Busana

Untuk toko online yang khusus menjual pakaian, pengelompokan kategori disusun berdasarkan **jenis busana** agar pembeli mudah memfilter katalog sesuai kebutuhan berpakaian (dari atasan hingga bawahan):

| No | Nama Kategori | Cakupan Produk di Dalamnya | Variasi Ukuran Umum |
|----|---------------|----------------------------|---------------------|
| 1 | **Kaos & Polo** | Kaos oblong (*t-shirt* 20s/24s/30s), *polo shirt*, kaos *oversize*, *henley* | `S`, `M`, `L`, `XL`, `XXL` |
| 2 | **Kemeja** | Kemeja kasual linen, kemeja *oxford*, kemeja flanel, kemeja lengan pendek/panjang | `S`, `M`, `L`, `XL`, `XXL` |
| 3 | **Hoodie & Sweater** | *Hoodie pullover*, *zip hoodie*, *crewneck sweatshirt*, *knit sweater* / rajut | `S`, `M`, `L`, `XL`, `XXL` |
| 4 | **Jaket & Outerwear** | Jaket *harrington*, jaket *varsity*, jaket *suede/biker*, jaket denim, parka, *cardigan* | `S`, `M`, `L`, `XL`, `XXL` |
| 5 | **Celana & Bawahan** | Celana *chino*, celana *cargo*, celana denim/jeans, celana bahan, *jogger*, celana pendek | `S`–`XXL` atau nomor `28`–`36` |

> **Catatan Pengembangan Opsional:** Jika di kemudian hari toko diperluas ke fashion non-busana, Anda cukup menambahkan kategori seperti **Sepatu & Alas Kaki**, **Tas & Dompet**, **Busana Muslim / Hijab**, atau **Aksesoris Fashion** (topi, ikat pinggang, kacamata) di `database/data/kategori.php`.

---

## 2. Kesesuaian dengan Diagram ERD (`ERD Toko-Online.png`)

Struktur **7 tabel** pada `docs/ERD Toko-Online.png` sudah sepenuhnya mendukung kebutuhan toko pakaian/fashion tanpa perlu mengubah struktur kolom atau relasi tabel:

1. **`CATEGORIES`** (`category_id`, `nama_kategori`, `deskripsi`): Menyimpan 5 kategori pakaian di atas.
2. **`PRODUCTS`** (`product_id`, `category_id`, `nama_produk`, `deskripsi`, `harga`, `stok`, `berat_gram`, `ukuran` [JSON], `warna` [JSON], `is_active`):
   - Kolom `ukuran` menyimpan array pilihan ukuran pakaian, misalnya `["S", "M", "L", "XL", "XXL"]`.
   - Kolom `warna` menyimpan array objek warna beserta kode hex dan foto varian masing-masing (misal nama warna, `hex`, `foto`).
   - Kolom `berat_gram` dipakai untuk estimasi berat paket pakaian saat checkout.
3. **`CART_ITEMS`** (`cart_item_id`, `user_id`, `product_id`, `ukuran`, `warna`, `jumlah`): Menyimpan pilihan ukuran dan warna pakaian spesifik yang dimasukkan ke keranjang.
4. **`USERS`**, **`ORDERS`**, **`ORDER_ITEMS`**, **`PAYMENTS`**: Mengelola akun pelanggan, pesanan checkout, rincian item beserta varian yang dibeli pada `order_items.nama_produk`, dan status pembayaran (`Transfer Bank`, `E-Wallet`, `Bayar di Tempat - COD`).

---

## 3. Kesesuaian dengan Flowchart (`Flowchart Toko-Online.png`)

Lima tahap pada `docs/Flowchart Toko-Online.png` berjalan langsung untuk alur belanja pakaian:

1. **Tahap 1 — Autentikasi Pengguna**: Login atau registrasi pelanggan untuk menyimpan alamat pengiriman dan riwayat belanja.
2. **Tahap 2 — Katalog dan Keranjang**:
   - Pembeli melihat daftar pakaian, mencari produk, memfilter berdasarkan 5 kategori pakaian (`Kaos & Polo`, `Kemeja`, `Hoodie & Sweater`, `Jaket & Outerwear`, `Celana & Bawahan`), dan mengurutkan harga.
   - Pembeli memilih **produk, ukuran (`S`–`XXL`), dan warna** (foto produk otomatis berganti sesuai varian warna yang dipilih), lalu memilih *Tambahkan ke keranjang* atau *Beli sekarang*.
3. **Tahap 3 — Checkout dan Pembayaran**: Mengisi/konfirmasi alamat pengiriman serta memilih metode `COD`, `E-Wallet`, atau `Transfer Bank`.
4. **Tahap 4 — Proses Pesanan di Server**: Mengecek kecukupan stok, menyimpan ke `orders`, `payments`, `order_items`, mengurangi stok, dan commit transaksi.
5. **Tahap 5 — Hasil Pesanan**: Menampilkan notifikasi berhasil, menyimpan ke Riwayat Pesanan, dan memperbarui status pengiriman (`shipped` hingga `completed`).

---

## 4. File yang Dikelola untuk Kategori & Produk

- Daftar kategori: `database/data/kategori.php`
- Daftar produk, harga, stok, ukuran, dan warna: `database/data/produk.php`
- Pemetaan foto katalog frontend: `resources/js/data/productPhotos.js`
- Seeder database: `database/seeders/KategoriSeeder.php` dan `database/seeders/ProdukSeeder.php`
