<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\{Customer, Lead, License, Order};

class DashboardController extends Controller
{
    public function __invoke()
    {
        return response()->json([
            'stats' => [
                ['label' => 'Total inquiries', 'value' => Lead::count(), 'icon' => 'bi-chat-left-text', 'res' => 'leads'],
                ['label' => 'New leads', 'value' => Lead::where('status', 'new')->count(), 'icon' => 'bi-bell', 'res' => 'leads'],
                ['label' => 'Pending orders', 'value' => Order::where('status', 'pending')->count(), 'icon' => 'bi-hourglass-split', 'res' => 'orders'],
                ['label' => 'Total sales', 'value' => money(Order::where('payment_status', 'paid')->sum('amount')), 'icon' => 'bi-cash-coin', 'res' => 'orders'],
                ['label' => 'Customers', 'value' => Customer::count(), 'icon' => 'bi-people', 'res' => 'customers'],
                ['label' => 'Active licenses', 'value' => License::where('status', 'active')->count(), 'icon' => 'bi-key', 'res' => 'licenses'],
            ],
            'leads' => Lead::latest()->take(6)->get(['id', 'name', 'service', 'type', 'status', 'created_at']),
            'orders' => Order::latest()->take(6)->get(['id', 'order_no', 'customer_name', 'item', 'amount', 'status', 'payment_status']),
        ]);
    }
}
