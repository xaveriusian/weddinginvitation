import fs from 'node:fs';
import path from 'node:path';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vite';

const buildId = Date.now().toString();

function versionJsonPlugin() {
  return {
    name: 'write-version-json',
    writeBundle() {
      const outDir = path.resolve(process.cwd(), 'dist');
      fs.mkdirSync(outDir, { recursive: true });
      fs.writeFileSync(
        path.join(outDir, 'version.json'),
        JSON.stringify({ version: buildId }, null, 2)
      );
    },
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), versionJsonPlugin()],
  define: {
    __APP_VERSION__: JSON.stringify(buildId),
  },
});
