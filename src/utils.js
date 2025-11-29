// src/utils.js
import fs from 'fs';

// تقسيم النص إلى Chunks
export function chunkText(text, chunkSize = 300, overlap = 50) {
  const words = text.split(/\s+/);
  const chunks = [];
  let i = 0;
  while (i < words.length) {
    const slice = words.slice(i, i + chunkSize).join(' ');
    chunks.push(slice);
    i += chunkSize - overlap;
  }
  return chunks;
}

// حساب تقريبي لعدد التوكنز
export function estimateTokens(text) {
  const words = text.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 0.75));
}

// حساب التكلفة
export function estimateCost(tokens, pricePer1k = 0.0004) {
  return (tokens / 1000) * pricePer1k;
}

// cosine similarity
export function dot(a, b) {
  let s = 0;
  for (let i = 0; i < a.length; i++) s += a[i] * b[i];
  return s;
}

export function norm(a) {
  return Math.sqrt(dot(a, a));
}

export function cosineSimilarity(a, b) {
  const na = norm(a);
  const nb = norm(b);
  if (na === 0 || nb === 0) return 0;
  return dot(a, b) / (na * nb);
}

// قراءة/كتابة JSON
export function saveJSON(path, obj) {
  fs.writeFileSync(path, JSON.stringify(obj, null, 2), 'utf8');
}

export function loadJSON(path) {
  return JSON.parse(fs.readFileSync(path, 'utf8'));
}