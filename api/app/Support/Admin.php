<?php

namespace App\Support;

/**
 * Resource definitions driving the generic admin CRUD screens.
 * Field types: text, textarea, number, select, checkbox, image, date, email
 */
class Admin
{
    public static function resources(): array
    {
        return [
            'banners' => [
                'model' => \App\Models\Banner::class, 'label' => 'Banners', 'singular' => 'Banner', 'icon' => 'bi-images',
                'order' => ['sort', 'asc'],
                'columns' => ['title' => 'Title', 'sort' => 'Order', 'active' => 'Active'],
                'fields' => [
                    'title' => ['Title (used as image description)', 'text'],
                    'image' => ['Banner image (wide, about 1920 x 900 px; the hero text appears on top of it)', 'image'],
                    'sort' => ['Sort order (smallest first)', 'number'], 'active' => ['Show on home page', 'checkbox'],
                ],
            ],
            'services' => [
                'model' => \App\Models\Service::class, 'label' => 'Services', 'singular' => 'Service', 'icon' => 'bi-gear',
                'slug' => 'title', 'order' => ['sort', 'asc'],
                'columns' => ['title' => 'Title', 'sort' => 'Order', 'active' => 'Active'],
                'fields' => [
                    'title' => ['Title', 'text'], 'icon' => ['Icon (Bootstrap Icons class)', 'text'],
                    'short_desc' => ['Short description', 'textarea', 2], 'description' => ['Full description', 'textarea', 6],
                    'deliverables' => ['Deliverables (one per line)', 'textarea', 5], 'image' => ['Image', 'image'],
                    'sort' => ['Sort order', 'number'], 'active' => ['Active', 'checkbox'],
                ],
            ],
            'projects' => [
                'model' => \App\Models\Project::class, 'label' => 'Portfolio', 'singular' => 'Project', 'icon' => 'bi-briefcase',
                'slug' => 'title',
                'columns' => ['title' => 'Title', 'category' => 'Category', 'featured' => 'Featured', 'active' => 'Active'],
                'fields' => [
                    'title' => ['Title', 'text'], 'category' => ['Category', 'text'], 'client' => ['Client', 'text'],
                    'short_desc' => ['Short description', 'textarea', 2], 'challenge' => ['Challenge', 'textarea', 4],
                    'solution' => ['Solution', 'textarea', 4], 'features' => ['Features (one per line)', 'textarea', 5],
                    'results' => ['Results (one per line)', 'textarea', 4], 'tech' => ['Technology stack (comma separated)', 'text'],
                    'demo_url' => ['Live / demo link', 'text'], 'image' => ['Cover image', 'image'],
                    'gallery' => ['Gallery image URLs (one per line)', 'textarea', 3],
                    'featured' => ['Featured on home', 'checkbox'], 'active' => ['Active', 'checkbox'],
                ],
            ],
            'products' => [
                'model' => \App\Models\Product::class, 'label' => 'Products', 'singular' => 'Product', 'icon' => 'bi-box-seam',
                'slug' => 'title',
                'columns' => ['title' => 'Title', 'category' => 'Category', 'price' => 'Price', 'active' => 'Active'],
                'fields' => [
                    'title' => ['Title', 'text'], 'category' => ['Category', 'text'], 'price' => ['Base price (PKR)', 'number'],
                    'short_desc' => ['Short description', 'textarea', 2], 'description' => ['Description', 'textarea', 6],
                    'features' => ['Features (one per line)', 'textarea', 6],
                    'license_plans' => ['License plans (one per line: Name|Price|Description)', 'textarea', 5],
                    'image' => ['Cover image', 'image'], 'gallery' => ['Screenshot URLs (one per line)', 'textarea', 3],
                    'demo_url' => ['Demo URL', 'text'], 'demo_enabled' => ['Demo enabled', 'checkbox'],
                    'featured' => ['Featured on home', 'checkbox'], 'active' => ['Active', 'checkbox'],
                ],
            ],
            'plans' => [
                'model' => \App\Models\Plan::class, 'label' => 'Plans', 'singular' => 'Plan', 'icon' => 'bi-stars',
                'order' => ['sort', 'asc'],
                'columns' => ['name' => 'Name', 'billing' => 'Billing', 'price' => 'Price', 'active' => 'Active'],
                'fields' => [
                    'name' => ['Name', 'text'], 'billing' => ['Billing', 'select', ['monthly' => 'Monthly', 'yearly' => 'Yearly']],
                    'price' => ['Price (PKR)', 'number'], 'features' => ['Features (one per line)', 'textarea', 6],
                    'usage_limits' => ['Usage limits (one per line)', 'textarea', 4], 'popular' => ['Mark as popular', 'checkbox'],
                    'sort' => ['Sort order', 'number'], 'active' => ['Active', 'checkbox'],
                ],
            ],
            'orders' => [
                'model' => \App\Models\Order::class, 'label' => 'Orders', 'singular' => 'Order', 'icon' => 'bi-receipt',
                'columns' => ['order_no' => 'Order #', 'customer_name' => 'Customer', 'item' => 'Item', 'amount' => 'Amount', 'status' => 'Status', 'payment_status' => 'Payment'],
                'badges' => ['status', 'payment_status'],
                'search' => ['order_no', 'customer_name', 'customer_email'],
                'fields' => [
                    'order_no' => ['Order number (blank = auto)', 'text'], 'customer_name' => ['Customer name', 'text'], 'customer_email' => ['Customer email', 'email'],
                    'customer_phone' => ['Phone', 'text'], 'item' => ['Item', 'text'], 'license_plan' => ['License plan', 'text'],
                    'amount' => ['Amount (PKR)', 'number'],
                    'status' => ['Order status', 'select', ['pending' => 'Pending', 'processing' => 'Processing', 'completed' => 'Completed', 'cancelled' => 'Cancelled', 'refunded' => 'Refunded']],
                    'payment_status' => ['Payment status', 'select', ['unpaid' => 'Unpaid', 'paid' => 'Paid', 'refunded' => 'Refunded']],
                    'payment_method' => ['Payment method', 'text'], 'notes' => ['Notes', 'textarea', 3],
                ],
                'extra_actions' => ['invoice'],
            ],
            'leads' => [
                'model' => \App\Models\Lead::class, 'label' => 'Project Leads', 'singular' => 'Lead', 'icon' => 'bi-chat-left-text',
                'columns' => ['name' => 'Name', 'type' => 'Type', 'service' => 'Service', 'budget' => 'Budget', 'status' => 'Status', 'created_at' => 'Received'],
                'badges' => ['status'],
                'search' => ['name', 'email', 'phone', 'company'],
                'fields' => [
                    'name' => ['Name', 'text'], 'email' => ['Email', 'email'], 'phone' => ['Phone', 'text'], 'company' => ['Company', 'text'],
                    'type' => ['Type', 'select', ['contact' => 'Contact', 'project' => 'Project', 'inquiry' => 'Service inquiry', 'demo' => 'Demo request']],
                    'service' => ['Service / product', 'text'], 'budget' => ['Budget', 'text'], 'deadline' => ['Deadline', 'date'],
                    'message' => ['Message / requirements', 'textarea', 5],
                    'status' => ['Status', 'select', ['new' => 'New', 'contacted' => 'Contacted', 'quoted' => 'Quoted', 'won' => 'Won', 'lost' => 'Lost']],
                    'followup_date' => ['Follow-up date', 'date'], 'quotation' => ['Quotation / notes', 'textarea', 5],
                ],
                'show_attachment' => true,
            ],
            'posts' => [
                'model' => \App\Models\Post::class, 'label' => 'Blog', 'singular' => 'Article', 'icon' => 'bi-journal-text',
                'slug' => 'title',
                'columns' => ['title' => 'Title', 'category' => 'Category', 'published' => 'Published', 'created_at' => 'Date'],
                'fields' => [
                    'title' => ['Title', 'text'], 'category' => ['Category', 'text'], 'tags' => ['Tags (comma separated)', 'text'],
                    'excerpt' => ['Excerpt', 'textarea', 2], 'content' => ['Content (HTML allowed)', 'textarea', 14],
                    'image' => ['Featured image', 'image'], 'meta_title' => ['SEO title', 'text'],
                    'meta_description' => ['SEO description', 'textarea', 2],
                    'featured' => ['Featured', 'checkbox'], 'published' => ['Published', 'checkbox'],
                ],
            ],
            'customers' => [
                'model' => \App\Models\Customer::class, 'label' => 'Customers', 'singular' => 'Customer', 'icon' => 'bi-people',
                'columns' => ['name' => 'Name', 'email' => 'Email', 'phone' => 'Phone', 'company' => 'Company'],
                'search' => ['name', 'email', 'phone', 'company'],
                'fields' => [
                    'name' => ['Name', 'text'], 'email' => ['Email', 'email'], 'phone' => ['Phone', 'text'], 'company' => ['Company', 'text'],
                    'notes' => ['Support history / notes', 'textarea', 6],
                ],
                'show_orders' => true,
            ],
            'licenses' => [
                'model' => \App\Models\License::class, 'label' => 'Licenses', 'singular' => 'License', 'icon' => 'bi-key',
                'columns' => ['license_key' => 'Key', 'customer_email' => 'Customer', 'plan' => 'Plan', 'status' => 'Status', 'expires_at' => 'Expires'],
                'badges' => ['status'],
                'search' => ['license_key', 'customer_email'],
                'fields' => [
                    'license_key' => ['License key (blank = auto-generate)', 'text'],
                    'product_id' => ['Product', 'select', 'products'],
                    'customer_email' => ['Customer email', 'email'], 'plan' => ['Plan', 'text'],
                    'status' => ['Status', 'select', ['issued' => 'Issued', 'active' => 'Active', 'expired' => 'Expired', 'suspended' => 'Suspended']],
                    'expires_at' => ['Expires at', 'date'], 'notes' => ['Notes', 'textarea', 3],
                ],
                'extra_actions' => ['license'],
            ],
            'pages' => [
                'model' => \App\Models\Page::class, 'label' => 'Legal Pages', 'singular' => 'Page', 'icon' => 'bi-file-earmark-text',
                'columns' => ['title' => 'Title', 'slug' => 'Slug', 'updated_at' => 'Updated'],
                'no_create' => true,
                'fields' => ['title' => ['Title', 'text'], 'content' => ['Content (HTML allowed)', 'textarea', 18]],
            ],
        ];
    }

