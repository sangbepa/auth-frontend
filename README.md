# Next.js Multi-Tenant Example

A production-ready example of a multi-tenant application built with Next.js 15, featuring custom subdomains for each tenant.

## Features

- ✅ Custom subdomain routing with Next.js middleware
- ✅ Tenant-specific content and pages
- ✅ Shared components and layouts across tenants
- ✅ Spring-backed tenant API for persistence (Redis under the hood)
- ✅ Admin interface for managing tenants
- ✅ Emoji support for tenant branding
- ✅ Support for local development with subdomains
- ✅ Compatible with Vercel preview deployments

## Tech Stack

- [Next.js 15](https://nextjs.org/) with App Router
- [React 19](https://react.dev/)
- External Spring service (Redis-backed) for data storage
- [Tailwind 4](https://tailwindcss.com/) for styling
- [shadcn/ui](https://ui.shadcn.com/) for the design system

## Getting Started

### Prerequisites

- Node.js 18.17.0 or later
- pnpm (recommended) or npm/yarn
- Backend API (e.g., Spring + Redis) that exposes tenant CRUD endpoints

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/vercel/platforms.git
   cd platforms
   ```

2. Install dependencies:

   ```bash
   pnpm install
   ```

3. Set up environment variables:
   Create a `.env.local` file in the root directory and point it to your Spring API (omit the trailing slash):

   ```
   SUBDOMAIN_API_BASE_URL=http://localhost:8080
   NEXT_PUBLIC_AUTH_API_BASE_URL=http://localhost:7070
   ```

   - `SUBDOMAIN_API_BASE_URL`: This URL should serve REST endpoints such as `GET /subdomains` and `POST /subdomains`.
   - If the variable is omitted, the app falls back to an in-memory mock store suitable only for local demos.
   - `NEXT_PUBLIC_AUTH_API_BASE_URL`: Base URL for authentication API (Kakao, Google, Naver login). Defaults to `http://localhost:7070` if not set.

4. Start the development server:

   ```bash
   pnpm dev
   ```

5. Access the application:
   - Main site: http://localhost:3000
   - Admin panel: http://localhost:3000/admin
   - Tenants: http://[tenant-name].localhost:3000

## Tenant API configuration

### Local development (`.env.local`)

- Add `SUBDOMAIN_API_BASE_URL=http://localhost:8080` (or whichever origin your Spring service uses).
- When this variable is missing, `lib/subdomains.ts` transparently serves data from an in-memory mock store seeded with a couple of demo tenants. This is handy for UI work but does **not** persist across server restarts.

### Vercel deployment

1. Go to **Vercel → Project → Settings → Environment Variables**.
2. Add `SUBDOMAIN_API_BASE_URL` with the production Spring endpoint (never commit it).
3. Redeploy so the new variable is available at runtime.
4. No code changes are required—Next.js reads `.env.local` locally and Vercel vars in the cloud automatically.
5. If your API requires authentication headers (API key, JWT, etc.), inject them inside `lib/subdomains.ts` within the `fetchFromSpring` helper.


## Multi-Tenant Architecture

This application demonstrates a subdomain-based multi-tenant architecture where:

- Each tenant gets their own subdomain (`tenant.yourdomain.com`)
- The middleware handles routing requests to the correct tenant
- Tenant data is managed by an external Spring service (which can keep Redis or any other database behind the scenes)
- The main domain hosts the landing page and admin interface
- Subdomains are dynamically mapped to tenant-specific content

The middleware (`middleware.ts`) intelligently detects subdomains across various environments (local development, production, and Vercel preview deployments).

## Deployment

This application is designed to be deployed on Vercel. To deploy:

1. Push your repository to GitHub
2. Connect your repository to Vercel
3. Configure environment variables
4. Deploy

For custom domains, make sure to:

1. Add your root domain to Vercel
2. Set up a wildcard DNS record (`*.yourdomain.com`) on Vercel
