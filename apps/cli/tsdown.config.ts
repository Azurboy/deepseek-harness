import { defineConfig } from 'tsdown'

/**
 * The dsh CLI ships two entries: `dsh` and `deepseek`, referenced by
 * package.json `bin`. The root tsdown builds only `lib/types/index.js`, so
 * this override points at their compiled entry points instead; reachable mode
 * modules bundle with each. Declarations come from `tsc -b` (dts: false),
 * matching every package.
 */
export default defineConfig({
  entry: ['lib/types/bin.js', 'lib/types/deepseek.js'],
  outDir: 'lib',
  format: ['esm'],
  platform: 'node',
  target: 'es2024',
  fixedExtension: false,
  dts: false,
  clean: false,
})
