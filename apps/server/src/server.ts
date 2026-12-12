import { createApp } from './app.js';
import { config } from './config.js';

const app = createApp(process.argv.includes('--preview'));

console.log(await app.listen({ host: '127.0.0.1', port: config.port }));
