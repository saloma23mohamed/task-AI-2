import { loadJSON, createEmbedding, getChatCompletion, cosineSimilarity } from "./utils.js";


async function retrieveRelevantChunks(query, topK = 3) {

    //step1: load knowledge base index
    const index = await loadJSON('./knowledge-base-index.json');

    //step2: create embedding for query
    const queryEmbedding = await createEmbedding(query)

    //step3: calculate similarity between query embedding and each chunk embedding
    const similarChunks = index.map(item => ({
        ...item,
        similarityScore: cosineSimilarity(queryEmbedding, item.embedding)
    }))

    //step4: sort chunks by similarity score in descending order
    similarChunks.sort((a, b) => b.similarityScore - a.similarityScore)

    //step5: return top most similar chunks
    return similarChunks.slice(0, topK)
}

async function answerQuery(question) {

    //step1: retrieve relevant chunks
    const relevantChunks = await retrieveRelevantChunks(question)
    // console.log(relevantChunks);
    

    //step2: construct prompt
    const context = relevantChunks.map(chunk => chunk.text).join("\n\n---\n\n");
    
    const messages = [
        {
            role: "system",
            content: "You are a helpful AI assistant. Use the provided context to answer the question."
        },
        {
            role: "user",
            content: `Context:\n${context}\n\nQuestion: ${question}`
        }
    ]

    const result = await getChatCompletion(messages)

    console.log(result.content);
}


async function main() {
    const questions = [
    "How many vacation days do full-time employees get?",
    "What is the price of CloudSync Pro?",
    "How do I reset my password?"
  ];

  for (const question of questions) {
    await answerQuery(question)
    console.log("=".repeat(50));  
  }
}

main()