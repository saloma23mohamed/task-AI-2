// src/create_kb.js
import fs from 'fs/promises';
import path from 'path';
import { chunkText, saveJSON } from './utils.js';

const DOCS_DIR = path.join(process.cwd(), 'docs');
const OUT_PATH = path.join(process.cwd(), 'src', 'chunks.json');

async function createKB() {
  try {
    // تأكد إن فولدر docs موجود
    const files = await fs.readdir(DOCS_DIR);
    const txtFiles = files.filter(f => f.toLowerCase().endsWith('.txt'));

    if (txtFiles.length === 0) {
      console.error('لا يوجد ملفات .txt في المجلد docs/ — ضعي 5 ملفات نصية ثم أعد المحاولة.');
      process.exit(1);
    }

    const allChunks = [];

    for (const file of txtFiles.sort()) {
      const filePath = path.join(DOCS_DIR, file);
      const content = await fs.readFile(filePath, 'utf8');

      // هنا نقطع النص إلى Chunks (بإمكانك تعديل chunkSize & overlap)
      const chunks = chunkText(content, 300, 60);

      chunks.forEach((c, idx) => {
        allChunks.push({
          doc: file,
          chunk_id: `${file}_part${idx}`,
          text: c
        });
      });
    }

    // نحفظ النتيجة في src/chunks.json
    saveJSON(OUT_PATH, allChunks);

    console.log(`Saved ${allChunks.length} chunks to ${OUT_PATH}`);
  } catch (err) {
    console.error('Error creating knowledge base:', err);
    process.exit(1);
  }
}

createKB();
