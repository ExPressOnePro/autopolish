# Один IP — много проектов (Kamatera Express)

IP сервера: `185.227.108.170`

Nginx выбирает сайт по заголовку `Host` (домен / поддомен).

## Сейчас на сервере

| URL | Проект | Путь |
|-----|--------|------|
| `http://185.227.108.170/` | Портал (список сайтов) | `/var/www/_default` |
| `http://avtopolirovka.md` | Prime Detail | `/var/www/avtopolirovka.md` |
| `http://avtopolirovka.185.227.108.170.sslip.io` | то же (тест без DNS) | `/var/www/avtopolirovka.md` |
| `http://flowcrm.185.227.108.170.sslip.io` | FlowCRM | `/var/www/flowcrm` |
| `http://estrintech.185.227.108.170.sslip.io` | Estrintech | `/var/www/estrintech-website.test` |
| `http://surface.185.227.108.170.sslip.io` | Surface Integrity | `/var/www/surface-integrity` |

`*.sslip.io` автоматически резолвится в этот IP — удобно для тестов.

## DNS для продакшена

Все A-записи → `185.227.108.170`:

```
avtopolirovka.md.     A  185.227.108.170
www.avtopolirovka.md. A  185.227.108.170
flowcrm.example.com.  A  185.227.108.170   # свой домен
```

В nginx добавить `server_name` в конфиг проекта:
`/etc/nginx/sites-available/<name>`

## Новый репозиторий на сервер

```bash
# 1. код
rsync -az ./ Express:/var/www/myproject/

# 2. nginx
# /etc/nginx/sites-available/myproject
# server_name myproject.example.com myproject.185.227.108.170.sslip.io;
# root /var/www/myproject/public;

ln -s /etc/nginx/sites-available/myproject /etc/nginx/sites-enabled/
nginx -t && systemctl reload nginx

# 3. DNS A → 185.227.108.170
```
