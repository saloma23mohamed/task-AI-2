## 📝 Assignment

### Assignment: Build a Smart Document Q&A System

**Objective:** Create a RAG-based system that can answer questions about a set of documents with proper source attribution and evaluation metrics.

**Requirements:**

**Part 1: Knowledge Base**
1. Create at least 5 text documents on a topic of your choice:
   - Technical documentation
   - Recipe collection
   - Study notes
   - Movie/book summaries
   - Any domain-specific content
2. Each document should be 300-500 words
3. Organize documents in a structured folder

**Part 2: RAG System**
1. Implement document chunking with overlap
2. Create embeddings and build searchable index
3. Implement semantic search to find relevant chunks
4. Generate answers using retrieved context
5. Include source attribution in responses

**Part 3: Interactive Interface**
1. Command-line interface for asking questions
2. Display top 3 relevant sources with similarity scores
3. Show token usage and estimated cost per query
4. Allow users to view full source documents

**Part 4: Evaluation**
1. Create 10 test questions with expected answers
2. Measure retrieval accuracy
3. Implement a simple relevance scoring system