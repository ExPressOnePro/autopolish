<?php

namespace App\Http\Controllers;

use App\Models\Review;
use App\Services\GoogleReviews;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;

class ReviewController extends Controller
{
    public function submit(Request $request)
    {
        $request->validate([
            'name' => 'nullable|string|max:50',
            'message' => 'nullable|string|max:500',
            'rating' => 'required|integer|min:1|max:5',
        ]);

        $userIp = $request->ip();

        $recentIpReview = Review::where('ip', $userIp)
            ->where('created_at', '>=', now()->subDay())
            ->first();

        if ($recentIpReview) {
            return response()->json([
                'status' => 'error',
                'message' => 'Вы уже оставили отзыв за последние 24 часа.'
            ]);
        }

        Review::create([
            'name' => $request->name,
            'message' => $request->message,
            'rating' => $request->rating,
            'ip' => $userIp,
            'is_published' => false,
        ]);

        Cache::forget('landing.review_stats');
        Cache::forget('landing.review_stats.published');

        return response()->json([
            'status' => 'success',
        ]);
    }


    public function list(GoogleReviews $googleReviews)
    {
        return response()->json($googleReviews->forLanding());
    }
}
