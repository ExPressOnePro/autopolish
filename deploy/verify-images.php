#!/usr/bin/env php
<?php
/**
 * Verify that every image path used on the site exists under public/.
 * Run: php deploy/verify-images.php
 */
$root = dirname(__DIR__);
$public = $root.'/public';

$required = [
    '/images/AutoPolish.jpg' => 'Hero, Sale Ready 360°',
    '/images/before2.webp' => 'Before/After (до)',
    '/images/after1.webp' => 'Before/After (после)',
    '/images/logo.png' => 'Header, SEO, favicon source',
    '/images/portfolio/d06-scuff-before.jpg' => 'Галерея: бампер, потёртости',
    '/images/portfolio/d06-scuff-after.jpg' => 'Галерея: бампер, потёртости',
    '/images/portfolio/d02-bumper-before.jpg' => 'Галерея: бампер, царапины',
    '/images/portfolio/d02-bumper-after.jpg' => 'Галерея: бампер, царапины',
    '/images/portfolio/d04-dent-before.jpg' => 'Галерея: дверь',
    '/images/portfolio/d04-dent-after.jpg' => 'Галерея: дверь',
    '/images/portfolio/d07-headlight-before.jpg' => 'Галерея: фара',
    '/images/portfolio/d07-headlight-after.jpg' => 'Галерея: фара',
    '/images/portfolio/d03-hood-before.jpg' => 'Галерея: капот',
    '/images/portfolio/d03-hood-after.jpg' => 'Галерея: капот',
    '/images/before-after/pairs/pol7-before.jpg' => 'Галерея: комплексная оптика',
    '/images/before-after/pairs/pol7-after.jpg' => 'Галерея: комплексная оптика',
    '/images/before-after/pairs/pol2-before.jpg' => 'Галерея: глубокий блеск',
    '/images/before-after/pairs/pol2-after.jpg' => 'Галерея: глубокий блеск',
    '/images/before-after/pairs/pol3-before.jpg' => 'Галерея: полировка оптики',
    '/images/before-after/pairs/pol3-after.jpg' => 'Галерея: полировка оптики',
    '/images/services/cardPolish001.jpg' => 'Service: полировка кузова',
    '/images/services/002.jpg' => 'Service: фары, PPF',
    '/images/services/003.jpg' => 'Service: PPF',
    '/favicon-32x32.png' => 'Favicon',
    '/favicon-16x16.png' => 'Favicon',
    '/apple-touch-icon.png' => 'Apple icon',
    '/android-chrome-192x192.png' => 'PWA icon',
];

$ok = 0;
$fail = 0;

foreach ($required as $path => $label) {
    $file = $public.$path;
    if (is_file($file)) {
        $ok++;
        echo "OK   {$path} — {$label}\n";
    } else {
        $fail++;
        echo "FAIL {$path} — {$label}\n";
    }
}

echo "\n{$ok} ok, {$fail} missing\n";
exit($fail > 0 ? 1 : 0);
