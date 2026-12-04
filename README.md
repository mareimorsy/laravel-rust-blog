# Laravel for Rust on Cloider

A small [Laravel for Rust](https://laravel.com/rust/docs) application (posts you can create, edit and delete, with an
Inertia + React frontend and PostgreSQL) packaged to run on [Cloider](https://cloider.com).

It is the example app of two guides on the Cloider blog:

- [Deploy a Laravel for Rust app on Cloider Apps](https://cloider.com/blog/deploy-laravel-rust-app-cloider-apps)
- [Deploy a Laravel for Rust app on Cloider Kubernetes](https://cloider.com/blog/deploy-laravel-rust-app-cloider-kubernetes)

## What is in here

| Path | What it is |
| --- | --- |
| `Dockerfile` | Three stages: the Vite assets, the release binary, and a small Debian runtime that listens on port 8080 |
| `k8s/` | The Kubernetes manifests: a migration Job, a Deployment and a Service |
| `src/`, `resources/`, `database/` | The application, its React pages and its migrations |

## Run it on your machine

```bash
docker build -t laravel-rust-cloider .
docker run --rm -p 8080:8080 \
  -e APP_KEY="base64:$(openssl rand -base64 32)" \
  -e DATABASE_URL="postgres://postgres:password@host.docker.internal:5432/laravel" \
  laravel-rust-cloider
```

Run the migrations once against the same database with `./myapp migrate --force` in the container.

## Environment

| Variable | Example | Notes |
| --- | --- | --- |
| `APP_KEY` | `base64:...` | 32 random bytes, base64. Keep it secret |
| `DATABASE_URL` | `postgres://user:pass@host:port/db?sslmode=require` | PostgreSQL connection string |
| `APP_ENV` | `production` | |
| `APP_DEBUG` | `false` | Never `true` in production |
| `APP_URL` | `https://example.cloider.app` | The public URL |

## License

MIT, like Laravel for Rust itself. See [LICENSE.md](LICENSE.md).
