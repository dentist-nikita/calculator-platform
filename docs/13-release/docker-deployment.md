# Docker Deployment

The project can run as a standalone Next.js production server in Docker. Calculator evaluation remains in the visitor's browser; the container serves the Next.js pages and static assets. It does not add a database or require calculator API calls.

## Prerequisites

- Docker Engine or Docker Desktop with Docker Compose v2 (`docker compose`)
- The repository checkout, including `package-lock.json`

## Build and run locally

From the project root:

```powershell
docker compose up --build -d
docker compose ps
```

Open `http://localhost:3000`. The Compose service health check requests the homepage. Stop the container with:

```powershell
docker compose down
```

To use another local port, set `WEB_PORT` before starting, for example `$env:WEB_PORT = "3211"; docker compose up --build -d`.

The default build has no production URL and keeps pages `noindex`/disallowed. A custom URL and indexability flag are build-time values because Next.js statically generates the site's metadata, robots rules and sitemap:

```powershell
$env:NEXT_PUBLIC_SITE_URL = "https://your-approved-domain.example"
$env:NEXT_PUBLIC_SITE_INDEXABLE = "false"
docker compose build --no-cache
docker compose up -d
```

For the public production image, change `NEXT_PUBLIC_SITE_INDEXABLE` to `true` only after all approved production release gates pass. These `NEXT_PUBLIC_` values are embedded during `docker compose build`; setting them only under Compose `environment` at container runtime will not change generated metadata or sitemap. Never put secrets in `NEXT_PUBLIC_` variables or Docker build arguments.

## Production EC2 indexable build (6 December 2026)

Next.js generates page robots metadata, `robots.txt`, and `sitemap.xml` at build time. On EC2, build the production image with the canonical URL and explicit indexing flag:

```bash
sudo docker build \
  --build-arg NEXT_PUBLIC_SITE_URL=https://www.calculatorverse.net \
  --build-arg NEXT_PUBLIC_SITE_INDEXABLE=true \
  --tag calculator-platform:indexable-20261206 .
```

The Dockerfile must declare both `ARG` values in the builder stage and export them as `ENV` before `npm run build`. Keep the default indexability flag `false` for local/preview builds. Do not set only the runtime container environment; it will not regenerate the static SEO output.

The verified EC2 rollout used a loopback canary at `127.0.0.1:3001`, checked the robots response, canonical tags, and 196 sitemap URLs, then switched Nginx to the canary and reloaded Nginx. The prior app container on port 3000 and Nginx backup `/etc/nginx/sites-available/calculatorverse.pre-indexing-20261206` remain available for rollback. The old container currently binds all interfaces; verify its AWS security-group exposure before retiring it.

After deployment, verify the public `www` page has `index, follow`, `robots.txt` allows crawling and references the sitemap, every sitemap URL is canonical, and the apex redirects to `www`. Then verify the domain in Google Search Console/Bing Webmaster Tools and submit `https://www.calculatorverse.net/sitemap.xml`. Submission requests discovery; it does not guarantee indexing or ranking.
To inspect startup logs and container health:

```powershell
docker compose logs -f web
docker inspect --format='{{.State.Health.Status}}' calculator-platform-web-1
```

Compose may choose a project-specific container name; `docker compose ps` shows the exact name.

## Image design

- Multi-stage build: install locked npm dependencies, build once, and copy only Next.js standalone output and static assets into the runtime image.
- Node.js 22 Alpine runtime, non-root `nextjs` user, dropped Linux capabilities, and `no-new-privileges` in Compose.
- Build context excludes `.env*`, `node_modules`, `.next`, reference data and documentation. The app does not load those reference files at runtime.
- The image exposes port 3000 and binds to `0.0.0.0` for container networking.

## Hosting notes

This is a container artifact, not a production hosting service. For public traffic, run it behind a managed ingress/reverse proxy or container platform that terminates TLS, handles request limits, health checks and rollouts. Keep static assets/CDN delivery in front when supported. For more than one app instance, configure shared cache behavior if future features add ISR or mutable Next.js cache needs. No secrets, domain, provider account, database, or paid service is included by this Docker setup.

## Troubleshooting

- **`docker compose` is not recognized:** install/update Docker Desktop or Docker Engine with Compose v2.
- **Port 3000 already in use:** set `$env:WEB_PORT = "3211"` and restart Compose.
- **Robots blocks crawling:** this is expected by default; set `NEXT_PUBLIC_SITE_URL` and explicitly enable indexability only in the approved production build.
- **Page metadata uses an old domain:** rebuild the image with the intended `NEXT_PUBLIC_SITE_URL`; `NEXT_PUBLIC_` values are build-time constants.
