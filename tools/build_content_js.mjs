// Sinh app/content.js từ data/NPSim_Content_TruyenMau_v0.3.json (chạy: node tools/build_content_js.mjs)
// app/content.js là bản sao để index.html chạy được trực tiếp qua file:// (không cần fetch/JSON module).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const jsonPath = path.join(root, 'data', 'NPSim_Content_TruyenMau_v0.3.json');
const outPath = path.join(root, 'app', 'content.js');
const data = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));

const banner = `/* TỰ SINH từ data/NPSim_Content_TruyenMau_v0.3.json – đừng sửa tay.
   Chạy lại: node tools/build_content_v03.mjs && node tools/build_content_js.mjs */
`;
fs.writeFileSync(
  outPath,
  banner + 'window.NPSIM_CONTENT = ' + JSON.stringify(data, null, 2) + ';\n',
  'utf8'
);
console.log('Wrote', outPath, '(' + fs.statSync(outPath).size + ' bytes)');
