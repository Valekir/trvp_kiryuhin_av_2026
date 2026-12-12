import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';
import { existsSync } from 'node:fs';

if (existsSync('.env')) {
	process.loadEnvFile();
}

export default defineConfig({
	plugins: [react()],
	resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
	server: { proxy: { '/api': `http://127.0.0.1:${process.env.PORT || 3000}` } },
});
