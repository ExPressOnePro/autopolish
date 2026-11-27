<?php

namespace App\Services;

use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;
use Throwable;

class GoogleReviews
{
    public function forLanding(): array
    {
        $cached = Cache::get($this->cacheKey()) ?: Cache::get($this->backupKey());

        try {
            $fresh = $this->fetch();
        } catch (Throwable $e) {
            Log::warning('Google reviews fetch failed', ['error' => $e->getMessage()]);
            $fresh = null;
        }

        if (is_array($fresh) && ($fresh['totalReviews'] > 0 || $fresh['reviews'] !== [])) {
            Cache::put($this->cacheKey(), $fresh, now()->addHours(6));
            Cache::put($this->backupKey(), $fresh, now()->addDays(30));

            return $fresh;
        }

        return is_array($cached) ? $cached : $this->emptyPayload();
    }

    public function fetch(): ?array
    {
        $response = Http::timeout(8)
            ->withHeaders([
                'User-Agent' => 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
                'Accept-Language' => 'ru-RU,ru;q=0.9',
            ])
            ->get('https://www.google.com/search', [
                'tbm' => 'map',
                'hl' => 'ru',
                'q' => config('site.google.query'),
                'pb' => config('site.google.pb'),
            ]);

        if (! $response->ok()) {
            return null;
        }

        return $this->parse($response->body());
    }

    public function parse(string $body): ?array
    {
        $json = preg_replace("/^\)\]\}'\s*/", '', $body) ?? $body;
        $data = json_decode($json, true);
        if (! is_array($data)) {
            return null;
        }

        $list = $data[0][1][0][14][175][9][0][0] ?? null;
        if (! is_array($list)) {
            return null;
        }

        $reviews = [];
        foreach ($list as $item) {
            $node = is_array($item) ? ($item[0] ?? null) : null;
            if (! is_array($node)) {
                continue;
            }

            $name = $node[1][4][5][0] ?? null;
            if (! is_string($name) || trim($name) === '') {
                continue;
            }

            $rating = (int) ($node[2][0][0] ?? 0);
            $text = $node[2][15][0][0] ?? null;

            $reviews[] = [
                'id' => (string) ($node[0] ?? $name),
                'name' => $name,
                'message' => is_string($text) ? trim($text) : '',
                'rating' => ($rating >= 1 && $rating <= 5) ? $rating : null,
                'relative_time' => is_string($node[1][6] ?? null) ? $node[1][6] : null,
            ];
        }

        $summary = $this->summary($data);
        $total = $summary['totalReviews'] > 0 ? $summary['totalReviews'] : count($reviews);

        return [
            'averageRating' => $summary['averageRating'],
            'totalReviews' => $total,
            'reviews' => $reviews,
            'reviewsUrl' => config('site.google.reviews_url'),
            'writeUrl' => config('site.google.write_url'),
            'mapsUrl' => config('site.google.maps_url'),
            'source' => 'google',
        ];
    }

    /** @param  array<mixed>  $data */
    private function summary(array $data): array
    {
        $block = $data[0][1][0][14][4] ?? null;
        $rating = is_array($block) && is_numeric($block[7] ?? null) ? (float) $block[7] : null;
        $count = is_array($block) && is_numeric($block[8] ?? null) ? (int) $block[8] : 0;
        $label = is_array($block) ? ($block[3][1] ?? null) : null;

        if ($count === 0 && is_string($label) && preg_match('/(\d+)/', $label, $match)) {
            $count = (int) $match[1];
        }

        return [
            'averageRating' => $rating,
            'totalReviews' => $count,
        ];
    }

    private function emptyPayload(): array
    {
        return [
            'averageRating' => null,
            'totalReviews' => 0,
            'reviews' => [],
            'reviewsUrl' => config('site.google.reviews_url'),
            'writeUrl' => config('site.google.write_url'),
            'mapsUrl' => config('site.google.maps_url'),
            'source' => 'google',
        ];
    }

    private function cacheKey(): string
    {
        return 'landing.google_reviews.v1';
    }

    private function backupKey(): string
    {
        return 'landing.google_reviews.backup.v1';
    }
}
