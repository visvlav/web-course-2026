import path from 'node:path';
import { fileURLToPath } from 'node:url';

const projectDir = path.dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
  // better-sqlite3 — нативный модуль, его нельзя упаковывать в бандл.
  serverExternalPackages: ['better-sqlite3'],

  // Корень проекта указан явно: в репозитории несколько package-lock.json (от других лабораторных),
  // и без этого Next.js выводит предупреждение о выборе корня.
  turbopack: {
    root: projectDir,
  },
};

export default nextConfig;
