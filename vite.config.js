import {defineConfig} from 'vite';
import react from '@vitejs/plugin-react';

// GitHub Pages serves project sites from a subpath, so use relative asset URLs there.
const base = process.env.GITHUB_ACTIONS === 'true' ? './' : '/';

export default defineConfig({base, plugins: [react()]});
