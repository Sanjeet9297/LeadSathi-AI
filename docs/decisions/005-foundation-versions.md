# ADR 005 — Foundation version selection

Status: provisional, implementation paused.

The selected exact versions are recorded in package.json and package-lock.json. Next.js 16.5.3 declares Node >=20.9 and React 19 support. React 19.3.1 matches that peer range. Prisma 7.10.1 was selected for MySQL support and the planned Prisma adapter ecosystem. TypeScript 5.9.3 fits the Next ESLint configuration's declared range of >=4.8.4 and <6.1.0. Tailwind 4.3.5 uses its matching PostCSS package.

Auth.js registry tags showed stable next-auth 4.24.15 and beta 5.0.0-beta.32. The Prisma adapter registry metadata lists Prisma >=6 among accepted versions. Runtime compatibility was not verified and no authentication integration was installed.

The dependency installation completed with an npm report of four high-severity findings. The owner stop condition was applied. These versions are not approved for production use.
