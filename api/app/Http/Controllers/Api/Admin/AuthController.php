<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;

class AuthController extends Controller
{
    public function login(Request $r)
    {
        $d = $r->validate(['email' => 'required|email', 'password' => 'required|string']);
        $user = User::where('email', $d['email'])->where('is_admin', true)->first();

        if (! $user || ! Hash::check($d['password'], $user->password)) {
            return response()->json(['message' => 'Invalid credentials.', 'errors' => ['email' => ['Invalid credentials.']]], 422);
        }

        $token = Str::random(60);
        $user->forceFill(['api_token' => hash('sha256', $token)])->save();

        return response()->json(['token' => $token, 'user' => $user->only(['id', 'name', 'email'])]);
    }

    public function logout(Request $r)
    {
        $r->user()->forceFill(['api_token' => null])->save();
        return response()->json(['message' => 'Logged out.']);
    }

    public function me(Request $r)
    {
        return response()->json(['user' => $r->user()->only(['id', 'name', 'email'])]);
    }

    public function password(Request $r)
    {
        $d = $r->validate([
            'current_password' => 'required|string',
            'password' => 'required|string|min:10|confirmed|different:current_password',
        ]);
        if (! Hash::check($d['current_password'], $r->user()->password)) {
            return response()->json(['message' => 'The current password is incorrect.', 'errors' => ['current_password' => ['The current password is incorrect.']]], 422);
        }
        $r->user()->update(['password' => $d['password']]);
        return response()->json(['message' => 'Password changed successfully.']);
    }
}
