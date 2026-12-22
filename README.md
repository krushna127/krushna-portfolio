# Krushna Bhutare — Portfolio

A custom, responsive personal portfolio built with Next.js, TypeScript, React Three Fiber, Three.js and Framer Motion.

## Run locally

1. Install Node.js 20.9 or newer: https://nodejs.org/
2. Extract this folder.
3. Open a terminal in the project folder.
4. Run:

```bash
npm install
npm run dev
```

5. Open http://localhost:3000

## Production build

```bash
npm run build
npm start
```

## Deploy to Cloudflare Pages (static export)

This project is configured with Next.js `output: 'export'` and generates a static site in the `out/` directory.

1. Push the project to the `main` branch of your GitHub repository.
2. In Cloudflare, open **Workers & Pages** → **Create application** → **Pages** → **Import an existing Git repository**.
3. Select `krushna-portfolio` and configure:
   - Framework preset: **Next.js (Static HTML Export)**
   - Production branch: `main`
   - Build command: `npx next build`
   - Build output directory: `out`
4. Select **Save and Deploy**.

The portfolio is a client-side/static site. The contact form opens the visitor's email app; it does not require a server API.

## Personal links

Resume, GitHub, LinkedIn and email are configured in `src/components/portfolio.tsx`.

## Notes

- Project cards currently link to the GitHub profile because individual repository URLs were not supplied. Replace `GITHUB` links with individual repository URLs when ready.
- The contact form opens the visitor's default email application with a pre-filled message. It does not store or transmit form data to a server.
- The 3D hero uses WebGL and has reduced-motion styling support.
