<?php

namespace Database\Seeders;

use App\Models\Project;
use Illuminate\Database\Seeder;

/**
 * Adds Sofnexa's delivered websites to the portfolio (existing rows are kept) and moves the dummy projects behind them.
 * Cover images live in public/uploads/projects/<slug>.webp.  Run: php artisan db:seed --class=RealProjectsSeeder --force
 */
class RealProjectsSeeder extends Seeder
{
    public function run(): void
    {
        $rows = [
            ['Luxliving', 'luxliving', 'Web Development', 'Luxliving', 'https://www.luxliving.ae/', 'jQuery, Responsive UI, SEO',
                'Luxury real estate website for Dubai with property search for buying, renting and holiday homes.',
                'A premium Dubai real estate brand needed a website that feels as high-end as its listings and lets buyers, renters and holiday guests find the right property fast.',
                'We built a visual, image-led website with a full-screen hero and a search bar for buy, rent and holiday homes, filtered by location, property type and bedrooms, plus pages for developers, off-plan projects, guides and services.',
                "Buy, rent and holiday-home search\nCity, community and building search\nDeveloper and off-plan pages\nArea guides and blog\nWhatsApp enquiry button\nSEO-ready pages",
                "A premium first impression for Dubai buyers\nEasy property discovery\nDirect enquiries through WhatsApp and forms"],
            ['Reyes & Elsamad', 'reyes-elsamad', 'Web Development', 'Reyes & Elsamad Real Estate', 'https://www.reyeselsamad.ae/', 'Laravel, Vue.js, jQuery',
                'Real estate brokerage website for Dubai with property listings, developers, areas and off-plan projects.',
                'The brokerage needed one place to publish a large and changing catalogue of properties for sale, rent and off-plan, and to present its services to Dubai investors.',
                'We delivered a listings-driven website with buy, rent and off-plan sections, area and developer pages, a property search, favourites and service pages for selling, management and off-plan advice.',
                "Buy, rent and off-plan listings\nProperty search by city, type, bedrooms and bathrooms\nDeveloper and area pages\nFavourites list\nProperty services pages\nBlog and WhatsApp enquiries",
                "One central catalogue for 300+ listings\nEasier browsing for buyers and investors\nBetter visibility on Google"],
            ['Royal Vacation', 'royal-vacation', 'Web Development', 'Royal Vacation', 'https://royal-vacation.com/', 'Next.js, React',
                'Travel and stays booking platform to search hotels, apartments, resorts and villas.',
                'Royal Vacation wanted a modern booking experience where travellers can search stays, flights, cars and attractions in one place, with clear pricing and no booking fees.',
                'We built a fast React / Next.js web app with a destination search (dates and guests), property-type browsing for hotels, apartments, villas, resorts, tents and lodges, featured properties and a clean account sign-in flow.',
                "Stays search with dates and guests\nBrowse by property type\nFlights, cars and attractions tabs\nFeatured properties\nUser sign-in and registration\nFast, app-like experience",
                "A smooth, app-like booking journey\nFast page loads\nClear trust messages: no booking fees, best price guarantee"],
            ['Goa Refitz Car Repair', 'goa-refitz-car-repair', 'Web Development', 'Goa Refitz Auto Repair Services', 'https://www.goacarrepair.com/', 'Bootstrap, jQuery, Responsive UI',
                'Service website for a car repair and denting workshop in Abu Dhabi with online service booking.',
                'A workshop in Abu Dhabi needed a website that explains its denting, painting and repair services and turns visitors into calls and bookings.',
                'We created a bold, easy-to-scan website with service pages, an image slider, a gallery and a "Book for a service" form, with phone and email shown clearly on every screen.',
                "Service pages for body repair and denting\nBook-for-a-service form\nClick-to-call and email buttons\nPhoto gallery\nBlog\nMobile-friendly design",
                "More service enquiries by phone and form\nA professional online presence\nLocal visibility in Abu Dhabi"],
            ['Go Green UAE', 'go-green-uae', 'Web Development', 'Go Green Cleaning & Maintenance', 'https://www.gogreenuae.ae/', 'Bootstrap, jQuery, Responsive UI',
                'Cleaning and maintenance services website for a UAE company with quotation requests.',
                'A cleaning and maintenance company wanted to present its services for homes, offices and schools and make it simple to request a free quote.',
                'We built a fresh, friendly website with a service overview, a promotional pop-up for new maintenance services, a free-quote form, an FAQ, a career page, a gallery and a blog.',
                "Cleaning and maintenance service pages\nFree quote and inspection forms\nPromotional offer pop-up\nFAQ and career pages\nPhoto gallery and blog\nWhatsApp and phone support buttons",
                "A simple path from visit to free quote\nClear presentation of all services\nStronger local search presence"],
            ['DIY Automations', 'diy-automations', 'E-commerce', 'DIY Automations Pakistan', 'https://diyautomation.pk/', 'Shopify, Bootstrap, Responsive UI',
                'Online store for T-slot, V-slot, bearings and automation components for CNC and 3D printer builders.',
                'DIY Automations needed an online store to sell industrial automation components across Pakistan, with a large catalogue that is easy to browse and order.',
                'We set up a Shopify store with a category catalogue, search, promotional banner slider, cart and customer accounts, plus a WhatsApp chat so buyers can ask technical questions.',
                "Product catalogue with categories\nSearch and filters\nPromotional banner slider\nCart and customer accounts\nWhatsApp chat support\nNationwide delivery information",
                "A full online store for automation parts\nEasier ordering for customers across Pakistan\nBanner slider to promote new products"],
        ];

        foreach ($rows as [$title, $slug, $cat, $client, $url, $tech, $desc, $challenge, $solution, $features, $results]) {
            Project::updateOrCreate(['slug' => $slug], [
                'title' => $title, 'category' => $cat, 'client' => $client, 'short_desc' => $desc,
                'challenge' => $challenge, 'solution' => $solution, 'features' => $features, 'results' => $results,
                'tech' => $tech, 'demo_url' => $url, 'image' => "uploads/projects/{$slug}.webp",
                'featured' => true, 'active' => true,
            ]);
        }

        // dummy projects stay available but no longer lead the home slider
        Project::whereNotIn('slug', array_column($rows, 1))->update(['featured' => false]);
    }
}
