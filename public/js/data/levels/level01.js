// Level 1 — Generative AI Foundations (Spark Plains)
export default {
  id: 'l1',
  num: 1,
  title: 'AI Basics & GenAI Foundations',
  region: 'Spark Plains',
  tagline: 'Start from zero: what AI, GenAI and agentic AI are, then what a model really does when it "writes".',
  overview:
    'No experience needed. You start with the big picture (how AI, machine learning, generative AI and agentic AI differ), then build a precise mental model of how language models turn a prompt into text one token at a time, why context windows matter, how training differs from inference, and where GenAI careers fit.',
  objectives: [
    'Tell AI, machine learning, generative AI and agentic AI apart with everyday examples',
    'Explain next-token prediction in plain language',
    'Estimate token counts and reason about context-window limits',
    'Distinguish training from inference and name what happens in each',
    'Describe common GenAI model families, their limits, and the roles that build with them',
  ],
  skills: ['foundations', 'llms', 'career'],
  missions: [
    // The two beginner missions come first in the array (their ids are new, so existing progress is untouched).
    {
      id: 'l1m5',
      title: 'What is AI? The AI family tree',
      goal: 'Tell AI, machine learning, deep learning and generative AI apart with one everyday example each.',
      minutes: 8,
      skill: 'foundations',
      visual: 'aiFamily',
      visualCaption: 'Tap each ring to see what lives there, then play the sorting game: put each everyday app in the right family.',
      keyIdea: 'AI is the big umbrella. Machine learning sits inside it, deep learning inside that, and generative AI is the part of deep learning that **creates** new things.',
      analogy: 'Think of nesting dolls. AI is the biggest doll. Machine learning fits inside it, deep learning inside that, and generative AI is the smallest doll — the one that can write, draw and compose.',
      sections: [
        {
          h: 'AI: the big umbrella',
          body:
            '**Artificial intelligence (AI)** is any computer system doing something that normally needs human smarts: recognising faces, recommending songs, playing chess.\n\nOld-school AI followed **hand-written rules** ("if temperature < 18, turn on heat"). Most modern AI **learns** instead.',
        },
        {
          h: 'Machine learning: learning from examples',
          body:
            'With **machine learning (ML)** you do not write the rules. You show the computer thousands of examples — emails labelled *spam* or *not spam* — and it finds the pattern itself.\n\nMost ML **predicts or sorts**: spam or not, fraud or not, which show you will like next.',
        },
        {
          h: 'Deep learning and generative AI',
          body:
            '**Deep learning** is ML with many-layered neural networks. It is great at messy data like photos, speech and language.\n\n**Generative AI** is deep learning that **creates new content**: text (ChatGPT, Claude), images, music, code. Instead of choosing between labels, it produces something that did not exist before.',
        },
      ],
      terms: [
        { term: 'Artificial intelligence (AI)', def: 'Computer systems that perform tasks that normally need human intelligence.' },
        { term: 'Rule-based system', def: 'AI that follows rules written by people, not patterns learned from data.' },
        { term: 'Machine learning (ML)', def: 'AI that learns patterns from examples instead of following hand-written rules.' },
        { term: 'Deep learning', def: 'Machine learning that uses neural networks with many layers; strong on images, audio and language.' },
        { term: 'Generative AI', def: 'AI that creates new content — text, images, audio or code — rather than only predicting a label.' },
      ],
      example: null,
      check: [
        {
          id: 'l1m5-p1', type: 'mc',
          q: 'Your email app moves junk mail into a Spam folder by itself. Which describes it best?',
          options: ['Generative AI writing new emails', 'Machine learning sorting emails based on learned patterns', 'An AI agent replying for you', 'Not AI at all'],
          answer: 1,
          explain: 'A spam filter learned from many labelled emails and now sorts new ones — classic machine learning. It predicts a label; it does not create content.',
          topic: 'l1m5',
        },
        {
          id: 'l1m5-p2', type: 'mc',
          q: 'Which of these is generative AI?',
          options: [
            'A thermostat that switches on below 18°C',
            'A model that writes a birthday poem from a one-line request',
            'A bank system that flags an unusual card payment',
            'A spreadsheet that adds up a column',
          ],
          answer: 1,
          explain: 'Writing a brand-new poem is creating content — that is generative AI. The fraud flag is predictive ML, the thermostat is a simple rule, and the spreadsheet is ordinary software.',
          topic: 'l1m5',
        },
      ],
      drill: [
        { id: 'l1m5-d1', type: 'order', q: 'A sketch-to-painting app is generative AI. Starting from the app’s own family, put the families it belongs to in order, from the smallest ring outward.', items: ['Generative AI', 'Deep learning', 'Machine learning', 'Artificial intelligence'], explain: 'Generative AI sits inside deep learning, which sits inside machine learning, which sits inside AI. So the painting app belongs to all four families at once, just as every poodle is also a dog and an animal.', topic: 'l1m5' },
        { id: 'l1m5-d2', type: 'mc', q: 'A thermostat follows the hand-written rule “if below 18°C, turn on the heat”. The maker updates it to learn each household’s habits from a month of temperature data. What has changed?', options: ['It became generative AI', 'It stopped being AI at all', 'It moved from a rule-based system to machine learning', 'Nothing — following rules and learning from data are the same thing'], answer: 2, explain: 'Before, a person wrote the rule; now the pattern comes from data. That is the step from rule-based AI to machine learning. It still predicts a setting rather than creating new content, so it is not generative AI.', topic: 'l1m5' },
        { id: 'l1m5-d3', type: 'short', q: 'One app recommends songs you will probably like. Another composes a brand-new song from a text description. Which one is generative AI, and why?', keywords: [['compos', 'second', 'new song', 'song from', 'brand-new', 'brand new', 'description', 'other one', 'latter'], ['creat', 'new', 'generat', 'make', 'produc', 'original'], ['recommend', 'predict', 'rank', 'sort', 'existing', 'already exist', 'choos', 'pick', 'label']], min: 2, sample: 'The app that composes a song is generative AI because it creates new content, while the recommender only predicts which existing songs you will like.', explain: 'Generative AI creates something that did not exist before. The recommender is machine learning that predicts and ranks existing songs: useful, but it creates nothing new.', topic: 'l1m5' },
      ],
      diagram: { type: 'nested', title: 'The AI family, ring by ring', caption: 'Each ring sits inside the one around it. Tap a ring to see what it adds and an everyday example.', rings: [{ label: 'Artificial intelligence', sub: 'any task needing smarts', detail: 'The widest family: any system doing something that normally needs human thinking. It includes old rule-based systems that only follow instructions people wrote.', tone: 'human' }, { label: 'Machine learning', sub: 'learns from examples', detail: 'Instead of following hand-written rules, it finds patterns in labelled examples. Most ML predicts or sorts: spam or not, which film you will enjoy next.', tone: 'data' }, { label: 'Deep learning', sub: 'many-layer neural networks', detail: 'Machine learning built from neural networks with many layers. It handles messy data such as photos, speech and language — think face unlock or voice typing.', tone: 'model' }, { label: 'Generative AI', sub: 'creates new content', detail: 'Deep learning that produces new text, images, audio or code instead of choosing a label. Anything in this ring also belongs to all three rings around it.', tone: 'output' }] },
      lab: {
        title: 'Rules vs learning: two spam filters',
        lang: 'python',
        goal: 'Compare a hand-written rule with a filter that learns its spam words from labelled examples.',
        minutes: 8,
        code: '# Labelled examples: (email text, is it spam?)\nexamples = [\n    ("win free money now", True),\n    ("claim your free prize", True),\n    ("lunch at noon tomorrow", False),\n    ("project notes for tomorrow", False),\n]\n\n# Rule-based AI: a person wrote this rule by hand.\ndef rule_filter(text):\n    return "free money" in text\n\n# Machine learning: learn the words that appear in spam but never in normal mail.\ndef learn_spam_words(examples):\n    spam, normal = set(), set()\n    for text, is_spam in examples:\n        if is_spam:\n            spam.update(text.split())\n        else:\n            normal.update(text.split())\n    return spam - normal\n\n# TODO (step 2): return True if ANY word of the text is in spam_words.\ndef learned_filter(text, spam_words):\n    return False\n\nspam_words = learn_spam_words(examples)\nprint("learned spam words:", sorted(spam_words))\nfor msg in ["free prize inside", "notes for lunch"]:\n    print(msg, "-> rule:", rule_filter(msg), "| learned:", learned_filter(msg, spam_words))\n',
        steps: [
          { do: 'Press **Run**. The hand-written rule says `False` for “free prize inside”, which is clearly spam. Now read the learned word list: where did those words come from?', hint: 'The rule only matches the exact phrase "free money". The learned words were found in the four labelled examples, not typed by you.', check: { type: 'run' } },
          { do: 'Finish `learned_filter(text, spam_words)`: return `True` if any word of `text` is in `spam_words`, otherwise `False`.', hint: 'Split the text into words with text.split() and test each one with `in spam_words`. Return as soon as one matches; if the loop ends without a match, nothing was found.', check: { type: 'tests', tests: [{ call: 'learned_filter("free prize inside", {"free", "prize"})', expect: true }, { call: 'learned_filter("notes for lunch", {"free", "prize"})', expect: false }, { call: 'learned_filter("you won a prize", {"prize"})', expect: true }] } },
          { do: 'Teach the filter without touching its logic: add the example `("cheap pills offer", True)` to `examples`, and add `"cheap pills here"` to the list in the `for` loop. Run it.', hint: 'Only data changes here: one new tuple inside the examples list (mind the commas) and one new string in the loop’s list.', check: { type: 'output', includes: 'cheap pills here -> rule: False | learned: True' } },
          { do: 'Your learned filter outputs a label: spam or not spam. Where does it sit in the AI family?', hint: 'Ask two questions: where did its pattern come from, and does it create anything new?', check: { type: 'choice', options: ['Generative AI — it learned from data', 'Rule-based AI only — you wrote the code', 'Machine learning, but not generative AI', 'Agentic AI — it decides on its own'], answer: 2, explain: 'You wrote how to learn, but the spam words came from labelled examples: that is machine learning. It only predicts a label and creates nothing new, so it is not generative AI. Real spam filters learn far richer patterns from millions of emails.' } },
        ],
        solution: '# Labelled examples: (email text, is it spam?)\nexamples = [\n    ("win free money now", True),\n    ("claim your free prize", True),\n    ("lunch at noon tomorrow", False),\n    ("project notes for tomorrow", False),\n    ("cheap pills offer", True),\n]\n\n# Rule-based AI: a person wrote this rule by hand.\ndef rule_filter(text):\n    return "free money" in text\n\n# Machine learning: learn the words that appear in spam but never in normal mail.\ndef learn_spam_words(examples):\n    spam, normal = set(), set()\n    for text, is_spam in examples:\n        if is_spam:\n            spam.update(text.split())\n        else:\n            normal.update(text.split())\n    return spam - normal\n\ndef learned_filter(text, spam_words):\n    for word in text.split():\n        if word in spam_words:\n            return True\n    return False\n\nspam_words = learn_spam_words(examples)\nprint("learned spam words:", sorted(spam_words))\nfor msg in ["free prize inside", "notes for lunch", "cheap pills here"]:\n    print(msg, "-> rule:", rule_filter(msg), "| learned:", learned_filter(msg, spam_words))\n',
        takeaway: 'Rules come from people; machine learning gets its patterns from examples — add data and the behaviour changes without rewriting the logic.',
      },
      challengeId: null,
    },
    {
      id: 'l1m6',
      title: 'GenAI vs agentic AI: from answering to doing',
      goal: 'Explain the difference between traditional AI, generative AI and agentic AI, and describe the agent loop.',
      minutes: 9,
      skill: 'foundations',
      visual: 'aiCompare',
      visualCaption: 'Pick a task and compare how each kind of AI handles it. Then press "Next step" to watch an agent loop: think, act with a tool, observe, repeat.',
      keyIdea: 'Generative AI **answers**. Agentic AI **acts**: it plans steps, uses tools, checks the results and keeps going until the goal is done.',
      analogy: 'Generative AI is a brilliant friend who tells you how to book a flight. Agentic AI is an assistant who opens the airline site, compares prices, books the seat and emails you the ticket — checking with you before paying.',
      sections: [
        {
          h: 'Three kinds of AI, one task',
          body:
            'Task: *"Sort out dinner on Friday."*\n\n- **Traditional (predictive) AI** ranks restaurants you will probably like.\n- **Generative AI** writes a friendly message to invite your friends.\n- **Agentic AI** checks your calendar, finds a free table, books it and sends the invites.',
        },
        {
          h: 'The agent loop',
          body:
            'An agent repeats a simple loop until the goal is met:\n\n1. **Goal** — what you asked for.\n2. **Think** — the LLM plans the next step.\n3. **Act** — it calls a tool (search, calendar, email).\n4. **Observe** — it reads the tool result.\n5. **Repeat or finish.**\n\nThe LLM is the *brain*; tools are its *hands*.',
        },
        {
          h: 'Power comes with risk',
          body:
            'Agents save lots of work, but they can also take the **wrong action**. Good agents have limits: they ask a human before risky steps (paying, deleting, sending), and they log what they did. You will build a safe agent yourself in Level 8.',
        },
      ],
      terms: [
        { term: 'Predictive AI', def: 'AI that predicts or classifies — a score, a label, a ranking — without creating new content.' },
        { term: 'Agentic AI', def: 'AI that pursues a goal by planning steps and taking actions with tools, not just answering.' },
        { term: 'AI agent', def: 'A system where an LLM decides which tool to use next, observes the result, and loops until done.' },
        { term: 'Tool', def: 'An action an agent can call, such as web search, a calculator, a calendar or sending an email.' },
        { term: 'Human in the loop', def: 'A person reviews or approves important steps before the AI carries them out.' },
      ],
      example: {
        title: 'An agent loop, step by step',
        lang: 'text',
        code:
          'Goal:    Book dinner for 4 on Friday\nThink:   I need to know when everyone is free\nAct:     calendar.find_free_time("Friday")   -> 19:00\nThink:   Now find an Italian place with a table\nAct:     restaurants.search("italian", 4, "19:00") -> Luigi\'s\nThink:   Booking costs a deposit — ask the human first\nAsk:     "Book Luigi\'s at 19:00 for a 10 deposit?"  -> yes\nAct:     restaurants.book("Luigi\'s", 4, "19:00")  -> confirmed\nFinish:  "Booked! Invites sent to your 3 friends."',
        note: 'Notice the loop: think → act → observe, again and again. And notice the agent pauses for approval before spending money.',
      },
      check: [
        {
          id: 'l1m6-p1', type: 'mc',
          q: 'You paste an article and ask the AI "Summarize this in 3 bullets." It writes the bullets. What kind of AI is that?',
          options: ['Traditional predictive AI', 'Generative AI', 'Agentic AI', 'A rule-based system'],
          answer: 1,
          explain: 'It created new text in response to a request, and took no actions in the world — that is generative AI.',
          topic: 'l1m6',
        },
        {
          id: 'l1m6-p2', type: 'mc',
          q: 'Which is the clearest sign that a system is agentic?',
          options: [
            'It writes very fluent text',
            'It plans steps and uses tools to complete a goal on its own',
            'It was trained on a huge amount of data',
            'It answers in many languages',
          ],
          answer: 1,
          explain: 'Fluency and big training data describe any modern LLM. Being agentic means planning and acting with tools in a loop until the goal is reached.',
          topic: 'l1m6',
        },
        {
          id: 'l1m6-p3', type: 'short',
          q: 'In one sentence: what is the difference between generative AI and agentic AI?',
          keywords: [['create', 'generate', 'write', 'answer', 'content', 'text'], ['act', 'action', 'tool', 'task', 'plan', 'step', 'does', 'doing']],
          min: 2,
          sample: 'Generative AI creates content like text when you ask, while agentic AI takes actions, planning steps and using tools to finish a task.',
          explain: 'A good answer contrasts creating/answering (GenAI) with acting/using tools/planning (agentic AI).',
          topic: 'l1m6',
        },
      ],
      drill: [
        { id: 'l1m6-d1', type: 'order', q: 'An agent is asked to “email my manager today’s sales total”. Put its steps in order.', items: ['Think: “first I need today’s sales figures”', 'Act: query the sales database tool', 'Observe: read the figures it returned', 'Draft the email with the total', 'Ask a human to approve before sending'], explain: 'Each turn is think → act → observe. Only once it has the real numbers can it draft the email, and because sending cannot be undone, a well-designed agent asks for approval right before that final action.', topic: 'l1m6' },
        { id: 'l1m6-d2', type: 'mc', q: 'Which request needs an agent rather than a plain generative AI chat?', options: ['Explain what a context window is', 'Write a polite reply to a customer complaint', 'Translate this paragraph into Spanish', 'Check my calendar and move Friday’s meeting to Monday'], answer: 3, explain: 'Moving a meeting means reading your calendar and changing it: actions taken with tools. The other three only need text produced, which a generative model does in a single answer.', topic: 'l1m6' },
        { id: 'l1m6-d3', type: 'short', q: 'An AI agent can read your inbox and send emails for you. Name one risk and one safeguard you would add.', keywords: [['wrong', 'mistake', 'error', 'unintended', 'leak', 'private', 'sensitive', 'confidential', 'spam', 'misread', 'harm', 'embarrass', 'phishing', 'trick'], ['approv', 'confirm', 'human', 'review', 'permission', 'ask', 'check', 'limit', 'log', 'read-only', 'read only', 'draft']], min: 2, sample: 'It could send the wrong email or leak private information to the wrong person, so it should ask a human to approve every email before sending and keep a log of what it did.', explain: 'A good answer names a concrete risk (wrong recipient, leaked data, acting on a misread request) and a safeguard such as human approval before sending, limited permissions, or logging every action.', topic: 'l1m6' },
      ],
      diagram: { type: 'compare', title: 'One task, three kinds of AI', caption: 'The same request — “Sort out dinner on Friday” — handled three ways. Compare what each one hands back.', columns: [{ title: 'Predictive AI', tone: 'data', points: ['Hands back a label, score or ranking', 'Ranks restaurants you will probably like', 'Learned from past data', 'Takes no action'] }, { title: 'Generative AI', tone: 'model', points: ['Hands back new content', 'Writes the invitation message', 'One answer per request', 'You still do the booking'] }, { title: 'Agentic AI', tone: 'process', points: ['Hands back a finished task', 'Checks calendars, books, sends invites', 'Loops: think, act, observe', 'Needs limits and human approval'] }], verdict: 'Predictive AI decides, generative AI creates, agentic AI does — and the more it can do, the more guardrails it needs.' },
      lab: {
        title: 'Run a tiny agent loop',
        lang: 'javascript',
        goal: 'Watch an agent think, act and observe in a loop, then add a human-approval check before it spends money.',
        minutes: 8,
        code: '// A pretend LLM "brain": it picks the next tool from what has happened so far.\n// (A real agent asks a model; this fixed plan keeps the output the same every run.)\nconst plan = ["calendar", "search", "book", "finish"];\nfunction fakeModel(observations) {\n  return plan[observations.length];\n}\n\n// Tools are the agent\'s hands. Each returns what the agent observes.\nconst tools = {\n  calendar: () => "everyone is free on Friday at 19:00",\n  search: () => "Trattoria Roma has a table for 4",\n  book: () => "table booked, 10 deposit paid",\n};\n\n// TODO (step 3): return true for tools that spend money or cannot be undone.\nfunction needsApproval(tool) {\n  return false;\n}\n\nconsole.log("GOAL: sort out dinner on Friday");\nconst observations = [];\nfor (let turn = 1; turn <= 6; turn++) {      // step limit: never loop forever\n  const tool = fakeModel(observations);      // THINK: choose the next action\n  if (tool === "finish") { console.log("FINISH: dinner is sorted"); break; }\n  if (needsApproval(tool)) { console.log("PAUSE: ask a human before", tool); break; }\n  const result = tools[tool]();              // ACT: use the tool\n  console.log("ACT:", tool, "->", result);   // OBSERVE: read the result\n  observations.push(result);\n}\n',
        steps: [
          { do: 'Press **Run** and read the log. For each **ACT** line, which tool did the agent use, and what did it observe?', hint: 'Each pass through the loop is THINK (fakeModel picks a tool), ACT (the tool runs) and OBSERVE (the result is saved in observations).', check: { type: 'run' } },
          { do: 'The agent just paid a deposit without asking anyone. Before fixing that: how many times did it THINK (call `fakeModel`) in that run?', hint: 'Count the ACT lines, then remember that the loop had to think once more to decide it was finished.', check: { type: 'choice', options: ['3 — once per tool it used', '4 — three tool choices plus the choice to finish', '6 — the step limit', '1 — it planned everything at the start'], answer: 1, explain: 'Every turn starts with THINK. Three turns chose a tool and the fourth chose "finish", which ended the loop. The 6-turn limit is only a safety net against endless loops.' } },
          { do: 'Finish `needsApproval(tool)` so it returns `true` for risky tools that spend money or cannot be undone — `"book"`, `"pay"` and `"send_email"` — and `false` for everything else.', hint: 'Put the risky tool names in an array and ask whether it `.includes(tool)`.', check: { type: 'tests', tests: [{ call: 'needsApproval("book")', expect: true }, { call: 'needsApproval("pay")', expect: true }, { call: 'needsApproval("send_email")', expect: true }, { call: 'needsApproval("calendar")', expect: false }, { call: 'needsApproval("search")', expect: false }] } },
          { do: 'Run again. The agent should now stop and ask before booking. Which steps does it still do on its own?', hint: 'If you still see "table booked", check that needsApproval returns true for exactly "book": the spelling must match.', check: { type: 'output', includes: 'PAUSE: ask a human before book' } },
        ],
        solution: '// A pretend LLM "brain": it picks the next tool from what has happened so far.\n// (A real agent asks a model; this fixed plan keeps the output the same every run.)\nconst plan = ["calendar", "search", "book", "finish"];\nfunction fakeModel(observations) {\n  return plan[observations.length];\n}\n\n// Tools are the agent\'s hands. Each returns what the agent observes.\nconst tools = {\n  calendar: () => "everyone is free on Friday at 19:00",\n  search: () => "Trattoria Roma has a table for 4",\n  book: () => "table booked, 10 deposit paid",\n};\n\nfunction needsApproval(tool) {\n  const risky = ["book", "pay", "send_email"];\n  return risky.includes(tool);\n}\n\nconsole.log("GOAL: sort out dinner on Friday");\nconst observations = [];\nfor (let turn = 1; turn <= 6; turn++) {      // step limit: never loop forever\n  const tool = fakeModel(observations);      // THINK: choose the next action\n  if (tool === "finish") { console.log("FINISH: dinner is sorted"); break; }\n  if (needsApproval(tool)) { console.log("PAUSE: ask a human before", tool); break; }\n  const result = tools[tool]();              // ACT: use the tool\n  console.log("ACT:", tool, "->", result);   // OBSERVE: read the result\n  observations.push(result);\n}\n',
        takeaway: 'An agent is a loop — think, act, observe — around a model; a step limit and human approval for risky tools are what keep it safe.',
      },
      challengeId: null,
    },
    {
      id: 'l1m1',
      title: 'What generative AI actually does',
      goal: 'Explain in one sentence how a language model produces text.',
      minutes: 12,
      skill: 'foundations',
      visual: 'promptFlow',
      visualCaption:
        'Pick a prompt, then move the temperature slider. Watch how the probability of each candidate next token changes and how often the "safe" choice wins.',
      sections: [
        {
          h: 'Generate vs. classify',
          body:
            'Traditional ML models usually **classify** or **predict a number**: spam or not spam, price of a house. Generative models **produce new content** — text, images, audio, code — that resembles the data they learned from.\n\nA large language model (LLM) is a generative model for text. It does not look answers up in a database. It produces each piece of output based on patterns it learned.',
        },
        {
          h: 'One token at a time',
          body:
            'An LLM repeatedly answers one question: **"Given everything so far, what token is likely to come next?"**\n\n1. Your prompt is split into tokens.\n2. The model outputs a probability for every token in its vocabulary.\n3. One token is picked (sampled) from those probabilities.\n4. That token is appended, and the loop repeats until a stop condition.\n\nLong, fluent answers emerge from this simple loop running hundreds of times.',
        },
        {
          h: 'Temperature: how adventurous the pick is',
          body:
            '**Temperature** reshapes the probabilities before sampling. Low temperature (near 0) makes the model almost always pick the top token — predictable, good for extraction and code. Higher temperature flattens the distribution so less likely tokens get picked more often — more varied, good for brainstorming, but also more likely to drift.',
        },
      ],
      terms: [
        { term: 'Generative model', def: 'A model that produces new data (text, images, audio) resembling its training data.' },
        { term: 'LLM', def: 'Large language model: a neural network trained on large amounts of text to predict the next token.' },
        { term: 'Sampling', def: 'Choosing the next token from the model’s probability distribution instead of always taking the top one.' },
        { term: 'Temperature', def: 'A setting that sharpens (low) or flattens (high) the next-token probabilities before sampling.' },
      ],
      example: {
        title: 'The generation loop in pseudocode',
        lang: 'python',
        code:
          'tokens = tokenize("The capital of France is")\nwhile not done:\n    probs = model.next_token_probabilities(tokens)\n    next_tok = sample(probs, temperature=0.2)\n    tokens.append(next_tok)\n    done = next_tok == END or len(tokens) > max_tokens\nprint(detokenize(tokens))',
        note: 'Every chat answer you have ever seen from an LLM came from a loop like this. The "intelligence" lives in how good the probabilities are.',
      },
      check: [
        {
          id: 'l1m1-p1', type: 'mc',
          q: 'A teammate says "the model searched its memory and found the answer." What is a more accurate description?',
          options: [
            'The model looked up the answer in an internal database of facts',
            'The model generated the answer token by token from learned probabilities',
            'The model copied the closest matching document from its training set',
            'The model asked a search engine and summarized the results',
          ],
          answer: 1,
          explain: 'A plain LLM has no lookup table. It predicts likely next tokens from patterns learned in training. (Retrieval systems that add search are covered in Level 7.)',
          topic: 'l1m1',
        },
        {
          id: 'l1m1-p2', type: 'mc',
          q: 'You need the model to extract invoice totals in exactly the same way every time. Which temperature is the better starting point?',
          options: ['0 or close to 0', '1.0', '1.5', 'Temperature does not affect consistency'],
          answer: 0,
          explain: 'Low temperature makes the most likely token win almost every time, which gives consistent, predictable output for extraction tasks.',
          topic: 'l1m1',
        },
      ],
      drill: [
        { id: 'l1m1-d1', type: 'order', q: 'A model is completing “The cat sat on the”. Put what happens next in order.', items: ['Split “The cat sat on the” into tokens', 'Score every possible next token: “mat” 0.41, “floor” 0.22 …', 'Reshape those probabilities with the temperature setting', 'Sample one token — this time “floor”', 'Append “floor” and run the loop again for the next token'], explain: 'Tokenize, score, reshape with temperature, sample, append, then repeat. Notice that “floor” was picked even though “mat” was more likely: sampling is a weighted pick, not always the top token.', topic: 'l1m1' },
        { id: 'l1m1-d2', type: 'mc', q: 'A model writes a 300-token reply. Roughly how many times did the generation loop run?', options: ['Once — the whole reply is produced in one step', 'About 300 times — one pass per token', 'Once per sentence', 'It depends only on the temperature'], answer: 1, explain: 'Each pass produces exactly one token, so a 300-token reply needs about 300 passes before the stop condition. That is also why long answers take longer and why you can watch them stream in.', topic: 'l1m1' },
        { id: 'l1m1-d3', type: 'short', q: 'You send the exact same prompt twice and get two different answers. Why can that happen, and which setting would you lower to make answers more repeatable?', keywords: [['sampl', 'random', 'chance', 'probabilit', 'pick', 'draw', 'likely'], ['temperature']], min: 2, sample: 'Each next token is sampled from a probability distribution, so a different token can be picked by chance; lowering the temperature makes the top token win almost every time.', explain: 'Generation samples from probabilities, so two runs can differ. Lowering the temperature (towards 0) sharpens the distribution so the most likely token nearly always wins.', topic: 'l1m1' },
      ],
      diagram: { type: 'cycle', title: 'The generation loop', caption: 'Press Play to go round once. Every token of every answer comes from one trip around this loop.', steps: [{ label: 'Tokens so far', sub: 'prompt plus output yet', detail: 'The model always reads the whole sequence: your prompt plus every token it has already written.', tone: 'input' }, { label: 'Score every token', sub: 'whole vocabulary', detail: 'The model gives each token in its vocabulary a probability of coming next, say “Paris” 0.86 and “a” 0.07. How good these numbers are is where the intelligence lives.', tone: 'model' }, { label: 'Apply temperature', sub: 'sharpen or flatten', detail: 'Low temperature makes the favourite even more likely; high temperature shifts probability towards unlikely tokens.', tone: 'process' }, { label: 'Sample one token', sub: 'a weighted pick', detail: 'One token is drawn according to the reshaped probabilities. Likely tokens win most often, but not every time unless the temperature is near 0.', tone: 'process' }, { label: 'Append it', sub: 'or stop', detail: 'The chosen token is added to the text and the loop starts again, until an end token appears or the maximum output length is reached.', tone: 'output' }], arrows: ['read by the model', 'probabilities', 'reshaped odds', 'chosen token', 'one token longer'] },
      lab: {
        title: 'Build a next-token sampler',
        lang: 'python',
        goal: 'See how temperature reshapes next-token probabilities, then write the weighted pick that chooses the next token.',
        minutes: 10,
        code: 'import math\n\n# Made-up scores a model might give each candidate next token after\n# "The capital of France is". (A real model scores its whole vocabulary.)\nscores = {"Paris": 4.0, "a": 1.5, "the": 1.0, "beautiful": 0.5}\n\ndef apply_temperature(scores, temperature):\n    # Divide by temperature, then turn scores into probabilities that add up to 1.\n    exps = {tok: math.exp(s / temperature) for tok, s in scores.items()}\n    total = sum(exps.values())\n    return {tok: e / total for tok, e in exps.items()}\n\nfor t in [1.0]:                    # step 3: add more temperatures to this list\n    print("temperature", t)\n    for tok, p in apply_temperature(scores, t).items():\n        print(f"  {tok:<10} {p:.2f} " + "#" * round(p * 30))\n\n# TODO (step 4): return the token whose slice of 0..1 contains roll.\n# Example: {"A": 0.5, "B": 0.3, "C": 0.2} gives A 0-0.5, B 0.5-0.8, C 0.8-1.\ndef sample(probs, roll):\n    return "?"\n',
        steps: [
          { do: 'Press **Run**. At temperature 1.0, how likely is “Paris”, and how likely is “beautiful”?', hint: 'Read the number next to each token; the bar of # signs draws the same number.', check: { type: 'run' } },
          { do: 'Predict before you change anything: at temperature **2.0**, what happens to “beautiful” (0.03 now)?', hint: 'Dividing all the scores by a bigger number shrinks the gaps between them.', check: { type: 'choice', options: ['It drops to almost 0', 'It stays at 0.03 — temperature only changes speed', 'It becomes the most likely token', 'It rises to about 0.10, because the odds get flatter'], answer: 3, explain: 'Dividing every score by 2 shrinks the gaps, so unlikely tokens gain probability. “Paris” is still the favourite (about 0.59), just less dominant.' } },
          { do: 'Change the loop to `for t in [0.2, 1.0, 2.0]:` and run. Compare the three blocks: which temperature would you use to extract data, and which to brainstorm?', hint: 'Only the list after `in` changes. Low temperature gives near-certainty; high temperature spreads the chances.', check: { type: 'output', includes: ['temperature 0.2', 'temperature 2.0'] } },
          { do: 'Finish `sample(probs, roll)`. Each token owns a slice of 0 to 1 as wide as its probability; return the token whose slice contains `roll`.', hint: 'Keep a running total. Add each token’s probability in turn; the first time `roll` is below the total, that token wins.', check: { type: 'tests', tests: [{ call: 'sample({"A": 0.5, "B": 0.3, "C": 0.2}, 0.1)', expect: 'A' }, { call: 'sample({"A": 0.5, "B": 0.3, "C": 0.2}, 0.6)', expect: 'B' }, { call: 'sample({"A": 0.5, "B": 0.3, "C": 0.2}, 0.95)', expect: 'C' }] } },
          { do: 'The rolls stand in for random numbers. At the bottom add `probs = apply_temperature(scores, 1.0)` and `print("picks:", [sample(probs, r) for r in [0.5, 0.9, 0.97]])`, then run. Why is “Paris” not picked every time?', hint: 'At temperature 1.0 “Paris” covers 0 to 0.86, so a roll of 0.9 lands in the slice of the next token.', check: { type: 'output', includes: 'picks: [\'Paris\', \'a\', \'the\']' } },
        ],
        solution: 'import math\n\n# Made-up scores a model might give each candidate next token after\n# "The capital of France is". (A real model scores its whole vocabulary.)\nscores = {"Paris": 4.0, "a": 1.5, "the": 1.0, "beautiful": 0.5}\n\ndef apply_temperature(scores, temperature):\n    # Divide by temperature, then turn scores into probabilities that add up to 1.\n    exps = {tok: math.exp(s / temperature) for tok, s in scores.items()}\n    total = sum(exps.values())\n    return {tok: e / total for tok, e in exps.items()}\n\nfor t in [0.2, 1.0, 2.0]:\n    print("temperature", t)\n    for tok, p in apply_temperature(scores, t).items():\n        print(f"  {tok:<10} {p:.2f} " + "#" * round(p * 30))\n\ndef sample(probs, roll):\n    total = 0.0\n    for tok, p in probs.items():\n        total += p              # each token owns the next slice of 0..1\n        if roll < total:\n            return tok\n    return tok                  # rounding guard: fall back to the last token\n\nprobs = apply_temperature(scores, 1.0)\nprint("picks:", [sample(probs, r) for r in [0.5, 0.9, 0.97]])\n',
        takeaway: 'Temperature reshapes the odds and sampling makes a weighted pick: at low temperature the top token almost always wins, at higher temperature less likely tokens get through.',
      },
      challengeId: null,
    },
    {
      id: 'l1m2',
      title: 'Tokens and context windows',
      goal: 'Estimate token counts and predict when a prompt will not fit.',
      minutes: 14,
      skill: 'llms',
      visual: 'tokens',
      visualCaption:
        'Type or paste text. Notice that common words are one token while rare words and numbers split into pieces, then shrink the context window to see what gets cut off.',
      sections: [
        {
          h: 'What a token is',
          body:
            'Models do not read characters or whole words. They read **tokens**: frequent chunks of text from a fixed vocabulary. Common words are often one token (`the`, `model`), while rare words, names, and long numbers split into several (`tokenization` → `token` + `ization`).\n\nRule of thumb for English: **1 token ≈ 4 characters ≈ ¾ of a word**. Code, other languages, and numbers usually use more tokens per character.',
        },
        {
          h: 'The context window',
          body:
            'The **context window** is the maximum number of tokens a model can consider at once — the prompt **plus** the response it generates. If your instructions, documents, and chat history exceed it, something must be cut, summarized, or retrieved selectively.\n\n- Input tokens and output tokens both count toward the window.\n- Providers usually bill per token, so tokens also drive **cost**.\n- More tokens also means more **latency**.',
        },
        {
          h: 'Why this matters in real apps',
          body:
            'A support bot that pastes an entire 300-page manual into every prompt will be slow, expensive, and may overflow the window. Good GenAI engineers budget tokens: concise instructions, only the relevant documents (Level 7), and a reserved space for the answer.',
        },
      ],
      terms: [
        { term: 'Token', def: 'A chunk of text from the model’s vocabulary; the unit models read, write, and bill by.' },
        { term: 'Tokenizer', def: 'The component that converts text to token IDs and back.' },
        { term: 'Context window', def: 'The maximum number of tokens (input + output) a model can handle in one request.' },
        { term: 'Max output tokens', def: 'A request setting that caps how many tokens the model may generate.' },
      ],
      example: {
        title: 'Budgeting a request',
        lang: 'text',
        code:
          'Context window:          16,000 tokens\nSystem instructions:        400\nChat history:             2,100\nRetrieved documents:      9,000\nUser question:               60\nReserved for the answer:  1,500\n--------------------------------\nTotal:                   13,060  ✓ fits (2,940 spare)',
        note: 'Always reserve room for the answer. If the input alone fills the window, the model has no space to respond.',
      },
      check: [
        {
          id: 'l1m2-p1', type: 'mc',
          q: 'Roughly how many tokens is a 2,000-character English paragraph?',
          options: ['About 50', 'About 500', 'About 2,000', 'About 8,000'],
          answer: 1,
          explain: 'Using ≈4 characters per token, 2,000 ÷ 4 ≈ 500 tokens.',
          topic: 'l1m2',
        },
        {
          id: 'l1m2-p2', type: 'short',
          q: 'A model has an 8,000-token window. Your prompt is 7,900 tokens. What problem will you hit, and why?',
          keywords: [['answer', 'output', 'response', 'generate'], ['window', 'limit', 'space', 'room', 'fit', 'exceed']],
          min: 2,
          sample: 'The response will be cut off (or the request rejected) because input and output share the 8,000-token window, leaving only ~100 tokens for the answer.',
          explain: 'The key idea: the window covers input plus output, so a near-full prompt leaves almost no room to generate.',
          topic: 'l1m2',
        },
      ],
      drill: [
        {
          id: 'l1m2-d1', type: 'order',
          q: 'A request goes to a model with an 8,000-token window. Put what fills the window in the order it is used.',
          items: ['System instructions', 'Earlier chat history', 'Retrieved documents', 'The user’s new question', 'Space reserved for the answer'],
          explain: 'Everything you send comes first (instructions, history, documents, question), and the model then writes its answer into whatever room is left — which is why you reserve space for it.',
          topic: 'l1m2',
        },
        {
          id: 'l1m2-d2', type: 'mc',
          q: 'Which input will usually use the MOST tokens for the same number of characters?',
          options: ['Plain English prose', 'A long list of serial numbers like A7X-99Q2-KD4', 'A short greeting', 'Common words such as "the cat sat"'],
          answer: 1,
          explain: 'Rare strings and numbers are not in the vocabulary as whole pieces, so they split into many small tokens. Common English words are often one token each.',
          topic: 'l1m2',
        },
        {
          id: 'l1m2-d3', type: 'short',
          q: 'Your chatbot gets slower and more expensive the longer a conversation runs. Explain why, using the word "tokens".',
          keywords: [['token'], ['history', 'conversation', 'previous', 'earlier', 'every message', 'resent', 're-sent', 'send again', 'grows'], ['cost', 'expensive', 'price', 'slow', 'latency', 'time']],
          min: 2,
          sample: 'The whole chat history is re-sent as input tokens on every turn, so the token count grows each message — and more tokens means higher cost and latency.',
          explain: 'Models have no memory between calls, so apps resend the history; input tokens pile up turn after turn.',
          topic: 'l1m2',
        },
      ],
      diagram: {
        type: 'layers',
        title: 'What fills a context window',
        caption: 'Top to bottom is the order things go in. Tap a layer to see how much room it typically takes.',
        layers: [
          { label: 'System instructions', sub: 'rules and role', detail: 'The app’s standing instructions. Usually a few hundred tokens, sent with every request.', tone: 'human' },
          { label: 'Chat history', sub: 'grows every turn', detail: 'Earlier messages are re-sent each time because the model has no memory. This is the part that quietly grows.', tone: 'data' },
          { label: 'Retrieved documents', sub: 'often the biggest', detail: 'Passages pasted in so the model can answer from them (Level 7). Often thousands of tokens — choose them carefully.', tone: 'data' },
          { label: 'User question', sub: 'small but key', detail: 'Usually tens of tokens. Everything above exists to help answer this.', tone: 'input' },
          { label: 'Reserved answer', sub: 'must stay free', detail: 'The model writes its reply into the remaining space. If the input fills the window, the answer gets cut off.', tone: 'output' },
        ],
      },
      lab: {
        title: 'Build a token budget checker',
        lang: 'javascript',
        goal: 'Write the small calculator every GenAI app needs: will this request fit in the model’s window?',
        minutes: 8,
        code: '// A request is made of parts. Each part costs tokens (≈ 4 characters per token).\nconst parts = {\n  system: "You are a helpful support assistant. Answer briefly.",\n  history: "x".repeat(6000),      // pretend 6,000 characters of earlier chat\n  question: "How do I reset my password?",\n};\nconst windowSize = 2048;   // the model’s context window, in tokens\nconst maxOutput = 300;     // tokens we reserve for the answer\n\nfunction estimateTokens(text) {\n  return Math.ceil(text.length / 4);\n}\n\nlet inputTokens = 0;\nfor (const [name, text] of Object.entries(parts)) {\n  const t = estimateTokens(text);\n  inputTokens += t;\n  console.log(name.padEnd(9), t, "tokens");\n}\nconsole.log("input total:", inputTokens);\n\n// TODO (step 3): finish this function\nfunction fitsInWindow(input, output, size) {\n  return false;\n}\n',
        steps: [
          { do: 'Press **Run**. Which part of the request uses the most tokens?', hint: 'Look at the three lines printed before "input total". One number is far bigger than the others.', check: { type: 'run' } },
          { do: 'Predict: does this request fit in the window once 300 tokens are reserved for the answer?', hint: 'Add the input total to maxOutput and compare with windowSize.', check: { type: 'choice', options: ['Yes — 1,520 + 300 = 1,820, which leaves 228 tokens spare', 'No — the input alone is over 2,048 tokens', 'No — 1,520 + 300 is more than 2,048', 'It depends on the temperature setting'], answer: 0, explain: '1,520 input tokens + 300 reserved = 1,820, which fits in 2,048 with 228 to spare. But 1,500 of those tokens are chat history — a few more turns and it will overflow.' } },
          { do: 'Finish `fitsInWindow(input, output, size)` so it returns `true` when input + output is **at most** the window size.', hint: 'One line: compare the sum of the first two arguments with the third, using <=.', check: { type: 'tests', tests: [{ call: 'fitsInWindow(1520, 300, 2048)', expect: true }, { call: 'fitsInWindow(2000, 300, 2048)', expect: false }, { call: 'fitsInWindow(1748, 300, 2048)', expect: true }] } },
          { do: 'Add a last line that prints the verdict: `console.log("fits:", fitsInWindow(inputTokens, maxOutput, windowSize));` then run.', hint: 'Copy the line at the very bottom of the code and press Run.', check: { type: 'output', includes: 'fits: true' } },
        ],
        solution: '// A request is made of parts. Each part costs tokens (≈ 4 characters per token).\nconst parts = {\n  system: "You are a helpful support assistant. Answer briefly.",\n  history: "x".repeat(6000),\n  question: "How do I reset my password?",\n};\nconst windowSize = 2048;\nconst maxOutput = 300;\n\nfunction estimateTokens(text) {\n  return Math.ceil(text.length / 4);\n}\n\nlet inputTokens = 0;\nfor (const [name, text] of Object.entries(parts)) {\n  const t = estimateTokens(text);\n  inputTokens += t;\n  console.log(name.padEnd(9), t, "tokens");\n}\nconsole.log("input total:", inputTokens);\n\nfunction fitsInWindow(input, output, size) {\n  return input + output <= size;\n}\nconsole.log("fits:", fitsInWindow(inputTokens, maxOutput, windowSize));\n',
        takeaway: 'Budget tokens before you send: input + reserved output must fit the window, and chat history is the part that silently grows.',
      },
      challengeId: 'c-l1-1',
    },
    {
      id: 'l1m3',
      title: 'Training versus inference',
      goal: 'Describe what changes in a model during training and what happens when you call it.',
      minutes: 12,
      skill: 'foundations',
      visual: 'trainInfer',
      visualCaption:
        'Toggle between Training and Inference. Watch which arrows light up: in training the error flows backward and weights change; in inference data only flows forward.',
      sections: [
        {
          h: 'Training: learning the weights',
          body:
            'During **training**, the model sees huge amounts of example text. For each example it predicts the next token, compares the prediction with the real next token, and nudges its internal numbers — **weights** or **parameters** — to be a little less wrong next time.\n\nTraining is slow and expensive: many GPUs for weeks. It happens **before** you ever use the model.',
        },
        {
          h: 'Inference: using the weights',
          body:
            '**Inference** is what happens when you send a prompt. The weights are **frozen**; the model just runs the generation loop. Nothing it reads in your prompt permanently changes the model.\n\nThat is why a model does not "remember" yesterday’s conversation unless your application sends that history again in the prompt.',
        },
        {
          h: 'Pre-training, fine-tuning, and the knowledge cutoff',
          body:
            '- **Pre-training** builds general language ability from broad text.\n- **Fine-tuning** continues training on smaller, targeted data (e.g. following instructions, a company’s style).\n- The **knowledge cutoff** is the date the training data ends. Facts after it are unknown to the model unless you provide them in the prompt.',
        },
      ],
      terms: [
        { term: 'Weights / parameters', def: 'The learned numbers inside a model that determine its outputs.' },
        { term: 'Training', def: 'Adjusting weights to reduce prediction error on example data.' },
        { term: 'Inference', def: 'Running a trained model with frozen weights to produce outputs.' },
        { term: 'Fine-tuning', def: 'Additional training of a pre-trained model on specialized data.' },
        { term: 'Knowledge cutoff', def: 'The date after which the model’s training data has no information.' },
      ],
      example: null,
      check: [
        {
          id: 'l1m3-p1', type: 'mc',
          q: 'You tell a chatbot your name, close the app, and next week it does not know your name. Why?',
          options: [
            'The model forgot because its weights decayed',
            'Inference does not update weights, and the app did not resend the earlier conversation',
            'The model was retrained overnight',
            'Your name used too many tokens',
          ],
          answer: 1,
          explain: 'Prompts do not change weights. Memory across sessions only exists if the application stores it and sends it back as context.',
          topic: 'l1m3',
        },
        {
          id: 'l1m3-p2', type: 'mc',
          q: 'Which activity is the most compute-intensive, usually done once by the model provider?',
          options: ['Pre-training', 'A single inference call', 'Writing a prompt template', 'Counting tokens'],
          answer: 0,
          explain: 'Pre-training processes enormous datasets across many accelerators for weeks; inference calls are comparatively cheap.',
          topic: 'l1m3',
        },
      ],
      drill: [
        { id: 'l1m3-d1', type: 'order', q: 'Put one training step of a language model in order.', items: ['Show the model a piece of example text', 'Predict the next token', 'Compare the prediction with the real next token', 'Nudge the weights to shrink the error'], explain: 'Training repeats predict → compare → nudge billions of times. The comparison produces an error, and the weights move a little in the direction that makes that error smaller.', topic: 'l1m3' },
        { id: 'l1m3-d2', type: 'mc', q: 'A company wants its assistant to always write in its brand voice. Which approach changes the model’s weights?', options: ['Fine-tuning on examples written in the brand voice', 'Lowering the temperature', 'Adding style instructions to every prompt', 'Using a model with a bigger context window'], answer: 0, explain: 'Only training changes weights, and fine-tuning is training on targeted data. Style instructions in the prompt can also work, but they steer the frozen model at inference time instead of changing it.', topic: 'l1m3' },
        { id: 'l1m3-d3', type: 'short', q: 'A model’s training data ends in January. In March you ask it about a product released in February. Why can’t it answer reliably, and how can your app help?', keywords: [['cutoff', 'cut-off', 'training data', 'trained', 'not in', 'never saw', 'did not see', 'didn’t see', 'too new', 'newer', 'after'], ['prompt', 'provide', 'give', 'retriev', 'search', 'context', 'paste', 'include', 'send', 'document', 'supply']], min: 2, sample: 'The product came out after the knowledge cutoff, so it was never in the training data; the app can retrieve current information and include it in the prompt.', explain: 'The model only knows what was in its training data up to the cutoff. Supplying up-to-date facts in the prompt (for example through retrieval) is how apps fill that gap without retraining.', topic: 'l1m3' },
      ],
      diagram: { type: 'flow', title: 'A model’s life: where the weights change', caption: 'Weights change only in the first stages. Press Play, or tap a stage to see what happens there.', steps: [{ label: 'Collect text', sub: 'ends at the cutoff', detail: 'Huge amounts of text are gathered up to a certain date: the knowledge cutoff. Anything that happened later is simply not in the data.', tone: 'data' }, { label: 'Pre-train', sub: 'weights change a lot', detail: 'For each example the model predicts the next token, measures its error and nudges its weights. This takes weeks of compute on many GPUs.', tone: 'process' }, { label: 'Fine-tune', sub: 'weights change a little', detail: 'More training on smaller, targeted data, such as following instructions or a company’s style, turns a general model into a useful assistant.', tone: 'process' }, { label: 'Freeze and deploy', sub: 'weights locked', detail: 'Training stops and the weights are fixed. The same frozen model now serves every user.', tone: 'model' }, { label: 'Inference', sub: 'weights only read', detail: 'Each prompt runs the generation loop on the frozen weights. Nothing in a prompt changes them; new knowledge needs another training run or must be put in the prompt.', tone: 'output' }], arrows: ['learn from examples', 'specialise', 'stop learning', 'answer prompts'] },
      lab: {
        title: 'Train a one-weight model',
        lang: 'javascript',
        goal: 'Watch a training loop nudge a weight until its predictions are right, then use the frozen weight for inference and fine-tune it on new data.',
        minutes: 10,
        code: '// Training data: [input, right answer]. The hidden rule is y = 3 * x.\nconst examples = [[1, 3], [2, 6], [3, 9], [4, 12]];\nlet w = 0.5;                 // the model\'s only weight: a bad first guess\nconst learningRate = 0.02;\n\n// TRAINING: predict, measure the error, nudge w to be a little less wrong.\nfunction train(data, epochs) {\n  for (let epoch = 1; epoch <= epochs; epoch++) {\n    let totalError = 0;\n    for (const [x, y] of data) {\n      const error = w * x - y;            // how wrong the prediction was\n      w = w - learningRate * error * x;   // the nudge\n      totalError += Math.abs(error);\n    }\n    console.log("epoch", epoch, "w =", w.toFixed(3), "error =", totalError.toFixed(2));\n  }\n}\ntrain(examples, 5);\n\n// INFERENCE: the weight is frozen; predict only reads it.\n// TODO (step 3): return the prediction for x using the weight w.\nfunction predict(x) {\n  return 0;\n}\nconsole.log("prediction for 10:", predict(10).toFixed(1));\n',
        steps: [
          { do: 'Press **Run**. Follow `w` from epoch to epoch: which way does it move, and what happens to the error?', hint: 'Compare the first and last epoch lines. Every nudge makes the weight a little less wrong.', check: { type: 'run' } },
          { do: 'Five epochs is not enough. Train for **20** epochs instead and run again. Which value does `w` settle on?', hint: 'Change the 5 in `train(examples, 5)`. The examples follow the rule y = 3 × x.', check: { type: 'output', includes: 'epoch 20 w = 3.000' } },
          { do: 'Finish `predict(x)` so inference uses the trained weight: the prediction is the weight times the input.', hint: 'One line that multiplies `w` by `x`. Do not change `w` inside predict: inference only reads it.', check: { type: 'tests', tests: [{ call: 'Math.round(predict(10) / w)', expect: 10 }, { call: 'Math.round(predict(4) / w)', expect: 4 }, { call: 'predict(0)', expect: 0 }] } },
          { do: 'Predict: you call `predict` a million times on new inputs. What happens to `w`?', hint: 'Look for every line that assigns a new value to w. Is any of them inside predict?', check: { type: 'choice', options: ['Nothing — only the training loop changes w; inference just reads it', 'It keeps improving with every call', 'It slowly drifts back to 0.5', 'It resets after each call'], answer: 0, explain: 'Only train() assigns to w; predict() just multiplies. That is why a deployed model does not learn from your chats. To change it, you have to train again.' } },
          { do: 'Fine-tuning is just more training on new data. The rule has changed to y = 4 × x: at the end add `train([[1, 4], [2, 8], [3, 12], [4, 16]], 15);` and `console.log("after fine-tuning:", predict(10).toFixed(1));` then run.', hint: 'Fine-tuning starts from the already-trained weight (3), so it only has a little way to move.', check: { type: 'output', includes: 'after fine-tuning: 40.0' } },
        ],
        solution: '// Training data: [input, right answer]. The hidden rule is y = 3 * x.\nconst examples = [[1, 3], [2, 6], [3, 9], [4, 12]];\nlet w = 0.5;                 // the model\'s only weight: a bad first guess\nconst learningRate = 0.02;\n\n// TRAINING: predict, measure the error, nudge w to be a little less wrong.\nfunction train(data, epochs) {\n  for (let epoch = 1; epoch <= epochs; epoch++) {\n    let totalError = 0;\n    for (const [x, y] of data) {\n      const error = w * x - y;            // how wrong the prediction was\n      w = w - learningRate * error * x;   // the nudge\n      totalError += Math.abs(error);\n    }\n    console.log("epoch", epoch, "w =", w.toFixed(3), "error =", totalError.toFixed(2));\n  }\n}\ntrain(examples, 20);\n\n// INFERENCE: the weight is frozen; predict only reads it.\nfunction predict(x) {\n  return w * x;\n}\nconsole.log("prediction for 10:", predict(10).toFixed(1));\n\n// FINE-TUNING: more training on new data, starting from the trained weight.\ntrain([[1, 4], [2, 8], [3, 12], [4, 16]], 20);\nconsole.log("after fine-tuning:", predict(10).toFixed(1));\n',
        takeaway: 'Training changes weights by nudging them to reduce error; inference only reads the frozen weights — to change what a model knows, you train again.',
      },
      challengeId: null,
    },
    {
      id: 'l1m4',
      title: 'The GenAI landscape and careers',
      goal: 'Name the main model families, their key limitation, and the role that builds GenAI apps.',
      minutes: 10,
      skill: 'career',
      visual: null,
      visualCaption: '',
      sections: [
        {
          h: 'Model families you will meet',
          body:
            '- **LLMs** — text and code generation, reasoning over documents, tool use.\n- **Diffusion models** — images and video, generated by gradually removing noise.\n- **Speech models** — speech-to-text and text-to-speech.\n- **Embedding models** — turn text into vectors for search (Level 7).\n- **Multimodal models** — accept several input types, e.g. text plus images.',
        },
        {
          h: 'The limitation you must design around',
          body:
            'Generative models optimize for **plausible** output, not **verified truth**. When they produce confident but false statements, it is called a **hallucination**.\n\nGood GenAI applications reduce this with grounding (giving the model trusted sources), structured outputs, evaluation, and human review for high-stakes decisions. You will build all of these in Levels 6–9.',
        },
        {
          h: 'Where you fit',
          body:
            'An **AI engineer / GenAI engineer** builds products on top of models: prompts, retrieval pipelines, tool integrations, evaluations, and deployment. This differs from an **ML research scientist**, who designs and trains new models.\n\nEmployers look for evidence: working projects, clear write-ups, and evaluation results. That is exactly what the Launch Summit capstone produces.',
        },
      ],
      terms: [
        { term: 'Hallucination', def: 'A fluent, confident model output that is false or unsupported by sources.' },
        { term: 'Diffusion model', def: 'A generative model that creates images by iteratively removing noise.' },
        { term: 'Multimodal', def: 'Able to process more than one type of input, such as text and images.' },
        { term: 'AI engineer', def: 'A developer who builds applications on top of AI models.' },
      ],
      example: null,
      check: [
        {
          id: 'l1m4-p1', type: 'mc',
          q: 'A model confidently cites a research paper that does not exist. What is this called?',
          options: ['Overfitting', 'Hallucination', 'Tokenization error', 'Rate limiting'],
          answer: 1,
          explain: 'A fabricated but fluent claim is a hallucination. It comes from optimizing for plausible text rather than verified facts.',
          topic: 'l1m4',
        },
        {
          id: 'l1m4-p2', type: 'mc',
          q: 'Which task is most typical of a GenAI/AI engineer rather than a research scientist?',
          options: [
            'Inventing a new attention mechanism',
            'Building a retrieval pipeline and evaluation suite for a support assistant',
            'Pre-training a model from scratch on a new architecture',
            'Proving theoretical bounds on generalization',
          ],
          answer: 1,
          explain: 'AI engineers integrate models into products: retrieval, prompts, tools, evaluation, deployment.',
          topic: 'l1m4',
        },
      ],
      drill: [
        { id: 'l1m4-d1', type: 'mc', q: 'A shop wants customers to upload a photo of a broken part and ask “what is this, and how do I replace it?”. Which model family fits best?', options: ['A diffusion model', 'A multimodal model that accepts images and text', 'A text-only LLM', 'A speech model'], answer: 1, explain: 'The input mixes a photo and a written question, so the model must accept both. Diffusion models generate images rather than explain them, and a text-only LLM cannot see the photo.', topic: 'l1m4' },
        { id: 'l1m4-d2', type: 'mc', q: 'Which evidence best shows an employer that you can work as an AI engineer?', options: ['A list of every model family you can name', 'A screenshot of an impressive chat', 'A certificate for watching a video course', 'A working project with a short write-up and evaluation results'], answer: 3, explain: 'Employers hire AI engineers to ship reliable products. A working project, a clear write-up and numbers showing how well it works prove exactly that, which is what the capstone produces.', topic: 'l1m4' },
        { id: 'l1m4-d3', type: 'short', q: 'Why does a language model sometimes state false facts so confidently?', keywords: [['plausib', 'likely', 'probab', 'predict', 'pattern', 'sounds right', 'sound right', 'fluent', 'next token'], ['verif', 'truth', 'true', 'fact', 'check', 'know', 'source', 'database', 'look up', 'lookup']], min: 2, sample: 'It is trained to produce plausible, likely next tokens rather than to verify facts, so a fluent sentence can be false with nothing checking its truth.', explain: 'The model optimises for text that sounds likely, not for verified truth, and it sounds just as fluent when a claim is wrong. That is why apps add grounding and checks.', topic: 'l1m4' },
      ],
      diagram: { type: 'layers', title: 'The GenAI stack and who builds it', caption: 'Top is closest to the user. Tap a layer to see what lives there and which role works on it.', layers: [{ label: 'Product and users', sub: 'what people touch', detail: 'The chat window, feature or API that customers use. Product managers and designers decide which problem it should solve.', tone: 'human' }, { label: 'Checks and evaluation', sub: 'catch hallucinations', detail: 'Tests, source checks and human review that catch plausible-but-false answers before users rely on them. Built by AI engineers.', tone: 'risk' }, { label: 'App logic', sub: 'prompts, retrieval, tools', detail: 'Prompt templates, retrieval pipelines and tool calls that turn a raw model into a product. This is the AI engineer’s main workshop.', tone: 'process' }, { label: 'Foundation models', sub: 'LLMs, diffusion, speech, embeddings', detail: 'Ready-trained model families, usually called through an API. Pick the family that fits the job: text, images, audio or search.', tone: 'model' }, { label: 'Research and training', sub: 'data, GPUs, new architectures', detail: 'ML research scientists design new architectures and pre-train models on huge datasets. Only a few organisations work at this layer.', tone: 'data' }] },
      lab: {
        title: 'Catch a hallucinated citation',
        lang: 'python',
        goal: 'Build the kind of check AI engineers add to apps: flag answers that cite a source your company does not have.',
        minutes: 8,
        code: '# A pretend model: every reply sounds confident, but one cites a source\n# that does not exist. (Canned replies, so the output is the same every run.)\ndef fake_model(question):\n    replies = {\n        "refund window?": ("Refunds are allowed within 30 days.", "policy-2"),\n        "warranty length?": ("Every laptop has a 5-year warranty.", "policy-9"),\n        "support hours?": ("Support is open 9:00-17:00 on weekdays.", "policy-4"),\n    }\n    return replies[question]\n\n# The documents your company really has: the trusted sources.\nsources = {\n    "policy-2": "Customers may request a refund within 30 days of delivery.",\n    "policy-4": "Our support team is available 9:00-17:00, Monday to Friday.",\n}\n\n# TODO (step 2): return True only if source_id is one of the trusted sources.\ndef is_supported(source_id, sources):\n    return True\n\nfor q in ["refund window?", "warranty length?", "support hours?"]:\n    answer, source_id = fake_model(q)\n    label = "OK" if is_supported(source_id, sources) else "NEEDS REVIEW"\n    print(f"{q:<17} {answer} [{source_id}] -> {label}")\n',
        steps: [
          { do: 'Press **Run**. Every answer sounds equally sure of itself and is marked OK. Which one cites a source your company does not actually have?', hint: 'Compare each [source id] in the output with the keys of the `sources` dict.', check: { type: 'run' } },
          { do: 'Finish `is_supported(source_id, sources)` so it returns `True` only when `source_id` is one of the trusted sources.', hint: 'A dict can tell you whether it has a key: `key in some_dict` gives True or False.', check: { type: 'tests', tests: [{ call: 'is_supported("policy-2", {"policy-2": "Refunds within 30 days."})', expect: true }, { call: 'is_supported("policy-9", {"policy-2": "Refunds within 30 days."})', expect: false }, { call: 'is_supported("policy-4", {})', expect: false }] } },
          { do: 'Run again. The invented citation should now be flagged for review instead of reaching a customer.', hint: 'If every line still says OK, check that is_supported looks the id up in the `sources` argument instead of returning a fixed value.', check: { type: 'output', includes: '[policy-9] -> NEEDS REVIEW' } },
          { do: 'Suppose someone adds a real `policy-9` that says laptops have a **2-year** warranty. Your check would now mark the 5-year answer OK. What does that tell you?', hint: 'Your check looks at the citation only. Does it ever read the answer itself?', check: { type: 'choice', options: ['The model is now correct', 'You should delete policy-9 again', 'A citation that exists is not proof: the claim must also match the source text', 'Raising the temperature would fix it'], answer: 2, explain: 'Checking that a source exists catches invented citations, but not misquoted ones. Real evaluation also compares the claim with the source text, one of the checks you will build later in the course.' } },
        ],
        solution: '# A pretend model: every reply sounds confident, but one cites a source\n# that does not exist. (Canned replies, so the output is the same every run.)\ndef fake_model(question):\n    replies = {\n        "refund window?": ("Refunds are allowed within 30 days.", "policy-2"),\n        "warranty length?": ("Every laptop has a 5-year warranty.", "policy-9"),\n        "support hours?": ("Support is open 9:00-17:00 on weekdays.", "policy-4"),\n    }\n    return replies[question]\n\n# The documents your company really has: the trusted sources.\nsources = {\n    "policy-2": "Customers may request a refund within 30 days of delivery.",\n    "policy-4": "Our support team is available 9:00-17:00, Monday to Friday.",\n}\n\ndef is_supported(source_id, sources):\n    return source_id in sources\n\nfor q in ["refund window?", "warranty length?", "support hours?"]:\n    answer, source_id = fake_model(q)\n    label = "OK" if is_supported(source_id, sources) else "NEEDS REVIEW"\n    print(f"{q:<17} {answer} [{source_id}] -> {label}")\n',
        takeaway: 'Models optimise for plausible text, so apps must check answers against trusted sources — and building those checks is core AI-engineer work.',
      },
      challengeId: null,
    },
  ],
  challenges: [
    {
      id: 'c-l1-1', levelId: 'l1', missionId: 'l1m2', kind: 'code', lang: 'javascript',
      title: 'Token budget calculator', skill: 'llms',
      prompt:
        'Write two functions.\n\n1. `estimateTokens(text)` returns an estimate using **1 token per 4 characters**, rounded **up**. An empty string is 0 tokens.\n2. `fitsInWindow(promptText, maxOutputTokens, windowSize)` returns `true` if the estimated prompt tokens **plus** `maxOutputTokens` is **less than or equal to** `windowSize`.',
      starter:
        'function estimateTokens(text) {\n  // 1 token ≈ 4 characters, round up\n}\n\nfunction fitsInWindow(promptText, maxOutputTokens, windowSize) {\n  // input + output must fit in the window\n}\n\nconsole.log(estimateTokens("Hello, world!")); // try it\n',
      solution:
        'function estimateTokens(text) {\n  return Math.ceil(text.length / 4);\n}\n\nfunction fitsInWindow(promptText, maxOutputTokens, windowSize) {\n  return estimateTokens(promptText) + maxOutputTokens <= windowSize;\n}',
      hints: [
        '`text.length` gives the number of characters. Which Math function rounds up?',
        'estimateTokens is `Math.ceil(text.length / 4)`. fitsInWindow compares a sum with `<=`.',
      ],
      tests: [
        { call: 'estimateTokens("")', expect: 0 },
        { call: 'estimateTokens("abcd")', expect: 1 },
        { call: 'estimateTokens("abcde")', expect: 2 },
        { call: 'estimateTokens("x".repeat(2000))', expect: 500 },
        { call: 'fitsInWindow("x".repeat(400), 100, 200)', expect: true },
        { call: 'fitsInWindow("x".repeat(404), 100, 200)', expect: false },
      ],
    },
  ],
  test: {
    title: 'Spark Plains Checkpoint',
    intro: 'Eight questions on next-token prediction, tokens, training vs inference, and the GenAI landscape.',
    questions: [
      {
        id: 'l1t-q1', type: 'mc',
        q: 'Which description best matches how an LLM writes a paragraph?',
        options: [
          'It plans the whole paragraph, then prints it at once',
          'It repeatedly predicts a probability distribution over next tokens and samples one',
          'It retrieves a stored paragraph that matches the prompt',
          'It translates the prompt into a database query',
        ],
        answer: 1,
        explain: 'Generation is an autoregressive loop: predict the next-token distribution, sample, append, repeat.',
        topic: 'l1m1',
      },
      {
        id: 'l1t-q2', type: 'mc',
        q: 'You raise temperature from 0.2 to 1.2 on a brainstorming prompt. What should you expect?',
        options: [
          'Identical outputs, but faster',
          'More varied outputs, with a higher chance of off-topic or odd tokens',
          'Shorter outputs only',
          'The model gains access to newer knowledge',
        ],
        answer: 1,
        explain: 'Higher temperature flattens the distribution, so less likely tokens are sampled more often — more variety, less predictability.',
        topic: 'l1m1',
      },
      {
        id: 'l1t-q3', type: 'mc',
        q: 'A 12,000-character English document is roughly how many tokens?',
        options: ['300', '3,000', '12,000', '48,000'],
        answer: 1,
        explain: '12,000 characters ÷ ~4 characters per token ≈ 3,000 tokens.',
        topic: 'l1m2',
      },
      {
        id: 'l1t-q4', type: 'mc',
        q: 'Which change would most directly reduce the cost of each request in a chat app?',
        options: [
          'Sending only relevant documents instead of the whole knowledge base',
          'Raising the temperature',
          'Using a longer system prompt',
          'Increasing max output tokens',
        ],
        answer: 0,
        explain: 'Cost scales with tokens. Fewer input tokens (only the relevant documents) lowers cost and latency.',
        topic: 'l1m2',
      },
      {
        id: 'l1t-q5', type: 'mc',
        q: 'During inference, what happens to the model’s weights?',
        options: [
          'They are updated after every user message',
          'They stay frozen; only the prompt and generated tokens change',
          'They are reset to random values',
          'They are copied into the context window',
        ],
        answer: 1,
        explain: 'Inference runs a fixed model. Weights only change during training or fine-tuning.',
        topic: 'l1m3',
      },
      {
        id: 'l1t-q6', type: 'mc',
        q: 'A user asks about an event that happened after the model’s knowledge cutoff. What is the most reliable fix?',
        options: [
          'Lower the temperature to 0',
          'Ask the model to "think harder"',
          'Provide up-to-date information in the prompt (e.g. via retrieval)',
          'Increase the context window',
        ],
        answer: 2,
        explain: 'The model cannot know post-cutoff facts. Supplying trusted, current sources in the prompt is how apps handle this.',
        topic: 'l1m3',
      },
      {
        id: 'l1t-q7', type: 'short',
        q: 'Explain the difference between training and inference in one or two sentences.',
        keywords: [['weight', 'parameter'], ['learn', 'adjust', 'update', 'change'], ['frozen', 'fixed', 'use', 'run', 'prompt', 'generate', 'predict']],
        min: 2,
        sample: 'Training adjusts the model’s weights to reduce prediction error on example data; inference runs the trained model with frozen weights to generate outputs for a prompt.',
        explain: 'A complete answer mentions that training changes/learns weights, while inference uses the fixed weights to generate.',
        topic: 'l1m3',
      },
      {
        id: 'l1t-q8', type: 'short',
        q: 'What is a hallucination, and name one way an application can reduce it?',
        keywords: [['false', 'incorrect', 'made up', 'fabricat', 'wrong', 'unsupported', 'not true'], ['source', 'ground', 'retriev', 'evaluat', 'review', 'verif', 'check', 'cite', 'context']],
        min: 2,
        sample: 'A hallucination is a confident but false or unsupported output. Grounding the model in retrieved trusted sources (and checking answers against them) reduces it.',
        explain: 'Define it as plausible-but-false output, then name a mitigation such as grounding/retrieval, evaluation, citations, or human review.',
        topic: 'l1m4',
      },
    ],
  },
  boss: null,
  review: [
    { missionId: 'l1m5', tip: 'Replay the sorting game until you can place every app in its AI family on the first try.' },
    { missionId: 'l1m6', tip: 'Step through the agent loop visual and name the tool used in each "Act" step.' },
    { missionId: 'l1m1', tip: 'Replay the prompt-flow visual at temperatures 0, 0.7 and 1.5 and describe what changes.' },
    { missionId: 'l1m2', tip: 'Re-read the token budget example and redo the token budget challenge.' },
    { missionId: 'l1m3', tip: 'Toggle the training/inference visual and say aloud which arrows exist in each mode.' },
    { missionId: 'l1m4', tip: 'List the five model families and one realistic use for each.' },
  ],
};
