// src/build_index.js
import OpenAI from 'openai';
import { loadJSON, saveJSON } from './utils.js';
import path from 'path';

const OPENAI_API_KEY = process.env.OPENAI_API_KEY;

if (!OPENAI_API_KEY) {
  console.error("❌ ضعي مفتاح OpenAI في متغير البيئة: OPENAI_API_KEY");
  process.exit(1);
}

const client = new OpenAI({ apiKey: OPENAI_API_KEY });

async function buildIndex() {
  try {
    const chunksPath = path.join(process.cwd(), "src", "chunks.json");
    const chunks = loadJSON(chunksPath);

    console.log(`📦 إنشاء Embeddings لـ ${chunks.length} chunks ...`);

    const embeddings = [];

    for (const chunk of chunks) {
      const res = await client.embeddings.create({
        model: "text-embedding-3-small",
        input: chunk.text,
      });

      embeddings.push({
        doc: chunk.doc,
        chunk_id: chunk.chunk_id,
        text: chunk.text,
        embedding: res.data[0].embedding,
      });
    }

    const vectorsPath = path.join(process.cwd(), "src", "vectors.json");
    saveJSON(vectorsPath, embeddings);

    console.log(`✅ تم حفظ المتجهات في: ${vectorsPath}`);

  } catch (error) {
    console.error("❌ خطأ أثناء إنشاء index:", error);
  }
}

buildIndex();
