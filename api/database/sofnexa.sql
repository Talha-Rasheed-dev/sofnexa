-- Sofnexa database export - import via phpMyAdmin (Import tab) into an EMPTY database
SET FOREIGN_KEY_CHECKS=0;
SET NAMES utf8mb4;

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;
DROP TABLE IF EXISTS `customers`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `customers` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `name` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `email` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `phone` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `company` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `notes` text COLLATE utf8mb4_unicode_ci,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `customers_email_unique` (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

/*!40000 ALTER TABLE `customers` DISABLE KEYS */;
/*!40000 ALTER TABLE `customers` ENABLE KEYS */;
DROP TABLE IF EXISTS `leads`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `leads` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `type` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'contact',
  `name` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `email` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `phone` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `company` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `service` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `budget` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `deadline` date DEFAULT NULL,
  `message` text COLLATE utf8mb4_unicode_ci,
  `attachment` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `status` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'new',
  `followup_date` date DEFAULT NULL,
  `quotation` text COLLATE utf8mb4_unicode_ci,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `leads_status_index` (`status`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

/*!40000 ALTER TABLE `leads` DISABLE KEYS */;
/*!40000 ALTER TABLE `leads` ENABLE KEYS */;
DROP TABLE IF EXISTS `licenses`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `licenses` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `license_key` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `product_id` bigint unsigned DEFAULT NULL,
  `customer_email` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `plan` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `status` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'issued',
  `expires_at` date DEFAULT NULL,
  `notes` text COLLATE utf8mb4_unicode_ci,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `licenses_license_key_unique` (`license_key`),
  KEY `licenses_product_id_foreign` (`product_id`),
  KEY `licenses_status_index` (`status`),
  CONSTRAINT `licenses_product_id_foreign` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

/*!40000 ALTER TABLE `licenses` DISABLE KEYS */;
/*!40000 ALTER TABLE `licenses` ENABLE KEYS */;
DROP TABLE IF EXISTS `migrations`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `migrations` (
  `id` int unsigned NOT NULL AUTO_INCREMENT,
  `migration` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `batch` int NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=7 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

/*!40000 ALTER TABLE `migrations` DISABLE KEYS */;
INSERT INTO `migrations` VALUES (1,'0001_01_01_000000_create_users_table',1),(2,'0001_01_01_000001_create_cache_table',1),(3,'0001_01_01_000002_create_jobs_table',1),(4,'2026_10_29_102030_create_techspk_tables',1),(5,'2026_10_30_000000_add_indexes',1),(6,'2026_11_03_000000_add_api_token_to_users',1),(7,'2026_12_02_000000_create_banners_table',1);
/*!40000 ALTER TABLE `migrations` ENABLE KEYS */;
DROP TABLE IF EXISTS `orders`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `orders` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `order_no` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `customer_id` bigint unsigned DEFAULT NULL,
  `product_id` bigint unsigned DEFAULT NULL,
  `customer_name` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `customer_email` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `customer_phone` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `item` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `license_plan` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `amount` int unsigned NOT NULL DEFAULT '0',
  `status` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'pending',
  `payment_status` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'unpaid',
  `payment_method` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `notes` text COLLATE utf8mb4_unicode_ci,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `orders_order_no_unique` (`order_no`),
  KEY `orders_customer_id_foreign` (`customer_id`),
  KEY `orders_product_id_foreign` (`product_id`),
  KEY `orders_status_payment_status_index` (`status`,`payment_status`),
  KEY `orders_customer_email_index` (`customer_email`),
  CONSTRAINT `orders_customer_id_foreign` FOREIGN KEY (`customer_id`) REFERENCES `customers` (`id`) ON DELETE SET NULL,
  CONSTRAINT `orders_product_id_foreign` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

/*!40000 ALTER TABLE `orders` DISABLE KEYS */;
/*!40000 ALTER TABLE `orders` ENABLE KEYS */;
DROP TABLE IF EXISTS `pages`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `pages` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `slug` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `title` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `content` longtext COLLATE utf8mb4_unicode_ci,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `pages_slug_unique` (`slug`)
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

/*!40000 ALTER TABLE `pages` DISABLE KEYS */;
INSERT INTO `pages` VALUES (1,'privacy-policy','Privacy Policy','<p><em>Last updated: November 3, 2026</em></p><h2>1. Overview</h2><p>This Privacy Policy explains how Sofnexa operates. Please replace this placeholder text with your final legal wording from the admin panel (Legal Pages).</p><h2>2. Contact</h2><p>For any questions, contact us at info@sofnexa.com or WhatsApp 03187428640.</p>','2026-11-03 12:13:55','2026-11-03 12:13:55'),(2,'terms-and-conditions','Terms & Conditions','<p><em>Last updated: November 3, 2026</em></p><h2>1. Overview</h2><p>This Terms & Conditions explains how Sofnexa operates. Please replace this placeholder text with your final legal wording from the admin panel (Legal Pages).</p><h2>2. Contact</h2><p>For any questions, contact us at info@sofnexa.com or WhatsApp 03187428640.</p>','2026-11-03 12:13:55','2026-11-03 12:13:55'),(3,'refund-policy','Refund Policy','<p><em>Last updated: November 3, 2026</em></p><h2>1. Overview</h2><p>This Refund Policy explains how Sofnexa operates. Please replace this placeholder text with your final legal wording from the admin panel (Legal Pages).</p><h2>2. Contact</h2><p>For any questions, contact us at info@sofnexa.com or WhatsApp 03187428640.</p>','2026-11-03 12:13:55','2026-11-03 12:13:55'),(4,'license-terms','License Terms','<p><em>Last updated: November 3, 2026</em></p><h2>1. Overview</h2><p>This License Terms explains how Sofnexa operates. Please replace this placeholder text with your final legal wording from the admin panel (Legal Pages).</p><h2>2. Contact</h2><p>For any questions, contact us at info@sofnexa.com or WhatsApp 03187428640.</p>','2026-11-03 12:13:55','2026-11-03 12:13:55');
/*!40000 ALTER TABLE `pages` ENABLE KEYS */;
DROP TABLE IF EXISTS `password_reset_tokens`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `password_reset_tokens` (
  `email` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `token` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

/*!40000 ALTER TABLE `password_reset_tokens` DISABLE KEYS */;
/*!40000 ALTER TABLE `password_reset_tokens` ENABLE KEYS */;
DROP TABLE IF EXISTS `plans`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `plans` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `name` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `billing` enum('monthly','yearly') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'monthly',
  `price` int unsigned NOT NULL DEFAULT '0',
  `features` text COLLATE utf8mb4_unicode_ci,
  `usage_limits` text COLLATE utf8mb4_unicode_ci,
  `popular` tinyint(1) NOT NULL DEFAULT '0',
  `active` tinyint(1) NOT NULL DEFAULT '1',
  `sort` int unsigned NOT NULL DEFAULT '0',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

/*!40000 ALTER TABLE `plans` DISABLE KEYS */;
INSERT INTO `plans` VALUES (1,'Starter','monthly',9000,'Up to 5 pages website hosting\nBasic maintenance\nEmail support','1 website\n2 content updates / month',0,1,0,'2026-11-03 12:13:55','2026-11-03 12:13:55'),(2,'Business','monthly',25000,'Everything in Starter\nPriority support\nMonthly SEO report\nSecurity monitoring','3 websites\n10 content updates / month',1,1,1,'2026-11-03 12:13:55','2026-11-03 12:13:55'),(3,'Enterprise','yearly',250000,'Dedicated developer\nCustom feature development\n24/7 priority support\nSLA','Unlimited websites\nUnlimited updates',0,1,2,'2026-11-03 12:13:55','2026-11-03 12:13:55');
/*!40000 ALTER TABLE `plans` ENABLE KEYS */;
DROP TABLE IF EXISTS `posts`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `posts` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `title` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `slug` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `category` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `tags` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `excerpt` varchar(400) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `content` longtext COLLATE utf8mb4_unicode_ci,
  `image` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `meta_title` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `meta_description` varchar(300) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `featured` tinyint(1) NOT NULL DEFAULT '0',
  `published` tinyint(1) NOT NULL DEFAULT '1',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `posts_slug_unique` (`slug`),
  KEY `posts_published_created_at_index` (`published`,`created_at`)
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

/*!40000 ALTER TABLE `posts` DISABLE KEYS */;
INSERT INTO `posts` VALUES (1,'Why Every Business in Pakistan Needs a Custom Website in 2026','why-every-business-in-pakistan-needs-a-custom-website-in-2026','Business','website, pakistan, small business, growth','A social media page is not enough anymore. Here is why a proper website builds trust, brings leads and gives you control, and what to include in it.','<p>Many shops, clinics, schools and service companies in Pakistan still rely only on a Facebook page or a WhatsApp number. That worked for a while, but customers now search on Google before they call, and they judge a business by how professional it looks online. In 2026, a custom website is no longer a luxury. It is the base of your digital presence.</p>\n\n<h2>1. A website builds trust</h2>\n<p>When someone hears about your business, the first thing they do is search for it. A clean website with your address, phone number, services and real work tells them you are established and serious. A page with a few posts and no details makes people hesitate, especially for higher-value services.</p>\n\n<h2>2. You own it, you control it</h2>\n<p>A social media account can be restricted, hacked or change its rules overnight, and you do not own your followers. Your website and domain belong to you. You decide the design, the message and what happens to the data, and nobody can take it away.</p>\n\n<h2>3. It brings customers from Google</h2>\n<p>People search for things like \"software house in Sahiwal\" or \"best clinic near me\". A website that is built properly, with fast loading, clear headings and local information, can appear in those results and bring you customers who are already looking for what you sell. A social page rarely ranks for these searches.</p>\n\n<h2>4. It works while you sleep</h2>\n<p>A website answers questions, shows prices or services, accepts enquiries and even takes orders at any hour. That saves your team from repeating the same answers and captures leads you would otherwise miss.</p>\n\n<h2>What a good business website should include</h2>\n<ul>\n<li><strong>Clear services or products</strong> with simple descriptions and, where possible, prices.</li>\n<li><strong>Contact details</strong> including phone, WhatsApp, address and a map.</li>\n<li><strong>Proof</strong> such as portfolio items, reviews or client names.</li>\n<li><strong>Mobile-friendly design</strong>, because most visitors in Pakistan browse on their phones.</li>\n<li><strong>Speed and security</strong>, with HTTPS and a fast server.</li>\n<li><strong>Basic SEO</strong> so Google can understand and show your pages.</li>\n</ul>\n\n<h2>Custom or template?</h2>\n<p>A template can get you online quickly, but it often looks like everyone else\'s and can be slow or hard to extend. A custom website is designed around your business and your customers, loads faster and can grow with you, for example by adding online ordering, a customer portal or an admin panel later.</p>\n\n<h2>Getting started</h2>\n<p>Start by writing down what you sell, who your customers are and what you want visitors to do: call you, send a message or buy. Then talk to a developer who asks about these goals, not only about colours. If you are in Sahiwal and would like a free consultation, you can <a href=\"/contact\">contact the Sofnexa team</a> or <a href=\"/start-project\">share your project brief</a> and we will reply with a clear quotation.</p>',NULL,'Why Your Business Needs a Custom Website in 2026','Social media pages are not enough. Learn why Pakistani businesses need a custom website in 2026 and what it should include to win customers.',1,1,'2026-10-06 05:00:00','2026-10-06 05:00:00'),(2,'Laravel vs WordPress: Which Should You Choose?','laravel-vs-wordpress-which-should-you-choose','Development','laravel, wordpress, php, web development','WordPress or a custom Laravel application? A plain comparison of cost, speed, security and flexibility to help you decide for your project.','<p>If you are planning a website, sooner or later someone will ask: \"WordPress or Laravel?\" Both are good tools, but they solve different problems. Here is a simple comparison so you can choose based on your needs instead of on opinions.</p>\n\n<h2>What they are</h2>\n<p><strong>WordPress</strong> is a content management system. You install it, pick a theme, add plugins and start publishing pages and posts. <strong>Laravel</strong> is a PHP framework that developers use to build custom web applications from the ground up, with exactly the features you need.</p>\n\n<h2>Cost and speed to launch</h2>\n<p>WordPress is usually quicker and cheaper for a simple brochure website, a blog or a small shop, because themes and plugins already exist. Laravel takes longer at the start since features are built for you, but you avoid paying for many plugins and you get software that fits your process.</p>\n\n<h2>Performance</h2>\n<p>WordPress sites can become slow when many plugins and a heavy theme are installed. A well-built Laravel application only loads what it needs, so it is normally faster and handles more users, especially for dashboards, portals and systems with a lot of data.</p>\n\n<h2>Security</h2>\n<p>WordPress is very popular, which makes it a common target, and most hacks come from outdated plugins or weak passwords. Laravel has strong built-in protection against common attacks, but it also needs correct development and regular updates. In both cases, maintenance matters more than the tool.</p>\n\n<h2>Flexibility</h2>\n<p>If your idea is mostly pages, posts and a contact form, WordPress is flexible enough. If you need custom logic, such as a school management system, a point of sale, a booking engine, user roles, or an API for a mobile app, Laravel is the better foundation.</p>\n\n<h2>SEO</h2>\n<p>Both can rank well on Google. WordPress has convenient SEO plugins, while with Laravel the developer builds clean URLs, titles, structured data and sitemaps directly into the site. What matters most is fast loading, good content and a clear structure.</p>\n\n<h2>Quick guide</h2>\n<ul>\n<li><strong>Choose WordPress</strong> for a blog, a simple company site or a small online shop with a tight budget.</li>\n<li><strong>Choose Laravel</strong> for custom web applications, ERP or POS systems, customer portals, marketplaces and anything that will need an API or mobile app.</li>\n<li><strong>Not sure?</strong> Start with your three most important features. If a plugin already does them well, WordPress may be enough. If you need custom rules, choose Laravel.</li>\n</ul>\n\n<p>At Sofnexa we build with both, but most of our business software runs on Laravel. If you want an honest recommendation for your project, <a href=\"/contact\">talk to us</a> and we will tell you which one fits, even if it is the cheaper option.</p>',NULL,'Laravel vs WordPress: Which Is Right for You?','Compare Laravel and WordPress on cost, speed, security, SEO and flexibility, and learn which is the better choice for your website or web app.',0,1,'2026-10-12 05:00:00','2026-10-12 05:00:00'),(3,'5 Signs Your Business Is Ready for an ERP System','5-signs-your-business-is-ready-for-an-erp-system','ERP','erp, pos, inventory, automation','Lost stock records, late reports and double data entry are warning signs. Learn the five clear signals that it is time to move from registers and Excel to an ERP system.','<p>ERP stands for enterprise resource planning, but you do not need to be a large company to benefit from it. An ERP system simply connects sales, stock, purchasing, accounts and staff in one place. If any of the problems below sound familiar, your business may be ready.</p>\n\n<h2>1. You re-enter the same data in several places</h2>\n<p>If a sale is written in a register, copied into Excel and then typed again into an accounts file, mistakes are guaranteed and time is wasted. An ERP records it once and updates everything else automatically.</p>\n\n<h2>2. You do not know your real stock</h2>\n<p>Running out of a fast-selling item, or having cash stuck in products that never move, usually means stock is tracked by guesswork. Inventory management shows what you have, what is low and what sells best, in real time.</p>\n\n<h2>3. Reports arrive late, or not at all</h2>\n<p>When you need a day or two to find out last month\'s sales or profit, decisions are made on old information. With an ERP, daily and monthly reports are available in seconds, filtered by branch, product or salesperson.</p>\n\n<h2>4. Staff errors and trust problems</h2>\n<p>Manual billing leads to wrong prices, missing entries and disputes. Role-based access means each person can only do their own job, every action is logged, and the owner can see who did what and when.</p>\n\n<h2>5. You are growing, or planning a second branch</h2>\n<p>What works for one shop becomes painful for two. A central system lets you see all branches together, transfer stock and compare performance without phone calls and messages.</p>\n\n<h2>How to start without a big risk</h2>\n<ol>\n<li><strong>List your processes</strong>: sales, purchases, stock, expenses, staff and reports.</li>\n<li><strong>Pick the biggest pain first</strong>, often billing and inventory, and start there.</li>\n<li><strong>Choose ready-made or custom</strong>. A ready-made system installs faster and costs less. A custom one fits unusual processes perfectly.</li>\n<li><strong>Train your team</strong> and run the old and new system together for a short time.</li>\n<li><strong>Back up your data</strong> and keep improving as you learn.</li>\n</ol>\n\n<p>Sofnexa builds point of sale, inventory, school and clinic management systems in Sahiwal and delivers them across Pakistan. See our <a href=\"/products\">ready-made software</a> or <a href=\"/start-project\">describe your requirements</a> for a free quotation.</p>',NULL,'5 Signs Your Business Needs an ERP System','Spreadsheets, lost stock records and late reports? Read the 5 clear signs your business is ready for an ERP system and how to start.',0,1,'2026-10-19 05:00:00','2026-10-19 05:00:00'),(4,'How to Choose a Software House in Sahiwal','how-to-choose-a-software-house-in-sahiwal','Business','software house, sahiwal, outsourcing, hiring','Choosing the wrong software company costs time and money. Use this checklist to compare software houses in Sahiwal on portfolio, process, pricing and support.','<p>Hiring a software house is a big decision. A good partner saves you months and gives you software you can grow with. A bad one leaves you with delays, bugs and a product nobody can maintain. If you are looking for a software company in Sahiwal, or want to outsource from here, use this checklist.</p>\n\n<h2>1. Look at real work, not just promises</h2>\n<p>Ask to see live projects and open them yourself. Check that they load fast, work on mobile and look professional. A portfolio of live websites and apps is stronger than a page of claims. Ask what part the company actually played in each project.</p>\n\n<h2>2. Check their process</h2>\n<p>A reliable team can explain how they work: discovery, design approval, development in stages, testing, launch and support. Be careful with anyone who promises a fixed price and date without asking detailed questions about your needs.</p>\n\n<h2>3. Ask for a clear written quotation</h2>\n<p>The quotation should list the scope, features, timeline, milestones and payments. Payments linked to milestones protect both sides. Ask what is not included, such as hosting, domain, content, or third-party licences, so there are no surprises later.</p>\n\n<h2>4. Make sure you own your work</h2>\n<p>Confirm in writing that you receive the source code, the design files and the admin access when the project is paid for. You should never be locked in to one company.</p>\n\n<h2>5. Talk about support and maintenance</h2>\n<p>Software needs updates, backups and security fixes. Ask how long bug fixing is free, what support plans cost, and how fast they respond. A team that disappears after launch is a risk.</p>\n\n<h2>6. Meet the team and test communication</h2>\n<p>Good communication matters as much as skill. Notice how quickly they reply, whether they explain things clearly and whether they listen. A local team in Sahiwal has the advantage that you can meet in person, but make sure they also give regular updates on WhatsApp or calls.</p>\n\n<h2>Questions to ask before you sign</h2>\n<ul>\n<li>Can I see three live projects similar to mine?</li>\n<li>Who will work on my project, and who is my contact?</li>\n<li>What technology will you use and why?</li>\n<li>How do you handle changes after the scope is agreed?</li>\n<li>What happens after launch?</li>\n</ul>\n\n<p>Sofnexa is a software house at Jogi Chowk, Sahiwal, building websites, mobile apps and business software. You are welcome to <a href=\"/portfolio\">review our portfolio</a> and <a href=\"/contact\">visit or contact us</a> for a free consultation.</p>',NULL,'How to Choose a Software House in Sahiwal','A practical checklist for choosing a software house in Sahiwal: portfolio, process, quotation, ownership, support and the questions to ask before you sign.',0,1,'2026-10-25 05:00:00','2026-10-25 05:00:00'),(5,'School Management System in Pakistan: Features to Look For','school-management-system-in-pakistan-features-and-pricing','ERP','school management system, education, erp, pakistan','Choosing school management software in Pakistan? Here are the essential features, what affects the price, and the mistakes schools make when buying.','<p>Running a school means managing students, fees, attendance, exams and parents every single day. Doing this on paper or in many separate spreadsheets is slow and error-prone. A school management system brings it all together. If you are comparing options in Pakistan, here is what to look for.</p>\n\n<h2>Essential features</h2>\n<ul>\n<li><strong>Student records</strong>: admissions, class and section, parent details and documents in one profile.</li>\n<li><strong>Fee management</strong>: fee structures, vouchers, discounts, dues, receipts and defaulter lists.</li>\n<li><strong>Attendance</strong>: daily student and staff attendance with automatic reports.</li>\n<li><strong>Exams and results</strong>: marks entry, grades, result cards and class-wise analysis.</li>\n<li><strong>Timetable and subjects</strong>: class schedules and teacher allocation.</li>\n<li><strong>Parent portal</strong>: parents can see attendance, results and fee status.</li>\n<li><strong>Staff and payroll</strong>: teacher records, salary sheets and leave.</li>\n<li><strong>Reports</strong>: printable and exportable reports for the principal and owners.</li>\n<li><strong>Roles and permissions</strong>: principal, accountant, teacher and clerk each see only what they need.</li>\n</ul>\n\n<h2>Useful extras</h2>\n<p>SMS or WhatsApp notifications for fees and absences, a library module, transport management, online admission forms and multi-branch support can make a big difference as your school grows.</p>\n\n<h2>What affects the price</h2>\n<p>Cost depends on the number of students and branches, which modules you need, whether you choose a ready-made system or a custom build, and on hosting, training and support. A ready-made system with a licence is usually the fastest and most affordable way to start, and it can often be customised.</p>\n\n<h2>Mistakes to avoid</h2>\n<ol>\n<li><strong>Choosing only on price.</strong> Cheap software without support becomes expensive when it stops working in the middle of admissions.</li>\n<li><strong>Skipping the demo.</strong> Always test it with your own scenarios first, such as fee discounts or sibling concessions.</li>\n<li><strong>Ignoring data backup.</strong> Make sure your data is backed up and that you can export it.</li>\n<li><strong>Forgetting training.</strong> The best software fails if teachers and the accounts staff are not trained.</li>\n</ol>\n\n<h2>Next step</h2>\n<p>Sofnexa offers a School Management System with demo, installation and support, and can customise it for your school\'s rules. See the <a href=\"/products\">product details</a> or <a href=\"/contact\">request a demo</a> and we will show you how it works with your own workflow.</p>',NULL,'School Management System in Pakistan: Key Features','What a school management system in Pakistan should include: fees, attendance, exams, results, parent portal and reports, plus buying tips.',0,1,'2026-10-30 05:00:00','2026-10-30 05:00:00');
/*!40000 ALTER TABLE `posts` ENABLE KEYS */;
DROP TABLE IF EXISTS `products`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `products` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `title` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `slug` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `category` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `short_desc` varchar(400) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `description` text COLLATE utf8mb4_unicode_ci,
  `features` text COLLATE utf8mb4_unicode_ci,
  `price` int unsigned NOT NULL DEFAULT '0',
  `license_plans` text COLLATE utf8mb4_unicode_ci,
  `image` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `gallery` text COLLATE utf8mb4_unicode_ci,
  `demo_url` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `demo_enabled` tinyint(1) NOT NULL DEFAULT '1',
  `featured` tinyint(1) NOT NULL DEFAULT '0',
  `active` tinyint(1) NOT NULL DEFAULT '1',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `products_slug_unique` (`slug`),
  KEY `products_active_featured_index` (`active`,`featured`)
) ENGINE=InnoDB AUTO_INCREMENT=15 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

/*!40000 ALTER TABLE `products` DISABLE KEYS */;
INSERT INTO `products` VALUES (10,'POS Software','pos-software','Retail','Fast point of sale with stock, purchases, customers and profit reports for every kind of shop.','Sofnexa POS is a complete point of sale and inventory system for marts, general stores, pharmacies, garments, mobile shops and restaurants. Sell quickly with barcode scanning, print receipts on thermal printers and always know exactly what is in stock.\n\nTrack purchases, suppliers, customer credit, expenses and daily cash. Low-stock alerts tell you what to reorder, and profit reports show which products actually make money.\n\nWorks offline on your computer, with optional cloud backup and multi-branch support. Installation, data entry help and staff training are included.','Fast billing with barcode scanner\nThermal and A4 receipt printing\nStock, purchases and supplier management\nCustomer credit (udhaar) tracking\nDaily sales, expense and profit reports\nMulti-user roles and multi-branch support\nLow-stock alerts\nData backup and restore',25000,'Basic|25000|Single business, 1 computer, 6 months support\nStandard|50000|Up to 3 computers or branches, 12 months support\nPremium|100000|Unlimited branches, customisation, lifetime updates','uploads/products/pos-software.webp',NULL,'#',1,1,1,'2026-12-11 18:26:15','2026-12-11 18:26:15'),(11,'Committee Software','committee-software','Finance','Manage committees (BC) with members, monthly instalments, draws and payouts in one place.','Running committees on paper or WhatsApp leads to confusion and disputes. Sofnexa Committee Software keeps every committee organised: members, monthly instalments, payment status, draw order and payouts.\n\nSee at a glance who has paid and who is due, send reminders and print receipts for every instalment. The draw (balloting) record and payout history are saved permanently, so everything is transparent for every member.\n\nIdeal for committee organisers, shops and offices running one or many committees at the same time.','Unlimited committees and members\nMonthly instalment collection\nPaid / due status and reminders\nDraw (balloting) and payout records\nReceipts and member statements\nLate fee and penalty tracking\nCommittee reports and summaries\nSecure backup',15000,'Basic|15000|Single business, 1 computer, 6 months support\nStandard|30000|Up to 3 computers or branches, 12 months support\nPremium|60000|Unlimited branches, customisation, lifetime updates','uploads/products/committee-software.webp',NULL,'#',1,1,1,'2026-12-11 18:26:15','2026-12-11 18:26:15'),(12,'AI Agent','ai-agent','AI','A ready-to-use AI assistant that answers customers on WhatsApp and your website 24/7.','Sofnexa AI Agent is a ready-made AI assistant for businesses. It answers customer questions on WhatsApp and your website, shares product details and prices, takes orders and collects leads, even when your team is offline.\n\nYou add your business information, products, FAQs and prices from a simple admin panel, and the agent uses them to give accurate answers in English, Urdu or Roman Urdu. When a question needs a human, the chat is handed over to your team.\n\nAll conversations and leads are saved in the dashboard, so you never miss a customer.','WhatsApp and website chat\nReplies in English, Urdu and Roman Urdu\nTrained on your products and FAQs\nOrder taking and lead capture\nHuman handover when needed\nConversation history dashboard\nSimple admin panel\nMonthly usage reports',30000,'Basic|30000|Single business, 1 computer, 6 months support\nStandard|60000|Up to 3 computers or branches, 12 months support\nPremium|120000|Unlimited branches, customisation, lifetime updates','uploads/products/ai-agent.webp',NULL,'#',1,1,1,'2026-12-11 18:26:15','2026-12-11 18:26:15'),(13,'Dairy Shop Software','dairy-shop-software','Retail','Milk and dairy shop management: daily supply, customer accounts, monthly bills and payments.','Sofnexa Dairy Shop Software is built for milk shops and dairy businesses. Record daily milk and yogurt delivery for every customer, morning and evening, and let the software calculate monthly bills automatically.\n\nTrack payments received and balances due, manage suppliers and farmers who bring milk, and see daily purchase and sale quantities. Print or share monthly bills with customers in seconds.\n\nSimple Urdu-friendly screens make it easy for shop staff to use without training.','Daily milk and dairy delivery entry\nMorning and evening shifts\nAutomatic monthly customer bills\nPayments and balance due tracking\nSupplier / farmer purchase records\nProduct rates (milk, yogurt, butter)\nDaily and monthly reports\nPrint or share bills',15000,'Basic|15000|Single business, 1 computer, 6 months support\nStandard|30000|Up to 3 computers or branches, 12 months support\nPremium|60000|Unlimited branches, customisation, lifetime updates','uploads/products/dairy-shop-software.webp',NULL,'#',1,1,1,'2026-12-11 18:26:15','2026-12-11 18:26:15'),(14,'Hisaabi Khata','hisaabi-khata','Finance','Digital khata for udhaar, payments and balances of customers and suppliers.','Hisaabi Khata replaces your paper register with a simple digital ledger. Record every udhaar (credit) and payment for customers and suppliers, and always know who owes you and how much.\n\nEach customer has a full statement with dates and running balance. Send payment reminders, print statements and see total receivables and payables on the dashboard.\n\nPerfect for shopkeepers, wholesalers, distributors and small businesses that want an end to lost registers and payment disputes.','Customer and supplier ledgers\nUdhaar (credit) and payment entries\nRunning balance and statements\nPayment reminders\nTotal receivable and payable summary\nDaily cash book\nPrint and share statements\nSecure backup',10000,'Basic|10000|Single business, 1 computer, 6 months support\nStandard|20000|Up to 3 computers or branches, 12 months support\nPremium|40000|Unlimited branches, customisation, lifetime updates','uploads/products/hisaabi-khata.webp',NULL,'#',1,1,1,'2026-12-11 18:26:15','2026-12-11 18:26:15');
/*!40000 ALTER TABLE `products` ENABLE KEYS */;
DROP TABLE IF EXISTS `projects`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `projects` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `title` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `slug` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `category` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `client` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `short_desc` varchar(400) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `challenge` text COLLATE utf8mb4_unicode_ci,
  `solution` text COLLATE utf8mb4_unicode_ci,
  `features` text COLLATE utf8mb4_unicode_ci,
  `results` text COLLATE utf8mb4_unicode_ci,
  `tech` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `demo_url` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `image` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `gallery` text COLLATE utf8mb4_unicode_ci,
  `featured` tinyint(1) NOT NULL DEFAULT '0',
  `active` tinyint(1) NOT NULL DEFAULT '1',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `projects_slug_unique` (`slug`),
  KEY `projects_active_featured_index` (`active`,`featured`)
) ENGINE=InnoDB AUTO_INCREMENT=49 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

/*!40000 ALTER TABLE `projects` DISABLE KEYS */;
INSERT INTO `projects` VALUES (35,'Real Estate Portal','real-estate-portal','Web Development',NULL,'Property listings with search, filters and agent dashboard','The client needed a reliable, easy-to-use system to replace manual work and spreadsheets.','We designed a clean interface, built a secure backend and delivered the project in clear milestones with regular demos.','Responsive, mobile-friendly design\nSecure login and roles\nAdmin dashboard and reports\nFast performance and SEO basics','Less manual work\nFaster day-to-day operations\nEasy to extend and maintain','Laravel, React, MySQL',NULL,'uploads/projects/real-estate-portal.webp',NULL,0,1,'2026-12-11 18:26:15','2026-12-11 18:33:48'),(36,'Fashion Store','fashion-store','Web Development',NULL,'E-commerce store with cart, checkout and order tracking','The client needed a reliable, easy-to-use system to replace manual work and spreadsheets.','We designed a clean interface, built a secure backend and delivered the project in clear milestones with regular demos.','Responsive, mobile-friendly design\nSecure login and roles\nAdmin dashboard and reports\nFast performance and SEO basics','Less manual work\nFaster day-to-day operations\nEasy to extend and maintain','Laravel, Vue, Stripe',NULL,'uploads/projects/fashion-store.webp',NULL,0,1,'2026-12-11 18:26:15','2026-12-11 18:33:48'),(37,'Corporate Website','corporate-website','Web Development',NULL,'Fast, SEO-ready company website with a custom admin panel','The client needed a reliable, easy-to-use system to replace manual work and spreadsheets.','We designed a clean interface, built a secure backend and delivered the project in clear milestones with regular demos.','Responsive, mobile-friendly design\nSecure login and roles\nAdmin dashboard and reports\nFast performance and SEO basics','Less manual work\nFaster day-to-day operations\nEasy to extend and maintain','React, Laravel, MySQL',NULL,'uploads/projects/corporate-website.webp',NULL,0,1,'2026-12-11 18:26:15','2026-12-11 18:33:48'),(38,'Retail POS','retail-pos','Business Software',NULL,'Point of sale and inventory system for a retail shop','The client needed a reliable, easy-to-use system to replace manual work and spreadsheets.','We designed a clean interface, built a secure backend and delivered the project in clear milestones with regular demos.','Responsive, mobile-friendly design\nSecure login and roles\nAdmin dashboard and reports\nFast performance and SEO basics','Less manual work\nFaster day-to-day operations\nEasy to extend and maintain','Laravel, MySQL, Bootstrap',NULL,'uploads/projects/retail-pos.webp',NULL,0,1,'2026-12-11 18:26:15','2026-12-11 18:33:48'),(39,'School Manager','school-manager','Business Software',NULL,'Student, fee and attendance management for schools','The client needed a reliable, easy-to-use system to replace manual work and spreadsheets.','We designed a clean interface, built a secure backend and delivered the project in clear milestones with regular demos.','Responsive, mobile-friendly design\nSecure login and roles\nAdmin dashboard and reports\nFast performance and SEO basics','Less manual work\nFaster day-to-day operations\nEasy to extend and maintain','Laravel, React, MySQL',NULL,'uploads/projects/school-manager.webp',NULL,0,1,'2026-12-11 18:26:15','2026-12-11 18:33:48'),(40,'Delivery App','delivery-app','Mobile App',NULL,'Order and delivery tracking app for Android and iOS','The client needed a reliable, easy-to-use system to replace manual work and spreadsheets.','We designed a clean interface, built a secure backend and delivered the project in clear milestones with regular demos.','Responsive, mobile-friendly design\nSecure login and roles\nAdmin dashboard and reports\nFast performance and SEO basics','Less manual work\nFaster day-to-day operations\nEasy to extend and maintain','Flutter, Firebase, Laravel API',NULL,'uploads/projects/delivery-app.webp',NULL,0,1,'2026-12-11 18:26:15','2026-12-11 18:33:48'),(41,'Booking App','booking-app','Mobile App',NULL,'Appointment booking app with reminders and payments','The client needed a reliable, easy-to-use system to replace manual work and spreadsheets.','We designed a clean interface, built a secure backend and delivered the project in clear milestones with regular demos.','Responsive, mobile-friendly design\nSecure login and roles\nAdmin dashboard and reports\nFast performance and SEO basics','Less manual work\nFaster day-to-day operations\nEasy to extend and maintain','Flutter, Laravel API',NULL,'uploads/projects/booking-app.webp',NULL,0,1,'2026-12-11 18:26:15','2026-12-11 18:33:48'),(42,'Committee App','committee-app','Mobile App',NULL,'Mobile app for managing committees and monthly collections','The client needed a reliable, easy-to-use system to replace manual work and spreadsheets.','We designed a clean interface, built a secure backend and delivered the project in clear milestones with regular demos.','Responsive, mobile-friendly design\nSecure login and roles\nAdmin dashboard and reports\nFast performance and SEO basics','Less manual work\nFaster day-to-day operations\nEasy to extend and maintain','Flutter, Laravel API',NULL,'uploads/projects/committee-app.webp',NULL,0,1,'2026-12-11 18:26:15','2026-12-11 18:33:48'),(43,'Luxliving','luxliving','Web Development','Luxliving','Luxury real estate website for Dubai with property search for buying, renting and holiday homes.','A premium Dubai real estate brand needed a website that feels as high-end as its listings and lets buyers, renters and holiday guests find the right property fast.','We built a visual, image-led website with a full-screen hero and a search bar for buy, rent and holiday homes, filtered by location, property type and bedrooms, plus pages for developers, off-plan projects, guides and services.','Buy, rent and holiday-home search\nCity, community and building search\nDeveloper and off-plan pages\nArea guides and blog\nWhatsApp enquiry button\nSEO-ready pages','A premium first impression for Dubai buyers\nEasy property discovery\nDirect enquiries through WhatsApp and forms','jQuery, Responsive UI, SEO','https://www.luxliving.ae/','uploads/projects/luxliving.webp',NULL,1,1,'2026-12-11 18:33:48','2026-12-11 18:33:48'),(44,'Reyes & Elsamad','reyes-elsamad','Web Development','Reyes & Elsamad Real Estate','Real estate brokerage website for Dubai with property listings, developers, areas and off-plan projects.','The brokerage needed one place to publish a large and changing catalogue of properties for sale, rent and off-plan, and to present its services to Dubai investors.','We delivered a listings-driven website with buy, rent and off-plan sections, area and developer pages, a property search, favourites and service pages for selling, management and off-plan advice.','Buy, rent and off-plan listings\nProperty search by city, type, bedrooms and bathrooms\nDeveloper and area pages\nFavourites list\nProperty services pages\nBlog and WhatsApp enquiries','One central catalogue for 300+ listings\nEasier browsing for buyers and investors\nBetter visibility on Google','Laravel, Vue.js, jQuery','https://www.reyeselsamad.ae/','uploads/projects/reyes-elsamad.webp',NULL,1,1,'2026-12-11 18:33:48','2026-12-11 18:33:48'),(45,'Royal Vacation','royal-vacation','Web Development','Royal Vacation','Travel and stays booking platform to search hotels, apartments, resorts and villas.','Royal Vacation wanted a modern booking experience where travellers can search stays, flights, cars and attractions in one place, with clear pricing and no booking fees.','We built a fast React / Next.js web app with a destination search (dates and guests), property-type browsing for hotels, apartments, villas, resorts, tents and lodges, featured properties and a clean account sign-in flow.','Stays search with dates and guests\nBrowse by property type\nFlights, cars and attractions tabs\nFeatured properties\nUser sign-in and registration\nFast, app-like experience','A smooth, app-like booking journey\nFast page loads\nClear trust messages: no booking fees, best price guarantee','Next.js, React','https://royal-vacation.com/','uploads/projects/royal-vacation.webp',NULL,1,1,'2026-12-11 18:33:48','2026-12-11 18:33:48'),(46,'Goa Refitz Car Repair','goa-refitz-car-repair','Web Development','Goa Refitz Auto Repair Services','Service website for a car repair and denting workshop in Abu Dhabi with online service booking.','A workshop in Abu Dhabi needed a website that explains its denting, painting and repair services and turns visitors into calls and bookings.','We created a bold, easy-to-scan website with service pages, an image slider, a gallery and a \"Book for a service\" form, with phone and email shown clearly on every screen.','Service pages for body repair and denting\nBook-for-a-service form\nClick-to-call and email buttons\nPhoto gallery\nBlog\nMobile-friendly design','More service enquiries by phone and form\nA professional online presence\nLocal visibility in Abu Dhabi','Bootstrap, jQuery, Responsive UI','https://www.goacarrepair.com/','uploads/projects/goa-refitz-car-repair.webp',NULL,1,1,'2026-12-11 18:33:48','2026-12-11 18:33:48'),(47,'Go Green UAE','go-green-uae','Web Development','Go Green Cleaning & Maintenance','Cleaning and maintenance services website for a UAE company with quotation requests.','A cleaning and maintenance company wanted to present its services for homes, offices and schools and make it simple to request a free quote.','We built a fresh, friendly website with a service overview, a promotional pop-up for new maintenance services, a free-quote form, an FAQ, a career page, a gallery and a blog.','Cleaning and maintenance service pages\nFree quote and inspection forms\nPromotional offer pop-up\nFAQ and career pages\nPhoto gallery and blog\nWhatsApp and phone support buttons','A simple path from visit to free quote\nClear presentation of all services\nStronger local search presence','Bootstrap, jQuery, Responsive UI','https://www.gogreenuae.ae/','uploads/projects/go-green-uae.webp',NULL,1,1,'2026-12-11 18:33:48','2026-12-11 18:33:48'),(48,'DIY Automations','diy-automations','E-commerce','DIY Automations Pakistan','Online store for T-slot, V-slot, bearings and automation components for CNC and 3D printer builders.','DIY Automations needed an online store to sell industrial automation components across Pakistan, with a large catalogue that is easy to browse and order.','We set up a Shopify store with a category catalogue, search, promotional banner slider, cart and customer accounts, plus a WhatsApp chat so buyers can ask technical questions.','Product catalogue with categories\nSearch and filters\nPromotional banner slider\nCart and customer accounts\nWhatsApp chat support\nNationwide delivery information','A full online store for automation parts\nEasier ordering for customers across Pakistan\nBanner slider to promote new products','Shopify, Bootstrap, Responsive UI','https://diyautomation.pk/','uploads/projects/diy-automations.webp',NULL,1,1,'2026-12-11 18:33:48','2026-12-11 18:33:48');
/*!40000 ALTER TABLE `projects` ENABLE KEYS */;
DROP TABLE IF EXISTS `services`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `services` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `title` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `slug` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `icon` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'bi-code-slash',
  `short_desc` varchar(400) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `description` text COLLATE utf8mb4_unicode_ci,
  `deliverables` text COLLATE utf8mb4_unicode_ci,
  `image` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `sort` int unsigned NOT NULL DEFAULT '0',
  `active` tinyint(1) NOT NULL DEFAULT '1',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `services_slug_unique` (`slug`),
  KEY `services_active_sort_index` (`active`,`sort`)
) ENGINE=InnoDB AUTO_INCREMENT=23 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

/*!40000 ALTER TABLE `services` DISABLE KEYS */;
INSERT INTO `services` VALUES (15,'Web Development','web-development','bi-globe2','Fast, secure and SEO-ready websites and web applications that bring you real customers.','Your website is usually the first thing a customer sees about your business. We design and build websites and web applications that load quickly, look professional on every screen and are easy for you to manage yourself.\n\nWe build with Laravel, PHP, React and MySQL, which gives you a secure and scalable foundation. Company websites, online stores, booking systems, portals and custom dashboards are all planned around what your visitors need to do.\n\nEvery project starts with a clear quotation and milestones, so you always know the cost and delivery date. After launch we can host, back up and maintain the site and keep adding features as your business grows.','Business and company websites\nCustom Laravel / PHP web applications\nE-commerce stores with online ordering\nAdmin panels and dashboards\nAPI development and integrations\nHosting, domain and SSL setup',NULL,0,1,'2026-12-11 18:26:15','2026-12-11 18:26:15'),(16,'App Development','app-development','bi-phone','Android and iOS apps with a smooth user experience, connected to a secure backend.','Mobile apps keep your business in your customers\' pockets. We build Android and iOS apps that are fast, easy to use and connected to your website and admin panel, so all data stays in sync.\n\nUsing Flutter, one codebase serves both Android and iPhone, which shortens delivery time and keeps the cost reasonable. Typical projects include POS apps, delivery and booking apps, business management apps and customer apps for shops and services.\n\nWe handle everything from the first design to publishing on the Google Play Store and Apple App Store, then continue with updates, bug fixes and support for new OS versions.','Android and iOS apps (Flutter)\nUser accounts, push notifications and payments\nBackend and admin panel\nOffline mode and data sync\nPlay Store and App Store publishing\nUpdates and maintenance',NULL,1,1,'2026-12-11 18:26:15','2026-12-11 18:26:15'),(17,'UI/UX Design','uiux-design','bi-palette2','Clean, modern interfaces that are easy to use and make your brand look premium.','Good design is not only about looks: it decides whether a customer understands your product and takes action. Our UI/UX team researches your users, plans the flow and designs interfaces that feel simple and professional.\n\nWe start with wireframes to agree the structure, then create high-fidelity designs in Figma with a consistent style guide: colours, typography, buttons and components. Clickable prototypes let you test the experience before any code is written.\n\nDesigns are handed over in a developer-ready format, so websites and apps are built exactly as designed.','User research and wireframes\nWebsite and mobile app UI design\nClickable Figma prototypes\nDesign systems and style guides\nLogo and brand identity\nDeveloper-ready handoff',NULL,2,1,'2026-12-11 18:26:15','2026-12-11 18:26:15'),(18,'Digital Marketing','digital-marketing','bi-megaphone','Social media, ads and campaigns that turn your audience into paying customers.','Digital marketing puts your business in front of the right people at the right time. We plan and run campaigns on Facebook, Instagram, TikTok, YouTube and Google that are built around your goals: more calls, more WhatsApp enquiries, more sales.\n\nOur team handles content planning, post and reel design, ad campaigns, audience targeting and lead forms. We track every rupee you spend and optimise campaigns week by week to lower the cost per lead.\n\nYou receive clear monthly reports showing reach, leads and results, so you always know what your marketing budget is doing.','Social media management\nFacebook, Instagram and TikTok ads\nGoogle Ads campaigns\nContent calendar and post design\nLead generation campaigns\nMonthly performance reports',NULL,3,1,'2026-12-11 18:26:15','2026-12-11 18:26:15'),(19,'Video Editing','video-editing','bi-camera-reels','Professional video editing for reels, ads, YouTube and business promos.','Video is the most engaging content on every platform. We edit short reels, TikToks, YouTube videos, product promos and business ads that grab attention in the first seconds and keep people watching.\n\nOur editors handle cutting, colour correction, motion graphics, captions, sound design and music, and deliver in the right size and format for each platform. We can also turn one long video into many short clips for social media.\n\nFast turnaround, unlimited reasonable revisions and a consistent style that matches your brand.','Reels, Shorts and TikTok editing\nYouTube video editing\nPromo and advertisement videos\nMotion graphics and animated text\nSubtitles and captions\nColour correction and sound design',NULL,4,1,'2026-12-11 18:26:15','2026-12-11 18:26:15'),(20,'SEO (On-Page & Off-Page)','seo-on-page-off-page','bi-graph-up-arrow','Rank higher on Google with complete on-page, off-page and technical SEO.','A great website is only useful if people can find it. Our SEO service helps your business appear on Google when customers search for what you offer, locally in Sahiwal, across Pakistan or internationally.\n\nOn-page SEO covers keyword research, titles and meta descriptions, headings, content, internal links, image optimisation and structured data. Technical SEO fixes speed, mobile usability and indexing problems. Off-page SEO builds authority with quality backlinks, guest posts, business listings and Google Business Profile optimisation.\n\nWe use safe, white-hat methods only and share monthly reports with rankings, traffic and enquiries.','Keyword research and competitor analysis\nOn-page optimisation (titles, meta, content)\nTechnical SEO audit and fixes\nOff-page SEO and quality backlinks\nLocal SEO and Google Business Profile\nMonthly ranking and traffic reports',NULL,5,1,'2026-12-11 18:26:15','2026-12-11 18:26:15'),(21,'Freelancing (Fiverr / Upwork)','freelancing-fiverr-upwork','bi-briefcase','Learn freelancing or let us set up and grow your Fiverr and Upwork profiles.','Freelancing is one of the best ways to earn in dollars from Pakistan. We help beginners and existing freelancers start and grow on Fiverr and Upwork.\n\nWe create and optimise your profile, write gigs and proposals that win, design gig images and set up the right pricing and keywords so buyers can find you. For learners, we offer practical training on finding clients, communication, delivering orders and getting good reviews.\n\nWe also guide you on payment methods, withdrawing to Pakistani bank accounts and growing towards Level 1, Level 2 and Top Rated status.','Fiverr and Upwork profile setup\nGig creation and SEO optimisation\nWinning proposal writing\nGig images and portfolio design\nFreelancing training and mentorship\nPayment and withdrawal guidance',NULL,6,1,'2026-12-11 18:26:15','2026-12-11 18:26:15'),(22,'AI Agents & Automation','ai-agents-automation','bi-robot','Custom AI agents and chatbots that answer customers and automate your work 24/7.','AI agents can handle the repetitive work that takes up your team\'s time. We build custom AI chatbots and agents for WhatsApp, websites and Facebook that answer customer questions, take orders, book appointments and collect leads, day and night.\n\nWe also automate internal work: generating reports, replying to emails, updating sheets, processing orders and connecting your existing tools together. Each agent is trained on your own business information, products and prices, so its answers are accurate.\n\nWe start with a small pilot, measure the time and money saved, then expand automation step by step.','WhatsApp and website AI chatbots\nCustomer support and sales agents\nLead capture and appointment booking\nWorkflow and business process automation\nIntegration with your software and APIs\nTraining on your own business data',NULL,7,1,'2026-12-11 18:26:15','2026-12-11 18:26:15');
/*!40000 ALTER TABLE `services` ENABLE KEYS */;
DROP TABLE IF EXISTS `banners`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `banners` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `title` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `image` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `link` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `sort` int unsigned NOT NULL DEFAULT '0',
  `active` tinyint(1) NOT NULL DEFAULT '1',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `banners_active_sort_index` (`active`,`sort`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

DROP TABLE IF EXISTS `settings`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `settings` (
  `key` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `value` text COLLATE utf8mb4_unicode_ci,
  PRIMARY KEY (`key`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

/*!40000 ALTER TABLE `settings` DISABLE KEYS */;
INSERT INTO `settings` VALUES ('accent_color','#10b981'),('address','Jogi Chowk, Sahiwal, Punjab, Pakistan'),('email','info@sofnexa.com'),('hero_subtitle','Custom web apps, mobile apps, ERP and ready-made software products, designed and engineered by Sofnexa in Sahiwal, serving clients worldwide.'),('hero_title','We build premium software for ambitious businesses'),('hours','Mon - Sat, 10:00 AM - 8:00 PM'),('meta_description','Software house in Sahiwal, Pakistan. We build custom websites, mobile apps, ERP and POS software for local and international businesses. Get a free quote.'),('meta_title','Sofnexa | Web & App Development Company in Pakistan'),('payment_info','Please send the payment via Bank Transfer, JazzCash or Easypaisa to 0309 4003368 (Sofnexa) and share the receipt on WhatsApp with your order number. Your license is issued after payment is confirmed.'),('phone','03000000000'),('primary_color','#06231c'),('site_name','Sofnexa'),('tagline','Web & app development company in Sahiwal, Pakistan'),('whatsapp','03187428640');
/*!40000 ALTER TABLE `settings` ENABLE KEYS */;
DROP TABLE IF EXISTS `users`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `users` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `name` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `email` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `email_verified_at` timestamp NULL DEFAULT NULL,
  `password` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `is_admin` tinyint(1) NOT NULL DEFAULT '0',
  `remember_token` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `api_token` varchar(64) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `users_email_unique` (`email`),
  UNIQUE KEY `users_api_token_unique` (`api_token`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

/*!40000 ALTER TABLE `users` DISABLE KEYS */;
INSERT INTO `users` VALUES (1,'Sofnexa Admin','admin@sofnexa.com',NULL,'$2y$12$0xGBnRZYIp1S4EqpO7jTU.0vYcHbW/Qq/tCnjdbXu1ST66jDYFPeS',1,NULL,NULL,'2026-11-03 12:13:55','2026-11-03 12:13:55');
/*!40000 ALTER TABLE `users` ENABLE KEYS */;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;
DROP TABLE IF EXISTS `sessions`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `sessions` (
  `id` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `user_id` bigint unsigned DEFAULT NULL,
  `ip_address` varchar(45) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `user_agent` text COLLATE utf8mb4_unicode_ci,
  `payload` longtext COLLATE utf8mb4_unicode_ci NOT NULL,
  `last_activity` int NOT NULL,
  PRIMARY KEY (`id`),
  KEY `sessions_user_id_index` (`user_id`),
  KEY `sessions_last_activity_index` (`last_activity`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;
DROP TABLE IF EXISTS `cache`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `cache` (
  `key` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `value` mediumtext COLLATE utf8mb4_unicode_ci NOT NULL,
  `expiration` int NOT NULL,
  PRIMARY KEY (`key`),
  KEY `cache_expiration_index` (`expiration`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;
DROP TABLE IF EXISTS `cache_locks`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `cache_locks` (
  `key` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `owner` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `expiration` int NOT NULL,
  PRIMARY KEY (`key`),
  KEY `cache_locks_expiration_index` (`expiration`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;
DROP TABLE IF EXISTS `jobs`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `jobs` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `queue` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `payload` longtext COLLATE utf8mb4_unicode_ci NOT NULL,
  `attempts` tinyint unsigned NOT NULL,
  `reserved_at` int unsigned DEFAULT NULL,
  `available_at` int unsigned NOT NULL,
  `created_at` int unsigned NOT NULL,
  PRIMARY KEY (`id`),
  KEY `jobs_queue_index` (`queue`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;
DROP TABLE IF EXISTS `job_batches`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `job_batches` (
  `id` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `name` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `total_jobs` int NOT NULL,
  `pending_jobs` int NOT NULL,
  `failed_jobs` int NOT NULL,
  `failed_job_ids` longtext COLLATE utf8mb4_unicode_ci NOT NULL,
  `options` mediumtext COLLATE utf8mb4_unicode_ci,
  `cancelled_at` int DEFAULT NULL,
  `created_at` int NOT NULL,
  `finished_at` int DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;
DROP TABLE IF EXISTS `failed_jobs`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `failed_jobs` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `uuid` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `connection` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `queue` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `payload` longtext COLLATE utf8mb4_unicode_ci NOT NULL,
  `exception` longtext COLLATE utf8mb4_unicode_ci NOT NULL,
  `failed_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `failed_jobs_uuid_unique` (`uuid`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

SET FOREIGN_KEY_CHECKS=1;
