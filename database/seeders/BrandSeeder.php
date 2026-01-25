<?php

namespace Database\Seeders;

use App\Models\Brand;
use Illuminate\Database\Seeder;

class BrandSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $brands = [
            [
                'name' => 'Eiger',
                'description' => 'Brand outdoor gear lokal terbaik dari Indonesia',
                'website' => 'https://eigeradventure.com',
                'is_active' => true,
                'logo' => 'brands/eiger.png',
                'image' => 'brands/eiger-cover.jpg',
            ],
            [
                'name' => 'Consina',
                'description' => 'Peralatan outdoor berkualitas untuk adventure',
                'website' => 'https://consina.co.id',
                'is_active' => true,
                'logo' => 'brands/consina.png',
                'image' => 'brands/consina-cover.jpg',
            ],
            [
                'name' => 'Arei',
                'description' => 'Indonesia outdoor and lifestyle brand',
                'website' => 'https://areioutdoorgear.com',
                'is_active' => true,
                'logo' => 'brands/arei.png',
                'image' => 'brands/arei-cover.jpg',
            ],
            [
                'name' => 'Deuter',
                'description' => 'German brand untuk tas gunung dan carrier premium',
                'website' => 'https://deuter.com',
                'is_active' => true,
                'logo' => 'brands/deuter.png',
                'image' => 'brands/deuter-cover.jpg',
            ],
            [
                'name' => 'The North Face',
                'description' => 'Premium outdoor brand dari Amerika',
                'website' => 'https://thenorthface.com',
                'is_active' => true,
                'logo' => 'brands/tnf.png',
                'image' => 'brands/tnf-cover.jpg',
            ],
            [
                'name' => 'Rei',
                'description' => 'Brand outdoor lokal dengan kualitas terjamin',
                'website' => null,
                'is_active' => true,
                'logo' => 'brands/rei.png',
                'image' => 'brands/rei-cover.jpg',
            ],
            [
                'name' => 'Osprey',
                'description' => 'Specialized dalam tas carrier dan daypack',
                'website' => 'https://osprey.com',
                'is_active' => true,
                'logo' => 'brands/osprey.png',
                'image' => 'brands/osprey-cover.jpg',
            ],
            [
                'name' => 'Columbia',
                'description' => 'Outdoor apparel dan equipment',
                'website' => 'https://columbia.com',
                'is_active' => true,
                'logo' => 'brands/columbia.png',
                'image' => 'brands/columbia-cover.jpg',
            ],
            [
                'name' => 'Arc\'teryx',
                'description' => 'Premium Canadian outdoor brand dengan teknologi terdepan',
                'website' => 'https://arcteryx.com',
                'is_active' => true,
                'logo' => 'brands/arcteryx.png',
                'image' => 'brands/arcteryx-cover.jpg',
            ],
            [
                'name' => 'Patagonia',
                'description' => 'Sustainable outdoor clothing dan gear',
                'website' => 'https://patagonia.com',
                'is_active' => true,
                'logo' => 'brands/patagonia.png',
                'image' => 'brands/patagonia-cover.jpg',
            ],
            // Limited to 10 brands as requested
        ];

        foreach ($brands as $brand) {
            Brand::create($brand);
        }
    }
}
