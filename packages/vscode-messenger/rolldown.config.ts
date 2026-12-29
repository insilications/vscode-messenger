import { defineConfig } from 'rolldown';

export default defineConfig({
    input: 'src/index.ts',
    platform: 'browser',
    external: ['vscode', 'vscode-messenger-common'],
    transform: {
        target: 'esnext'
    },
    optimization: {
        inlineConst: { mode: "all", pass: 5 },
        pifeForModuleWrappers: true,
    },
    output: {
        minify: "dce-only",
        topLevelVar: true,
        codeSplitting: false,
        file: 'lib/index.mjs',
        format: 'esm',
        sourcemap: true
    },
    treeshake: true,
    tsconfig: true
});
