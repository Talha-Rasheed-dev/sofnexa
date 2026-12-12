<?php

namespace Database\Seeders;

use App\Models\Product;
use App\Models\Service;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

/** Replaces services and products with Sofnexa's real catalogue. Run: php artisan db:seed --class=CatalogSeeder */
class CatalogSeeder extends Seeder
{
    public function run(): void
    {
        Service::query()->delete();
        foreach ($this->services() as $i => [$title, $icon, $short, $desc, $deliverables]) {
            Service::create([
                'title' => $title, 'slug' => Str::slug($title), 'icon' => $icon, 'short_desc' => $short,
                'description' => $desc, 'deliverables' => implode("\n", $deliverables), 'sort' => $i, 'active' => true,
            ]);
        }

        Product::query()->delete();
        foreach ($this->products() as [$title, $category, $price, $short, $desc, $features]) {
            Product::create([
                'title' => $title, 'slug' => Str::slug($title), 'category' => $category, 'price' => $price,
                'short_desc' => $short, 'description' => $desc, 'features' => implode("\n", $features),
                'license_plans' => "Basic|{$price}|Single business, 1 computer, 6 months support\n"
                    .'Standard|'.($price * 2)."|Up to 3 computers or branches, 12 months support\n"
                    .'Premium|'.($price * 4).'|Unlimited branches, customisation, lifetime updates',
                'image' => 'uploads/products/'.Str::slug($title).'.webp', 'demo_url' => '#', 'demo_enabled' => true, 'featured' => true, 'active' => true,
            ]);
        }
    }

