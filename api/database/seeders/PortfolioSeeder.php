<?php

namespace Database\Seeders;

use App\Models\Project;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

/**
 * Portfolio projects (no client names or links). Replace them from Admin > Portfolio.
 * Run: php artisan db:seed --class=PortfolioSeeder --force   (removes every existing project first)
 */
class PortfolioSeeder extends Seeder
{
    public function run(): void
    {
        Project::query()->delete();

        $web = 'Web Development';
        $app = 'Mobile App';
        $erp = 'Business Software';

        $rows = [
            ['Real Estate Portal', 'Property listings with search, filters and agent dashboard', $web, null, 'Laravel, React, MySQL'],
            ['Fashion Store', 'E-commerce store with cart, checkout and order tracking', $web, null, 'Laravel, Vue, Stripe'],
            ['Corporate Website', 'Fast, SEO-ready company website with a custom admin panel', $web, null, 'React, Laravel, MySQL'],
            ['Retail POS', 'Point of sale and inventory system for a retail shop', $erp, null, 'Laravel, MySQL, Bootstrap'],
            ['School Manager', 'Student, fee and attendance management for schools', $erp, null, 'Laravel, React, MySQL'],
            ['Delivery App', 'Order and delivery tracking app for Android and iOS', $app, null, 'Flutter, Firebase, Laravel API'],
            ['Booking App', 'Appointment booking app with reminders and payments', $app, null, 'Flutter, Laravel API'],
            ['Committee App', 'Mobile app for managing committees and monthly collections', $app, null, 'Flutter, Laravel API'],
        ];

        foreach ($rows as $i => [$title, $desc, $cat, $client, $tech]) {
            Project::create([
                'title' => $title,
                'slug' => Str::slug($title),
                'category' => $cat,
                'client' => $client,
                'short_desc' => $desc,
                'challenge' => 'The client needed a reliable, easy-to-use system to replace manual work and spreadsheets.',
                'solution' => 'We designed a clean interface, built a secure backend and delivered the project in clear milestones with regular demos.',
                'features' => "Responsive, mobile-friendly design\nSecure login and roles\nAdmin dashboard and reports\nFast performance and SEO basics",
                'results' => "Less manual work\nFaster day-to-day operations\nEasy to extend and maintain",
                'tech' => $tech,
                'demo_url' => null,
                'image' => 'uploads/projects/'.Str::slug($title).'.webp',
                'featured' => $i < 6,
                'active' => true,
            ]);
        }
    }
}
