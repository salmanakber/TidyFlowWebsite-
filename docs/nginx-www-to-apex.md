# nginx: www → apex + HTTP → HTTPS

Host redirects live on the server (not in this Next.js app). Apply these
server blocks so Google only crawls `https://tidyflowapp.com/...`.

Preserve path and query string on every redirect.

```nginx
# HTTP www → HTTPS apex
server {
    listen 80;
    listen [::]:80;
    server_name www.tidyflowapp.com;

    return 301 https://tidyflowapp.com$request_uri;
}

# HTTP apex → HTTPS apex
server {
    listen 80;
    listen [::]:80;
    server_name tidyflowapp.com;

    return 301 https://tidyflowapp.com$request_uri;
}

# HTTPS www → HTTPS apex
server {
    listen 443 ssl http2;
    listen [::]:443 ssl http2;
    server_name www.tidyflowapp.com;

    # Reuse the same cert as apex (or a SAN cert covering www + apex).
    ssl_certificate     /path/to/fullchain.pem;
    ssl_certificate_key /path/to/privkey.pem;

    return 301 https://tidyflowapp.com$request_uri;
}

# HTTPS apex — existing Next.js upstream (unchanged aside from server_name)
server {
    listen 443 ssl http2;
    listen [::]:443 ssl http2;
    server_name tidyflowapp.com;

    ssl_certificate     /path/to/fullchain.pem;
    ssl_certificate_key /path/to/privkey.pem;

    # ... existing proxy_pass / Next upstream config ...
}
```

After reload (`nginx -t && systemctl reload nginx`), verify:

```bash
curl -sI http://www.tidyflowapp.com/pricing?x=1
# → 301 Location: https://tidyflowapp.com/pricing?x=1

curl -sI https://www.tidyflowapp.com/pricing?x=1
# → 301 Location: https://tidyflowapp.com/pricing?x=1

curl -sI http://tidyflowapp.com/pricing
# → 301 Location: https://tidyflowapp.com/pricing
```