    private function services(): array
    {
        return [
            ['Web Development', 'bi-globe2',
                'Fast, secure and SEO-ready websites and web applications that bring you real customers.',
                "Your website is usually the first thing a customer sees about your business. We design and build websites and web applications that load quickly, look professional on every screen and are easy for you to manage yourself.\n\nWe build with Laravel, PHP, React and MySQL, which gives you a secure and scalable foundation. Company websites, online stores, booking systems, portals and custom dashboards are all planned around what your visitors need to do.\n\nEvery project starts with a clear quotation and milestones, so you always know the cost and delivery date. After launch we can host, back up and maintain the site and keep adding features as your business grows.",
                ['Business and company websites', 'Custom Laravel / PHP web applications', 'E-commerce stores with online ordering', 'Admin panels and dashboards', 'API development and integrations', 'Hosting, domain and SSL setup']],
            ['App Development', 'bi-phone',
                'Android and iOS apps with a smooth user experience, connected to a secure backend.',
                "Mobile apps keep your business in your customers' pockets. We build Android and iOS apps that are fast, easy to use and connected to your website and admin panel, so all data stays in sync.\n\nUsing Flutter, one codebase serves both Android and iPhone, which shortens delivery time and keeps the cost reasonable. Typical projects include POS apps, delivery and booking apps, business management apps and customer apps for shops and services.\n\nWe handle everything from the first design to publishing on the Google Play Store and Apple App Store, then continue with updates, bug fixes and support for new OS versions.",
                ['Android and iOS apps (Flutter)', 'User accounts, push notifications and payments', 'Backend and admin panel', 'Offline mode and data sync', 'Play Store and App Store publishing', 'Updates and maintenance']],
            ['UI/UX Design', 'bi-palette2',
                'Clean, modern interfaces that are easy to use and make your brand look premium.',
                "Good design is not only about looks: it decides whether a customer understands your product and takes action. Our UI/UX team researches your users, plans the flow and designs interfaces that feel simple and professional.\n\nWe start with wireframes to agree the structure, then create high-fidelity designs in Figma with a consistent style guide: colours, typography, buttons and components. Clickable prototypes let you test the experience before any code is written.\n\nDesigns are handed over in a developer-ready format, so websites and apps are built exactly as designed.",
                ['User research and wireframes', 'Website and mobile app UI design', 'Clickable Figma prototypes', 'Design systems and style guides', 'Logo and brand identity', 'Developer-ready handoff']],
            ['Digital Marketing', 'bi-megaphone',
                'Social media, ads and campaigns that turn your audience into paying customers.',
                "Digital marketing puts your business in front of the right people at the right time. We plan and run campaigns on Facebook, Instagram, TikTok, YouTube and Google that are built around your goals: more calls, more WhatsApp enquiries, more sales.\n\nOur team handles content planning, post and reel design, ad campaigns, audience targeting and lead forms. We track every rupee you spend and optimise campaigns week by week to lower the cost per lead.\n\nYou receive clear monthly reports showing reach, leads and results, so you always know what your marketing budget is doing.",
                ['Social media management', 'Facebook, Instagram and TikTok ads', 'Google Ads campaigns', 'Content calendar and post design', 'Lead generation campaigns', 'Monthly performance reports']],
            ['Video Editing', 'bi-camera-reels',
                'Professional video editing for reels, ads, YouTube and business promos.',
                "Video is the most engaging content on every platform. We edit short reels, TikToks, YouTube videos, product promos and business ads that grab attention in the first seconds and keep people watching.\n\nOur editors handle cutting, colour correction, motion graphics, captions, sound design and music, and deliver in the right size and format for each platform. We can also turn one long video into many short clips for social media.\n\nFast turnaround, unlimited reasonable revisions and a consistent style that matches your brand.",
                ['Reels, Shorts and TikTok editing', 'YouTube video editing', 'Promo and advertisement videos', 'Motion graphics and animated text', 'Subtitles and captions', 'Colour correction and sound design']],
            ['SEO (On-Page & Off-Page)', 'bi-graph-up-arrow',
                'Rank higher on Google with complete on-page, off-page and technical SEO.',
                "A great website is only useful if people can find it. Our SEO service helps your business appear on Google when customers search for what you offer, locally in Sahiwal, across Pakistan or internationally.\n\nOn-page SEO covers keyword research, titles and meta descriptions, headings, content, internal links, image optimisation and structured data. Technical SEO fixes speed, mobile usability and indexing problems. Off-page SEO builds authority with quality backlinks, guest posts, business listings and Google Business Profile optimisation.\n\nWe use safe, white-hat methods only and share monthly reports with rankings, traffic and enquiries.",
                ['Keyword research and competitor analysis', 'On-page optimisation (titles, meta, content)', 'Technical SEO audit and fixes', 'Off-page SEO and quality backlinks', 'Local SEO and Google Business Profile', 'Monthly ranking and traffic reports']],
            ['Freelancing (Fiverr / Upwork)', 'bi-briefcase',
                'Learn freelancing or let us set up and grow your Fiverr and Upwork profiles.',
                "Freelancing is one of the best ways to earn in dollars from Pakistan. We help beginners and existing freelancers start and grow on Fiverr and Upwork.\n\nWe create and optimise your profile, write gigs and proposals that win, design gig images and set up the right pricing and keywords so buyers can find you. For learners, we offer practical training on finding clients, communication, delivering orders and getting good reviews.\n\nWe also guide you on payment methods, withdrawing to Pakistani bank accounts and growing towards Level 1, Level 2 and Top Rated status.",
                ['Fiverr and Upwork profile setup', 'Gig creation and SEO optimisation', 'Winning proposal writing', 'Gig images and portfolio design', 'Freelancing training and mentorship', 'Payment and withdrawal guidance']],
            ['AI Agents & Automation', 'bi-robot',
                'Custom AI agents and chatbots that answer customers and automate your work 24/7.',
                "AI agents can handle the repetitive work that takes up your team's time. We build custom AI chatbots and agents for WhatsApp, websites and Facebook that answer customer questions, take orders, book appointments and collect leads, day and night.\n\nWe also automate internal work: generating reports, replying to emails, updating sheets, processing orders and connecting your existing tools together. Each agent is trained on your own business information, products and prices, so its answers are accurate.\n\nWe start with a small pilot, measure the time and money saved, then expand automation step by step.",
                ['WhatsApp and website AI chatbots', 'Customer support and sales agents', 'Lead capture and appointment booking', 'Workflow and business process automation', 'Integration with your software and APIs', 'Training on your own business data']],
        ];
    }

