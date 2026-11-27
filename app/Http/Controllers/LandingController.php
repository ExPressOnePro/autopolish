<?php

namespace App\Http\Controllers;

use App\Services\GoogleReviews;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\File;
use Inertia\Inertia;

class LandingController extends Controller
{
    public function index(GoogleReviews $googleReviews)
    {
        $google = $googleReviews->forLanding();

        return Inertia::render('HomeTest', [
            'image' => $this->publicImage('images/AutoPolish.jpg', 'images/logo.png'),
            'before' => $this->publicImage('images/before-after/body-before.jpg', 'images/before2.webp'),
            'after' => $this->publicImage('images/before-after/body-after.jpg', 'images/after1.webp'),
            'averageRating' => $google['averageRating'],
            'totalReviews' => $google['totalReviews'],
            'reviews' => $google['reviews'],
            'reviewsUrl' => $google['reviewsUrl'],
            'writeUrl' => $google['writeUrl'],
            'mapsUrl' => $google['mapsUrl'],
        ]);
    }

    public function service(string $slug)
    {
        $allowed = ['polirovka', 'fary', 'keramika', 'ppf', 'prodazha'];
        abort_unless(in_array($slug, $allowed, true), 404);

        return Inertia::render('ServicePage', [
            'slug' => $slug,
        ]);
    }

    public function gallery(): JsonResponse
    {
        $gallery = Cache::remember('landing.gallery.v5', 300, function () {
            return [
                '/images/portfolio/d06-scuff-after.jpg',
                '/images/portfolio/d02-bumper-after.jpg',
                '/images/portfolio/d04-dent-after.jpg',
                '/images/portfolio/d07-headlight-after.jpg',
                '/images/portfolio/d03-hood-after.jpg',
                '/images/before-after/pairs/pol7-after.jpg',
                '/images/before-after/pairs/pol2-after.jpg',
                '/images/before-after/pairs/pol3-after.jpg',
            ];
        });

        return response()->json(array_values($gallery));
    }

    /** @param  list<string>  $candidates relative to public/ */
    private function publicImage(string ...$candidates): string
    {
        foreach ($candidates as $path) {
            if (File::exists(public_path($path))) {
                return '/'.ltrim($path, '/');
            }
        }

        return '/'.ltrim($candidates[0], '/');
    }
}
