<?php

namespace Database\Seeders;

use App\Models\{Post, Project, Service, Setting};
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

/**
 * Richer, unique content for SEO: blog posts, service pages and project descriptions.
 * Safe to run more than once. Run: php artisan db:seed --class=SeoContentSeeder --force
 */
class SeoContentSeeder extends Seeder
{
    public function run(): void
    {
        Setting::put('meta_title', 'Sofnexa | Web & App Development Company in Pakistan');
        Setting::put('meta_description', 'Software house in Sahiwal, Pakistan. We build custom websites, mobile apps, ERP and POS software for local and international businesses. Get a free quote.');
        Setting::put('tagline', 'Web & app development company in Sahiwal, Pakistan');

        $this->services();
        $this->projects();
        $this->posts();
    }

    private function services(): void
    {
        $data = [
            'web-development' => [
                'Fast, secure and search-friendly websites and web applications built to bring you customers.',
                "A website is often the first thing a customer sees about your business. We design and build websites and web applications that load quickly, look professional on every screen and are easy for you to manage. Whether you need a company website, an online store, a booking system or a custom dashboard, we plan the structure around what your visitors need to do.\n\nWe mainly build with Laravel and PHP with MySQL, which gives you a secure, scalable foundation, and we use modern front-end tools for a clean, responsive interface. Every site is built with search engine optimisation in mind: clean URLs, proper headings, fast loading, structured data and mobile-first layouts.\n\nAfter launch we can host, back up and maintain the website for you, add new features as your business grows and improve its ranking on Google. You get a clear quotation first, with milestones, so you always know the cost and the delivery date.",
                "Business and company websites\nCustom Laravel and PHP web applications\nE-commerce stores with online ordering\nAdmin panels and dashboards\nAPI development and third-party integrations\nSEO-ready, mobile-first pages",
            ],
            'mobile-app-development' => [
                'Android and iOS apps with a polished user experience, built for real customers.',
                "Mobile apps keep your business in your customers' pockets. We build Android and iOS apps that are fast, easy to use and connected to a secure backend, so data stays in sync between the app, your website and your admin panel.\n\nWe use cross-platform tools such as Flutter so one codebase can serve both Android and iPhone, which shortens delivery time and keeps cost reasonable. Typical projects include point of sale apps, delivery and booking apps, content and wallpaper apps, and management apps for committees, schools or field teams.\n\nWe handle everything from the first sketch to publishing on the Google Play Store and Apple App Store, including push notifications, user accounts, payments and an admin panel to manage content. After release we fix bugs, ship updates and support new Android and iOS versions.",
                "Android and iOS apps\nFlutter and cross-platform development\nPush notifications and user accounts\nBackend and API development\nPlay Store and App Store publishing\nUpdates and maintenance",
            ],
            'erp-business-software' => [
                'Tailor-made management, POS and inventory systems that fit the way your business works.',
                "Many businesses in Pakistan still run on registers, spreadsheets and messages. ERP and business software puts sales, stock, billing, staff and reports in one place, so you stop losing time and money on manual work and can see how the business is really performing.\n\nWe build systems such as point of sale and inventory management, school and clinic management, billing and invoicing, and HR and payroll. Each system is designed around your process, with role-based access so owners, managers and staff see only what they should, plus reports you can export to PDF or Excel.\n\nWe also offer ready-made products that can be installed quickly and customised, which is a good starting point if you want results faster. Training for your team and ongoing support are included so the new system is actually used.",
                "Point of sale and inventory systems\nSchool, clinic and institute management\nBilling, invoicing and accounts\nHR, attendance and payroll\nReports and analytics\nRole-based access and data backups",
            ],
            'ui-ux-design' => [
                'Modern, luxury-grade interfaces your customers enjoy using.',
                "Good design is not just how a product looks, it is how easily people can use it. Our UI/UX design service starts with understanding your customers and your goals, then turns that into wireframes, a visual style and a clickable prototype you can approve before development begins.\n\nWe create website and app designs, dashboards, landing pages and design systems that stay consistent across every screen. We pay attention to typography, colour, spacing, accessibility and speed, so the result looks premium and also converts visitors into enquiries and sales.\n\nBecause our designers work together with our developers, the approved design is built exactly as planned. You can also hire us for design only and hand the files to your own team.",
                "Research and wireframes\nHigh-fidelity UI design\nClickable prototypes\nDesign systems and style guides\nBranding and logo refresh\nDeveloper-ready design files",
            ],
            'seo-digital-marketing' => [
                'Get found on Google and turn visitors into leads with search optimisation and marketing.',
                "A great website is only useful if people can find it. Our SEO and digital marketing service helps your business appear when customers search for what you offer, locally in Sahiwal and across Pakistan.\n\nWe start with a technical audit of speed, mobile usability, indexing and structured data, then improve on-page content, titles and headings, internal links and your Google Business Profile. We research the keywords your customers really use and create useful content that answers their questions and earns trust.\n\nYou receive clear monthly reports showing rankings, traffic and enquiries, so you can see the return. We focus on lasting, search-engine-friendly improvements rather than shortcuts that can harm your site.",
                "Technical SEO audit\nOn-page optimisation\nKeyword research and content strategy\nGoogle Business Profile setup\nLocal SEO for Sahiwal and Pakistan\nMonthly performance reports",
            ],
            'maintenance-support' => [
                'Keep your website and software fast, updated, secure and backed up.',
                "Launching software is only the beginning. Without updates, backups and monitoring, even a good website can become slow, insecure or broken. Our maintenance and support service takes care of this so you can focus on running your business.\n\nWe apply security updates, fix bugs, monitor uptime, keep regular backups and restore your site quickly if something goes wrong. We can also make content changes, add features and improve speed on request. Support is available by phone and WhatsApp, and plans are offered monthly or yearly with clear usage limits.\n\nIf your software was built by someone else, we can review it first and tell you honestly what it needs, then take over its maintenance.",
                "Bug fixing and troubleshooting\nSecurity updates and monitoring\nRegular backups and restore\nContent changes and new features\nPerformance improvements\nPriority support by phone and WhatsApp",
            ],
        ];

        foreach ($data as $slug => [$short, $desc, $deliv]) {
            Service::where('slug', $slug)->update(['short_desc' => $short, 'description' => $desc, 'deliverables' => $deliv]);
        }
    }

