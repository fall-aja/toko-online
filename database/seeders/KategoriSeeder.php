<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Category;

class KategoriSeeder extends Seeder
{
    public function run(): void
    {
        $categories = require database_path('data/kategori.php');

        foreach ($categories as $cat) {
            Category::updateOrCreate(
                ['nama_kategori' => $cat['nama_kategori']],
                ['deskripsi'     => $cat['deskripsi']]
            );
        }

        // Hapus kategori lama yang sudah tidak ada di daftar dan tidak memiliki produk
        $activeNames = array_column($categories, 'nama_kategori');
        Category::whereNotIn('nama_kategori', $activeNames)
            ->doesntHave('products')
            ->delete();
    }
}
