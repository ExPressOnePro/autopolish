# Kamatera Express — avtopolirovka.md

## Server
- Host: `Express` (`~/.ssh/config`) → `185.227.108.170`
- Path: `/var/www/avtopolirovka.md`
- PHP: 8.3-FPM
- Nginx: `/etc/nginx/sites-available/avtopolirovka.md`
- MySQL DB: `autopolish` / user `autopolish` (password in server `.env`)

## Verify before DNS switch
```bash
curl -sI -H 'Host: avtopolirovka.md' http://185.227.108.170/
```

## DNS (at domain registrar)
Point A records to the new server:

| Host | Type | Value |
|------|------|-------|
| `@` / `avtopolirovka.md` | A | `185.227.108.170` |
| `www` | A | `185.227.108.170` |

Wait for propagation (`dig +short avtopolirovka.md` → `185.227.108.170`).

## SSL (after DNS points here)
```bash
ssh Express
certbot --nginx -d avtopolirovka.md -d www.avtopolirovka.md --non-interactive --agree-tos -m info@primedetail.md --redirect
```

## Redeploy code
```bash
cd ~/PhpstormProjects/autopolish
rm -f public/hot
npm run build
rsync -az --delete \
  --exclude='.git' --exclude='node_modules' --exclude='.env' --exclude='public/hot' \
  --exclude='storage/logs/*' --exclude='storage/framework/cache/data/*' \
  --exclude='storage/framework/sessions/*' --exclude='storage/framework/views/*' \
  ./ Express:/var/www/avtopolirovka.md/
ssh Express 'cd /var/www/avtopolirovka.md && chown -R www-data:www-data . && php8.3 artisan migrate --force && php8.3 artisan config:cache && php8.3 artisan route:cache && php8.3 artisan view:cache && systemctl reload php8.3-fpm'
```

## Import production DB dump (when ready)
```bash
# upload dump
scp dump.sql Express:/tmp/avtopolirovka.sql
ssh Express 'mysql -u autopolish -p autopolish < /tmp/avtopolirovka.sql && cd /var/www/avtopolirovka.md && php8.3 artisan cache:clear'
```