    private function projects(): void
    {
        $web = ['Responsive design for mobile, tablet and desktop', 'Clean, SEO-friendly page structure', 'Contact and enquiry forms', 'Fast loading pages'];
        $text = [
            'luxliving' => ['Luxliving is a Dubai real estate and holiday homes brand. We built its website so visitors can explore properties and holiday homes, see the details and get in touch quickly from any device. The layout is clean and premium to match the luxury market the brand serves.', $web],
            'amore-atelier-dubai' => ['Amore Atelier Dubai sells luxury abayas and bridal fashion. We created an online store that presents each collection beautifully, lets customers browse by category and keeps the experience simple on mobile, where most fashion shoppers browse.', ['Online store with product catalogue', 'Responsive design for mobile shoppers', 'Elegant layout for fashion photography', 'SEO-friendly product pages']],
            'goa-refitz' => ['Goa Refitz provides car repair and auto body services in Abu Dhabi. The website explains the services clearly, builds trust with a professional look and makes it easy for car owners to contact the workshop.', ['Clear service pages', 'Click-to-call and enquiry forms', 'Responsive design', 'Local SEO-friendly structure']],
            'reyes-elsamad' => ['Reyes & Elsamad is a Dubai real estate agency. We developed its property portal so buyers and renters can browse listings and contact the agency, with a structure that supports search engine visibility.', ['Property listing pages', 'Enquiry forms for buyers and renters', 'Responsive design', 'SEO-friendly structure']],
            'judy-glamour' => ['Judy Glamour offers abayas, caftans and modest fashion in Dubai. We built an online store with a refined look that highlights the collection and keeps browsing and ordering simple.', ['Online store with product catalogue', 'Responsive design', 'Clean, elegant layout', 'SEO-friendly product pages']],
            'electronics-store-pos-inventory-system' => ['A point of sale and inventory management system for an electronics store. It helps the shop record sales, track stock levels and see what is selling, replacing manual registers with accurate, searchable records.', ['Sales and billing', 'Inventory and stock tracking', 'Product and category management', 'Sales reports']],
            'diy-automations' => ['DIY Automations sells CNC parts and T-slot aluminium extrusions in Pakistan. We built an online store with a clear catalogue so makers and workshops can find parts quickly and place enquiries or orders.', ['Online catalogue for technical products', 'Category browsing', 'Responsive design', 'Enquiry and order flow']],
            'abdul-traders' => ['Abdul Traders supplies bearings, linear motion parts and fiber laser parts. The website presents a large technical catalogue in an organised way so industrial customers can find the right part and get in touch.', ['Organised product catalogue', 'Category browsing', 'Responsive design', 'Enquiry forms']],
            'go-green' => ['Go Green provides cleaning and maintenance services in the UAE. We created a professional service website that explains what the company offers and makes it easy for customers to request a quote.', ['Clear service pages', 'Quote and enquiry forms', 'Responsive design', 'Local SEO-friendly structure']],
            'ibazar' => ['iBazar is a multi-category online marketplace in Pakistan. The platform lets shoppers browse many product categories in one place, with a layout designed to stay fast and easy to use as the catalogue grows.', ['Multi-category marketplace', 'Product browsing and search', 'Responsive design', 'Scalable structure']],
            'aleph-distribution' => ['Aleph Distribution is a brand distribution company in the USA. We built a corporate website that presents the company and its brands professionally and gives partners a clear way to make contact.', ['Corporate website design', 'Brand and company pages', 'Contact forms', 'Responsive design']],
            'pos-mobile-app-inventory-management' => ['A mobile point of sale app with inventory management, so a shop owner can make sales, manage products and check stock from a phone instead of being tied to a computer.', ['Sales and billing on mobile', 'Inventory management', 'Product management', 'Sales reports']],
            'wallpaper-app' => ['A wallpaper app built with Flutter that lets users browse HD wallpapers by category and set them on their phone. Wallpapers are organised so users can find what they like quickly.', ['HD wallpapers by category', 'Fast browsing', 'Built with Flutter', 'Simple, clean interface']],
            'committee-management-app' => ['A mobile app for managing committees, helping organisers keep members and contributions organised in one place instead of on paper or in chat messages.', ['Committee and member management', 'Easy mobile interface', 'Organised records', 'Built for everyday use']],
        ];
        foreach ($text as $slug => [$build, $features]) {
            Project::where('slug', $slug)->update(['solution' => $build, 'features' => implode("\n", $features)]);
        }
    }

