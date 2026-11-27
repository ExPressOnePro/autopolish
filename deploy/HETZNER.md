# Hetzner CX23 — avtopolirovka.md

## Server
- SSH: `ssh hetzner-cx23` (`~/.ssh/id_hetzner_cx23` → `root@2.31.32.75`)
- Path: `/var/www/avtopolirovka.md`
- Stack: nginx + PHP 8.3-FPM + MariaDB

## Test URLs (before DNS)
- http://2.31.32.75/
- http://avtopolirovka.2.31.32.75.sslip.io/

## DNS (nic.md / host.md)
A records → **2.31.32.75**

| Host | Type | Value |
|------|------|-------|
| `@` | A | `2.31.32.75` |
| `www` | A | `2.31.32.75` |

## SSL after DNS
```bash
ssh hetzner-cx23
apt-get install -y certbot python3-certbot-nginx
certbot --nginx -d avtopolirovka.md -d www.avtopolirovka.md
```

## Redeploy
```bash
cd ~/PhpstormProjects/autopolish
rm -f public/hot && npm run build
rsync -az --delete \
  --exclude='.git' --exclude='node_modules' --exclude='.env' --exclude='public/hot' \
  --exclude='storage/logs/*' --exclude='storage/framework/cache/data/*' \
  --exclude='storage/framework/sessions/*' --exclude='storage/framework/views/*' \
  ./ hetzner-cx23:/var/www/avtopolirovka.md/
ssh hetzner-cx23 'cd /var/www/avtopolirovka.md && chown -R www-data:www-data . && php8.3 artisan migrate --force && php8.3 artisan config:cache && php8.3 artisan route:cache && php8.3 artisan view:cache'
```
