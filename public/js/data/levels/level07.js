// Level 7 — Embeddings, Vector Search, and RAG (Vector Archipelago)
export default {
  id: 'l7',
  num: 7,
  title: 'Embeddings, Vector Search, and RAG',
  region: 'Vector Archipelago',
  tagline: 'Navigate by meaning: find the right passage, then answer from it.',
  overview:
    'Models do not know your organization’s documents, and they guess when asked about them. Retrieval-augmented generation (RAG) fixes this by finding relevant passages and putting them in the prompt. This level covers embeddings and similarity, vector search, chunking, the full RAG pipeline, and the techniques that make retrieval reliable: the most common pattern in real GenAI products.',
  objectives: [
    'Explain embeddings and compute cosine similarity between vectors',
    'Describe how a vector index finds nearest neighbors with top-k and metadata filters',
    'Choose a chunking strategy and justify its size and overlap',
    'Build the RAG pipeline end to end, from ingestion to cited answers',
    'Diagnose retrieval problems and improve them with hybrid search, reranking, query rewriting, and recall@k',
  ],
  skills: ['embeddings', 'rag'],
  missions: [
    {
      id: 'l7m1',
      title: 'Embeddings and semantic similarity',
      goal: 'Explain what an embedding is and compare texts with cosine similarity.',
      minutes: 14,
      skill: 'embeddings',
      visual: 'embeddings',
      visualCaption:
        'Choose a word and read its cosine similarity to the others. Words with related meanings should sit close together and score higher; check whether an unrelated word scores near 0.',
      sections: [
        {
          h: 'Meaning as coordinates',
          body:
            'An **embedding model** turns a piece of text (a word, a sentence, or a passage) into a fixed-length list of numbers: a vector, often a few hundred to a few thousand numbers long. It is trained so that texts with similar meaning get vectors that point in similar directions.\n\n"How do I reset my password?" and "I forgot my login credentials" share almost no words, yet their vectors land close together. This is **semantic similarity**: closeness in meaning, not in spelling. It is what lets search find answers phrased differently from the question.',
        },
        {
          h: 'What the dimensions mean',
          body:
            'Loosely, each dimension captures some learned feature of meaning, but single dimensions rarely match a clean human concept such as "is about food". Meaning lives in the overall direction of the vector. The 2-D maps in visualizations are compressions of hundreds of dimensions, so treat them as rough sketches.\n\nTwo practical rules follow:\n\n- Vectors from different embedding models live in different spaces and **cannot be compared**. Embed queries and documents with the same model.\n- If you switch embedding models, re-embed every document.',
        },
        {
          h: 'Measuring similarity',
          body:
            '- **Dot product**: multiply matching components and add them up: a·b = a₁b₁ + a₂b₂ + …\n- **Cosine similarity**: the dot product divided by the product of the two vector lengths. It is the cosine of the angle between them: 1 means same direction, 0 means unrelated, −1 means opposite.\n\nCosine ignores vector length, so only direction matters. Many embedding models return **normalized** vectors of length 1. For those, dot product and cosine give the same number, and the dot product is cheaper to compute.',
        },
      ],
      terms: [
        { term: 'Embedding', def: 'A vector of numbers that represents the meaning of a piece of text, an image, or audio.' },
        { term: 'Embedding model', def: 'A model trained to map inputs to vectors so that similar meanings get nearby vectors.' },
        { term: 'Dot product', def: 'The sum of the products of matching components of two vectors.' },
        { term: 'Cosine similarity', def: 'The cosine of the angle between two vectors: their dot product divided by the product of their lengths.' },
        { term: 'Normalized vector', def: 'A vector scaled to length 1; dot products between normalized vectors equal their cosine similarity.' },
      ],
      example: {
        title: 'Comparing three sentences',
        lang: 'python',
        code:
          'import numpy as np\n\ntexts = [\n    "How do I reset my password?",\n    "I forgot my login credentials",\n    "Best pizza dough recipe",\n]\nvectors = np.array(client.embed(texts))        # shape (3, 768) for a 768-d model\n\nunit = vectors / np.linalg.norm(vectors, axis=1, keepdims=True)  # length 1\nsimilarity = unit @ unit.T                      # cosine for every pair\nprint(similarity.round(2))\n# [[1.   0.83 0.12]\n#  [0.83 1.   0.1 ]\n#  [0.12 0.1  1.  ]]',
        note: 'After normalizing, one matrix multiplication gives the cosine similarity of every pair. The two password questions score high despite sharing almost no words. Exact numbers depend on the embedding model.',
      },
      check: [
        {
          id: 'l7m1-p1', type: 'mc',
          q: 'Vectors a = [1, 0] and b = [0, 1]. What is their cosine similarity, and what does it suggest?',
          options: ['1: identical meaning', '0: unrelated directions', '−1: opposite meaning', '0.5: somewhat related'],
          answer: 1,
          explain: 'The dot product is 1×0 + 0×1 = 0, so the cosine is 0: the vectors are at a right angle, which signals no similarity.',
          topic: 'l7m1',
        },
        {
          id: 'l7m1-p2', type: 'mc',
          q: 'You embedded your documents with model A and now embed user queries with model B. Search results are nonsense. Why?',
          options: [
            'Vectors from different embedding models live in different spaces and cannot be compared',
            'Model B has a smaller context window',
            'Cosine similarity only works on whole numbers',
            'Queries must be longer than documents',
          ],
          answer: 0,
          explain: 'Each embedding model learns its own coordinate system. Comparing vectors across models is like comparing map coordinates from two unrelated maps.',
          topic: 'l7m1',
        },
        {
          id: 'l7m1-p3', type: 'mc',
          q: 'Why is cosine similarity a good fit for comparing a short query with a long passage?',
          options: [
            'It counts the keywords the two texts share',
            'It always returns 1 for long passages',
            'It works without an embedding model',
            'It compares direction, not vector length, so length differences matter less',
          ],
          answer: 3,
          explain: 'Cosine normalizes away vector length and compares only direction, which is where embedding models encode meaning.',
          topic: 'l7m1',
        },
      ],
      drill: [
        {
          id: 'l7m1-d1', type: 'mc',
          q: 'Two embeddings are both normalized to length 1, and their dot product is 0.92. What is their cosine similarity?',
          options: ['0.92', '0.46', '1.84', 'It cannot be known without computing the lengths first'],
          answer: 0,
          explain: 'Cosine is the dot product divided by the product of the lengths. Both lengths are 1, so the cosine equals the dot product: 0.92. That is why normalized vectors let you use the cheaper dot product.',
          topic: 'l7m1',
        },
        {
          id: 'l7m1-d2', type: 'mc',
          q: 'A teammate ranks passages by raw dot product, and the vectors are NOT normalized. One passage whose vector is much longer than the rest keeps winning, even for unrelated queries. Why?',
          options: [
            'Longer vectors always encode more accurate meaning',
            'The generation temperature is too high',
            'Cosine similarity cannot be used for passages',
            'The dot product grows with vector length, so a long vector can outscore better-aligned ones; use cosine or normalize the vectors first',
          ],
          answer: 3,
          explain: 'A raw dot product mixes length and direction. Cosine similarity (or normalizing first) removes length, so the score reflects only the direction, which is where meaning lives.',
          topic: 'l7m1',
        },
        {
          id: 'l7m1-d3', type: 'order',
          q: 'Put the steps of a simple semantic search in order.',
          items: [
            'Pick one embedding model',
            'Embed every document and store the vectors',
            'Embed the user’s question with the same model',
            'Score each document by cosine similarity to the question',
            'Return the highest-scoring documents',
          ],
          explain: 'Documents are embedded ahead of time. The question is embedded at search time with the same model, so all vectors live in one space and can be compared and ranked.',
          topic: 'l7m1',
        },
      ],
      diagram: {
        type: 'flow',
        title: 'From two texts to one similarity score',
        caption: 'Press Play to follow a query and a passage through the embedding model, or tap a step.',
        steps: [
          { label: 'Two texts', sub: 'a query and a passage', detail: '"Reset my password" and "I forgot my login" share almost no words, so plain keyword matching would miss that they mean the same thing.', tone: 'input' },
          { label: 'Same embedding model', sub: 'one model for both', detail: 'Both texts must go through the same model. Vectors from different models live in different spaces and cannot be compared.', tone: 'model' },
          { label: 'Two vectors', sub: 'hundreds of numbers each', detail: 'Each text becomes a fixed-length list of numbers. Meaning is carried by the direction the vector points, not by any single number.', tone: 'data' },
          { label: 'Cosine similarity', sub: 'compare directions', detail: 'The dot product divided by the two lengths. Making a vector longer or shorter does not change the result.', tone: 'process' },
          { label: 'Similarity score', sub: 'from −1 to 1', detail: 'Near 1 means similar meaning, near 0 unrelated. Score many passages this way and sort them to find the best matches.', tone: 'output' },
        ],
        arrows: ['embed both', 'map to vectors', 'measure the angle', 'one number'],
      },
      lab: {
        title: 'Compute cosine similarity by hand',
        lang: 'python',
        goal: 'Score tiny made-up embeddings with the dot product and cosine similarity, and see why only direction counts.',
        minutes: 8,
        code: 'import math\n\n# Tiny made-up embeddings (real ones have hundreds of numbers)\nvectors = {\n    "reset my password": [0.9, 0.1, 0.3],\n    "forgot my login": [0.8, 0.2, 0.4],\n    "pizza dough recipe": [0.1, 0.9, 0.2],\n}\n\ndef dot(a, b):\n    # multiply matching numbers, then add them all up\n    return sum(x * y for x, y in zip(a, b))\n\ndef length(v):\n    return math.sqrt(dot(v, v))\n\ndef cosine(a, b):\n    # TODO (step 2): the dot product divided by the product of the two lengths\n    return 0.0\n\nquery = vectors["reset my password"]\nfor text, vec in vectors.items():\n    print(f"{text:20} dot={dot(query, vec):.2f}  cosine={cosine(query, vec):.2f}")\n',
        steps: [
          { do: 'Press **Run**. The table compares the query "reset my password" with each text. Cosine still shows 0.00, but the dot product already ranks them: which text is unrelated to the query?', hint: 'The first row compares the query with itself. Of the other two rows, look for the much smaller dot product.', check: { type: 'run' } },
          { do: 'Finish `cosine(a, b)`: divide the dot product by the product of the two vector lengths. The helpers `dot` and `length` are already written.', hint: 'A single return line is enough: call `dot` once and `length` twice.', check: { type: 'tests', tests: [{ call: 'cosine([1, 0], [0, 1])', expect: 0 }, { call: 'cosine([1, 2], [2, 1])', expect: 0.8 }, { call: 'cosine([2, 0], [5, 0])', expect: 1 }, { call: 'cosine([1, 1], [-3, -3])', expect: -1 }] } },
          { do: 'Predict before you try it: you multiply every number in the "forgot my login" vector by 10. What happens to its dot product and its cosine with the query?', hint: 'Multiplying by 10 makes the vector longer but leaves the direction it points in unchanged.', check: { type: 'choice', options: ['Both grow 10 times', 'The dot product grows 10 times; the cosine stays the same', 'Both stay the same', 'The cosine grows 10 times; the dot product stays the same'], answer: 1, explain: 'Scaling changes the length, not the direction. The dot product grows with length (0.86 becomes 8.6), while cosine divides the lengths out and stays at 0.98.' } },
          { do: 'Check your prediction: at the end, add `big = [x * 10 for x in vectors["forgot my login"]]` and then `print("x10:", round(dot(query, big), 2), round(cosine(query, big), 2))`, and run.', hint: 'Paste both lines at the very bottom, after the loop, so `query`, `dot` and `cosine` already exist.', check: { type: 'output', includes: 'x10: 8.6 0.98' } },
        ],
        solution: 'import math\n\n# Tiny made-up embeddings (real ones have hundreds of numbers)\nvectors = {\n    "reset my password": [0.9, 0.1, 0.3],\n    "forgot my login": [0.8, 0.2, 0.4],\n    "pizza dough recipe": [0.1, 0.9, 0.2],\n}\n\ndef dot(a, b):\n    # multiply matching numbers, then add them all up\n    return sum(x * y for x, y in zip(a, b))\n\ndef length(v):\n    return math.sqrt(dot(v, v))\n\ndef cosine(a, b):\n    if length(a) == 0 or length(b) == 0:\n        return 0.0\n    return dot(a, b) / (length(a) * length(b))\n\nquery = vectors["reset my password"]\nfor text, vec in vectors.items():\n    print(f"{text:20} dot={dot(query, vec):.2f}  cosine={cosine(query, vec):.2f}")\n\nbig = [x * 10 for x in vectors["forgot my login"]]\nprint("x10:", round(dot(query, big), 2), round(cosine(query, big), 2))\n',
        takeaway: 'The dot product grows with vector length; cosine similarity divides length out, so it measures only direction, which is where embeddings store meaning.',
      },
      challengeId: null,
    },
    {
      id: 'l7m2',
      title: 'Vector databases and nearest-neighbor search',
      goal: 'Describe how vector search returns the top-k most similar items, quickly and with filters.',
      minutes: 15,
      skill: 'embeddings',
      visual: 'vectorSearch',
      visualCaption:
        'Run a few queries and read the similarity scores of the top results. Notice how quickly the scores fall after the best matches, and decide what k you would choose.',
      sections: [
        {
          h: 'Nearest-neighbor search',
          body:
            'A vector search stores one vector per item, usually one per document chunk. At query time it embeds the query with the same model and returns the **k** stored vectors most similar to it: the **top-k**.\n\nThe simplest method, **brute force**, compares the query with every stored vector. It is exact and perfectly fine for a few thousand items. For millions of vectors and answers in milliseconds, it becomes too slow.',
        },
        {
          h: 'Approximate nearest neighbor (ANN)',
          body:
            '**Vector databases**, and vector indexes inside regular databases, build an **index** so a search checks only a small fraction of vectors:\n\n- **Graph-based** indexes, such as HNSW, hop between neighboring vectors toward the query.\n- **Cluster-based** indexes, such as IVF, search only the clusters closest to the query.\n- **Compression** shrinks vectors to save memory.\n\nThis is **approximate nearest neighbor** search: far faster, at the cost of occasionally missing a true nearest neighbor. Index settings let you trade speed for recall.',
        },
        {
          h: 'Metadata and filters',
          body:
            'Store **metadata** next to each vector: source, title, section, date, product, language, and who may read it. Filters then restrict a search, for example to "invoicing docs updated this year that this user is allowed to see".\n\nPermission filters are not optional: retrieval must never put text into a prompt that the user could not open themselves. Also store each chunk’s text and id, so results can be displayed and cited.',
        },
        {
          h: 'Choosing k',
          body:
            '- **Small k** (3–5): focused prompts, but the answer may sit at rank 6.\n- **Large k** (20+): better chance of including the answer, but more tokens, cost, and distracting text.\n\nA common pattern is to retrieve generously, say 20 to 50 candidates, then rerank and keep the best few (see the last mission). Some teams also drop results below a similarity threshold, but tune it on real queries: raw scores vary between models and queries.',
        },
      ],
      terms: [
        { term: 'Vector database', def: 'A store that indexes vectors for fast similarity search, usually with metadata and filtering.' },
        { term: 'Top-k', def: 'The k results most similar to the query.' },
        { term: 'Approximate nearest neighbor (ANN)', def: 'Search that uses an index to find very close matches quickly, accepting a small chance of missing the exact best.' },
        { term: 'Metadata filter', def: 'A condition on stored attributes, such as product or permissions, that restricts which vectors can be returned.' },
      ],
      example: {
        title: 'Indexing and searching with filters',
        lang: 'python',
        code:
          'store = VectorStore(dimensions=768, metric="cosine")\n\nfor chunk in chunks:\n    store.add(\n        id=chunk.id,\n        vector=client.embed([chunk.text])[0],\n        text=chunk.text,\n        metadata={"source": chunk.source, "product": chunk.product,\n                  "updated": chunk.updated, "groups": chunk.allowed_groups},\n    )\n\nquery_vec = client.embed(["How do I export invoices to CSV?"])[0]\nhits = store.search(\n    vector=query_vec,\n    top_k=5,\n    filter={"product": "invoicing", "groups": {"contains": user.group}},\n)\nfor hit in hits:\n    print(round(hit.score, 2), hit.metadata["source"])',
        note: 'The filter runs together with the similarity search, so the user only gets chunks for the right product that they are allowed to see. Each hit carries its source, ready for citations.',
      },
      check: [
        {
          id: 'l7m2-p1', type: 'mc',
          q: 'Your index holds 50 million chunks and searches must return in under 100 ms. Which approach fits?',
          options: [
            'Brute-force comparison with every vector',
            'An approximate nearest neighbor index, accepting a small loss in recall',
            'Embedding every document again at query time',
            'Sorting all documents alphabetically',
          ],
          answer: 1,
          explain: 'At that scale, brute force is too slow. ANN indexes examine a small fraction of vectors and return near-perfect results quickly.',
          topic: 'l7m2',
        },
        {
          id: 'l7m2-p2', type: 'mc',
          q: 'An employee’s query retrieves a chunk from a confidential HR document they are not allowed to see. What was missing?',
          options: [
            'A larger k',
            'A higher temperature',
            'A metadata filter on access permissions, applied at retrieval time',
            'Longer embedding vectors',
          ],
          answer: 2,
          explain: 'Retrieval must enforce the same permissions as the source system. Filtering on access metadata keeps forbidden text out of the prompt entirely.',
          topic: 'l7m2',
        },
        {
          id: 'l7m2-p3', type: 'mc',
          q: 'You retrieve the top 3, but the answer is often at rank 6 or 7. What is a good next step?',
          options: [
            'Retrieve more candidates, such as the top 20, and rerank them down to the best few',
            'Lower the generation temperature',
            'Shorten every query',
            'Switch to brute force so the ranking changes',
          ],
          answer: 0,
          explain: 'The evidence is being found but ranked too low. Retrieving more and reranking with a stronger relevance model brings it into the final context without flooding the prompt.',
          topic: 'l7m2',
        },
      ],
      drill: [
        {
          id: 'l7m2-d1', type: 'mc',
          q: 'Your help center has 3,000 FAQ chunks and will stay about that size. A teammate wants to start by tuning a complex ANN index. What is a reasonable view?',
          options: [
            'Brute-force search is exact and fast enough at this size; add an ANN index if the collection grows a lot',
            'Every vector search needs an ANN index, whatever its size',
            'Brute force cannot use cosine similarity',
            'Raise k instead of building any index',
          ],
          answer: 0,
          explain: 'Comparing a query with a few thousand vectors is quick and exact. ANN indexes pay off at hundreds of thousands to millions of vectors, where they trade a little recall for a lot of speed.',
          topic: 'l7m2',
        },
        {
          id: 'l7m2-d2', type: 'mc',
          q: 'Users of your mobile app keep getting answers from the desktop app’s documentation, which is almost word for word the same. What is the most direct fix?',
          options: [
            'Raise top-k to 50',
            'Store the product as metadata and filter each search to the user’s product',
            'Switch to brute-force search',
            'Make every chunk shorter',
          ],
          answer: 1,
          explain: 'Near-identical text gets near-identical vectors, so similarity alone cannot tell the two products apart. A metadata filter restricts results to the right product.',
          topic: 'l7m2',
        },
        {
          id: 'l7m2-d3', type: 'short',
          q: 'A teammate tried one query, saw that good results scored above 0.8, and now drops every result below 0.8 for all queries. Why is that risky?',
          keywords: [['vary', 'differ', 'depend', 'change', 'not the same', 'not fixed'], ['model', 'query', 'queries', 'question'], ['miss', 'lose', 'drop', 'empty', 'nothing', 'no result', 'tune', 'test', 'real']],
          min: 2,
          sample: 'Raw similarity scores vary between models and queries, so a cut-off picked from one query may drop good results for other queries or leave nothing at all. It should be tuned on many real queries.',
          explain: 'Scores are not calibrated: they shift with the embedding model and the query. A threshold has to be tuned on a set of real queries, not on one example.',
          topic: 'l7m2',
        },
      ],
      diagram: {
        type: 'compare',
        title: 'Exact versus approximate search',
        caption: 'Both return the top-k most similar vectors. They differ in how much of the collection they check.',
        columns: [
          { title: 'Brute force (exact)', tone: 'process', points: ['Compares the query with every stored vector', 'Always returns the true top-k', 'Fine for a few thousand items', 'Gets too slow at millions of vectors'] },
          { title: 'ANN index (approximate)', tone: 'model', points: ['Checks only a small fraction of the vectors', 'Hops through a graph or searches the nearest clusters', 'Answers in milliseconds at millions of items', 'May occasionally miss a true nearest neighbor'] },
        ],
        verdict: 'Start exact while the collection is small; switch to an ANN index when speed at scale matters, and tune its settings for recall.',
      },
      lab: {
        title: 'Top-k search with a metadata filter',
        lang: 'python',
        goal: 'Run a tiny vector search, then add metadata filters so the top-k only contains chunks the user is allowed to see.',
        minutes: 9,
        code: 'import math\n\ndef cosine(a, b):\n    dot = sum(x * y for x, y in zip(a, b))\n    return dot / (math.sqrt(sum(x * x for x in a)) * math.sqrt(sum(y * y for y in b)))\n\n# A tiny vector store: one record per chunk, with metadata stored next to the vector\nstore = [\n    {"id": "inv-1", "vector": [0.9, 0.1, 0.0], "product": "invoicing", "groups": ["staff", "admin"]},\n    {"id": "inv-2", "vector": [0.7, 0.3, 0.1], "product": "invoicing", "groups": ["admin"]},\n    {"id": "hr-1", "vector": [0.8, 0.2, 0.1], "product": "hr", "groups": ["admin"]},\n    {"id": "pay-1", "vector": [0.2, 0.9, 0.1], "product": "payroll", "groups": ["staff", "admin"]},\n    {"id": "inv-3", "vector": [0.1, 0.2, 0.9], "product": "invoicing", "groups": ["staff", "admin"]},\n]\nquery = [1.0, 0.2, 0.0]  # pretend this is "How do I export invoices?"\n\ndef search(query, k, product=None, group=None):\n    hits = []\n    for rec in store:\n        # TODO (step 2): skip rec if a product is given and does not match,\n        # or if a group is given and is not in rec["groups"]\n        hits.append((round(cosine(query, rec["vector"]), 3), rec["id"]))\n    hits.sort(reverse=True)  # highest score first\n    return [doc_id for score, doc_id in hits[:k]]\n\nprint("top 3, no filter:", search(query, 3))\n',
        steps: [
          { do: 'Press **Run**. The top 3 includes `hr-1`, a chunk from an HR document. Look at its `groups`: should a staff member ever see it?', hint: 'Find the `hr-1` record in `store` and read which groups may open it.', check: { type: 'run' } },
          { do: 'Finish the filter in `search`: skip a record when a `product` is given and does not match, or when a `group` is given and is not in the record’s `groups`.', hint: 'Inside the loop, before scoring, use `continue` to skip a record. Compare `product` with `rec["product"]`, and test the group with the `in` operator.', check: { type: 'tests', tests: [{ call: 'search(query, 3, product="invoicing")', expect: ['inv-1', 'inv-2', 'inv-3'] }, { call: 'search(query, 3, group="staff")', expect: ['inv-1', 'pay-1', 'inv-3'] }, { call: 'search(query, 3)', expect: ['inv-1', 'hr-1', 'inv-2'] }] } },
          { do: 'Add `print("staff + invoicing:", search(query, 3, product="invoicing", group="staff"))` at the end and run. Why do you get fewer than 3 results?', hint: 'Only records that pass both filters can come back. Count the invoicing chunks that staff may read.', check: { type: 'output', includes: 'staff + invoicing: [\'inv-1\', \'inv-3\']' } },
          { do: 'Predict: a teammate suggests a shortcut. Take the top 2 with **no** filter, then remove whatever a staff member may not see. What would that staff member get?', hint: 'Write down the unfiltered top 2 from your first run, then cross out what staff cannot open.', check: { type: 'choice', options: ['[\'inv-1\'] only: hr-1 is removed after the top 2 was already chosen, so one slot is wasted', '[\'inv-1\', \'pay-1\']: the same as filtering during the search', '[\'hr-1\']: the best match always wins', 'An empty list'], answer: 0, explain: 'Filtering after taking the top k throws away slots. Filtering during the search returns the k best records the user may see: here inv-1 and pay-1.' } },
        ],
        solution: 'import math\n\ndef cosine(a, b):\n    dot = sum(x * y for x, y in zip(a, b))\n    return dot / (math.sqrt(sum(x * x for x in a)) * math.sqrt(sum(y * y for y in b)))\n\n# A tiny vector store: one record per chunk, with metadata stored next to the vector\nstore = [\n    {"id": "inv-1", "vector": [0.9, 0.1, 0.0], "product": "invoicing", "groups": ["staff", "admin"]},\n    {"id": "inv-2", "vector": [0.7, 0.3, 0.1], "product": "invoicing", "groups": ["admin"]},\n    {"id": "hr-1", "vector": [0.8, 0.2, 0.1], "product": "hr", "groups": ["admin"]},\n    {"id": "pay-1", "vector": [0.2, 0.9, 0.1], "product": "payroll", "groups": ["staff", "admin"]},\n    {"id": "inv-3", "vector": [0.1, 0.2, 0.9], "product": "invoicing", "groups": ["staff", "admin"]},\n]\nquery = [1.0, 0.2, 0.0]  # pretend this is "How do I export invoices?"\n\ndef search(query, k, product=None, group=None):\n    hits = []\n    for rec in store:\n        if product is not None and rec["product"] != product:\n            continue\n        if group is not None and group not in rec["groups"]:\n            continue\n        hits.append((round(cosine(query, rec["vector"]), 3), rec["id"]))\n    hits.sort(reverse=True)  # highest score first\n    return [doc_id for score, doc_id in hits[:k]]\n\nprint("top 3, no filter:", search(query, 3))\nprint("staff + invoicing:", search(query, 3, product="invoicing", group="staff"))\n',
        takeaway: 'Store metadata next to every vector and filter during the search, so the top-k only ever contains chunks the user is allowed to see.',
      },
      challengeId: 'c-l7-1',
    },
    {
      id: 'l7m3',
      title: 'Chunking documents',
      goal: 'Choose a chunk size, overlap, and splitting strategy, and explain the trade-offs.',
      minutes: 13,
      skill: 'rag',
      visual: null,
      visualCaption: '',
      sections: [
        {
          h: 'Why split at all?',
          body:
            'Whole documents are usually too long to embed or to paste into a prompt, and a single vector for a 40-page manual blurs every topic into one average. **Chunking** splits documents into passages that each focus on one idea, so retrieval can return exactly the relevant part.\n\nEach chunk gets its own embedding, its own text, and metadata pointing back to its source: document, section, page.',
        },
        {
          h: 'Size and overlap',
          body:
            '- **Too small**, such as a single sentence: precise matches, but chunks lose context. "It must be filed within 30 days": what is "it"?\n- **Too big**, such as whole chapters: plenty of context, but the embedding blurs several topics, retrieval gets less precise, and prompts fill with irrelevant text.\n\nA typical starting point is a few hundred tokens per chunk with 10–20% **overlap**, so a sentence cut at a boundary still appears whole in a neighboring chunk. Then tune size and overlap on your own questions.',
        },
        {
          h: 'Structure-aware splitting',
          body:
            'Fixed-size splits are simple but cut through words, sentences, and tables. Better splitters follow the document’s structure: headings, then paragraphs, then sentences, falling back to a size limit only for very long sections. This is often called **recursive splitting**.\n\nKeep tables, list items, and code blocks intact. Prefix each chunk with its context, such as "Refund policy > Digital goods:", so it still makes sense on its own when retrieved.',
        },
      ],
      terms: [
        { term: 'Chunk', def: 'A passage of a document that is embedded, stored, and retrieved as one unit.' },
        { term: 'Chunk size', def: 'The maximum length of a chunk, measured in characters or tokens.' },
        { term: 'Overlap', def: 'Text shared between consecutive chunks so content at a boundary is not lost.' },
        { term: 'Recursive splitting', def: 'Splitting on the largest natural boundary first (sections, paragraphs, sentences) and only cutting by size when needed.' },
      ],
      example: {
        title: 'Fixed-size versus structure-aware chunks',
        lang: 'text',
        code:
          'Source section: "Refund policy > Digital goods"\n\nFixed 80-character chunks, no overlap:\n[1] "Digital purchases can be refunded within 14 days if the product has not been dow"\n[2] "nloaded. After download, refunds require proof of a technical fault."\n\nSentence-aware chunks with a heading prefix:\n[1] "Refund policy > Digital goods: Digital purchases can be refunded within\n     14 days if the product has not been downloaded."\n[2] "Refund policy > Digital goods: After download, refunds require proof of\n     a technical fault."',
        note: 'The fixed split cuts a word in half and separates a rule from its condition. Sentence boundaries plus a heading prefix make each chunk self-contained, easier to retrieve, and easier to cite.',
      },
      check: [
        {
          id: 'l7m3-p1', type: 'mc',
          q: 'With 3,000-token chunks, retrieval finds the right document, but answers are vague and miss details. What is the likely cause?',
          options: [
            'The chunks are too small',
            'The temperature is set to 0',
            'Each chunk mixes many topics, so its embedding is blurry and the prompt fills with irrelevant text',
            'The overlap is too small',
          ],
          answer: 2,
          explain: 'Oversized chunks average many ideas into one vector and drown the relevant sentences in noise. Smaller, structure-aware chunks fix both problems.',
          topic: 'l7m3',
        },
        {
          id: 'l7m3-p2', type: 'mc',
          q: 'Why add overlap between consecutive chunks?',
          options: [
            'To reduce storage costs',
            'So information that straddles a boundary still appears intact in at least one chunk',
            'To make the embeddings shorter',
            'Because vector databases require it',
          ],
          answer: 1,
          explain: 'Without overlap, a sentence or idea split across a boundary may be incomplete in both chunks. Overlap costs a little extra storage but protects boundary content.',
          topic: 'l7m3',
        },
        {
          id: 'l7m3-p3', type: 'short',
          q: 'A chunk reads only "It must be filed within 30 days." Why is this a poor chunk, and how could you fix it?',
          keywords: [
            ['context', 'what it', 'what "it"', 'refers', 'unclear', 'ambigu', 'missing', 'stand alone', 'standalone', 'on its own', 'meaning', 'too small', 'too short'],
            ['heading', 'title', 'larger', 'bigger', 'merge', 'overlap', 'prefix', 'section', 'surrounding', 'neighbo', 'more text', 'paragraph', 'combine'],
          ],
          min: 2,
          sample: 'It lacks context: nobody can tell what "it" refers to, so it will not match the right questions. Use larger, paragraph-level chunks, add overlap, or prefix each chunk with its document and section heading.',
          explain: 'Identify the missing context, then fix it with bigger or merged chunks, overlap, or a heading prefix.',
          topic: 'l7m3',
        },
      ],
      drill: [
        {
          id: 'l7m3-d1', type: 'order',
          q: 'A recursive splitter has to break up a long document. Put the boundaries in the order it tries them.',
          items: ['Section headings', 'Paragraph breaks', 'Sentence ends', 'A fixed size limit, as a last resort'],
          explain: 'It prefers the largest natural boundary and only moves to smaller ones when a piece is still too long. Cutting at a raw size comes last because it can split sentences and words.',
          topic: 'l7m3',
        },
        {
          id: 'l7m3-d2', type: 'mc',
          q: 'You keep chunks at 200 words but raise the overlap from 20 to 100 words. What is the main cost of that change?',
          options: [
            'Chunks lose their heading prefixes',
            'Each chunk now starts only 100 words after the previous one, so you store and embed almost twice as many chunks and get more near-duplicate results',
            'Retrieval stops working for short questions',
            'Nothing: overlap is free',
          ],
          answer: 1,
          explain: 'The step is size minus overlap. Going from a step of 180 words to 100 words creates about 1.8 times as many chunks. Overlap protects boundaries, but it costs storage, embedding calls and duplicate hits.',
          topic: 'l7m3',
        },
        {
          id: 'l7m3-d3', type: 'short',
          q: 'A fixed-size splitter cuts a pricing table in half, so the second chunk has rows of numbers but no column headers. What goes wrong, and how would you fix it?',
          keywords: [['header', 'meaning', 'context', 'which column', 'unclear', 'incomplete', 'half', 'missing', 'lost', 'lose'], ['intact', 'whole', 'together', 'keep', 'structure', 'recursive', 'one chunk', 'repeat', 'prefix', 'not split', 'don’t split']],
          min: 2,
          sample: 'The second chunk loses its headers, so its numbers have no meaning and will not match questions about prices. Keep tables intact with structure-aware splitting, or repeat the header row in every chunk of the table.',
          explain: 'Name the lost context (the headers), then give a structure-aware fix: keep the table whole, or repeat its header in each piece.',
          topic: 'l7m3',
        },
      ],
      diagram: {
        type: 'nested',
        title: 'How a recursive splitter sees a document',
        caption: 'Outermost first. The splitter only moves one ring inward when a piece is still too long.',
        rings: [
          { label: 'Document', sub: 'a whole manual or policy', detail: 'Too big for one vector: a single embedding of 40 pages blurs every topic into one average.' },
          { label: 'Section', sub: 'split on headings first', detail: 'Headings are the strongest natural boundary. Keep the heading path, such as "Refund policy > Digital goods", to prefix each chunk.' },
          { label: 'Paragraph', sub: 'when a section is long', detail: 'A paragraph usually holds one idea, which makes it a good default chunk. Keep tables, lists and code blocks whole.' },
          { label: 'Sentence', sub: 'when a paragraph is long', detail: 'Split between sentences, never inside one. A little overlap keeps a rule and its condition together.' },
          { label: 'Size limit', sub: 'the last resort', detail: 'Only when a single piece is still too long does the splitter cut by characters or tokens.' },
        ],
      },
      lab: {
        title: 'Chunk a policy with overlap',
        lang: 'python',
        goal: 'Write a word-based chunker with overlap and see how size, overlap and a heading prefix shape the chunks.',
        minutes: 9,
        code: 'policy = (\n    "Digital purchases can be refunded within 14 days if the product has not been "\n    "downloaded. After download, refunds require proof of a technical fault. "\n    "Physical goods can be returned within 30 days in their original packaging."\n)\nheading = "Refunds"\n\ndef chunk_words(text, size, overlap):\n    words = text.split()\n    step = size - overlap  # how far each new chunk moves forward\n    chunks = []\n    # TODO (step 2): start a chunk every `step` words, each `size` words long,\n    # and stop once a chunk reaches the last word\n    chunks.append(" ".join(words[:size]))\n    return chunks\n\nprint("words:", len(policy.split()))\nfor i, chunk in enumerate(chunk_words(policy, 12, 0)):\n    print(i, chunk)\n',
        steps: [
          { do: 'Press **Run**. The policy has 36 words, but only one chunk comes out. What happens to the rest of the policy?', hint: 'Compare the printed chunk with the full policy. Text that is in no chunk can never be retrieved.', check: { type: 'run' } },
          { do: 'Finish `chunk_words` so every word lands in at least one chunk: start a new chunk every `step` words, and stop once a chunk reaches the last word.', hint: 'A `for` loop over `range(...)` with a step of `step` gives the start positions. Slice `size` words from each start, and `break` once a slice reaches the end of `words`.', check: { type: 'tests', tests: [{ call: 'chunk_words("a b c d e f g h", 4, 0)', expect: ['a b c d', 'e f g h'] }, { call: 'chunk_words("a b c d e f g h", 4, 2)', expect: ['a b c d', 'c d e f', 'e f g h'] }, { call: 'chunk_words("a b c d e f g h i j", 4, 1)', expect: ['a b c d', 'd e f g', 'g h i j'] }, { call: 'len(chunk_words(" ".join(["w"] * 100), 20, 5))', expect: 7 }] } },
          { do: 'Predict before you run: with `size=12` and `overlap=3`, how many chunks will the 36-word policy produce?', hint: 'Each chunk starts `12 - 3` words after the previous one. List the start positions until a chunk reaches word 36.', check: { type: 'choice', options: ['3', '4', '5', '12'], answer: 1, explain: 'Chunks start at words 0, 9, 18 and 27. The chunk starting at 27 reaches the end, so there are 4 chunks: here the overlap costs one extra chunk.' } },
          { do: 'Change the loop to call `chunk_words(policy, 12, 3)`, and print `heading + " > " + chunk` instead of `chunk`, so each chunk carries its heading. Run it.', hint: 'Two edits in the last two lines: the arguments of `chunk_words`, and what is printed after `i`.', check: { type: 'output', includes: '3 Refunds > be returned within 30 days in their original packaging.' } },
        ],
        solution: 'policy = (\n    "Digital purchases can be refunded within 14 days if the product has not been "\n    "downloaded. After download, refunds require proof of a technical fault. "\n    "Physical goods can be returned within 30 days in their original packaging."\n)\nheading = "Refunds"\n\ndef chunk_words(text, size, overlap):\n    words = text.split()\n    step = size - overlap  # how far each new chunk moves forward\n    chunks = []\n    for start in range(0, len(words), step):\n        chunks.append(" ".join(words[start:start + size]))\n        if start + size >= len(words):\n            break\n    return chunks\n\nprint("words:", len(policy.split()))\nfor i, chunk in enumerate(chunk_words(policy, 12, 3)):\n    print(i, heading + " > " + chunk)\n',
        takeaway: 'Every word must land in some chunk; overlap protects boundaries at the cost of extra chunks, and a heading prefix keeps each chunk meaningful on its own.',
      },
      challengeId: 'c-l7-2',
    },
    {
      id: 'l7m4',
      title: 'The RAG pipeline end to end',
      goal: 'Walk through every stage of RAG, from ingestion to a cited answer.',
      minutes: 16,
      skill: 'rag',
      visual: 'ragPipeline',
      visualCaption:
        'Step through the pipeline one stage at a time. For each stage, say whether it runs once when documents are indexed or on every user question.',
      sections: [
        {
          h: 'Two phases',
          body:
            '**Indexing** runs whenever documents change:\n\n1. **Ingest**: load documents (PDFs, web pages, tickets) and extract clean text.\n2. **Chunk**: split them into passages with metadata.\n3. **Embed**: turn each chunk into a vector.\n4. **Store**: save vectors, text, and metadata in a vector index.\n\n**Querying** runs on every question: retrieve, augment, generate. Keeping the phases separate lets you re-index documents without touching the question-answering code.',
        },
        {
          h: 'Retrieve and augment',
          body:
            'At query time, embed the question with the same model used for the chunks, search for the top-k (with filters), and **augment** the prompt: insert the retrieved chunks, each labeled with an id and source, inside delimiters, followed by the question.\n\nThe instructions tell the model to answer only from the provided sources and to cite them. This is open-book answering: the model’s job shifts from recalling facts to reading and synthesizing the evidence in front of it.',
        },
        {
          h: 'Generate with citations',
          body:
            'Ask the model to cite chunk ids after each claim, such as [refund-2]. Your app maps ids back to titles and links, so users can verify the answer. Citations also make evaluation easier, because you can check whether each cited chunk actually supports its claim.\n\nKeep the index fresh: re-ingest changed documents and delete removed ones. Otherwise the assistant will confidently cite outdated policies.',
        },
        {
          h: 'Why RAG instead of fine-tuning?',
          body:
            'For knowledge that changes or must be cited, RAG is usually the first choice:\n\n- Updating a document updates answers as soon as it is re-indexed; no training run is needed.\n- Answers are traceable to sources.\n- Access control can be enforced per user at retrieval time.\n\nFine-tuning is better suited to teaching a style, a format, or a specialized skill, not to keeping facts current.',
        },
      ],
      terms: [
        { term: 'RAG', def: 'Retrieval-augmented generation: retrieving relevant passages and adding them to the prompt before generating.' },
        { term: 'Ingestion', def: 'Loading source documents and extracting clean text and metadata for indexing.' },
        { term: 'Augmentation', def: 'Inserting retrieved passages into the prompt as context for the model.' },
        { term: 'Grounding', def: 'Tying a model’s answer to provided sources rather than to its internal memory.' },
        { term: 'Citation', def: 'A reference from a claim in the answer to the source chunk that supports it.' },
      ],
      example: {
        title: 'A minimal RAG pipeline',
        lang: 'python',
        code:
          '# Indexing: run whenever documents change\nfor doc in load_documents("policies/"):\n    for i, chunk in enumerate(split(doc.text, max_tokens=300, overlap=40)):\n        store.add(id=f"{doc.id}-{i}", vector=client.embed([chunk])[0],\n                  text=chunk, metadata={"title": doc.title, "url": doc.url})\n\n# Querying: run for every question\ndef answer(question):\n    hits = store.search(vector=client.embed([question])[0], top_k=5)\n    sources = "\\n\\n".join(f"[{h.id}] {h.text}" for h in hits)\n    prompt = (\n        "Answer the question using only the sources below. "\n        "Cite source ids in square brackets after each claim. "\n        "If the sources do not contain the answer, say you do not know.\\n\\n"\n        f"<sources>\\n{sources}\\n</sources>\\n\\nQuestion: {question}"\n    )\n    reply = client.generate(prompt=prompt, temperature=0)\n    return reply.text, [h.metadata for h in hits]',
        note: 'Indexing and querying are separate code paths. The prompt labels every source with an id, demands citations, and gives the model an explicit way out when the answer is missing.',
      },
      check: [
        {
          id: 'l7m4-p1', type: 'mc',
          q: 'Which steps run on every user question, rather than at indexing time?',
          options: [
            'Ingest, chunk, and embed the documents',
            'Embed the question, retrieve the top-k chunks, augment the prompt, and generate',
            'Retrain the embedding model',
            'Rebuild the entire index',
          ],
          answer: 1,
          explain: 'Documents are processed when they change. Each question only needs embedding, retrieval, prompt assembly, and generation.',
          topic: 'l7m4',
        },
        {
          id: 'l7m4-p2', type: 'mc',
          q: 'The refund policy changed yesterday, but the assistant still quotes the old one, with a citation. What is most likely wrong?',
          options: [
            'The temperature is too high',
            'The model’s knowledge cutoff is too old',
            'The index still holds the old chunks because the changed document was not re-ingested',
            'Top-k is too large',
          ],
          answer: 2,
          explain: 'The citation shows the answer came from retrieved text, so the index is stale. Re-ingesting on change, and deleting old chunks, fixes it.',
          topic: 'l7m4',
        },
        {
          id: 'l7m4-p3', type: 'mc',
          q: 'An assistant must answer from a product catalog that changes weekly and link to its sources. What is the best approach?',
          options: [
            'RAG over the catalog, re-indexed whenever it changes',
            'Fine-tune the model on the catalog every week',
            'Rely on the model’s training data',
            'Raise the temperature so answers stay fresh',
          ],
          answer: 0,
          explain: 'RAG keeps answers current without retraining and provides citations. Weekly fine-tuning is slow and costly, and it gives no source links.',
          topic: 'l7m4',
        },
      ],
      drill: [
        {
          id: 'l7m4-d1', type: 'mc',
          q: 'Why does the augmented prompt label every chunk with an id such as [refund-2]?',
          options: [
            'It makes the embeddings more accurate',
            'So the model can cite each claim, and your app can turn the ids into titles and links that users and evaluators can check',
            'Vector databases reject chunks without ids',
            'Ids reduce the number of tokens in the prompt',
          ],
          answer: 1,
          explain: 'Ids make citations possible. The app maps them back to sources for users, and evaluators can check whether each cited chunk really supports its claim.',
          topic: 'l7m4',
        },
        {
          id: 'l7m4-d2', type: 'order',
          q: 'Put the RAG steps in order, from new documents to a cited answer.',
          items: [
            'Chunk the documents',
            'Embed each chunk',
            'Store vectors with text and metadata',
            'Embed the question and retrieve the top-k',
            'Insert the chunks into the prompt',
            'Generate an answer with citations',
          ],
          explain: 'The first three steps build the index whenever documents change. The last three run for every question: retrieve, augment, generate.',
          topic: 'l7m4',
        },
        {
          id: 'l7m4-d3', type: 'short',
          q: 'Why are indexing and querying kept as two separate phases in a RAG system?',
          keywords: [['document', 'index', 'change', 'update', 'once', 'ahead', 'advance', 'ingest'], ['question', 'query', 'every', 'each', 'per request'], ['fast', 'cost', 'latency', 'expensive', 'slow', 'cheap', 'independent', 'separate', 'without']],
          min: 2,
          sample: 'Embedding every document is slow and expensive, so it runs once whenever documents change; each question then only embeds the query and searches, which keeps answers fast and lets you re-index without touching the question code.',
          explain: 'Indexing is heavy and only needed when documents change; querying must be quick and runs per question. Splitting them keeps answers fast and lets each side change independently.',
          topic: 'l7m4',
        },
      ],
      diagram: {
        type: 'flow',
        title: 'The RAG pipeline in two phases',
        caption: 'The first three steps run when documents change; the last three run on every question. Press Play or tap a step.',
        steps: [
          { label: 'Ingest', sub: 'load and clean text', detail: 'Pull text out of PDFs, web pages and tickets, and drop clutter such as menus and footers. Indexing phase: runs when documents change.', tone: 'data' },
          { label: 'Chunk', sub: 'passages plus metadata', detail: 'Split into self-contained passages, each tagged with its source, title and section so it can be filtered and cited later.', tone: 'data' },
          { label: 'Embed and store', sub: 'vectors in an index', detail: 'Each chunk becomes a vector, saved with its text and metadata. This is the last indexing step; nothing so far runs per question.', tone: 'data' },
          { label: 'Retrieve', sub: 'top-k for the question', detail: 'The query phase starts here: embed the question with the same model and fetch the most similar chunks the user is allowed to see.', tone: 'process' },
          { label: 'Augment', sub: 'chunks into the prompt', detail: 'Insert each chunk with an id such as [refund-2] inside delimiters, plus the rule: answer only from these sources.', tone: 'process' },
          { label: 'Generate', sub: 'a cited answer', detail: 'The model reads the evidence and answers with citations, which your app maps back to titles and links.', tone: 'model' },
        ],
        arrows: ['clean text', 'passages', 'a question arrives', 'top-k chunks', 'grounded prompt'],
      },
      lab: {
        title: 'Assemble a grounded prompt with citations',
        lang: 'python',
        goal: 'Turn retrieved chunks into a labeled sources block, then map the model’s citations back to document titles.',
        minutes: 10,
        code: 'import re\n\n# Fake retriever: canned top results (a real one would embed the question and search)\ndef retrieve(question, k):\n    return [\n        {"id": "refund-2", "title": "Refund policy", "text": "E-books can be refunded within 14 days if not downloaded."},\n        {"id": "refund-3", "title": "Refund policy", "text": "After download, refunds need proof of a technical fault."},\n    ][:k]\n\n# Fake model: answers only when the evidence is in the prompt (no real API call)\ndef fake_model(prompt):\n    if "[refund-2]" not in prompt:\n        return "I do not know: the sources do not cover this."\n    return "E-books can be refunded within 14 days if not downloaded [refund-2]."\n\ndef build_prompt(question, hits):\n    sources = ""  # TODO (step 2): one line per hit, written as "[id] text"\n    return ("Answer using only the sources below. Cite source ids in square brackets. "\n            "If the sources do not contain the answer, say you do not know.\\n"\n            f"<sources>\\n{sources}\\n</sources>\\nQuestion: {question}")\n\ndef cited_ids(answer):\n    return []  # TODO (step 3): the ids written inside [square brackets], in order\n\nquestion = "Can I get a refund for an e-book?"\nhits = retrieve(question, 2)\nprompt = build_prompt(question, hits)\nprint(prompt)\nanswer = fake_model(prompt)\nprint("ANSWER:", answer)\n',
        steps: [
          { do: 'Press **Run**. The `<sources>` block is empty, so the fake model has no evidence to work from. What does it answer?', hint: 'Read the ANSWER line. A grounded model with no sources should admit it does not know rather than guess.', check: { type: 'run' } },
          { do: 'Finish `build_prompt`: put each hit on its own line as `[id] text`, so the model can cite it. Run again to see the filled prompt and the new answer.', hint: 'Build one string per hit from `h["id"]` and `h["text"]`, collect the strings in a list, then join the list with a newline.', check: { type: 'tests', tests: [{ call: '"[a-1] Alpha." in build_prompt("Q?", [{"id": "a-1", "text": "Alpha."}])', expect: true }, { call: '"[x] One.\\n[y] Two." in build_prompt("Q?", [{"id": "x", "text": "One."}, {"id": "y", "text": "Two."}])', expect: true }] } },
          { do: 'Finish `cited_ids(answer)` so it returns every id written inside square brackets, in order.', hint: '`re` is already imported. `re.findall` returns a list of matches, and a group in parentheses keeps only the part between the brackets. Brackets must be escaped in the pattern.', check: { type: 'tests', tests: [{ call: 'cited_ids("Yes [refund-2], but see [refund-3].")', expect: ['refund-2', 'refund-3'] }, { call: 'cited_ids("No citations here.")', expect: [] }, { call: 'cited_ids("[a][b]")', expect: ['a', 'b'] }] } },
          { do: 'Map citations back to sources: at the end, add `print("SOURCES:", [h["title"] for h in hits if h["id"] in cited_ids(answer)])` and run.', hint: 'Paste the line after the ANSWER line. It keeps only the retrieved hits whose id the model actually cited.', check: { type: 'output', includes: 'SOURCES: [\'Refund policy\']' } },
          { do: 'Predict: the fake model cites `[refund-9]`, an id that was never in the prompt. What should your app do?', hint: 'Which ids could the model honestly have read?', check: { type: 'choice', options: ['Show it as a source anyway; the model knows best', 'Treat it as unsupported: drop or flag the citation, because only retrieved chunks can back a claim', 'Look up refund-9 in the index and quietly add it to the answer', 'Raise the temperature and ask again'], answer: 1, explain: 'A citation must point at evidence the model was actually given. An id outside the retrieved set signals a made-up reference, so flag it and treat the claim as unsupported.' } },
        ],
        solution: 'import re\n\n# Fake retriever: canned top results (a real one would embed the question and search)\ndef retrieve(question, k):\n    return [\n        {"id": "refund-2", "title": "Refund policy", "text": "E-books can be refunded within 14 days if not downloaded."},\n        {"id": "refund-3", "title": "Refund policy", "text": "After download, refunds need proof of a technical fault."},\n    ][:k]\n\n# Fake model: answers only when the evidence is in the prompt (no real API call)\ndef fake_model(prompt):\n    if "[refund-2]" not in prompt:\n        return "I do not know: the sources do not cover this."\n    return "E-books can be refunded within 14 days if not downloaded [refund-2]."\n\ndef build_prompt(question, hits):\n    lines = []\n    for h in hits:\n        lines.append("[" + h["id"] + "] " + h["text"])\n    sources = "\\n".join(lines)\n    return ("Answer using only the sources below. Cite source ids in square brackets. "\n            "If the sources do not contain the answer, say you do not know.\\n"\n            f"<sources>\\n{sources}\\n</sources>\\nQuestion: {question}")\n\ndef cited_ids(answer):\n    return re.findall(r"\\[([^\\]]+)\\]", answer)\n\nquestion = "Can I get a refund for an e-book?"\nhits = retrieve(question, 2)\nprompt = build_prompt(question, hits)\nprint(prompt)\nanswer = fake_model(prompt)\nprint("ANSWER:", answer)\nprint("SOURCES:", [h["title"] for h in hits if h["id"] in cited_ids(answer)])\n',
        takeaway: 'Label every retrieved chunk with an id, ask for citations, and map cited ids back to real sources, flagging any id the model was never given.',
      },
      challengeId: null,
    },
    {
      id: 'l7m5',
      title: 'Improving RAG quality',
      goal: 'Diagnose whether a failure comes from retrieval or generation, and apply the right fix.',
      minutes: 16,
      skill: 'rag',
      visual: null,
      visualCaption: '',
      sections: [
        {
          h: 'Diagnose first: retrieval or generation?',
          body:
            'When an answer is wrong, look at the retrieved chunks before touching the prompt:\n\n- The right chunk was **not retrieved**: a retrieval problem (chunking, query, embeddings, k).\n- The right chunk **was retrieved** but the answer is still wrong or unsupported: a generation problem (prompt, model, too much noise).\n\nMeasure retrieval with **recall@k**: for each test question, the share of its relevant chunks that appear in the top k results, averaged over the test set. If recall@k is low, no prompt can save the answer.',
        },
        {
          h: 'Hybrid search and reranking',
          body:
            'Vector search captures meaning but can miss exact strings: error codes such as "ERR-4012", product names, rare terms. **Keyword search** (for example BM25) excels at those. **Hybrid search** runs both and merges the ranked lists.\n\nA **reranker** then reads the query together with each candidate and scores relevance directly. It is more accurate than comparing embeddings but too slow to run over the whole collection, so it reorders the top 20 to 50 candidates and keeps the best few.',
        },
        {
          h: 'Fix the query',
          body:
            'Real questions are short, vague, or depend on the conversation: "And what about the Pro plan?" **Query rewriting** uses a model to turn them into standalone search queries using the chat history, such as "What is the refund policy for the Pro plan?". It can also generate several variants and merge their results.\n\nCheaper fixes help too: expand acronyms, correct obvious typos, and add filters inferred from the question, such as the product name.',
        },
        {
          h: 'Keep the model grounded',
          body:
            'Instruct the model to answer only from the provided sources, cite them, and say "I don’t know" when the sources do not contain the answer. Offering a way out reduces made-up answers.\n\nPut fewer, better chunks in the prompt; irrelevant context distracts the model. Then evaluate **faithfulness**: is every claim supported by a cited chunk? Track retrieval and answer quality on a fixed test set every time you change chunking, models, or prompts.',
        },
      ],
      terms: [
        { term: 'Recall@k', def: 'The share of relevant chunks that appear in the top k results, averaged over test questions.' },
        { term: 'Hybrid search', def: 'Combining keyword search and vector search results into one ranking.' },
        { term: 'Reranker', def: 'A model that scores each query–candidate pair directly to reorder a short list more accurately.' },
        { term: 'Query rewriting', def: 'Transforming a user’s question into a clearer, standalone search query before retrieval.' },
        { term: 'Faithfulness', def: 'Whether every claim in an answer is supported by the provided sources.' },
      ],
      example: {
        title: 'Measuring recall@k',
        lang: 'javascript',
        code:
          '// Each test question lists the chunk ids that truly answer it\nconst testSet = [\n  { q: "refund window for digital goods", relevant: ["refund-2"] },\n  { q: "export invoices as CSV",          relevant: ["export-1", "export-3"] },\n  { q: "error ERR-4012 on login",         relevant: ["errors-7"] },\n];\n\n// What the retriever returned, best first\nconst retrieved = {\n  "refund window for digital goods": ["refund-2", "refund-1", "billing-4"],\n  "export invoices as CSV":          ["export-1", "pricing-2", "export-3"],\n  "error ERR-4012 on login":         ["login-1", "login-2", "errors-9"],\n};\n\nfunction recallAtK(results, relevant, k) {\n  const top = results.slice(0, k);\n  return relevant.filter(id => top.includes(id)).length / relevant.length;\n}\n\nconst scores = testSet.map(t => recallAtK(retrieved[t.q], t.relevant, 3));\nconsole.log(scores);                                            // [1, 1, 0]\nconsole.log(scores.reduce((a, b) => a + b) / scores.length);    // about 0.67',
        note: 'The error-code question scores 0: vector search missed an exact code, a classic sign that hybrid search would help. Recall@k tells you whether the evidence was found before you blame the model.',
      },
      check: [
        {
          id: 'l7m5-p1', type: 'mc',
          q: 'Users search for part numbers such as "XK-2291-B", and vector search returns similar-looking but wrong parts. What helps most?',
          options: [
            'A higher generation temperature',
            'Hybrid search that adds keyword matching for exact terms',
            'Larger chunks',
            'Removing metadata from the index',
          ],
          answer: 1,
          explain: 'Exact identifiers are where keyword search shines and embeddings struggle. Hybrid search gets both exact matches and semantic matches.',
          topic: 'l7m5',
        },
        {
          id: 'l7m5-p2', type: 'mc',
          q: 'Each of 100 test questions has exactly one relevant chunk. It appears in the top 5 for 72 of them. What is recall@5?',
          options: ['0.05', '0.28', '0.72', '5'],
          answer: 2,
          explain: 'Recall@5 is the share of relevant chunks found in the top 5: 72 out of 100, or 0.72.',
          topic: 'l7m5',
        },
        {
          id: 'l7m5-p3', type: 'mc',
          q: 'The correct chunk is retrieved, but the model adds a policy detail that appears in no source. Which fix targets this?',
          options: [
            'Increase k to 50',
            'Rewrite the query',
            'Switch to a different embedding model',
            'Tighten grounding: answer only from the sources, cite each claim, allow "I don’t know", and check faithfulness',
          ],
          answer: 3,
          explain: 'Retrieval already worked, so this is a generation problem. Grounding instructions and faithfulness checks target unsupported claims; retrieval changes do not.',
          topic: 'l7m5',
        },
      ],
      drill: [
        {
          id: 'l7m5-d1', type: 'order',
          q: 'A user reports a wrong answer. Put the debugging steps in order.',
          items: [
            'Reproduce the question and save the wrong answer',
            'Inspect the chunks that were retrieved for it',
            'Decide whether the right chunk was missing or ignored',
            'Apply a fix to that stage only',
            'Re-run the test set and compare recall@k and faithfulness',
          ],
          explain: 'Look at the evidence before changing anything. Whether the chunk was missing (retrieval) or ignored (generation) decides the fix, and the test set confirms it helped without breaking other questions.',
          topic: 'l7m5',
        },
        {
          id: 'l7m5-d2', type: 'mc',
          q: 'After asking about refunds, a user types "And for the Pro plan?". Retrieval returns generic Pro plan marketing pages. Which fix targets this?',
          options: [
            'Raise the generation temperature',
            'Use larger chunks',
            'Query rewriting: turn the follow-up into a standalone query, such as "refund policy for the Pro plan", using the chat history',
            'Remove the Pro plan pages from the index',
          ],
          answer: 2,
          explain: 'The search query lacks the context from earlier turns. Rewriting it with the chat history brings back "refund", so retrieval finds the right policy.',
          topic: 'l7m5',
        },
        {
          id: 'l7m5-d3', type: 'short',
          q: 'Why does a reranker only reorder the top 20 to 50 candidates instead of scoring the whole collection?',
          keywords: [['slow', 'expensive', 'cost', 'compute', 'heavy', 'too many', 'million', 'time'], ['each', 'pair', 'together', 'read', 'candidate', 'shortlist', 'narrow', 'first', 'top']],
          min: 2,
          sample: 'A reranker reads the query together with each candidate, which is far too slow and expensive for millions of chunks, so cheap vector search narrows the list to the top candidates first.',
          explain: 'Rerankers are accurate but costly for every query–chunk pair. Fast vector or hybrid search builds a shortlist, and the reranker refines only that shortlist.',
          topic: 'l7m5',
        },
      ],
      diagram: {
        type: 'tree',
        title: 'Diagnose a wrong RAG answer',
        caption: 'Start at the top: was the right chunk retrieved? Tap each branch to see the fixes that belong to it.',
        root: {
          label: 'Wrong answer', tone: 'risk',
          detail: 'Before changing anything, open the chunks retrieved for that question. Where the evidence went missing tells you which stage to fix.',
          children: [
            {
              label: 'Chunk not retrieved', tone: 'data',
              detail: 'A retrieval problem: the evidence never reached the model, so no prompt change can help. Measure it with recall@k.',
              children: [
                { label: 'Hybrid search', detail: 'Adds keyword matching, so exact strings such as error codes and part numbers are found.', tone: 'process' },
                { label: 'Query rewriting', detail: 'Turns vague or follow-up questions into standalone search queries using the chat history.', tone: 'process' },
                { label: 'Rerank more candidates', detail: 'When the right chunk sits at rank 8, retrieve 20 to 50 candidates and let a reranker move it to the top.', tone: 'process' },
              ],
            },
            {
              label: 'Retrieved but misused', tone: 'model',
              detail: 'A generation problem: the evidence was in the prompt, yet the answer is wrong or adds unsupported claims.',
              children: [
                { label: 'Grounding instructions', detail: 'Answer only from the sources, cite every claim, and say "I don’t know" when the sources are silent.', tone: 'human' },
                { label: 'Fewer, better chunks', detail: 'Irrelevant passages distract the model. Keep only the best few after reranking.', tone: 'process' },
                { label: 'Faithfulness checks', detail: 'Verify that each claim is supported by a cited chunk, on a fixed test set, after every change.', tone: 'output' },
              ],
            },
          ],
        },
      },
      lab: {
        title: 'Measure recall@k on a small eval set',
        lang: 'python',
        goal: 'Compute recall@k for a handful of test questions, find the retrieval failure, and see how hybrid search fixes it.',
        minutes: 9,
        code: '# Each test question lists the chunk ids that truly answer it\neval_set = {\n    "refund for digital goods": ["refund-2"],\n    "export invoices as CSV": ["export-1", "export-3"],\n    "error ERR-4012 on login": ["errors-7"],\n    "cancel my subscription": ["cancel-1"],\n}\n# What vector search returned for each question, best first\nresults = {\n    "refund for digital goods": ["refund-2", "refund-1", "billing-4", "refund-5", "faq-1"],\n    "export invoices as CSV": ["export-1", "pricing-2", "reports-1", "export-3", "faq-2"],\n    "error ERR-4012 on login": ["login-1", "login-2", "errors-9", "faq-3", "login-5"],\n    "cancel my subscription": ["plans-1", "pricing-1", "cancel-1", "plans-2", "faq-4"],\n}\n\ndef recall_at_k(retrieved, relevant, k):\n    # TODO (step 2): the share of `relevant` ids found in the first k retrieved ids\n    return 0.0\n\ndef mean_recall(k):\n    scores = [recall_at_k(results[q], relevant, k) for q, relevant in eval_set.items()]\n    return round(sum(scores) / len(scores), 3)\n\nfor k in (1, 3, 5):\n    print(f"recall@{k}:", mean_recall(k))\n',
        steps: [
          { do: 'Press **Run**. Every score is 0.0 because `recall_at_k` is not finished. Read the eval set first: how many relevant chunks does the CSV question have?', hint: 'Count the ids in its list inside `eval_set`.', check: { type: 'run' } },
          { do: 'Finish `recall_at_k`: count how many relevant ids appear in the first `k` retrieved ids, and divide by the number of relevant ids.', hint: 'Slice the first k retrieved ids, then count the relevant ids that are `in` that slice.', check: { type: 'tests', tests: [{ call: 'recall_at_k(["a", "b", "c"], ["b"], 1)', expect: 0 }, { call: 'recall_at_k(["a", "b", "c"], ["b"], 2)', expect: 1 }, { call: 'recall_at_k(["a", "b", "c", "d"], ["a", "d"], 3)', expect: 0.5 }, { call: 'recall_at_k(["x", "y"], ["a", "b"], 2)', expect: 0 }] } },
          { do: 'Run it and read the scores. One question scores 0 even at k = 5. Which one is it, and what is the best fix?', hint: 'Look for a question whose relevant id never appears in its results list, then think about what kind of text it is.', check: { type: 'choice', options: ['"error ERR-4012 on login": vector search misses the exact code, so add keyword (hybrid) search', '"cancel my subscription": tighten the grounding instructions', '"export invoices as CSV": lower the temperature', '"refund for digital goods": use bigger chunks'], answer: 0, explain: 'errors-7 never appears in the results. An exact error code is a classic case for keyword search. The cancellation chunk is found at rank 3, so it only needs a larger k or reranking.' } },
          { do: 'Simulate hybrid search: before the `for` loop, add `results["error ERR-4012 on login"].insert(0, "errors-7")` (keyword matching finds the exact code) and run again.', hint: 'The line goes after the `mean_recall` function and before the loop that prints. Watch how all three scores change.', check: { type: 'output', includes: ['recall@1: 0.625', 'recall@5: 1.0'] } },
        ],
        solution: '# Each test question lists the chunk ids that truly answer it\neval_set = {\n    "refund for digital goods": ["refund-2"],\n    "export invoices as CSV": ["export-1", "export-3"],\n    "error ERR-4012 on login": ["errors-7"],\n    "cancel my subscription": ["cancel-1"],\n}\n# What vector search returned for each question, best first\nresults = {\n    "refund for digital goods": ["refund-2", "refund-1", "billing-4", "refund-5", "faq-1"],\n    "export invoices as CSV": ["export-1", "pricing-2", "reports-1", "export-3", "faq-2"],\n    "error ERR-4012 on login": ["login-1", "login-2", "errors-9", "faq-3", "login-5"],\n    "cancel my subscription": ["plans-1", "pricing-1", "cancel-1", "plans-2", "faq-4"],\n}\n\ndef recall_at_k(retrieved, relevant, k):\n    top = retrieved[:k]\n    found = sum(1 for doc_id in relevant if doc_id in top)\n    return found / len(relevant)\n\ndef mean_recall(k):\n    scores = [recall_at_k(results[q], relevant, k) for q, relevant in eval_set.items()]\n    return round(sum(scores) / len(scores), 3)\n\nresults["error ERR-4012 on login"].insert(0, "errors-7")  # keyword search finds the exact code\n\nfor k in (1, 3, 5):\n    print(f"recall@{k}:", mean_recall(k))\n',
        takeaway: 'Measure recall@k before blaming the model: if the evidence is not retrieved, fix retrieval first, for example with hybrid search for exact terms.',
      },
      challengeId: null,
    },
  ],
  challenges: [
    {
      id: 'c-l7-1', levelId: 'l7', missionId: 'l7m2', kind: 'code', lang: 'javascript',
      title: 'Cosine similarity and top-k search', skill: 'embeddings',
      prompt:
        'Build the core of a vector search.\n\n1. `cosineSimilarity(a, b)` returns the dot product of `a` and `b` divided by the product of their lengths. Both arrays have the same length. If either vector has length 0 (all zeros), return `0`.\n2. `topK(queryVec, docs, k)` takes `docs` shaped like `{ id, vector }` and returns an **array of ids** for the `k` documents most similar to `queryVec`, sorted from most to least similar. If `k` is larger than the number of docs, return all of them.',
      starter:
        'function cosineSimilarity(a, b) {\n  // dot(a, b) / (length(a) * length(b))\n}\n\nfunction topK(queryVec, docs, k) {\n  // score every doc, sort by score descending, keep k ids\n}\n\nconsole.log(cosineSimilarity([1, 2], [2, 4])); // should be 1\n',
      solution:
        'function cosineSimilarity(a, b) {\n  let dot = 0, normA = 0, normB = 0;\n  for (let i = 0; i < a.length; i++) {\n    dot += a[i] * b[i];\n    normA += a[i] * a[i];\n    normB += b[i] * b[i];\n  }\n  if (normA === 0 || normB === 0) return 0;\n  return dot / (Math.sqrt(normA) * Math.sqrt(normB));\n}\n\nfunction topK(queryVec, docs, k) {\n  return docs\n    .map(doc => ({ id: doc.id, score: cosineSimilarity(queryVec, doc.vector) }))\n    .sort((x, y) => y.score - x.score)\n    .slice(0, k)\n    .map(r => r.id);\n}',
      hints: [
        'Loop once over the indices and keep three running sums: `a[i] * b[i]`, `a[i] * a[i]`, and `b[i] * b[i]`. The vector lengths are the square roots of the last two.',
        'For topK: map each doc to `{ id, score }`, then `.sort((x, y) => y.score - x.score)`, `.slice(0, k)`, and `.map(r => r.id)`.',
      ],
      tests: [
        { call: 'cosineSimilarity([1, 0], [0, 1])', expect: 0 },
        { call: 'cosineSimilarity([1, 2, 3], [2, 4, 6])', expect: 1 },
        { call: 'cosineSimilarity([3, 4], [4, 3])', expect: 0.96 },
        { call: 'cosineSimilarity([1, 1], [-1, -1])', expect: -1 },
        { call: 'cosineSimilarity([0, 0], [1, 2])', expect: 0 },
        { call: 'topK([1, 0], [{ id: "a", vector: [0.9, 0.1] }, { id: "b", vector: [0, 1] }, { id: "c", vector: [0.7, 0.7] }, { id: "d", vector: [-1, 0] }], 2)', expect: ['a', 'c'] },
        { call: 'topK([1, 1], [{ id: "long", vector: [10, 0] }, { id: "short", vector: [1, 1.2] }, { id: "mid", vector: [2, 1] }], 5)', expect: ['short', 'mid', 'long'] },
      ],
    },
    {
      id: 'c-l7-2', levelId: 'l7', missionId: 'l7m3', kind: 'code', lang: 'javascript',
      title: 'Sliding-window chunker', skill: 'rag',
      prompt:
        'Write `chunkText(text, size, overlap)` that splits text by **characters**.\n\n- If `overlap >= size`, throw an Error.\n- The first chunk starts at index 0, and each next chunk starts `size - overlap` characters after the previous one.\n- Each chunk is `text.slice(start, start + size)`, so the last one may be shorter.\n- Stop as soon as a chunk reaches the end of the text, that is when `start + size >= text.length`. An empty string returns `[]`.\n\nExample: `chunkText("abcdefghij", 4, 2)` returns `["abcd", "cdef", "efgh", "ghij"]`.',
      starter:
        'function chunkText(text, size, overlap) {\n  // step = size - overlap\n}\n\nconsole.log(chunkText("abcdefghij", 4, 2)); // ["abcd", "cdef", "efgh", "ghij"]\n',
      solution:
        'function chunkText(text, size, overlap) {\n  if (overlap >= size) {\n    throw new Error("overlap must be smaller than size");\n  }\n  const step = size - overlap;\n  const chunks = [];\n  for (let start = 0; start < text.length; start += step) {\n    chunks.push(text.slice(start, start + size));\n    if (start + size >= text.length) break;\n  }\n  return chunks;\n}',
      hints: [
        'Compute `const step = size - overlap;` and loop with `for (let start = 0; start < text.length; start += step)`.',
        'Push `text.slice(start, start + size)` on each pass, then `break` when `start + size >= text.length`, so you never add a final chunk that is already fully contained in the previous one.',
      ],
      tests: [
        { call: 'chunkText("abcdefghij", 4, 0)', expect: ['abcd', 'efgh', 'ij'] },
        { call: 'chunkText("abcdefghij", 4, 2)', expect: ['abcd', 'cdef', 'efgh', 'ghij'] },
        { call: 'chunkText("abcdefghij", 5, 1)', expect: ['abcde', 'efghi', 'ij'] },
        { call: 'chunkText("short", 10, 3)', expect: ['short'] },
        { call: 'chunkText("", 4, 1)', expect: [] },
        { call: 'chunkText("x".repeat(1000), 200, 50).length', expect: 7 },
        { call: '(() => { try { chunkText("abc", 3, 3); return "no error"; } catch (e) { return e instanceof Error; } })()', expect: true },
      ],
    },
  ],
  test: {
    title: 'Vector Archipelago Checkpoint',
    intro: 'Eight questions on embeddings, vector search, chunking, the RAG pipeline, and retrieval quality.',
    questions: [
      {
        id: 'l7t-q1', type: 'mc',
        q: 'The query vector is q = [2, 0]. Document A is [1, 0] and document B is [10, 10]. Which ranks higher by cosine similarity?',
        options: [
          'B, because its vector is longer',
          'They tie',
          'Neither; cosine needs normalized inputs',
          'A, because it points in exactly the same direction as q',
        ],
        answer: 3,
        explain: 'Cosine compares direction only. A has cosine 1 with q; B is at 45 degrees, giving about 0.71. Vector length does not matter.',
        topic: 'l7m1',
      },
      {
        id: 'l7t-q2', type: 'mc',
        q: 'Why can "cheap flights to Rome" retrieve a document titled "Budget airfare for Italy trips" even though they share no words?',
        options: [
          'The vector database stores a list of synonyms',
          'The embedding model places texts with similar meaning close together',
          'Cosine similarity compares letters',
          'The documents were fine-tuned into the model',
        ],
        answer: 1,
        explain: 'Embeddings encode meaning, so paraphrases end up with similar vectors. That is the core advantage of semantic search over keyword matching.',
        topic: 'l7m1',
      },
      {
        id: 'l7t-q3', type: 'mc',
        q: 'Which statement about approximate nearest neighbor (ANN) indexes is true?',
        options: [
          'They trade a small chance of missing a true nearest neighbor for much faster search',
          'They always return exactly the same results as brute force',
          'They only work with keyword queries',
          'They remove the need for embeddings',
        ],
        answer: 0,
        explain: 'ANN indexes examine only part of the collection, which makes them fast at scale but occasionally imperfect. Index settings trade speed against recall.',
        topic: 'l7m2',
      },
      {
        id: 'l7t-q4', type: 'mc',
        q: 'You use 100-token chunks with no overlap. Many answers need two sentences that sit on either side of a chunk boundary. What is the most direct improvement?',
        options: [
          'Lower the temperature',
          'Use keyword search only',
          'Add overlap and split on sentence or paragraph boundaries',
          'Reduce top-k to 1',
        ],
        answer: 2,
        explain: 'Overlap and structure-aware splitting keep related sentences together, so boundary content survives intact in at least one chunk.',
        topic: 'l7m3',
      },
      {
        id: 'l7t-q5', type: 'mc',
        q: 'Put these query-time steps in order: (a) generate the answer, (b) embed the question, (c) insert the retrieved chunks into the prompt, (d) search the index.',
        options: ['b, d, c, a', 'd, b, c, a', 'b, c, d, a', 'c, b, d, a'],
        answer: 0,
        explain: 'You need the question vector before you can search, the search results before you can augment the prompt, and the augmented prompt before you can generate.',
        topic: 'l7m4',
      },
      {
        id: 'l7t-q6', type: 'mc',
        q: 'For 40% of your test questions, the relevant chunk is not in the top 10 results. What should you work on first?',
        options: [
          'The answer-generation prompt',
          'The final output formatting',
          'Retrieval: chunking, query rewriting, or hybrid search',
          'A lower generation temperature',
        ],
        answer: 2,
        explain: 'Low recall@10 means the evidence never reaches the model. No generation change can fix missing context, so improve retrieval first.',
        topic: 'l7m5',
      },
      {
        id: 'l7t-q7', type: 'short',
        q: 'Explain why RAG is usually preferred over fine-tuning for answering questions about frequently changing company documents.',
        keywords: [
          ['update', 'fresh', 'current', 'up to date', 'up-to-date', 'new document', 'reindex', 're-index', 'retrain', 're-train', 'without training', 'no training'],
          ['cite', 'citation', 'source', 'trace', 'verif', 'ground', 'evidence'],
          ['cost', 'cheap', 'fast', 'quick', 'permission', 'access'],
        ],
        min: 2,
        sample: 'With RAG, updating a document updates answers as soon as it is re-indexed, with no retraining, and answers can cite their sources so users can verify them. Fine-tuning would need a new training run for every change and gives no citations.',
        explain: 'Mention that RAG stays current without retraining, and that it provides sources or citations (or enforces access control).',
        topic: 'l7m4',
      },
      {
        id: 'l7t-q8', type: 'short',
        q: 'Define recall@k and explain what a low value tells you.',
        keywords: [
          ['relevant', 'correct chunk', 'right chunk', 'correct document', 'right document', 'ground truth', 'gold', 'answer chunk', 'should be found'],
          ['top k', 'top-k', 'top', 'first k', 'k results', 'returned'],
          ['retriev', 'search', 'miss', 'not found', 'not finding', 'fail', 'chunking', 'query'],
        ],
        min: 2,
        sample: 'Recall@k is the share of relevant chunks that appear in the top k retrieved results, averaged over test questions. A low value means the retriever is missing the evidence, so retrieval needs fixing before the prompt or model.',
        explain: 'Define it as the share of relevant items found in the top k, then say a low value points to a retrieval problem.',
        topic: 'l7m5',
      },
    ],
  },
  boss: {
    id: 'l7b',
    title: 'The Retrieval Kraken',
    story:
      'The Kraken has wrapped its tentacles around the archipelago’s knowledge base: answers drift off topic, cite stale policies, and invent facts. Trace each failure to its root cause in the RAG pipeline to break its grip.',
    minutes: 20,
    hp: 5,
    toWin: 4,
    questions: [
      {
        id: 'l7b-q1', type: 'mc',
        q: 'Users ask "How do I cancel my subscription?" The top results are chunks about subscription pricing and plan comparisons, while the cancellation guide ranks 9th. Which change most directly addresses this?',
        options: [
          'Raise the generation temperature',
          'Retrieve a larger candidate set and rerank it with a model that scores each chunk against the full question',
          'Shrink the context window',
          'Delete the metadata from the cancellation guide',
        ],
        answer: 1,
        explain: 'The right chunk is retrieved but ranked too low. A reranker reads the question and each candidate together and recognizes that "cancel" is the point, not "subscription".',
        topic: 'l7m5',
      },
      {
        id: 'l7b-q2', type: 'mc',
        q: 'Logs show the correct warranty chunk was in the prompt, yet the answer states a 3-year warranty when the source says 2 years. Where should you focus first?',
        options: [
          'Re-chunking all documents',
          'Switching the embedding model',
          'Increasing top-k',
          'The generation step: grounding instructions, a citation for each claim, low temperature, and a faithfulness check',
        ],
        answer: 3,
        explain: 'Retrieval succeeded, so changing chunking, embeddings, or k targets the wrong stage. The model is not sticking to its sources, which is a generation and grounding problem.',
        topic: 'l7m4',
      },
      {
        id: 'l7b-q3', type: 'mc',
        q: 'Each chunk is an entire 20-page chapter. Retrieval usually finds the right chapter, but answers are vague and prompts reach 40,000 tokens. Which fix do you choose?',
        options: [
          'Split chapters into smaller, structure-aware chunks (sections or paragraphs with heading prefixes) and re-embed them',
          'Increase top-k to 20 chapters',
          'Keep the chunks and use a model with a larger context window',
          'Raise the temperature to encourage more detail',
        ],
        answer: 0,
        explain: 'Oversized chunks blur embeddings and flood the prompt with irrelevant text. Smaller, self-contained chunks make retrieval precise and prompts lean.',
        topic: 'l7m3',
      },
      {
        id: 'l7b-q4', type: 'short',
        q: 'An assistant keeps citing a price list that was replaced last month, even though the new file is in the shared drive. Explain the cause and how to prevent it.',
        keywords: [
          ['index', 'stale', 'old', 'outdated', 're-index', 'reindex', 'ingest', 'not updated', 'embedding', 'vector store', 'database'],
          ['schedul', 'automat', 'pipeline', 'sync', 'update', 'refresh', 'delete', 'remove', 'on change', 'whenever', 'trigger', 'regular', 'webhook', 'monitor'],
        ],
        min: 2,
        sample: 'The index still holds chunks from the old price list because the new file was never re-ingested. Automate re-indexing whenever a document changes, and delete chunks for replaced or removed files.',
        explain: 'The cause is a stale index; prevention is automated re-ingestion on change plus removal of outdated chunks.',
        topic: 'l7m4',
      },
      {
        id: 'l7b-q5', type: 'mc',
        q: 'Two queries hit your help-center search: (1) "ERR_SSL_PROTOCOL_ERROR when uploading" and (2) "my files won’t go through when I send them". Which retrieval setup handles both best?',
        options: [
          'Keyword search only',
          'Vector search only',
          'Hybrid search: keyword matching for the exact error code plus vector search for the paraphrased question',
          'No retrieval; rely on the model’s training data',
        ],
        answer: 2,
        explain: 'Keyword search nails exact codes, and vector search handles paraphrases. Hybrid search covers both kinds of query.',
        topic: 'l7m5',
      },
    ],
    project: null,
  },
  review: [
    { missionId: 'l7m1', tip: 'Compute the cosine similarity of [1, 2] and [2, 1] by hand (it is 0.8), then use the embeddings visual to compare related and unrelated words.' },
    { missionId: 'l7m2', tip: 'Explain top-k, approximate nearest neighbor search, and metadata filters in one sentence each, then redo the top-k challenge.' },
    { missionId: 'l7m3', tip: 'Redo the chunking challenge with other sizes and overlaps, predicting the number of chunks before you run it.' },
    { missionId: 'l7m4', tip: 'Step through the RAG pipeline visual and label each stage as indexing time or query time.' },
    { missionId: 'l7m5', tip: 'For a failing answer, first ask whether the right chunk was retrieved, then choose between hybrid search, reranking, query rewriting, and grounding instructions.' },
  ],
};