    private function posts(): void
    {
        $posts = [
            [
                'slug' => 'why-every-business-in-pakistan-needs-a-custom-website-in-2026',
                'title' => 'Why Every Business in Pakistan Needs a Custom Website in 2026',
                'category' => 'Business', 'tags' => 'website, pakistan, small business, growth', 'date' => '2026-10-06 10:00:00', 'featured' => true,
                'excerpt' => 'A social media page is not enough anymore. Here is why a proper website builds trust, brings leads and gives you control, and what to include in it.',
                'meta_title' => 'Why Your Business Needs a Custom Website in 2026',
                'meta_description' => 'Social media pages are not enough. Learn why Pakistani businesses need a custom website in 2026 and what it should include to win customers.',
                'content' => <<<'HTML'
<p>Many shops, clinics, schools and service companies in Pakistan still rely only on a Facebook page or a WhatsApp number. That worked for a while, but customers now search on Google before they call, and they judge a business by how professional it looks online. In 2026, a custom website is no longer a luxury. It is the base of your digital presence.</p>

<h2>1. A website builds trust</h2>
<p>When someone hears about your business, the first thing they do is search for it. A clean website with your address, phone number, services and real work tells them you are established and serious. A page with a few posts and no details makes people hesitate, especially for higher-value services.</p>

<h2>2. You own it, you control it</h2>
<p>A social media account can be restricted, hacked or change its rules overnight, and you do not own your followers. Your website and domain belong to you. You decide the design, the message and what happens to the data, and nobody can take it away.</p>

<h2>3. It brings customers from Google</h2>
<p>People search for things like "software house in Sahiwal" or "best clinic near me". A website that is built properly, with fast loading, clear headings and local information, can appear in those results and bring you customers who are already looking for what you sell. A social page rarely ranks for these searches.</p>

<h2>4. It works while you sleep</h2>
<p>A website answers questions, shows prices or services, accepts enquiries and even takes orders at any hour. That saves your team from repeating the same answers and captures leads you would otherwise miss.</p>

<h2>What a good business website should include</h2>
<ul>
<li><strong>Clear services or products</strong> with simple descriptions and, where possible, prices.</li>
<li><strong>Contact details</strong> including phone, WhatsApp, address and a map.</li>
<li><strong>Proof</strong> such as portfolio items, reviews or client names.</li>
<li><strong>Mobile-friendly design</strong>, because most visitors in Pakistan browse on their phones.</li>
<li><strong>Speed and security</strong>, with HTTPS and a fast server.</li>
<li><strong>Basic SEO</strong> so Google can understand and show your pages.</li>
</ul>

<h2>Custom or template?</h2>
<p>A template can get you online quickly, but it often looks like everyone else's and can be slow or hard to extend. A custom website is designed around your business and your customers, loads faster and can grow with you, for example by adding online ordering, a customer portal or an admin panel later.</p>

<h2>Getting started</h2>
<p>Start by writing down what you sell, who your customers are and what you want visitors to do: call you, send a message or buy. Then talk to a developer who asks about these goals, not only about colours. If you are in Sahiwal and would like a free consultation, you can <a href="/contact">contact the Sofnexa team</a> or <a href="/start-project">share your project brief</a> and we will reply with a clear quotation.</p>
HTML,
            ],
            [
                'slug' => 'laravel-vs-wordpress-which-should-you-choose',
                'title' => 'Laravel vs WordPress: Which Should You Choose?',
                'category' => 'Development', 'tags' => 'laravel, wordpress, php, web development', 'date' => '2026-10-12 10:00:00', 'featured' => false,
                'excerpt' => 'WordPress or a custom Laravel application? A plain comparison of cost, speed, security and flexibility to help you decide for your project.',
                'meta_title' => 'Laravel vs WordPress: Which Is Right for You?',
                'meta_description' => 'Compare Laravel and WordPress on cost, speed, security, SEO and flexibility, and learn which is the better choice for your website or web app.',
                'content' => <<<'HTML'
<p>If you are planning a website, sooner or later someone will ask: "WordPress or Laravel?" Both are good tools, but they solve different problems. Here is a simple comparison so you can choose based on your needs instead of on opinions.</p>

<h2>What they are</h2>
<p><strong>WordPress</strong> is a content management system. You install it, pick a theme, add plugins and start publishing pages and posts. <strong>Laravel</strong> is a PHP framework that developers use to build custom web applications from the ground up, with exactly the features you need.</p>

<h2>Cost and speed to launch</h2>
<p>WordPress is usually quicker and cheaper for a simple brochure website, a blog or a small shop, because themes and plugins already exist. Laravel takes longer at the start since features are built for you, but you avoid paying for many plugins and you get software that fits your process.</p>

<h2>Performance</h2>
<p>WordPress sites can become slow when many plugins and a heavy theme are installed. A well-built Laravel application only loads what it needs, so it is normally faster and handles more users, especially for dashboards, portals and systems with a lot of data.</p>

<h2>Security</h2>
<p>WordPress is very popular, which makes it a common target, and most hacks come from outdated plugins or weak passwords. Laravel has strong built-in protection against common attacks, but it also needs correct development and regular updates. In both cases, maintenance matters more than the tool.</p>

<h2>Flexibility</h2>
<p>If your idea is mostly pages, posts and a contact form, WordPress is flexible enough. If you need custom logic, such as a school management system, a point of sale, a booking engine, user roles, or an API for a mobile app, Laravel is the better foundation.</p>

<h2>SEO</h2>
<p>Both can rank well on Google. WordPress has convenient SEO plugins, while with Laravel the developer builds clean URLs, titles, structured data and sitemaps directly into the site. What matters most is fast loading, good content and a clear structure.</p>

<h2>Quick guide</h2>
<ul>
<li><strong>Choose WordPress</strong> for a blog, a simple company site or a small online shop with a tight budget.</li>
<li><strong>Choose Laravel</strong> for custom web applications, ERP or POS systems, customer portals, marketplaces and anything that will need an API or mobile app.</li>
<li><strong>Not sure?</strong> Start with your three most important features. If a plugin already does them well, WordPress may be enough. If you need custom rules, choose Laravel.</li>
</ul>

<p>At Sofnexa we build with both, but most of our business software runs on Laravel. If you want an honest recommendation for your project, <a href="/contact">talk to us</a> and we will tell you which one fits, even if it is the cheaper option.</p>
HTML,
            ],
            [
                'slug' => '5-signs-your-business-is-ready-for-an-erp-system',
                'title' => '5 Signs Your Business Is Ready for an ERP System',
                'category' => 'ERP', 'tags' => 'erp, pos, inventory, automation', 'date' => '2026-10-19 10:00:00', 'featured' => false,
                'excerpt' => 'Lost stock records, late reports and double data entry are warning signs. Learn the five clear signals that it is time to move from registers and Excel to an ERP system.',
                'meta_title' => '5 Signs Your Business Needs an ERP System',
                'meta_description' => 'Spreadsheets, lost stock records and late reports? Read the 5 clear signs your business is ready for an ERP system and how to start.',
                'content' => <<<'HTML'
<p>ERP stands for enterprise resource planning, but you do not need to be a large company to benefit from it. An ERP system simply connects sales, stock, purchasing, accounts and staff in one place. If any of the problems below sound familiar, your business may be ready.</p>

<h2>1. You re-enter the same data in several places</h2>
<p>If a sale is written in a register, copied into Excel and then typed again into an accounts file, mistakes are guaranteed and time is wasted. An ERP records it once and updates everything else automatically.</p>

<h2>2. You do not know your real stock</h2>
<p>Running out of a fast-selling item, or having cash stuck in products that never move, usually means stock is tracked by guesswork. Inventory management shows what you have, what is low and what sells best, in real time.</p>

<h2>3. Reports arrive late, or not at all</h2>
<p>When you need a day or two to find out last month's sales or profit, decisions are made on old information. With an ERP, daily and monthly reports are available in seconds, filtered by branch, product or salesperson.</p>

<h2>4. Staff errors and trust problems</h2>
<p>Manual billing leads to wrong prices, missing entries and disputes. Role-based access means each person can only do their own job, every action is logged, and the owner can see who did what and when.</p>

<h2>5. You are growing, or planning a second branch</h2>
<p>What works for one shop becomes painful for two. A central system lets you see all branches together, transfer stock and compare performance without phone calls and messages.</p>

<h2>How to start without a big risk</h2>
<ol>
<li><strong>List your processes</strong>: sales, purchases, stock, expenses, staff and reports.</li>
<li><strong>Pick the biggest pain first</strong>, often billing and inventory, and start there.</li>
<li><strong>Choose ready-made or custom</strong>. A ready-made system installs faster and costs less. A custom one fits unusual processes perfectly.</li>
<li><strong>Train your team</strong> and run the old and new system together for a short time.</li>
<li><strong>Back up your data</strong> and keep improving as you learn.</li>
</ol>

<p>Sofnexa builds point of sale, inventory, school and clinic management systems in Sahiwal and delivers them across Pakistan. See our <a href="/products">ready-made software</a> or <a href="/start-project">describe your requirements</a> for a free quotation.</p>
HTML,
            ],
            [
                'slug' => 'how-to-choose-a-software-house-in-sahiwal',
                'title' => 'How to Choose a Software House in Sahiwal',
                'category' => 'Business', 'tags' => 'software house, sahiwal, outsourcing, hiring', 'date' => '2026-10-25 10:00:00', 'featured' => false,
                'excerpt' => 'Choosing the wrong software company costs time and money. Use this checklist to compare software houses in Sahiwal on portfolio, process, pricing and support.',
                'meta_title' => 'How to Choose a Software House in Sahiwal',
                'meta_description' => 'A practical checklist for choosing a software house in Sahiwal: portfolio, process, quotation, ownership, support and the questions to ask before you sign.',
                'content' => <<<'HTML'
<p>Hiring a software house is a big decision. A good partner saves you months and gives you software you can grow with. A bad one leaves you with delays, bugs and a product nobody can maintain. If you are looking for a software company in Sahiwal, or want to outsource from here, use this checklist.</p>

<h2>1. Look at real work, not just promises</h2>
<p>Ask to see live projects and open them yourself. Check that they load fast, work on mobile and look professional. A portfolio of live websites and apps is stronger than a page of claims. Ask what part the company actually played in each project.</p>

<h2>2. Check their process</h2>
<p>A reliable team can explain how they work: discovery, design approval, development in stages, testing, launch and support. Be careful with anyone who promises a fixed price and date without asking detailed questions about your needs.</p>

<h2>3. Ask for a clear written quotation</h2>
<p>The quotation should list the scope, features, timeline, milestones and payments. Payments linked to milestones protect both sides. Ask what is not included, such as hosting, domain, content, or third-party licences, so there are no surprises later.</p>

<h2>4. Make sure you own your work</h2>
<p>Confirm in writing that you receive the source code, the design files and the admin access when the project is paid for. You should never be locked in to one company.</p>

<h2>5. Talk about support and maintenance</h2>
<p>Software needs updates, backups and security fixes. Ask how long bug fixing is free, what support plans cost, and how fast they respond. A team that disappears after launch is a risk.</p>

<h2>6. Meet the team and test communication</h2>
<p>Good communication matters as much as skill. Notice how quickly they reply, whether they explain things clearly and whether they listen. A local team in Sahiwal has the advantage that you can meet in person, but make sure they also give regular updates on WhatsApp or calls.</p>

<h2>Questions to ask before you sign</h2>
<ul>
<li>Can I see three live projects similar to mine?</li>
<li>Who will work on my project, and who is my contact?</li>
<li>What technology will you use and why?</li>
<li>How do you handle changes after the scope is agreed?</li>
<li>What happens after launch?</li>
</ul>

<p>Sofnexa is a software house at Jogi Chowk, Sahiwal, building websites, mobile apps and business software. You are welcome to <a href="/portfolio">review our portfolio</a> and <a href="/contact">visit or contact us</a> for a free consultation.</p>
HTML,
            ],
            [
                'slug' => 'school-management-system-in-pakistan-features-and-pricing',
                'title' => 'School Management System in Pakistan: Features to Look For',
                'category' => 'ERP', 'tags' => 'school management system, education, erp, pakistan', 'date' => '2026-10-30 10:00:00', 'featured' => false,
                'excerpt' => 'Choosing school management software in Pakistan? Here are the essential features, what affects the price, and the mistakes schools make when buying.',
                'meta_title' => 'School Management System in Pakistan: Key Features',
                'meta_description' => 'What a school management system in Pakistan should include: fees, attendance, exams, results, parent portal and reports, plus buying tips.',
                'content' => <<<'HTML'
<p>Running a school means managing students, fees, attendance, exams and parents every single day. Doing this on paper or in many separate spreadsheets is slow and error-prone. A school management system brings it all together. If you are comparing options in Pakistan, here is what to look for.</p>

<h2>Essential features</h2>
<ul>
<li><strong>Student records</strong>: admissions, class and section, parent details and documents in one profile.</li>
<li><strong>Fee management</strong>: fee structures, vouchers, discounts, dues, receipts and defaulter lists.</li>
<li><strong>Attendance</strong>: daily student and staff attendance with automatic reports.</li>
<li><strong>Exams and results</strong>: marks entry, grades, result cards and class-wise analysis.</li>
<li><strong>Timetable and subjects</strong>: class schedules and teacher allocation.</li>
<li><strong>Parent portal</strong>: parents can see attendance, results and fee status.</li>
<li><strong>Staff and payroll</strong>: teacher records, salary sheets and leave.</li>
<li><strong>Reports</strong>: printable and exportable reports for the principal and owners.</li>
<li><strong>Roles and permissions</strong>: principal, accountant, teacher and clerk each see only what they need.</li>
</ul>

<h2>Useful extras</h2>
<p>SMS or WhatsApp notifications for fees and absences, a library module, transport management, online admission forms and multi-branch support can make a big difference as your school grows.</p>

<h2>What affects the price</h2>
<p>Cost depends on the number of students and branches, which modules you need, whether you choose a ready-made system or a custom build, and on hosting, training and support. A ready-made system with a licence is usually the fastest and most affordable way to start, and it can often be customised.</p>

<h2>Mistakes to avoid</h2>
<ol>
<li><strong>Choosing only on price.</strong> Cheap software without support becomes expensive when it stops working in the middle of admissions.</li>
<li><strong>Skipping the demo.</strong> Always test it with your own scenarios first, such as fee discounts or sibling concessions.</li>
<li><strong>Ignoring data backup.</strong> Make sure your data is backed up and that you can export it.</li>
<li><strong>Forgetting training.</strong> The best software fails if teachers and the accounts staff are not trained.</li>
</ol>

<h2>Next step</h2>
<p>Sofnexa offers a School Management System with demo, installation and support, and can customise it for your school's rules. See the <a href="/products">product details</a> or <a href="/contact">request a demo</a> and we will show you how it works with your own workflow.</p>
HTML,
            ],
        ];

        foreach ($posts as $p) {
            $row = Post::firstOrNew(['slug' => $p['slug']]);
            $row->fill([
                'title' => $p['title'], 'category' => $p['category'], 'tags' => $p['tags'], 'excerpt' => $p['excerpt'],
                'content' => $p['content'], 'meta_title' => $p['meta_title'], 'meta_description' => $p['meta_description'],
                'featured' => $p['featured'], 'published' => true,
            ]);
            $row->created_at = $p['date'];
            $row->updated_at = $p['date'];
            $row->timestamps = false;
            $row->save();
        }
    }
}
