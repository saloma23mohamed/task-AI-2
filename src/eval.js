// src/eval.js
import OpenAI from "openai";
import path from "path";
import { loadJSON, cosineSimilarity } from "./utils.js";

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const vectors = loadJSON(path.join(process.cwd(), "src", "vectors.json"));
const questions = loadJSON(path.join(process.cwd(), "tests", "test_questions.json"));
const expected = loadJSON(path.join(process.cwd(), "tests", "expected_answers.json"));

async function embedQuery(text) {
  const res = await client.embeddings.create({
    model: "text-embedding-3-small",
    input: text,
  });
  return res.data[0].embedding;
}

function retrieve(queryEmbedding, topK = 3) {
  return vectors
    .map(v => ({
      doc: v.doc,
      score: cosineSimilarity(queryEmbedding, v.embedding)
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, topK);
}

async function evaluate() {
  let correct = 0;

  for (const test of questions) {
    console.log(`\n🟦 سؤال رقم ${test.id}: ${test.question}`);

    const qEmb = await embedQuery(test.question);
    const topRetrieved = retrieve(qEmb, 3);

    console.log("🔎 أفضل 3 ملفات:", topRetrieved.map(x => x.doc).join(", "));

    const expectedDoc = expected[test.id].doc;

    if (topRetrieved.some(r => r.doc === expectedDoc)) {
      console.log("✅ صح! الملف المتوقع موجود في Top 3");
      correct++;
    } else {
      console.log("❌ غلط! الملف المتوقع:", expectedDoc);
    }
  }

  const accuracy = (correct / questions.length) * 100;
  console.log(`\n📊 Accuracy@3 = ${accuracy.toFixed(2)}% (${correct}/${questions.length})`);
}

evaluate();
