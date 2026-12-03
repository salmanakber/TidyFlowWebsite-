# nginx: www → apex + HTTP → HTTPS

Host redirects live on the server at `/etc/nginx/sites-enabled/tidyflow.conf`
(not in the Next.js app). Production target host: `https://tidyflowapp.com`.

## Current production website blocks

```nginx
# HTTP → HTTPS apex (www and apex)
server {
    listen 80;
    listen [::]:80;
    server_name tidyflowapp.com www.tidyflowapp.com;
    return 301 https://tidyflowapp.com$request_uri;
}

# HTTPS www → HTTPS apex (no proxy)
server {
    listen 443 ssl;
    listen [::]:443 ssl;
    server_name www.tidyflowapp.com;

    ssl_certificate /etc/letsencrypt/live/tidyflowapp.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/tidyflowapp.com/privkey.pem;
    include /etc/letsencrypt/options-ssl-nginx.conf;
    ssl_dhparam /etc/letsencrypt/ssl-dhparams.pem;

    return 301 https://tidyflowapp.com$request_uri;
}

# HTTPS apex → Next.js (pm2: tidyflow-website on :3050)
server {
    listen 443 ssl;
    listen [::]:443 ssl;
    server_name tidyflowapp.com;

    location / {
        proxy_pass http://127.0.0.1:3050;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_read_timeout 86400;
        proxy_send_timeout 86400;
        proxy_buffering off;
        proxy_cache_bypass $http_upgrade;
    }

    ssl_certificate /etc/letsencrypt/live/tidyflowapp.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/tidyflowapp.com/privkey.pem;
    include /etc/letsencrypt/options-ssl-nginx.conf;
    ssl_dhparam /etc/letsencrypt/ssl-dhparams.pem;
}
```

Do **not** put `.bak` files in `/etc/nginx/sites-enabled/` — nginx loads every file there.

## Verify

```bash
sudo nginx -t && sudo systemctl reload nginx

curl -sI http://www.tidyflowapp.com/pricing | grep -i location
# Location: https://tidyflowapp.com/pricing

curl -sI https://www.tidyflowapp.com/pricing | grep -iE 'HTTP/|location'
# HTTP/1.1 301
# Location: https://tidyflowapp.com/pricing

curl -sI http://tidyflowapp.com/pricing | grep -i location
# Location: https://tidyflowapp.com/pricing
```