    public static function settings(): array
    {
        return [
            'Brand' => [
                'site_name' => ['Company name', 'text'], 'tagline' => ['Tagline', 'text'],
                'logo' => ['Logo', 'image'], 'primary_color' => ['Background (dark) color', 'color'], 'accent_color' => ['Accent color', 'color'],
            ],
            'Home hero' => [
                'hero_title' => ['Hero title', 'text'], 'hero_subtitle' => ['Hero subtitle', 'textarea'],
                'stat_projects' => ['Stat: projects delivered (number)', 'text'], 'stat_clients' => ['Stat: happy clients (number)', 'text'], 'stat_years' => ['Stat: years of experience (number)', 'text'],
            ],
            'Contact' => [
                'email' => ['Email', 'text'], 'phone' => ['Phone', 'text'], 'whatsapp' => ['WhatsApp number', 'text'],
                'address' => ['Address', 'text'], 'hours' => ['Business hours', 'text'], 'map_embed' => ['Google Map embed URL', 'text'],
                'google_business' => ['Google Business Profile URL', 'text'], 'geo_lat' => ['Map latitude (e.g. 30.6682)', 'text'], 'geo_lng' => ['Map longitude (e.g. 73.1114)', 'text'],
                'facebook' => ['Facebook URL', 'text'], 'linkedin' => ['LinkedIn URL', 'text'], 'github' => ['GitHub URL', 'text'], 'instagram' => ['Instagram URL', 'text'],
            ],
            'SEO & integrations' => [
                'meta_title' => ['Default meta title', 'text'], 'meta_description' => ['Default meta description', 'textarea'],
                'analytics_id' => ['Google Analytics ID', 'text'],
                'google_verification' => ['Google Search Console verification code', 'text'], 'bing_verification' => ['Bing Webmaster verification code', 'text'],
                'og_image' => ['Default social share image (1200x630)', 'image'], 'notify_email' => ['Send lead notifications to', 'text'],
                'payment_info' => ['Payment instructions (shown after purchase)', 'textarea'],
            ],
        ];
    }
}
