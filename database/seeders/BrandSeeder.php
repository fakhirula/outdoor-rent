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
            ],
            [
                'name' => 'Consina',
                'description' => 'Peralatan outdoor berkualitas untuk adventure',
                'website' => 'https://consina.co.id',
                'is_active' => true,
            ],
            [
                'name' => 'Arei',
                'description' => 'Indonesia outdoor and lifestyle brand',
                'website' => 'https://areioutdoorgear.com',
                'is_active' => true,
            ],
            [
                'name' => 'Deuter',
                'description' => 'German brand untuk tas gunung dan carrier premium',
                'website' => 'https://deuter.com',
                'is_active' => true,
            ],
            [
                'name' => 'The North Face',
                'description' => 'Premium outdoor brand dari Amerika',
                'website' => 'https://thenorthface.com',
                'is_active' => true,
            ],
            [
                'name' => 'Rei',
                'description' => 'Brand outdoor lokal dengan kualitas terjamin',
                'website' => null,
                'is_active' => true,
            ],
            [
                'name' => 'Osprey',
                'description' => 'Specialized dalam tas carrier dan daypack',
                'website' => 'https://osprey.com',
                'is_active' => true,
            ],
            [
                'name' => 'Columbia',
                'description' => 'Outdoor apparel dan equipment',
                'website' => 'https://columbia.com',
                'is_active' => true,
            ],
            [
                'name' => 'Arc\'teryx',
                'description' => 'Premium Canadian outdoor brand dengan teknologi terdepan',
                'website' => 'https://arcteryx.com',
                'is_active' => true,
            ],
            [
                'name' => 'Patagonia',
                'description' => 'Sustainable outdoor clothing dan gear',
                'website' => 'https://patagonia.com',
                'is_active' => true,
            ],
            [
                'name' => 'Jack Wolfskin',
                'description' => 'German outdoor equipment dan apparel',
                'website' => 'https://jack-wolfskin.com',
                'is_active' => true,
            ],
            [
                'name' => 'Salomon',
                'description' => 'French brand khusus untuk hiking dan trail running',
                'website' => 'https://salomon.com',
                'is_active' => true,
            ],
            [
                'name' => 'Fjallraven',
                'description' => 'Swedish outdoor brand dengan desain klasik',
                'website' => 'https://fjallraven.com',
                'is_active' => true,
            ],
            [
                'name' => 'Marmot',
                'description' => 'High-performance outdoor clothing dan equipment',
                'website' => 'https://marmot.com',
                'is_active' => true,
            ],
            [
                'name' => 'Black Diamond',
                'description' => 'Climbing dan mountaineering equipment specialist',
                'website' => 'https://blackdiamondequipment.com',
                'is_active' => true,
            ],
        ];

        foreach ($brands as $brand) {
            Brand::create($brand);
        }
    }
}
