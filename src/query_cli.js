// src/query_cli.js
import readline from 'readline';
import OpenAI from 'openai';
import path from 'path';
import { loadJSON, cosineSimilarity, estimateTokens, estimateCost } from './utils.js';

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const vectors = loadJSON(path.join(process.cwd(), 'src', 'vectors.json'));

async function embedQuery(query) {
  const res = await client.embeddings.create({
    model: "text-embedding-3-small",
    input: query
  });
  return res.data[0].embedding;
}

function retrieve(queryEmbedding, topK = 3) {
  return vectors
    .map(v => ({
      meta: v,
      score: cosineSimilarity(queryEmbedding, v.embedding)
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, topK);
}

async function main() {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
  });

  function ask(prompt) {
    return new Promise(resolve => rl.question(prompt, resolve));
  }

  while (true) {
    const q = await ask("\nاكتب سؤالك (أو exit للخروج): ");

    if (q.toLowerCase() === "exit") {
      rl.close();
      process.exit(0);
    }

    console.log("\n🔎 جاري البحث...");
    const qEmb = await embedQuery(q);
    const top = retrieve(qEmb, 3);

    const tokens = estimateTokens(q);
    const cost = estimateCost(tokens);

    console.log(`\n💰 تقدير التكلفة: ${tokens} tokens ≈ $${cost.toFixed(6)}`);

    console.log("\n📚 أفضل 3 مصادر:");
    top.forEach((t, i) => {
      console.log(`\n(${i + 1}) ${t.meta.doc} — similarity=${t.score.toFixed(4)}`);
      console.log(t.meta.text.substring(0, 200) + "...");
    });
  }
}

main();
