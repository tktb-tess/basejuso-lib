import { defineConfig } from 'vite-plus';
import type { PackUserConfig } from 'vite-plus/pack';

const getFormatConfig = (): PackUserConfig => {
  let _format = process.env['AKN_BUILD_FORMAT'];
  const format = _format === 'iife' ? _format : 'esm';

  switch (format) {
    case 'esm': {
      return {
        format,
        outDir: 'dist/esm',
        entry: 'src/index.ts',
        platform: 'neutral',
      };
    }
    case 'iife': {
      return {
        format,
        outDir: 'dist/iife',
        entry: 'src/index.ts',
        platform: 'browser',
        outputOptions: { name: 'Basejuso' },
        minify: true,
      };
    }
  }
};

export default defineConfig(() => {
  const format = getFormatConfig();

  return {
    pack: {
      ...format,
      dts: { generator: 'tsrs' },
    },

    lint: {
      jsPlugins: [{ name: 'vite-plus', specifier: 'vite-plus/oxlint-plugin' }],
      rules: { 'vite-plus/prefer-vite-plus-imports': 'error' },
      options: { typeAware: true, typeCheck: true },
    },
    fmt: {
      ignorePatterns: ['pnpm-lock.yaml'],
      useTabs: false,
      tabWidth: 2,
      sortPackageJson: true,
      singleQuote: true,
    },
  };
});
