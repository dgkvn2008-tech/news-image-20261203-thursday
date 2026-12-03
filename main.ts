// Writes the 3 December 2026 world-news page to /output/entry.png (MAKEFUN_OUTPUT_DIR overrides it locally).
// entry.png beside this file was rendered from src/card.html; copying its bytes makes every run identical.
import { copyFileSync, mkdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const src = new URL('./entry.png', import.meta.url);
mkdirSync(out, { recursive: true });
copyFileSync(src, join(out, 'entry.png'));
