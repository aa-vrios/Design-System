import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';

// Un solo index.html autocontenido: se abre con doble click, sin servidor.
export default defineConfig({ plugins: [react(), viteSingleFile()] });
