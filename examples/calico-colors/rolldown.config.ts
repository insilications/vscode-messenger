import { defineConfig } from 'rolldown';

export default defineConfig([
    {
        input: 'src/extension.ts',
        platform: 'node',
        external: ['vscode'],
        transform: {
            target: 'esnext'
        },
        output: {
            file: 'out/extension.js',
            format: 'cjs',
            sourcemap: true
        }
    },
    {
        input: 'media/calico-colors/main.js',
        platform: 'browser',
        transform: {
            target: 'esnext'
        },
        output: {
            file: 'media/web-view-bundle-calico-colors.js',
            format: 'esm',
            sourcemap: true
        }
    },
    {
        input: 'media/coding-cat/main.js',
        platform: 'browser',
        transform: {
            target: 'esnext'
        },
        output: {
            file: 'media/web-view-bundle-coding-cat.js',
            format: 'esm',
            sourcemap: true
        }
    }
]);
