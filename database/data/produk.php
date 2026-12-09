<?php

/**
 * ============================================================================
 * DATA PRODUK & HARGA JUAL TOKO ONLINE RUPAKALA (KHUSUS PAKAIAN & FASHION)
 * ============================================================================
 * File ini adalah tempat utama untuk mengatur:
 * 1. nama_produk : Nama pakaian yang dijual
 * 2. kategori    : Nama kategori (harus cocok dengan di database/data/kategori.php)
 * 3. harga       : Harga jual dalam Rupiah (Rp) - CUKUP UBAH ANGKA INI UNTUK GANTI HARGA
 * 4. stok        : Jumlah ketersediaan barang di gudang
 * 5. berat       : Berat produk dalam satuan gram (gr)
 * 6. deskripsi   : Penjelasan bahan, potongan, dan keunggulan produk
 * 7. ukuran      : Array ukuran pakaian (misal: S, M, L, XL, XXL)
 * 8. warna       : Array pilihan warna produk dengan nama, hex kode warna, dan foto varian
 * 9. foto        : URL foto utama untuk katalog produk
 * 10. is_active  : 1 jika produk aktif dijual, 0 jika produk disembunyikan
 * ============================================================================
 */

return [
    // ------------------------------------------------------------------------
    // KATEGORI: Kaos & Polo
    // ------------------------------------------------------------------------
    [
        'nama_produk' => 'Polo Shirt Retro Hitam Kerah Putih',
        'kategori'    => 'Kaos & Polo',
        'harga'       => 18000,
        'stok'        => 35,
        'berat'       => 280,
        'deskripsi'   => 'Kaos polo retro premium warna hitam dengan kerah kontras putih gading dan kancing eksklusif. Bahan katun adem dan potongan rapi.',
        'foto'        => '/images/baju/baju1.png',
        'ukuran'      => ['S', 'M', 'L', 'XL', 'XXL'],
        'warna'       => [
            ['nama' => 'Hitam Retro', 'hex' => '#18181b', 'foto' => '/images/baju/baju1.png'],
            ['nama' => 'Charcoal Dark', 'hex' => '#27272a', 'foto' => '/images/baju/baju1_charcoal.png'],
        ],
        'is_active'   => 1,
    ],
    [
        'nama_produk' => 'Polo Shirt Pastel Biru Kerah Putih',
        'kategori'    => 'Kaos & Polo',
        'harga'       => 17000,
        'stok'        => 40,
        'berat'       => 280,
        'deskripsi'   => 'Polo shirt kasual warna baby blue pastel berkerah putih bersih dengan manset lengan kontras yang stylish.',
        'foto'        => '/images/baju/baju2.png',
        'ukuran'      => ['S', 'M', 'L', 'XL', 'XXL'],
        'warna'       => [
            ['nama' => 'Baby Blue', 'hex' => '#93c5fd', 'foto' => '/images/baju/baju2.png'],
            ['nama' => 'Sky Soft', 'hex' => '#bae6fd', 'foto' => '/images/baju/baju2_soft.png'],
        ],
        'is_active'   => 1,
    ],
    [
        'nama_produk' => 'Polo Shirt Vintage Cream Kerah Hijau',
        'kategori'    => 'Kaos & Polo',
        'harga'       => 19000,
        'stok'        => 30,
        'berat'       => 280,
        'deskripsi'   => 'Kaos polo bernuansa vintage warna cream dengan kerah dan lis manset forest green yang sangat elegan.',
        'foto'        => '/images/baju/baju3.png',
        'ukuran'      => ['S', 'M', 'L', 'XL', 'XXL'],
        'warna'       => [
            ['nama' => 'Vintage Cream', 'hex' => '#fef08a', 'foto' => '/images/baju/baju3.png'],
            ['nama' => 'Vanilla Warm', 'hex' => '#fef9c3', 'foto' => '/images/baju/baju3_vanilla.png'],
        ],
        'is_active'   => 1,
    ],
    [
        'nama_produk' => 'Polo Shirt Espresso Ribbed Kerah Garis',
        'kategori'    => 'Kaos & Polo',
        'harga'       => 215000,
        'stok'        => 25,
        'berat'       => 310,
        'deskripsi'   => 'Polo shirt rajut ribbed knit warna cokelat espresso dengan aksen garis putih ganda pada kerah dan ujung lengan.',
        'foto'        => '/images/baju/baju4.png',
        'ukuran'      => ['S', 'M', 'L', 'XL', 'XXL'],
        'warna'       => [
            ['nama' => 'Espresso Brown', 'hex' => '#451a03', 'foto' => '/images/baju/baju4.png'],
            ['nama' => 'Dark Mocha', 'hex' => '#5c2c16', 'foto' => '/images/baju/baju4_mocha.png'],
        ],
        'is_active'   => 1,
    ],
    [
        'nama_produk' => 'Kaos Oblong Cotton Combed 24s',
        'kategori'    => 'Kaos & Polo',
        'harga'       => 125000,
        'stok'        => 60,
        'berat'       => 220,
        'deskripsi'   => 'Kaos oblong polos berbahan 100% cotton combed 24s yang lembut, menyerap keringat, dan tidak menerawang dengan rib leher kokoh.',
        'foto'        => '/images/baju/baju5.png',
        'ukuran'      => ['S', 'M', 'L', 'XL', 'XXL'],
        'warna'       => [
            ['nama' => 'Off White', 'hex' => '#f5f5f4', 'foto' => '/images/baju/baju5.png'],
            ['nama' => 'Deep Navy', 'hex' => '#1e3a5f', 'foto' => '/images/baju/baju5_navy.png'],
        ],
        'is_active'   => 1,
    ],
    [
        'nama_produk' => 'Kaos Oversize Heavyweight 20s',
        'kategori'    => 'Kaos & Polo',
        'harga'       => 149000,
        'stok'        => 45,
        'berat'       => 290,
        'deskripsi'   => 'Kaos oversize potongan boxy drop-shoulder berbahan katun heavyweight 20s yang jatuh rapi dan tahan lama untuk gaya streetwear.',
        'foto'        => '/images/baju/baju6.png',
        'ukuran'      => ['M', 'L', 'XL', 'XXL'],
        'warna'       => [
            ['nama' => 'Charcoal Black', 'hex' => '#27272a', 'foto' => '/images/baju/baju6.png'],
            ['nama' => 'Sage Green', 'hex' => '#6b7f6e', 'foto' => '/images/baju/baju6_sage.png'],
        ],
        'is_active'   => 1,
    ],
    [
        'nama_produk' => 'Kaos Henley Lengan Pendek Premium',
        'kategori'    => 'Kaos & Polo',
        'harga'       => 159000,
        'stok'        => 38,
        'berat'       => 250,
        'deskripsi'   => 'Kaos henley bertekstur slub cotton breathable dengan plaket 3 kancing depan, memberikan tampilan kasual yang lebih rapi dan maskulin.',
        'foto'        => '/images/baju/baju7.png',
        'ukuran'      => ['S', 'M', 'L', 'XL', 'XXL'],
        'warna'       => [
            ['nama' => 'Warm Sand', 'hex' => '#d6c7b2', 'foto' => '/images/baju/baju7.png'],
            ['nama' => 'Olive Drab', 'hex' => '#556146', 'foto' => '/images/baju/baju7_olive.png'],
        ],
        'is_active'   => 1,
    ],

    // ------------------------------------------------------------------------
    // KATEGORI: Kemeja
    // ------------------------------------------------------------------------
    [
        'nama_produk' => 'Kemeja Linen Casual Earth Tone',
        'kategori'    => 'Kemeja',
        'harga'       => 189000,
        'stok'        => 35,
        'berat'       => 280,
        'deskripsi'   => 'Kemeja lengan panjang berbahan pure linen adem dengan kancing natural, potongan regular fit, cocok untuk outfit santai maupun semi formal.',
        'foto'        => '/images/kemeja/kemeja1.png',
        'ukuran'      => ['S', 'M', 'L', 'XL', 'XXL'],
        'warna'       => [
            ['nama' => 'Broken White', 'hex' => '#fdfbf7', 'foto' => '/images/kemeja/kemeja1.png'],
            ['nama' => 'Charcoal Tone', 'hex' => '#3f3f46', 'foto' => '/images/kemeja/kemeja1_charcoal.png'],
        ],
        'is_active'   => 1,
    ],
    [
        'nama_produk' => 'Kemeja Oxford Lengan Panjang Classic',
        'kategori'    => 'Kemeja',
        'harga'       => 205000,
        'stok'        => 32,
        'berat'       => 310,
        'deskripsi'   => 'Kemeja katun Oxford tenun padat dengan kerah button-down dan saku dada fungsional, ideal untuk kerja maupun acara smart-casual.',
        'foto'        => '/images/kemeja/kemeja2.png',
        'ukuran'      => ['S', 'M', 'L', 'XL', 'XXL'],
        'warna'       => [
            ['nama' => 'Sky Blue', 'hex' => '#93c5fd', 'foto' => '/images/kemeja/kemeja2.png'],
            ['nama' => 'Deep Navy', 'hex' => '#1e3a5f', 'foto' => '/images/kemeja/kemeja2_navy.png'],
        ],
        'is_active'   => 1,
    ],
    [
        'nama_produk' => 'Kemeja Flanel Tartan Kotak Classic',
        'kategori'    => 'Kemeja',
        'harga'       => 219000,
        'stok'        => 30,
        'berat'       => 340,
        'deskripsi'   => 'Kemeja flanel lengan panjang berbahan brushed cotton yang hangat dan halus dengan motif kotak tartan klasik serta satu saku dada.',
        'foto'        => '/images/kemeja/kemeja3.png',
        'ukuran'      => ['S', 'M', 'L', 'XL', 'XXL'],
        'warna'       => [
            ['nama' => 'Red Tartan', 'hex' => '#991b1b', 'foto' => '/images/kemeja/kemeja3.png'],
            ['nama' => 'Navy Tartan', 'hex' => '#1e3a5f', 'foto' => '/images/kemeja/kemeja3_navy.png'],
        ],
        'is_active'   => 1,
    ],

    // ------------------------------------------------------------------------
    // KATEGORI: Hoodie & Sweater
    // ------------------------------------------------------------------------
    [
        'nama_produk' => 'Heavyweight Hoodie Oversize 330gsm',
        'kategori'    => 'Hoodie & Sweater',
        'harga'       => 245000,
        'stok'        => 40,
        'berat'       => 650,
        'deskripsi'   => 'Hoodie fleece tebal 330gsm dengan potongan oversize minimalis, saku kanguru empuk, dan jahitan rapi ganda.',
        'foto'        => '/images/hoodie/hoodie1.png',
        'ukuran'      => ['M', 'L', 'XL', 'XXL'],
        'warna'       => [
            ['nama' => 'Charcoal Heather', 'hex' => '#4b5563', 'foto' => '/images/hoodie/hoodie1.png'],
            ['nama' => 'Onyx Black', 'hex' => '#18181b', 'foto' => '/images/hoodie/hoodie1_black.png'],
        ],
        'is_active'   => 1,
    ],
    [
        'nama_produk' => 'Sweater Knit Crewneck Classic',
        'kategori'    => 'Hoodie & Sweater',
        'harga'       => 235000,
        'stok'        => 28,
        'berat'       => 520,
        'deskripsi'   => 'Sweater rajut cable knit berbahan cotton-acrylic lembut yang tidak gatal di kulit, lengkap dengan rib elastis pada leher, manset, dan pinggang.',
        'foto'        => '/images/hoodie/sweater1.png',
        'ukuran'      => ['S', 'M', 'L', 'XL', 'XXL'],
        'warna'       => [
            ['nama' => 'Forest Green', 'hex' => '#14532d', 'foto' => '/images/hoodie/sweater1.png'],
            ['nama' => 'Oatmeal Cream', 'hex' => '#e7dcc8', 'foto' => '/images/hoodie/sweater1_oatmeal.png'],
        ],
        'is_active'   => 1,
    ],
    [
        'nama_produk' => 'Zip Hoodie Fleece Minimalist',
        'kategori'    => 'Hoodie & Sweater',
        'harga'       => 265000,
        'stok'        => 36,
        'berat'       => 680,
        'deskripsi'   => 'Zip hoodie fleece tebal dengan resleting metalik penuh di bagian depan, tudung berlapis ganda, saku belah kanguru, dan rib manset elastis.',
        'foto'        => '/images/hoodie/hoodie2.png',
        'ukuran'      => ['M', 'L', 'XL', 'XXL'],
        'warna'       => [
            ['nama' => 'Jet Black', 'hex' => '#18181b', 'foto' => '/images/hoodie/hoodie2.png'],
            ['nama' => 'Heather Grey', 'hex' => '#6b7280', 'foto' => '/images/hoodie/hoodie2_grey.png'],
        ],
        'is_active'   => 1,
    ],
    [
        'nama_produk' => 'Crewneck Sweatshirt Terry Fleece',
        'kategori'    => 'Hoodie & Sweater',
        'harga'       => 215000,
        'stok'        => 42,
        'berat'       => 540,
        'deskripsi'   => 'Crewneck sweatshirt berbahan cotton french terry lembut dengan detail jahitan V-stitch klasik di leher dan potongan regular fit nyaman.',
        'foto'        => '/images/hoodie/sweater2.png',
        'ukuran'      => ['S', 'M', 'L', 'XL', 'XXL'],
        'warna'       => [
            ['nama' => 'Maroon Burgundy', 'hex' => '#6b1d2f', 'foto' => '/images/hoodie/sweater2.png'],
            ['nama' => 'Classic Navy', 'hex' => '#1e3a5f', 'foto' => '/images/hoodie/sweater2_navy.png'],
        ],
        'is_active'   => 1,
    ],

    // ------------------------------------------------------------------------
    // KATEGORI: Jaket & Outerwear
    // ------------------------------------------------------------------------
    [
        'nama_produk' => 'Jaket Harrington Classic Vintage Cream',
        'kategori'    => 'Jaket & Outerwear',
        'harga'       => 289000,
        'stok'        => 35,
        'berat'       => 550,
        'deskripsi'   => 'Jaket harrington klasik warna cream gading dengan kerah kasual, resleting silver depan, saku samping, dan aksen bordir ikonik. Bahan katun twill berfuring adem.',
        'foto'        => '/images/jaket/jaket1.png',
        'ukuran'      => ['S', 'M', 'L', 'XL', 'XXL'],
        'warna'       => [
            ['nama' => 'Cream Gading', 'hex' => '#f5efe6', 'foto' => '/images/jaket/jaket1.png'],
            ['nama' => 'Beige Khaki', 'hex' => '#d4c5b9', 'foto' => '/images/jaket/jaket1_khaki.png'],
            ['nama' => 'Midnight Black', 'hex' => '#18181b', 'foto' => '/images/jaket/jaket1_black.png'],
        ],
        'is_active'   => 1,
    ],
    [
        'nama_produk' => 'Jaket Varsity Two-Tone Navy White',
        'kategori'    => 'Jaket & Outerwear',
        'harga'       => 295000,
        'stok'        => 28,
        'berat'       => 680,
        'deskripsi'   => 'Jaket varsity bernuansa vintage warna biru navy dengan aksen kontras panel bahu dan lis saku putih gading. Dilengkapi kancing snap button dan rib bergaris elastis.',
        'foto'        => '/images/jaket/jaket2.png',
        'ukuran'      => ['S', 'M', 'L', 'XL', 'XXL'],
        'warna'       => [
            ['nama' => 'Varsity Navy', 'hex' => '#1e3a5f', 'foto' => '/images/jaket/jaket2.png'],
            ['nama' => 'Midnight Navy', 'hex' => '#0f172a', 'foto' => '/images/jaket/jaket2_midnight.png'],
            ['nama' => 'Forest Emerald', 'hex' => '#14532d', 'foto' => '/images/jaket/jaket2_emerald.png'],
        ],
        'is_active'   => 1,
    ],
    [
        'nama_produk' => 'Jaket Suede Biker Classic Brown',
        'kategori'    => 'Jaket & Outerwear',
        'harga'       => 345000,
        'stok'        => 22,
        'berat'       => 750,
        'deskripsi'   => 'Jaket moto biker bahan faux suede premium warna cokelat karamel dengan resleting asimetris metalik, kerah notch lapel, dan saku zipper modern.',
        'foto'        => '/images/jaket/jaket3.png',
        'ukuran'      => ['S', 'M', 'L', 'XL', 'XXL'],
        'warna'       => [
            ['nama' => 'Caramel Suede', 'hex' => '#8b5a2b', 'foto' => '/images/jaket/jaket3.png'],
            ['nama' => 'Dark Chestnut', 'hex' => '#5c3a21', 'foto' => '/images/jaket/jaket3_chestnut.png'],
            ['nama' => 'Dark Tan', 'hex' => '#78350f', 'foto' => '/images/jaket/jaket3_tan.png'],
        ],
        'is_active'   => 1,
    ],
    [
        'nama_produk' => 'Jaket Denim Trucker Vintage Wash',
        'kategori'    => 'Jaket & Outerwear',
        'harga'       => 329000,
        'stok'        => 26,
        'berat'       => 780,
        'deskripsi'   => 'Jaket denim model trucker klasik berbahan katun denim tebal 13oz dengan efek vintage wash alami, dua saku dada flap, dan kancing logam antik.',
        'foto'        => '/images/jaket/jaket4.png',
        'ukuran'      => ['S', 'M', 'L', 'XL', 'XXL'],
        'warna'       => [
            ['nama' => 'Vintage Indigo', 'hex' => '#3b5998', 'foto' => '/images/jaket/jaket4.png'],
            ['nama' => 'Washed Black', 'hex' => '#27272a', 'foto' => '/images/jaket/jaket4_black.png'],
        ],
        'is_active'   => 1,
    ],
    [
        'nama_produk' => 'Jaket Parka Utility Anti Angin',
        'kategori'    => 'Jaket & Outerwear',
        'harga'       => 369000,
        'stok'        => 24,
        'berat'       => 720,
        'deskripsi'   => 'Jaket parka outdoor minimalis dengan lapisan penahan angin, tudung pelindung, plaket kancing storm-flap, dan dua saku utilitas besar.',
        'foto'        => '/images/jaket/jaket5.png',
        'ukuran'      => ['M', 'L', 'XL', 'XXL'],
        'warna'       => [
            ['nama' => 'Stone Khaki', 'hex' => '#8c7a6b', 'foto' => '/images/jaket/jaket5.png'],
            ['nama' => 'Army Olive', 'hex' => '#4b5320', 'foto' => '/images/jaket/jaket5_olive.png'],
        ],
        'is_active'   => 1,
    ],

    // ------------------------------------------------------------------------
    // KATEGORI: Celana & Bawahan
    // ------------------------------------------------------------------------
    [
        'nama_produk' => 'Celana Chino Slim Fit Stretch',
        'kategori'    => 'Celana & Bawahan',
        'harga'       => 179000,
        'stok'        => 50,
        'berat'       => 420,
        'deskripsi'   => 'Celana panjang chino berbahan katun twill stretch yang lentur, rapi, dan nyaman dipakai seharian untuk kerja maupun hangout.',
        'foto'        => '/images/celana/celana1.png',
        'ukuran'      => ['S', 'M', 'L', 'XL', 'XXL'],
        'warna'       => [
            ['nama' => 'Khaki Beige', 'hex' => '#c8b08e', 'foto' => '/images/celana/celana1.png'],
            ['nama' => 'Jet Black', 'hex' => '#18181b', 'foto' => '/images/celana/celana1_black.png'],
        ],
        'is_active'   => 1,
    ],
    [
        'nama_produk' => 'Celana Cargo Relaxed Utility',
        'kategori'    => 'Celana & Bawahan',
        'harga'       => 229000,
        'stok'        => 34,
        'berat'       => 480,
        'deskripsi'   => 'Celana cargo potongan relaxed fit berbahan katun ripstop kokoh dengan dua saku samping berpenutup flap yang fungsional dan modern.',
        'foto'        => '/images/celana/celana2.png',
        'ukuran'      => ['S', 'M', 'L', 'XL', 'XXL'],
        'warna'       => [
            ['nama' => 'Olive Green', 'hex' => '#556146', 'foto' => '/images/celana/celana2.png'],
            ['nama' => 'Slate Charcoal', 'hex' => '#475569', 'foto' => '/images/celana/celana2_slate.png'],
        ],
        'is_active'   => 1,
    ],
];
