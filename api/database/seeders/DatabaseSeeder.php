<?php

namespace Database\Seeders;

use App\Models\{Page, Plan, Post, Product, Project, Service, Setting, User};
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        User::updateOrCreate(['email' => 'admin@sofnexa.com'], [
            'name' => 'Sofnexa Admin', 'password' => 'Admin@12345', 'is_admin' => true,
        ]);

        $settings = [
            'site_name' => 'Sofnexa', 'tagline' => 'Software that grows your business',
            'primary_color' => '#06231c', 'accent_color' => '#10b981',
            'hero_title' => 'We build premium software for ambitious businesses',
            'hero_subtitle' => 'Custom web apps, mobile apps, ERP and ready-made software products, designed and engineered by Sofnexa in Sahiwal, serving clients worldwide.',
            'email' => 'info@sofnexa.com', 'phone' => '03000000000', 'whatsapp' => '03187428640',
            'address' => 'Jogi Chowk, Sahiwal, Punjab, Pakistan', 'hours' => 'Mon - Sat, 10:00 AM - 8:00 PM',
            'meta_title' => 'Sofnexa | Software House in Sahiwal',
            'meta_description' => 'Sofnexa is a software house in Sahiwal building custom web apps, mobile apps, ERP systems and ready-made software products.',
            'payment_info' => "Please send the payment via Bank Transfer, JazzCash or Easypaisa to 0309 4003368 (Sofnexa) and share the receipt on WhatsApp with your order number. Your license is issued after payment is confirmed.",
        ];
        foreach ($settings as $k => $v) Setting::put($k, $v);

        $services = [
            ['Web Development', 'bi-globe2', 'Fast, secure and scalable websites and web applications.', "Business websites\nCustom Laravel / PHP applications\nE-commerce stores\nAdmin panels and dashboards\nAPI development and integrations"],
            ['Mobile App Development', 'bi-phone', 'Android and iOS apps with polished UX.', "Android and iOS apps\nFlutter / React Native\nPush notifications\nApp store publishing\nBackend and API"],
            ['ERP & Business Software', 'bi-diagram-3', 'Tailor-made management systems for your workflow.', "School / hospital / inventory systems\nPOS and billing\nHR and payroll\nReports and analytics\nRole based access"],
            ['UI/UX Design', 'bi-palette2', 'Luxury, modern interfaces your customers love.', "Research and wireframes\nHigh fidelity design\nDesign systems\nPrototype and handoff\nBranding"],
            ['SEO & Digital Marketing', 'bi-graph-up-arrow', 'Get found on Google and turn visitors into leads.', "Technical SEO\nOn-page optimisation\nContent strategy\nGoogle Business profile\nMonthly reporting"],
            ['Maintenance & Support', 'bi-shield-check', 'Keep your software fast, updated and secure.', "Bug fixing\nSecurity updates\nBackups and monitoring\nFeature upgrades\nPriority support"],
        ];
        foreach ($services as $i => [$t, $ic, $sd, $del]) {
            Service::updateOrCreate(['slug' => \Str::slug($t)], [
                'title' => $t, 'icon' => $ic, 'short_desc' => $sd, 'description' => $sd . ' Our team follows a clear process from discovery to delivery so you always know what is happening and what comes next.',
                'deliverables' => $del, 'sort' => $i, 'active' => true,
            ]);
        }

        $projects = [
            ['SmartSchool Manager', 'ERP', 'Educational Institute', 'Laravel, MySQL, Bootstrap, Chart.js', true],
            ['ShopEase E-commerce', 'Web', 'Retail Brand', 'Laravel, Vue, Stripe, Redis', true],
            ['MediCare Clinic App', 'Mobile', 'Private Clinic', 'Flutter, Firebase, Laravel API', true],
            ['FleetTrack Dashboard', 'Web', 'Logistics Company', 'PHP, MySQL, Google Maps API', false],
        ];
        foreach ($projects as [$t, $cat, $client, $tech, $f]) {
            Project::updateOrCreate(['slug' => \Str::slug($t)], [
                'title' => $t, 'category' => $cat, 'client' => $client, 'tech' => $tech, 'featured' => $f, 'active' => true,
                'short_desc' => "A modern {$cat} solution built for {$client}.",
                'challenge' => "The client relied on manual, paper based processes that caused delays and errors, and had no single place to see how the business was performing.",
                'solution' => "We designed a secure, role based platform with a clean interface, automated workflows and real time reports, delivered in phases so the team could adopt it smoothly.",
                'features' => "Role based access\nReal time dashboard\nAutomated reports\nMobile friendly interface\nEmail / WhatsApp notifications",
                'results' => "60% less manual work\n3x faster reporting\nZero data loss since launch",
                'demo_url' => '#',
            ]);
        }

        $licenses = "Single Site|%d|One domain, 6 months support\nMulti Site|%d|Up to 5 domains, 12 months support\nExtended|%d|Unlimited domains, source code, lifetime updates";
        $products = [
            ['School Management System', 'ERP', 25000, 'Complete school administration: students, fees, exams, attendance and parent portal.'],
            ['POS & Inventory Pro', 'Business', 18000, 'Point of sale, stock, suppliers and profit reports for shops and stores.'],
            ['Clinic Manager', 'Healthcare', 22000, 'Appointments, patients, prescriptions and billing for clinics.'],
            ['Laravel Admin Starter', 'Developer', 8000, 'Production ready admin panel template with auth, roles and CRUD builder.'],
        ];
        foreach ($products as $i => [$t, $cat, $price, $sd]) {
            Product::updateOrCreate(['slug' => \Str::slug($t)], [
                'title' => $t, 'category' => $cat, 'price' => $price, 'short_desc' => $sd,
                'description' => $sd . ' Fully responsive, secure and easy to customise. Installation and onboarding support included.',
                'features' => "Responsive admin panel\nRole and permission management\nReports and CSV / PDF export\nMulti-language ready\nFree installation guide\nRegular updates",
                'license_plans' => sprintf($licenses, $price, $price * 2, $price * 4),
                'demo_url' => '#', 'demo_enabled' => true, 'featured' => $i < 3, 'active' => true,
            ]);
        }

        $plans = [
            ['Starter', 'monthly', 9000, "Up to 5 pages website hosting\nBasic maintenance\nEmail support", "1 website\n2 content updates / month", false],
            ['Business', 'monthly', 25000, "Everything in Starter\nPriority support\nMonthly SEO report\nSecurity monitoring", "3 websites\n10 content updates / month", true],
            ['Enterprise', 'yearly', 250000, "Dedicated developer\nCustom feature development\n24/7 priority support\nSLA", "Unlimited websites\nUnlimited updates", false],
        ];
        foreach ($plans as $i => [$n, $b, $p, $f, $u, $pop]) {
            Plan::updateOrCreate(['name' => $n], ['billing' => $b, 'price' => $p, 'features' => $f, 'usage_limits' => $u, 'popular' => $pop, 'sort' => $i, 'active' => true]);
        }

        $posts = [
            ['Why every business in Pakistan needs a custom website in 2026', 'Business', 'website, growth, pakistan'],
            ['Laravel vs WordPress: which should you choose?', 'Development', 'laravel, wordpress, php'],
            ['5 signs your business is ready for an ERP system', 'ERP', 'erp, automation, business'],
        ];
        foreach ($posts as $i => [$t, $cat, $tags]) {
            Post::updateOrCreate(['slug' => \Str::slug($t)], [
                'title' => $t, 'category' => $cat, 'tags' => $tags, 'featured' => $i === 0, 'published' => true,
                'excerpt' => 'Practical advice from the Sofnexa team to help you make the right technology decision.',
                'content' => "<p>Choosing the right technology is one of the most important decisions for your business. In this article we break down the key factors: cost, scalability, security and long term maintenance.</p><h2>Start with your goals</h2><p>Before comparing tools, define what you want to achieve in the next 12 months. A clear goal makes the right choice obvious.</p><h2>Think long term</h2><p>Cheap shortcuts become expensive later. Invest in a foundation that can grow with you.</p><p>Need help? <a href=\"/techspk/public/contact\">Talk to our team</a> for a free consultation.</p>",
                'meta_title' => $t . ' | Sofnexa', 'meta_description' => 'Practical advice from the Sofnexa team.',
            ]);
        }

        $legal = [
            'privacy-policy' => 'Privacy Policy', 'terms-and-conditions' => 'Terms & Conditions',
            'refund-policy' => 'Refund Policy', 'license-terms' => 'License Terms',
        ];
        foreach ($legal as $slug => $title) {
            Page::updateOrCreate(['slug' => $slug], [
                'title' => $title,
                'content' => "<p><em>Last updated: " . now()->format('F j, Y') . "</em></p><h2>1. Overview</h2><p>This {$title} explains how Sofnexa operates. Please replace this placeholder text with your final legal wording from the admin panel (Legal Pages).</p><h2>2. Contact</h2><p>For any questions, contact us at " . $settings['email'] . " or WhatsApp " . $settings['whatsapp'] . ".</p>",
            ]);
        }

        // real portfolio projects + SEO-ready content (idempotent)
        $this->call([PortfolioSeeder::class, SeoContentSeeder::class]);
    }
}