    private function products(): array
    {
        return [
            ['POS Software', 'Retail', 25000,
                'Fast point of sale with stock, purchases, customers and profit reports for every kind of shop.',
                "Sofnexa POS is a complete point of sale and inventory system for marts, general stores, pharmacies, garments, mobile shops and restaurants. Sell quickly with barcode scanning, print receipts on thermal printers and always know exactly what is in stock.\n\nTrack purchases, suppliers, customer credit, expenses and daily cash. Low-stock alerts tell you what to reorder, and profit reports show which products actually make money.\n\nWorks offline on your computer, with optional cloud backup and multi-branch support. Installation, data entry help and staff training are included.",
                ['Fast billing with barcode scanner', 'Thermal and A4 receipt printing', 'Stock, purchases and supplier management', 'Customer credit (udhaar) tracking', 'Daily sales, expense and profit reports', 'Multi-user roles and multi-branch support', 'Low-stock alerts', 'Data backup and restore']],
            ['Committee Software', 'Finance', 15000,
                'Manage committees (BC) with members, monthly instalments, draws and payouts in one place.',
                "Running committees on paper or WhatsApp leads to confusion and disputes. Sofnexa Committee Software keeps every committee organised: members, monthly instalments, payment status, draw order and payouts.\n\nSee at a glance who has paid and who is due, send reminders and print receipts for every instalment. The draw (balloting) record and payout history are saved permanently, so everything is transparent for every member.\n\nIdeal for committee organisers, shops and offices running one or many committees at the same time.",
                ['Unlimited committees and members', 'Monthly instalment collection', 'Paid / due status and reminders', 'Draw (balloting) and payout records', 'Receipts and member statements', 'Late fee and penalty tracking', 'Committee reports and summaries', 'Secure backup']],
            ['AI Agent', 'AI', 30000,
                'A ready-to-use AI assistant that answers customers on WhatsApp and your website 24/7.',
                "Sofnexa AI Agent is a ready-made AI assistant for businesses. It answers customer questions on WhatsApp and your website, shares product details and prices, takes orders and collects leads, even when your team is offline.\n\nYou add your business information, products, FAQs and prices from a simple admin panel, and the agent uses them to give accurate answers in English, Urdu or Roman Urdu. When a question needs a human, the chat is handed over to your team.\n\nAll conversations and leads are saved in the dashboard, so you never miss a customer.",
                ['WhatsApp and website chat', 'Replies in English, Urdu and Roman Urdu', 'Trained on your products and FAQs', 'Order taking and lead capture', 'Human handover when needed', 'Conversation history dashboard', 'Simple admin panel', 'Monthly usage reports']],
            ['Dairy Shop Software', 'Retail', 15000,
                'Milk and dairy shop management: daily supply, customer accounts, monthly bills and payments.',
                "Sofnexa Dairy Shop Software is built for milk shops and dairy businesses. Record daily milk and yogurt delivery for every customer, morning and evening, and let the software calculate monthly bills automatically.\n\nTrack payments received and balances due, manage suppliers and farmers who bring milk, and see daily purchase and sale quantities. Print or share monthly bills with customers in seconds.\n\nSimple Urdu-friendly screens make it easy for shop staff to use without training.",
                ['Daily milk and dairy delivery entry', 'Morning and evening shifts', 'Automatic monthly customer bills', 'Payments and balance due tracking', 'Supplier / farmer purchase records', 'Product rates (milk, yogurt, butter)', 'Daily and monthly reports', 'Print or share bills']],
            ['Hisaabi Khata', 'Finance', 10000,
                'Digital khata for udhaar, payments and balances of customers and suppliers.',
                "Hisaabi Khata replaces your paper register with a simple digital ledger. Record every udhaar (credit) and payment for customers and suppliers, and always know who owes you and how much.\n\nEach customer has a full statement with dates and running balance. Send payment reminders, print statements and see total receivables and payables on the dashboard.\n\nPerfect for shopkeepers, wholesalers, distributors and small businesses that want an end to lost registers and payment disputes.",
                ['Customer and supplier ledgers', 'Udhaar (credit) and payment entries', 'Running balance and statements', 'Payment reminders', 'Total receivable and payable summary', 'Daily cash book', 'Print and share statements', 'Secure backup']],
        ];
    }
}
