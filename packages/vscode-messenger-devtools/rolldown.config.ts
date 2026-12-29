import { defineConfig } from 'rolldown';

export default defineConfig({
    input: 'src/devtool-ext.ts',
    platform: 'node',
    external: ['vscode'],
    transform: {
        target: 'esnext'
    },
    output: {
        file: 'lib/devtool-ext.js',
        format: 'cjs',
        sourcemap: true
    }
});
