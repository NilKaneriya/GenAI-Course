// Level 2 — Python for AI (Python Grove)
export default {
  id: 'l2',
  num: 2,
  title: 'Python for AI',
  region: 'Python Grove',
  tagline: 'The slice of Python that AI engineers reach for every single day.',
  overview:
    'Almost every GenAI library, tutorial, and job posting assumes Python. This level covers the parts you will actually use: core data types, functions and error handling, packages and virtual environments, JSON and tabular data, and calling web APIs safely with keys kept out of your code.',
  objectives: [
    'Use lists, dicts, comprehensions, and f-strings to clean data and build prompts',
    'Write functions that handle errors deliberately and set up an isolated project environment with pip',
    'Load JSON and JSON Lines files and inspect data with NumPy arrays and pandas DataFrames',
    'Call a web API with requests, check the response, and keep API keys out of source code',
  ],
  skills: ['python', 'apis'],
  missions: [
    {
      id: 'l2m1',
      title: 'Core Python for AI work',
      goal: 'Clean a list of texts and turn it into a prompt using lists, dicts, comprehensions, and f-strings.',
      minutes: 15,
      skill: 'python',
      visual: null,
      visualCaption: '',
      sections: [
        {
          h: 'The values you handle all day',
          body:
            'Python values have types, and you rarely need to declare them:\n\n- `str` — text: prompts, model responses, documents.\n- `int` and `float` — counts and scores, such as `3` and `0.92`.\n- `bool` — `True` or `False`.\n- `None` — "no value", often returned when something is missing.\n- `list` — an ordered collection: `["cat", "dog"]`.\n- `dict` — key-value pairs: `{"role": "user", "content": "Hi"}`.\n\nChat messages, API payloads, and model settings are almost always lists of dicts, so these two types matter most.',
        },
        {
          h: 'Indexing, slicing, and safe lookups',
          body:
            'Lists start at index 0, and negative indexes count from the end: `items[-1]` is the last item. A **slice** `items[a:b]` returns a new list from index `a` up to, but not including, `b`. So `history[-3:]` keeps the last three chat messages.\n\nFor dicts, `d["key"]` raises a **KeyError** if the key is missing. When a key is optional, use `d.get("key", default)`, which returns the default instead of crashing. Keys are case-sensitive: `"Label"` and `"label"` are different keys.',
        },
        {
          h: 'Comprehensions and f-strings',
          body:
            'A **list comprehension** builds a new list in one readable line:\n\n```python\nclean = [t.strip().lower() for t in texts if t.strip()]\n```\n\nRead it as "for each `t` in `texts`, keep it if it is not blank, and store its cleaned form." Dict comprehensions work the same way: `{w: len(w) for w in words}`.\n\nAn **f-string** inserts values into text: `f"Score: {score:.2f}"` shows a float with two decimals. Most prompt templates in real apps are just f-strings filled with data.',
        },
      ],
      terms: [
        { term: 'List', def: 'An ordered, changeable collection of values, indexed from 0.' },
        { term: 'Dictionary (dict)', def: 'A collection of key-value pairs; looking up a missing key with square brackets raises KeyError.' },
        { term: 'Slice', def: 'A sub-list taken with [start:stop], where the stop index is excluded.' },
        { term: 'List comprehension', def: 'A compact expression that builds a list by transforming and optionally filtering another collection.' },
        { term: 'f-string', def: 'A string prefixed with f in which expressions inside braces are evaluated and inserted.' },
      ],
      example: {
        title: 'From messy reviews to a prompt',
        lang: 'python',
        code:
          'reviews = ["Great battery life", "   ", "Screen cracked within a week", ""]\nclean = [r.strip() for r in reviews if r.strip()]\n\nlines = [f"{i}. {r}" for i, r in enumerate(clean, start=1)]\nprompt = "Label each review as positive or negative:\\n" + "\\n".join(lines)\nprint(prompt)\n# Label each review as positive or negative:\n# 1. Great battery life\n# 2. Screen cracked within a week',
        note: 'Blank entries are filtered out before they waste tokens, and `enumerate` numbers the items. The same three lines work for four reviews or four thousand.',
      },
      check: [
        {
          id: 'l2m1-p1', type: 'mc',
          q: 'Your settings dict may or may not contain the key "max_tokens". Which expression reads it with a fallback of 256 and never crashes?',
          options: [
            'settings["max_tokens"]',
            'settings.max_tokens or 256',
            'settings["max_tokens", 256]',
            'settings.get("max_tokens", 256)',
          ],
          answer: 3,
          explain: '`.get(key, default)` returns the default when the key is missing. Square brackets raise KeyError for a missing key, and dicts do not support attribute access like `settings.max_tokens`.',
          topic: 'l2m1',
        },
        {
          id: 'l2m1-p2', type: 'mc',
          q: 'What does [w.lower() for w in ["Cat", "DOG", "bird"] if len(w) == 3] evaluate to?',
          options: ['[\'cat\', \'dog\']', '[\'Cat\', \'DOG\']', '[\'cat\', \'dog\', \'bird\']', '[\'bird\']'],
          answer: 0,
          explain: 'The `if` filter keeps only the 3-letter words ("Cat" and "DOG"), and the expression before `for` lowercases each kept word. "bird" has 4 letters, so it is dropped.',
          topic: 'l2m1',
        },
        {
          id: 'l2m1-p3', type: 'mc',
          q: 'With score = 0.8765, what does print(f"Score: {score:.2f}") show?',
          options: ['Score: 0.87', 'Score: 0.88', 'Score: {score:.2f}', 'Score: 0.8765'],
          answer: 1,
          explain: '`:.2f` formats the float with two decimals, rounding 0.8765 to 0.88. Without the `f` prefix, the braces would be printed literally.',
          topic: 'l2m1',
        },
      ],
      drill: [
        { id: 'l2m1-d1', type: 'mc', q: 'messages is a list of chat-message dicts, oldest first, such as [{"role": "user", "content": "Hi"}, …]. Which expression gets the text of the newest message?', options: ['messages[-1]["content"]', 'messages["content"][-1]', 'messages[-1].content', 'messages.content[-1]'], answer: 0, explain: 'Work from the outside in: messages[-1] is the last dict in the list, then ["content"] reads its key. A list cannot be indexed with a string, and dict keys are not attributes, so the other versions fail.', topic: 'l2m1' },
        { id: 'l2m1-d2', type: 'order', q: 'You turn raw survey answers into a numbered prompt. Put the steps in order.', items: ['Strip spaces from each answer', 'Drop the answers that are now empty', 'Turn each answer into a numbered line like "1. text"', 'Join the lines into one prompt string'], explain: 'Strip first, so answers made only of spaces become empty and get dropped. Number after filtering so the numbers have no gaps, and join last to get a single string.', topic: 'l2m1' },
        { id: 'l2m1-d3', type: 'short', q: 'In plain words, what does [t.lower() for t in tags if t] produce?', keywords: [['lower', 'small letter', 'small-letter'], ['empty', 'blank', 'skip', 'drop', 'remove', 'filter', 'ignor', 'non-empty', 'not empty', 'truthy', 'only'], ['list', 'new']], min: 2, sample: 'A new list with every tag in lowercase, skipping any empty tags.', explain: 'Read it as: for each t in tags, keep it if it is not empty (an empty string counts as False), and store t.lower(). The result is a new list; tags itself is unchanged.', topic: 'l2m1' },
      ],
      diagram: { type: 'flow', title: 'From messy list to prompt', caption: 'Press Play to follow the reviews through the pipeline. Each arrow is about one line of Python.', steps: [{ label: 'Raw texts', sub: 'a list of str', detail: 'Data from users or files arrives messy: stray spaces, blank entries, odd capitals. Sending it as it is wastes tokens.', tone: 'input' }, { label: 'Clean each item', sub: 'strip() and lower()', detail: 'String methods return a cleaned copy; the original string never changes. "  Great  ".strip() gives "Great".', tone: 'process' }, { label: 'Drop blanks', sub: 'if t.strip()', detail: 'An empty string counts as False, so the condition in a comprehension keeps only items with real text.', tone: 'process' }, { label: 'Number and format', sub: 'enumerate + f-string', detail: 'enumerate(items, start=1) pairs each item with a number, and an f-string such as f"{i}. {t}" turns each pair into a line.', tone: 'process' }, { label: 'One prompt string', sub: 'join with newlines', detail: '"\\n".join(lines) glues the lines into one string under the instruction, ready to send to a model.', tone: 'output' }], arrows: ['for each item', 'filter', 'enumerate', 'join'] },
      lab: {
        title: 'Clean reviews into a prompt',
        lang: 'python',
        goal: 'Use a list comprehension, enumerate, f-strings and a slice to turn messy reviews into a tidy, numbered prompt.',
        minutes: 10,
        code: '# Reviews scraped from a shop page: stray spaces and blank entries included.\nreviews = ["  Great battery life ", "", "Screen cracked within a week",\n           "   ", "Fast delivery, works fine  ", "Too loud at night"]\n\n# Step 2: replace `reviews` below with a list comprehension that\n# strips every review and drops the blank ones.\nclean = reviews\nprint(len(reviews), "raw ->", len(clean), "clean")\n\n# Step 3: finish build_prompt. For ["Good", "Bad"] it should return:\n# Label each review as positive or negative:\n# 1. Good\n# 2. Bad\ndef build_prompt(items, task="Label each review as positive or negative:"):\n    lines = []\n    # loop with enumerate(items, start=1) and add one f-string per item\n    return task\n\nprint(build_prompt(clean))\n',
        steps: [
          { do: 'Press **Run**. The first line says nothing was cleaned yet, and the prompt is only the instruction. Which entries in `reviews` would waste tokens?', hint: 'Two entries hold nothing or only spaces, and several have stray spaces at the ends.', check: { type: 'run' } },
          { do: 'Replace `clean = reviews` with a list comprehension that strips every review and drops the blank ones. Run: the first line should read `6 raw -> 4 clean`.', hint: 'Use the pattern [expression for item in list if condition]. Call strip() in both the expression and the condition: an empty string counts as False.', check: { type: 'output', includes: '6 raw -> 4 clean' } },
          { do: 'Finish `build_prompt(items, task)`: return the task, then one numbered line per item (`1. ...`, `2. ...`), all joined with newlines.', hint: 'Loop with enumerate(items, start=1), append f"{i}. {text}" to lines, then join [task] + lines with "\\n".', check: { type: 'tests', tests: [{ call: 'build_prompt(["Good", "Bad"])', expect: 'Label each review as positive or negative:\n1. Good\n2. Bad' }, { call: 'build_prompt(["Ok"], "Rate:")', expect: 'Rate:\n1. Ok' }, { call: 'build_prompt(["A", "B", "C"], "List:")', expect: 'List:\n1. A\n2. B\n3. C' }] } },
          { do: 'The model only has room for the **2 newest** reviews (the newest are at the end of the list). Change the last line so the prompt is built from a slice of `clean` that keeps only the last two.', hint: 'Negative indexes count from the end. A slice that starts at -2 and has no stop runs to the end of the list.', check: { type: 'output', includes: ['1. Fast delivery, works fine', '2. Too loud at night'] } },
          { do: 'Predict: `clean` has 4 items. What does `len(clean[-10:])` give?', hint: 'Slices are forgiving at the edges of a list, unlike single indexes such as clean[10].', check: { type: 'choice', options: ['4', '10', 'An IndexError', '0'], answer: 0, explain: 'A slice that reaches past the start of the list simply stops at the edge, so you get all 4 items and no error. That is why history[-10:] is a safe way to keep "up to the last 10" messages.' } },
        ],
        solution: '# Reviews scraped from a shop page: stray spaces and blank entries included.\nreviews = ["  Great battery life ", "", "Screen cracked within a week",\n           "   ", "Fast delivery, works fine  ", "Too loud at night"]\n\nclean = [r.strip() for r in reviews if r.strip()]\nprint(len(reviews), "raw ->", len(clean), "clean")\n\ndef build_prompt(items, task="Label each review as positive or negative:"):\n    lines = []\n    for i, text in enumerate(items, start=1):\n        lines.append(f"{i}. {text}")\n    return "\\n".join([task] + lines)\n\nprint(build_prompt(clean[-2:]))\n',
        takeaway: 'Comprehensions clean, enumerate and f-strings format, slices trim: most prompt-building code is just these few tools.',
      },
      challengeId: 'c-l2-1',
    },
    {
      id: 'l2m2',
      title: 'Functions, environments, and errors',
      goal: 'Write a reusable function that handles bad input, and set up a project with its own virtual environment.',
      minutes: 16,
      skill: 'python',
      visual: null,
      visualCaption: '',
      sections: [
        {
          h: 'Functions: name a step, reuse it',
          body:
            'A function packages a step you will repeat:\n\n```python\ndef build_prompt(question, context="", max_chars=2000):\n    text = f"Context:\\n{context}\\n\\nQuestion: {question}"\n    return text[:max_chars]\n```\n\n- **Parameters** can have defaults (`context=""`), so callers pass only what changes.\n- `return` sends a value back. A function that never reaches `return` gives back `None` — a common source of "NoneType has no attribute" errors.\n- Keep functions small and focused: one cleans, one builds the prompt, one calls the model.',
        },
        {
          h: 'Modules, pip, and virtual environments',
          body:
            'A **module** is a Python file you can import; a **package** is a collection of modules. The standard library ships with Python (`json`, `os`, `pathlib`). Third-party packages such as `requests`, `numpy`, and `pandas` are installed with **pip**.\n\nInstall them into a **virtual environment** — a per-project folder with its own packages — so projects that need different versions never clash:\n\n```bash\npython -m venv .venv\nsource .venv/bin/activate      # Windows: .venv\\Scripts\\activate\npip install requests pandas\npip freeze > requirements.txt  # record exact versions\n```\n\nTeammates recreate your setup with `pip install -r requirements.txt`.',
        },
        {
          h: 'Handling errors with try/except',
          body:
            'When something goes wrong, Python raises an **exception**: `KeyError` (missing dict key), `ValueError` (bad value, e.g. `int("ten")`), `TypeError` (wrong type), `FileNotFoundError`. Unhandled, it stops the program.\n\n```python\ntry:\n    count = int(user_value)\nexcept ValueError:\n    count = 0  # fall back and keep going\n```\n\nCatch the **specific** exceptions you expect and can handle. A bare `except:` that silently passes hides real bugs and makes failures impossible to trace. AI apps hit expected failures constantly — timeouts, malformed model output, missing fields — so deliberate error handling is a core skill.',
        },
      ],
      terms: [
        { term: 'Function', def: 'A named, reusable block of code that takes parameters and can return a value.' },
        { term: 'Module', def: 'A Python file whose functions and variables can be imported into other code.' },
        { term: 'pip', def: 'Python’s package installer, used to add third-party libraries to an environment.' },
        { term: 'Virtual environment', def: 'An isolated, per-project set of installed Python packages, usually in a .venv folder.' },
        { term: 'Exception', def: 'An error raised at runtime that stops the program unless it is caught with try/except.' },
      ],
      example: {
        title: 'A defensive helper',
        lang: 'python',
        code:
          'def to_score(value, default=None):\n    """Convert model output like " 0.87 " to a float, or return default."""\n    try:\n        score = float(value)\n    except (ValueError, TypeError):\n        return default\n    if not 0.0 <= score <= 1.0:\n        raise ValueError(f"score out of range: {score}")\n    return score\n\nprint(to_score(" 0.87 "))   # 0.87\nprint(to_score("high"))     # None\nprint(to_score(None, 0.0))  # 0.0',
        note: 'Expected bad input returns a default, while an impossible value raises a clear error instead of slipping through. Deciding which failures to absorb and which to surface is the real skill.',
      },
      check: [
        {
          id: 'l2m2-p1', type: 'mc',
          q: 'A function build_prompt(q) computes text = f"Answer briefly: {q}" but has no return statement. After p = build_prompt("Hi"), what is p?',
          options: ['"Answer briefly: Hi"', 'None', 'An empty string', 'It raises a SyntaxError'],
          answer: 1,
          explain: 'A function that ends without `return` gives back `None`. The f-string was built and then thrown away, so a later `p.upper()` would fail with an AttributeError about NoneType.',
          topic: 'l2m2',
        },
        {
          id: 'l2m2-p2', type: 'mc',
          q: 'A teammate’s script runs on their laptop, but on yours it fails with ModuleNotFoundError: No module named \'pandas\'. What is the best fix?',
          options: [
            'Create and activate a virtual environment for the project, then run pip install -r requirements.txt',
            'Wrap the import in try/except and continue without it',
            'Rename the import to import panda',
            'Copy the pandas folder from their computer into yours',
          ],
          answer: 0,
          explain: 'The package is simply not installed in your environment. Recreating the project environment from `requirements.txt` installs the same versions your teammate uses.',
          topic: 'l2m2',
        },
        {
          id: 'l2m2-p3', type: 'short',
          q: 'Why is wrapping a whole script in try with a bare except: pass a bad idea?',
          keywords: [
            ['hide', 'hidden', 'hiding', 'mask', 'swallow', 'silen', 'ignor', 'unnoticed', 'invisible', 'never see', 'not see', 'disappear', 'suppress'],
            ['bug', 'error', 'problem', 'mistake', 'exception', 'failure', 'crash', 'wrong'],
            ['debug', 'trace', 'find', 'fix', 'diagnos', 'cause', 'track', 'know'],
          ],
          min: 2,
          sample: 'It silently swallows every error, including real bugs, so the program carries on with bad data and you cannot see or trace what actually failed.',
          explain: 'A good answer says a catch-all hides errors (including unexpected bugs) and makes them hard to find and fix. Catch only the specific exceptions you know how to handle.',
          topic: 'l2m2',
        },
      ],
      drill: [
        { id: 'l2m2-d1', type: 'order', q: 'You clone a teammate’s project onto your laptop. Put the setup steps in order.', items: ['Create a virtual environment: python -m venv .venv', 'Activate the environment', 'Install the packages: pip install -r requirements.txt', 'Run the script'], explain: 'The environment must exist before you can activate it, and it must be active before pip installs, or the packages land in the wrong Python. Only then does the script find everything it needs.', topic: 'l2m2' },
        { id: 'l2m2-d2', type: 'mc', q: 'A try block runs n = int("7b") and then print("A"). Its except ValueError block runs print("B"), and after the whole try/except comes print("C"). What is printed?', options: ['A, then C', 'A, then B, then C', 'Nothing — the program stops with ValueError', 'B, then C'], answer: 3, explain: 'int("7b") raises ValueError, so Python jumps straight to the matching except block and skips the rest of the try block: "A" is never printed. After the except block the program carries on and prints "C".', topic: 'l2m2' },
        { id: 'l2m2-d3', type: 'short', q: 'Why do you commit requirements.txt to git but not the .venv folder?', keywords: [['recreate', 'rebuild', 'reinstall', 'install', 'reproduc', 'version'], ['large', 'big', 'huge', 'heavy', 'machine', 'system', 'platform', 'computer', 'specific', 'generated', 'regenerat', 'binar', 'thousands', 'path']], min: 2, sample: 'requirements.txt is a small list of exact versions that anyone can reinstall with pip install -r, while .venv is a large folder built for one specific machine that can always be regenerated.', explain: 'The requirements file is the recipe: small, readable and enough to rebuild the environment anywhere. The .venv folder is the cooked result: big, tied to one machine and operating system, and easy to recreate from the recipe.', topic: 'l2m2' },
      ],
      diagram: { type: 'tree', title: 'One laptop, isolated projects', caption: 'Each project keeps its own virtual environment, so different versions never clash. Tap a node to see what it holds.', root: { label: 'Your computer', detail: 'One machine can host many Python projects. Virtual environments decide whether they share packages or keep their own.', children: [{ label: 'System Python', detail: 'The Python installed on the machine. Installing project packages here means every project shares one version, which is where clashes come from.', tone: 'risk' }, { label: 'Project A (.venv)', detail: 'Created with python -m venv .venv inside Project A. While it is active, pip installs land here only.', tone: 'process', children: [{ label: 'library 1.x', detail: 'The older version Project A was written for. Project B never sees it.', tone: 'data' }, { label: 'requirements.txt', detail: 'Written with pip freeze: the exact versions Project A needs. It is committed with the code; the .venv folder is not.', tone: 'data' }] }, { label: 'Project B (.venv)', detail: 'A second, separate environment in its own folder, so upgrading here cannot break Project A.', tone: 'process', children: [{ label: 'library 2.x', detail: 'The newer version, installed only for Project B. Both versions live side by side on one laptop.', tone: 'data' }, { label: 'requirements.txt', detail: 'A teammate rebuilds this exact environment with pip install -r requirements.txt, with no guessing about versions.', tone: 'human' }] }] } },
      lab: {
        title: 'Find the bug a bare except was hiding',
        lang: 'python',
        goal: 'Write a defensive function that turns model replies into numbers, and see why catching specific exceptions matters.',
        minutes: 9,
        code: '# Ratings a model returned for five reviews. Not every reply is a clean number.\nreplies = ["4", " 5 ", "five", "3", None]\n\ndef to_rating(reply, default=None):\n    """Turn a reply like " 5 " into the int 5, or return default."""\n    try:\n        return int(replay)\n    except:              # step 2: catch only the errors you expect\n        return default\n\nratings = []\nskipped = 0\nfor reply in replies:\n    r = to_rating(reply)\n    if r is None:\n        skipped += 1\n    else:\n        ratings.append(r)\n\nprint("ratings:", ratings, "skipped:", skipped)\n# Step 4: print the average rating here.\n',
        steps: [
          { do: 'Press **Run**. All five replies were skipped, even `"4"`, which is clearly a number, yet no error appeared. What could the bare `except:` be doing?', hint: 'A bare except catches every error, including ones you never expected, such as a typo.', check: { type: 'run' } },
          { do: 'Predict: if you change `except:` to `except (ValueError, TypeError):` and run, what happens?', hint: 'Which kind of error does a misspelled variable name raise? Is it in your list?', check: { type: 'choice', options: ['The same output: everything is still skipped', 'The program stops with a NameError that points at the hidden typo', 'All five replies become ratings', 'A SyntaxError'], answer: 1, explain: 'The bare except was swallowing a NameError caused by the typo `replay`. Catching only the errors you expect lets real bugs surface with a clear message, so you can fix them.' } },
          { do: 'Make that change, run it to see the real error, then fix the bug so `to_rating` works. Bad replies such as `"five"` or `None` should still return the default.', hint: 'Read the last line of the error message: it names the variable Python could not find. Compare it with the function’s parameter.', check: { type: 'tests', tests: [{ call: 'to_rating("4")', expect: 4 }, { call: 'to_rating(" 5 ")', expect: 5 }, { call: 'to_rating("five")', expect: null }, { call: 'to_rating(None, 0)', expect: 0 }] } },
          { do: 'Run the whole script: you should see `ratings: [4, 5, 3] skipped: 2`. Then add a line at the end that prints the average rating, as `average: 4.0`.', hint: 'sum(ratings) adds the ratings up and len(ratings) counts them.', check: { type: 'output', includes: ['ratings: [4, 5, 3] skipped: 2', 'average: 4.0'] } },
        ],
        solution: '# Ratings a model returned for five reviews. Not every reply is a clean number.\nreplies = ["4", " 5 ", "five", "3", None]\n\ndef to_rating(reply, default=None):\n    """Turn a reply like " 5 " into the int 5, or return default."""\n    try:\n        return int(reply)\n    except (ValueError, TypeError):\n        return default\n\nratings = []\nskipped = 0\nfor reply in replies:\n    r = to_rating(reply)\n    if r is None:\n        skipped += 1\n    else:\n        ratings.append(r)\n\nprint("ratings:", ratings, "skipped:", skipped)\nprint("average:", sum(ratings) / len(ratings))\n',
        takeaway: 'Catch only the exceptions you expect and return a clear default; a bare except hides real bugs, like a typo, behind silently wrong results.',
      },
      challengeId: null,
    },
    {
      id: 'l2m3',
      title: 'Working with data: JSON, files, NumPy, pandas',
      goal: 'Load JSON and JSON Lines files, and inspect numbers and tables with NumPy and pandas.',
      minutes: 18,
      skill: 'python',
      visual: null,
      visualCaption: '',
      sections: [
        {
          h: 'JSON: the format APIs speak',
          body:
            '**JSON** is text that represents nested data. Python’s built-in `json` module converts both ways:\n\n- `json.loads(text)` parses a JSON string into Python objects.\n- `json.dumps(obj)` turns Python objects into a JSON string.\n- `json.load(f)` and `json.dump(obj, f)` do the same with files.\n\nObjects become dicts, arrays become lists, `true`/`false` become `True`/`False`, and `null` becomes `None`. A model asked to "reply in JSON" still returns a **string**: you must parse it, and parsing fails with `json.JSONDecodeError` if the text is not valid JSON.',
        },
        {
          h: 'Files and JSON Lines',
          body:
            'Open files in a `with` block so they close automatically, and state the encoding:\n\n```python\nimport json\nrecords = []\nwith open("data.jsonl", encoding="utf-8") as f:\n    for line in f:\n        records.append(json.loads(line))\n```\n\n**JSON Lines** (`.jsonl`) stores one JSON object per line. It is a common format for training datasets, evaluation results, and logs because you can append and stream records one line at a time instead of loading one giant document.',
        },
        {
          h: 'NumPy: fast math on arrays',
          body:
            'A **NumPy array** stores numbers of one type in a compact block and applies an operation to every element at once (**vectorized**):\n\n```python\nimport numpy as np\nv = np.array([1.0, 2.0, 2.0])\nprint(v * 2)     # [2. 4. 4.]\nprint(v.shape)   # (3,)\nprint(v @ v)     # dot product: 9.0\n```\n\nCompare a list: `[1, 2] * 2` repeats it to `[1, 2, 1, 2]`. Embeddings (Level 7) and model weights are arrays, and a batch of them is a 2-D array with shape `(rows, columns)`.',
        },
        {
          h: 'pandas: tables you can query',
          body:
            'A **DataFrame** is a table with named columns — a spreadsheet in code. A few calls cover most dataset inspection:\n\n- `df = pd.read_csv("reviews.csv")` loads a table.\n- `df.head()` shows the first rows; `df.shape` gives `(rows, columns)`.\n- `df["label"].value_counts()` counts each class, revealing imbalance.\n- `df[df["score"] > 0.8]` keeps rows that match a condition.\n- `df.isna().sum()` counts missing values per column.\n\nLook at your data before feeding it to a model: duplicates, blanks, and odd labels are far cheaper to fix early.',
        },
      ],
      terms: [
        { term: 'JSON', def: 'A text format for nested data (objects, arrays, strings, numbers, true/false, null) used by almost every web API.' },
        { term: 'JSON Lines', def: 'A file format with one complete JSON object per line, common for datasets and logs.' },
        { term: 'NumPy array', def: 'A grid of same-typed numbers with a shape, supporting fast element-wise and matrix math.' },
        { term: 'DataFrame', def: 'A pandas table with labeled columns that supports filtering, grouping, and summaries.' },
        { term: 'Vectorized operation', def: 'An operation applied to a whole array at once instead of looping over elements in Python.' },
      ],
      example: {
        title: 'Summarizing evaluation results',
        lang: 'python',
        code:
          'import json\nimport pandas as pd\n\nrows = []\nwith open("eval_results.jsonl", encoding="utf-8") as f:\n    for line in f:\n        rows.append(json.loads(line))  # {"question": ..., "correct": true, ...}\n\ndf = pd.DataFrame(rows)\nprint(df.shape)                   # (number of rows, number of columns)\nprint(df["correct"].mean())       # share of correct answers\nprint(df[~df["correct"]].head())  # inspect the failures',
        note: 'True counts as 1 and False as 0, so the mean of a boolean column is the accuracy. pandas can also load this file in one call with `pd.read_json("eval_results.jsonl", lines=True)`.',
      },
      check: [
        {
          id: 'l2m3-p1', type: 'mc',
          q: 'a = [1, 2, 3] is a list and b = np.array([1, 2, 3]) is a NumPy array. What are a * 2 and b * 2?',
          options: [
            'Both are [2, 4, 6]',
            'a * 2 is [2, 4, 6]; b * 2 is array([1, 2, 3, 1, 2, 3])',
            'a * 2 is [1, 2, 3, 1, 2, 3]; b * 2 is array([2, 4, 6])',
            'Both raise a TypeError',
          ],
          answer: 2,
          explain: 'Multiplying a list by an integer repeats it. A NumPy array applies the multiplication to every element, which is exactly what you want for numeric data.',
          topic: 'l2m3',
        },
        {
          id: 'l2m3-p2', type: 'mc',
          q: 'A model returned the text {"sentiment": "positive", "confidence": 0.92}, stored in the variable reply. What must happen before you can read the confidence value?',
          options: [
            'Nothing; reply already behaves like a dict',
            'Call float(reply)',
            'Call reply.strip()',
            'Parse it with data = json.loads(reply), then read data["confidence"]',
          ],
          answer: 3,
          explain: 'The response is a `str`. Indexing a string with "confidence" raises a TypeError. `json.loads` converts the text into a dict first.',
          topic: 'l2m3',
        },
        {
          id: 'l2m3-p3', type: 'mc',
          q: 'Which pandas expression keeps only the rows whose score column is above 0.8?',
          options: ['df[df["score"] > 0.8]', 'df["score" > 0.8]', 'df.score.filter(0.8)', 'df.drop(0.8)'],
          answer: 0,
          explain: 'The inner `df["score"] > 0.8` produces True/False for each row, and indexing the DataFrame with that boolean mask keeps the True rows. `"score" > 0.8` compares a string with a number, which raises a TypeError.',
          topic: 'l2m3',
        },
      ],
      drill: [
        { id: 'l2m3-d1', type: 'mc', q: 'What does json.loads(\'{"ok": true, "items": [], "note": null}\') return?', options: ['{\'ok\': \'true\', \'items\': [], \'note\': \'null\'}', 'The same string, unchanged', '{\'ok\': True, \'items\': [], \'note\': None}', '{\'ok\': true, \'items\': [], \'note\': null}'], answer: 2, explain: 'json.loads turns JSON text into Python objects: an object becomes a dict, an array a list, true becomes True and null becomes None. The lowercase version is still JSON syntax, not Python.', topic: 'l2m3' },
        { id: 'l2m3-d2', type: 'order', q: 'You receive evaluation results as a .jsonl file and need the accuracy. Put the steps in order.', items: ['Open the file in a with block, with encoding="utf-8"', 'Read it one line at a time', 'Parse each line with json.loads', 'Collect the resulting dicts in a list', 'Average the "correct" values'], explain: 'You cannot parse what you have not read, and each line is its own JSON object, so parsing happens line by line. Only once every record is collected can you compute the average.', topic: 'l2m3' },
        { id: 'l2m3-d3', type: 'short', q: 'Before you train or evaluate on a dataset, what would df["label"].value_counts() and df.isna().sum() tell you, and why check them?', keywords: [['imbalanc', 'balance', 'how many', 'count', 'each class', 'each label', 'per label', 'distribution', 'skew'], ['missing', 'blank', 'empty', 'null', 'nan', 'isna'], ['problem', 'fix', 'clean', 'bias', 'mislead', 'error', 'early', 'before', 'bad', 'wrong']], min: 2, sample: 'value_counts shows how many rows each label has, revealing class imbalance, and isna().sum() counts missing values per column, so you can clean those problems before they mislead the model or the evaluation.', explain: 'Class counts reveal imbalance (for example 95% of rows with one label), and missing-value counts reveal gaps. Both are cheap to fix early and expensive to discover after training or evaluating.', topic: 'l2m3' },
      ],
      diagram: { type: 'nested', title: 'Peeling a JSON response', caption: 'Work from the outside in: each ring is one step of data["results"][0]["label"]. Tap a ring.', rings: [{ label: 'Raw JSON text', sub: 'one long str', detail: 'What an API or model actually hands you. Until json.loads turns it into Python objects, indexing it with a key fails because it is still a string.', tone: 'input' }, { label: 'Top-level dict', sub: 'data = json.loads(text)', detail: 'A JSON object becomes a dict. Read keys with data["results"], or data.get("results", []) when the key might be missing.', tone: 'data' }, { label: 'List of records', sub: 'data["results"]', detail: 'A JSON array becomes a list. Loop over it, or pick one item by position: [0] is the first record.', tone: 'data' }, { label: 'One record', sub: 'data["results"][0]', detail: 'Each item is another dict, one per example. A JSON Lines file stores exactly one record like this per line.', tone: 'data' }, { label: 'A single value', sub: '...[0]["label"]', detail: 'Finally a plain str, number, bool or None. If this value is itself JSON text, you must call json.loads again.', tone: 'output' }] },
      lab: {
        title: 'Summarize evaluation results from JSON Lines',
        lang: 'python',
        goal: 'Parse JSON Lines records, then compute accuracy and an average that copes with missing fields: the heart of every evaluation report.',
        minutes: 10,
        code: 'import json\n\n# Evaluation results in JSON Lines format: one JSON object per line.\n# (In a real project you would read these lines from a .jsonl file.)\njsonl = """{"id": 1, "label": "positive", "correct": true, "score": 0.91}\n{"id": 2, "label": "negative", "correct": false, "score": 0.42}\n{"id": 3, "label": "positive", "correct": true, "score": 0.88}\n{"id": 4, "label": "positive", "correct": true}\n{"id": 5, "label": "negative", "correct": true, "score": 0.67}"""\n\nrecords = []\nfor line in jsonl.splitlines():\n    records.append(json.loads(line))   # JSON text -> Python dict\n\nprint(len(records), "records. First one:", records[0])\n\n# Step 3: return the share of records whose "correct" is True,\n# like df["correct"].mean() in pandas. 4 correct out of 5 -> 0.8\ndef accuracy(rows):\n    return 0.0\n\nprint("accuracy:", accuracy(records))\n# Step 4: average "score" here, skipping records that have none.\n',
        steps: [
          { do: 'Press **Run**. Each line of text became a Python dict. Compare the first record with its JSON line: what did `true` turn into?', hint: 'JSON true, false and null become Python True, False and None; strings keep their quotes.', check: { type: 'run' } },
          { do: 'Predict: what does `records[3]["score"]` do? (That is the record with id 4.)', hint: 'Look closely at the fourth line of the JSON text. Which key is missing?', check: { type: 'choice', options: ['Returns 0', 'Returns None', 'Returns 0.88', 'Raises KeyError, because that record has no "score"'], answer: 3, explain: 'Square brackets raise KeyError for a missing key. records[3].get("score") would return None instead, so your code can decide how to handle the gap.' } },
          { do: 'Finish `accuracy(rows)`: return the share of records whose `"correct"` value is `True`.', hint: 'Count the rows where r["correct"] is True, then divide by len(rows).', check: { type: 'tests', tests: [{ call: 'accuracy(records)', expect: 0.8 }, { call: 'accuracy([{"correct": True}, {"correct": False}])', expect: 0.5 }, { call: 'accuracy([{"correct": False}, {"correct": False}])', expect: 0 }] } },
          { do: 'Compute the average `score`, skipping records without one, and store it in a variable named `mean`. Print it as `mean score: 0.72 (missing: 1)`.', hint: 'r.get("score") returns None for the record without a score. Keep only the values that are not None, then divide their sum by how many there are. Use :.2f inside an f-string.', check: { type: 'output', includes: ['mean score: 0.72', 'missing: 1'] } },
          { do: 'Apps save and send results as JSON text. Add `print(json.dumps({"accuracy": accuracy(records), "mean_score": round(mean, 2)}))` and run. Notice the double quotes: this is now a JSON string, ready to write to a file or send to an API.', hint: 'If you see a NameError, make sure your average from the previous step is stored in a variable called mean.', check: { type: 'output', includes: '{"accuracy": 0.8, "mean_score": 0.72}' } },
        ],
        solution: 'import json\n\n# Evaluation results in JSON Lines format: one JSON object per line.\n# (In a real project you would read these lines from a .jsonl file.)\njsonl = """{"id": 1, "label": "positive", "correct": true, "score": 0.91}\n{"id": 2, "label": "negative", "correct": false, "score": 0.42}\n{"id": 3, "label": "positive", "correct": true, "score": 0.88}\n{"id": 4, "label": "positive", "correct": true}\n{"id": 5, "label": "negative", "correct": true, "score": 0.67}"""\n\nrecords = []\nfor line in jsonl.splitlines():\n    records.append(json.loads(line))   # JSON text -> Python dict\n\nprint(len(records), "records. First one:", records[0])\n\ndef accuracy(rows):\n    correct = sum(1 for r in rows if r["correct"])\n    return correct / len(rows)\n\nprint("accuracy:", accuracy(records))\n\nscores = [r.get("score") for r in records]\npresent = [s for s in scores if s is not None]\nmean = sum(present) / len(present)\nprint(f"mean score: {mean:.2f} (missing: {len(scores) - len(present)})")\n\nsummary = {"accuracy": accuracy(records), "mean_score": round(mean, 2)}\nprint(json.dumps(summary))\n',
        takeaway: 'Parse JSON text into dicts first, read optional fields with .get, then summarise; pandas makes the same moves for you on bigger data.',
      },
      challengeId: 'c-l2-2',
    },
    {
      id: 'l2m4',
      title: 'Calling web APIs from Python',
      goal: 'Send an authenticated API request with requests, handle the response, and keep the key out of your code.',
      minutes: 16,
      skill: 'apis',
      visual: null,
      visualCaption: '',
      sections: [
        {
          h: 'HTTP in one minute',
          body:
            'A web API call is an HTTP **request**: a method (`GET` to read, `POST` to send data), a URL, **headers** (such as your API key), and often a JSON **body**. The server answers with a **status code** and a body, usually JSON.\n\n- `200` — success.\n- `400` — bad request: your payload is malformed.\n- `401` / `403` — missing or invalid key, or no permission.\n- `404` — wrong URL.\n- `429` — too many requests: you hit a rate limit.\n- `5xx` — a server-side problem, often temporary.',
        },
        {
          h: 'Making the call with requests',
          body:
            'The `requests` library keeps calls short. Three habits make them reliable:\n\n- Always pass a `timeout`, or one stuck connection can freeze your program indefinitely.\n- Call `resp.raise_for_status()` so 4xx/5xx responses raise an error instead of being parsed as if they succeeded.\n- Parse with `resp.json()`, then read fields defensively with `.get()`.\n\nFor `429` and `5xx` errors, **retry with exponential backoff**: wait 1 s, then 2 s, then 4 s, up to a limit. Never retry a `400` or `401` unchanged — the request itself is wrong.',
        },
        {
          h: 'Secrets belong in the environment',
          body:
            'An **API key** is a password that can spend your money. Never write it in source code, notebooks, or front-end code, and never commit it.\n\n- Read it from an **environment variable**: `os.environ["MODEL_API_KEY"]` (fails loudly if missing) or `os.getenv("MODEL_API_KEY")`.\n- For local development, keep keys in a `.env` file loaded by a library such as `python-dotenv`, and add `.env` to `.gitignore`.\n- If a key leaks, **revoke and rotate it immediately**. Deleting the line is not enough: the key stays in git history and may already have been copied.',
        },
      ],
      terms: [
        { term: 'HTTP status code', def: 'A three-digit number in a response that says whether the request succeeded and, if not, roughly why.' },
        { term: 'API key', def: 'A secret token that identifies and bills your account when you call an API.' },
        { term: 'Environment variable', def: 'A named value set outside the program (in the shell or a .env file) that code reads at runtime.' },
        { term: 'Rate limit', def: 'A cap on how many requests or tokens you may send per time window; exceeding it returns status 429.' },
        { term: 'Exponential backoff', def: 'A retry strategy that roughly doubles the wait after each failed attempt.' },
      ],
      example: {
        title: 'A safe API call',
        lang: 'python',
        code:
          'import os\nimport requests\n\nAPI_URL = "https://api.example.com/v1/generate"   # placeholder endpoint\napi_key = os.environ["MODEL_API_KEY"]             # set outside the code\n\npayload = {"prompt": "Summarize in one line: ...", "max_tokens": 60}\nheaders = {"Authorization": f"Bearer {api_key}"}\n\nresp = requests.post(API_URL, json=payload, headers=headers, timeout=30)\nresp.raise_for_status()   # stop here on 4xx/5xx\ndata = resp.json()        # JSON body -> dict\nprint(data.get("text", "<no text field>"))',
        note: 'The endpoint and field names are placeholders; every provider documents its own. The shape is universal: key from the environment, JSON payload, timeout, status check, parse.',
      },
      check: [
        {
          id: 'l2m4-p1', type: 'mc',
          q: 'Your first API call returns status 401. What is the most likely cause?',
          options: [
            'The server is temporarily overloaded',
            'You sent requests too quickly',
            'The API key is missing, wrong, or not being sent in the header',
            'The JSON response could not be parsed',
          ],
          answer: 2,
          explain: '401 means the server could not authenticate you. Check that the environment variable is set and that the header name and format match the provider’s docs. Overload shows up as 5xx, and sending too fast as 429.',
          topic: 'l2m4',
        },
        {
          id: 'l2m4-p2', type: 'mc',
          q: 'A batch job sends 1,000 requests in a tight loop and starts receiving 429 responses. What is the best fix?',
          options: [
            'Retry failed calls after increasing waits (exponential backoff) and lower the request rate',
            'Retry immediately in a loop until it works',
            'Switch from POST to GET',
            'Create a new API key for every request',
          ],
          answer: 0,
          explain: '429 means you exceeded a rate limit. Backing off and pacing requests lets the job finish. Retrying instantly makes the problem worse, and rotating keys to dodge limits violates most terms of service.',
          topic: 'l2m4',
        },
        {
          id: 'l2m4-p3', type: 'short',
          q: 'You accidentally pushed a commit containing an API key to a public repository. What should you do now, and how do you prevent it next time?',
          keywords: [
            ['revoke', 'rotate', 'regenerat', 'new key', 'replace', 'disable', 'invalidat', 'deactivat', 'cancel', 'delete the key', 'reset'],
            ['environment', 'env', 'getenv', 'secret', 'gitignore', 'vault', 'outside the code', 'out of the code', 'not in the code', 'config'],
          ],
          min: 2,
          sample: 'Revoke the key and create a new one right away, because it stays in git history. From now on, load keys from environment variables or a git-ignored .env file instead of the code.',
          explain: 'Two parts: immediately revoke or rotate the leaked key (removing the commit is not enough), and keep keys outside source code, for example in environment variables with `.env` listed in `.gitignore`.',
          topic: 'l2m4',
        },
      ],
      drill: [
        { id: 'l2m4-d1', type: 'order', q: 'Put the parts of a safe API call in order.', items: ['Read the API key from an environment variable', 'Build the JSON payload and the headers', 'Send the request with a timeout', 'Check the status code with raise_for_status()', 'Parse the body with resp.json()'], explain: 'You need the key before you can build the auth header, and the request must be sent before there is a status to check. Checking the status before parsing stops you from treating an error reply as a real answer.', topic: 'l2m4' },
        { id: 'l2m4-d2', type: 'mc', q: 'Your call returns status 400 with the message “unknown field: max_token”. What should your code do?', options: ['Retry with exponential backoff', 'Rotate the API key', 'Fix the field name in the payload, then send it again', 'Increase the timeout'], answer: 2, explain: '400 means the request itself is malformed, here a misspelled field (the docs probably say max_tokens). Retrying it unchanged fails every time, and the key and timeout have nothing to do with it.', topic: 'l2m4' },
        { id: 'l2m4-d3', type: 'short', q: 'Why is it pointless to retry a 401 response in a loop, when retrying a 429 makes sense?', keywords: [['key', 'auth', 'credential', 'permission', 'unauthori'], ['same', 'again', 'every time', 'never', 'always fail', 'keep fail', 'fix', 'waste'], ['rate', 'too many', 'temporar', 'wait', 'later', 'backoff', 'slow']], min: 2, sample: 'A 401 means the key is missing or wrong, so the same request will fail every time until you fix the key; a 429 is only temporary rate limiting, so waiting and retrying works.', explain: 'Retries only help when time can fix the problem. A 429 clears once you slow down; a 401 is an authentication problem that stays until you fix the key or the header.', topic: 'l2m4' },
      ],
      diagram: { type: 'tree', title: 'Read the status code, then act', caption: 'The first digit tells you who has to act. Tap a branch to see whether to retry or to fix the request.', root: { label: 'Response arrives', detail: 'Every HTTP response carries a three-digit status code. Check it before you trust the body.', children: [{ label: '2xx: success', detail: '200 means it worked. Parse the body with resp.json() and read fields defensively with .get().', tone: 'output' }, { label: '4xx: fix the request', detail: 'The problem is on your side, so retrying the same request fails the same way, with one exception.', tone: 'risk', children: [{ label: '400: bad payload', detail: 'The body is malformed or a field name is wrong. Compare your JSON with the API docs, fix it, then resend.', tone: 'input' }, { label: '401/403: key problem', detail: 'The key is missing, wrong or lacks permission. Check the environment variable and the header format.', tone: 'human' }, { label: '429: rate limited', detail: 'The exception: the request was fine, you just sent too many. Wait with exponential backoff and slow your pace.', tone: 'process' }] }, { label: '5xx: server trouble', detail: 'Something broke on the provider’s side, and it is usually temporary.', tone: 'model', children: [{ label: 'Retry with backoff', detail: 'Wait 1 s, 2 s, 4 s between a few retries, then give up and log the error instead of looping forever.', tone: 'process' }] }] } },
      lab: {
        title: 'Retry like a pro: status codes and backoff',
        lang: 'python',
        goal: 'Write the retry rule every API client needs: back off and retry on 429 and 5xx, stop at once on other errors, and never loop forever.',
        minutes: 9,
        code: '# A pretend API that answers (status code, JSON body). It is busy at first\n# (429), then succeeds. No real network is used, so every run is the same.\nresponses = [(429, {}), (429, {}), (200, {"text": "Paris is the capital of France."})]\n\ndef fake_post(attempt):\n    return responses[attempt]\n\n# Step 2: return True only for statuses worth retrying: 429 and every 5xx.\ndef should_retry(status):\n    return False\n\ndef call_with_retries(max_attempts=4):\n    wait = 1\n    for attempt in range(max_attempts):\n        status, body = fake_post(attempt)\n        print("attempt", attempt + 1, "-> status", status)\n        if status == 200:\n            return body.get("text", "<no text field>")\n        if not should_retry(status):\n            return f"stopped: status {status} needs a fix, not a retry"\n        print(f"  waiting {wait} s before retrying")  # a real app sleeps here\n        wait = wait * 2                                # exponential backoff\n    return "gave up after too many attempts"\n\nprint(call_with_retries())\n',
        steps: [
          { do: 'Press **Run**. The first call was rate limited (429), and the code stopped at once, claiming the request needs a fix. Is that the right reaction to a 429?', hint: '429 means the request itself was fine; you simply sent too many too quickly.', check: { type: 'run' } },
          { do: 'Finish `should_retry(status)`: return `True` for 429 and for every 5xx code (500 to 599), and `False` for everything else.', hint: 'Two conditions joined with `or`: one equality check, and one range check such as 500 <= status <= 599.', check: { type: 'tests', tests: [{ call: 'should_retry(429)', expect: true }, { call: 'should_retry(503)', expect: true }, { call: 'should_retry(500)', expect: true }, { call: 'should_retry(400)', expect: false }, { call: 'should_retry(401)', expect: false }, { call: 'should_retry(200)', expect: false }] } },
          { do: 'Run again. Follow the waits between attempts: how does each wait compare with the one before?', hint: 'Look at the "waiting" lines. If the call still stops after attempt 1, check that should_retry(429) returns True.', check: { type: 'output', includes: ['waiting 2 s', 'Paris is the capital of France.'] } },
          { do: 'Predict without changing the code: if the first reply were `(401, {})` instead of a 429, what would happen?', hint: 'Follow the loop: is 401 one of the statuses should_retry accepts?', check: { type: 'choice', options: ['It stops at once: a 401 needs a fixed key, not a retry', 'It retries four times, waiting 1, 2, 4 and 8 s', 'It returns the text from the third response', 'It crashes with a KeyError'], answer: 0, explain: 'should_retry(401) is False, so the loop returns the "stopped" message on the first attempt. Waiting cannot fix a missing or wrong key.' } },
          { do: 'Retries need a limit. At the end add `print(call_with_retries(max_attempts=2))` and run. What happens when the API is still busy after two attempts?', hint: 'With only two attempts, both replies are 429 and the loop runs out before the 200 arrives.', check: { type: 'output', includes: 'gave up after too many attempts' } },
        ],
        solution: '# A pretend API that answers (status code, JSON body). It is busy at first\n# (429), then succeeds. No real network is used, so every run is the same.\nresponses = [(429, {}), (429, {}), (200, {"text": "Paris is the capital of France."})]\n\ndef fake_post(attempt):\n    return responses[attempt]\n\ndef should_retry(status):\n    return status == 429 or 500 <= status <= 599\n\ndef call_with_retries(max_attempts=4):\n    wait = 1\n    for attempt in range(max_attempts):\n        status, body = fake_post(attempt)\n        print("attempt", attempt + 1, "-> status", status)\n        if status == 200:\n            return body.get("text", "<no text field>")\n        if not should_retry(status):\n            return f"stopped: status {status} needs a fix, not a retry"\n        print(f"  waiting {wait} s before retrying")  # a real app sleeps here\n        wait = wait * 2                                # exponential backoff\n    return "gave up after too many attempts"\n\nprint(call_with_retries())\nprint(call_with_retries(max_attempts=2))\n',
        takeaway: 'Retry only what time can fix (429 and 5xx) with growing waits and a hard limit; any other 4xx means you must fix the request.',
      },
      challengeId: null,
    },
  ],
  challenges: [
    {
      id: 'c-l2-1', levelId: 'l2', missionId: 'l2m1', kind: 'predict', lang: 'python',
      title: 'Predict the word counts', skill: 'python',
      prompt: 'Counting words is the first step of many text pipelines. What exactly does this code print?',
      code:
        'tokens = ["the", "cat", "sat", "on", "the", "mat"]\ncounts = {}\nfor t in tokens:\n    counts[t] = counts.get(t, 0) + 1\n\nprint(counts["the"], len(counts), tokens[-2:])',
      options: ['2 6 [\'the\', \'mat\']', '1 5 [\'mat\']', '2 5 [\'the\', \'mat\']', '2 5 [\'on\', \'the\']'],
      answer: 2,
      explain:
        '`counts.get(t, 0)` returns 0 for a word not seen yet, so the first "the" becomes 1 and the second becomes 2. A dict holds each key once, so it has 5 keys (the, cat, sat, on, mat), not 6. `tokens[-2:]` slices from the second-to-last item to the end and always returns a list. `print` separates its arguments with spaces.',
      hints: [
        'A dictionary can hold each key only once. How many different words are in the list?',
        '`tokens[-2:]` means "from the second-to-last item to the end", and a slice is always a list.',
      ],
    },
    {
      id: 'c-l2-2', levelId: 'l2', missionId: 'l2m3', kind: 'predict', lang: 'python',
      title: 'Predict the parser', skill: 'python',
      prompt: 'This helper reads a label from model output and handles two kinds of failure. What exactly does the last line print?',
      code:
        'import json\n\ndef get_label(raw):\n    try:\n        return json.loads(raw)["label"]\n    except json.JSONDecodeError:\n        return "bad json"\n    except KeyError:\n        return "missing label"\n\nprint(get_label(\'{"label": "spam"}\'), get_label(\'{"Label": "spam"}\'), get_label("label: spam"), sep=" | ")',
      options: [
        'spam | spam | bad json',
        'spam | missing label | missing label',
        'The program stops with KeyError: \'label\'',
        'spam | missing label | bad json',
      ],
      answer: 3,
      explain:
        'The first string is valid JSON with a "label" key, so it returns spam. The second parses fine, but keys are case-sensitive: "Label" is not "label", so `KeyError` is raised and caught. The third is not valid JSON at all (no braces, unquoted text), so `json.loads` raises `JSONDecodeError` before any key lookup. `sep=" | "` places the separator between the printed values.',
      hints: [
        'Work through each call separately: does json.loads succeed, and if so, does the exact key "label" exist?',
        'Dict keys are case-sensitive, and "label: spam" is not valid JSON because it has no braces or quotes.',
      ],
    },
  ],
  test: {
    title: 'Python Grove Checkpoint',
    intro: 'Eight questions on core Python, functions and environments, data handling, and calling APIs safely.',
    questions: [
      {
        id: 'l2t-q1', type: 'mc',
        q: 'What does print({w: len(w) for w in ["ai", "model", "ai"]}) output?',
        options: ['{\'ai\': 2, \'model\': 5, \'ai\': 2}', '{\'ai\': 2, \'model\': 5}', '[2, 5, 2]', '{2: \'ai\', 5: \'model\'}'],
        answer: 1,
        explain: 'A dict comprehension builds `key: value` pairs. Keys are unique, so the second "ai" overwrites the first entry with the same value, leaving two entries.',
        topic: 'l2m1',
      },
      {
        id: 'l2t-q2', type: 'mc',
        q: 'The list messages holds 12 chat turns, oldest first. To fit the context window you keep only the 5 most recent. Which expression does that?',
        options: ['messages[5:]', 'messages[:5]', 'messages[-5]', 'messages[-5:]'],
        answer: 3,
        explain: '`messages[-5:]` slices from the fifth-from-last item to the end. `[:5]` keeps the oldest five, `[5:]` keeps seven, and `[-5]` is a single message, not a list.',
        topic: 'l2m1',
      },
      {
        id: 'l2t-q3', type: 'mc',
        q: 'get_label(d) returns d["label"] inside a try block and returns "unknown" in an except KeyError block. What does get_label({"Label": "spam"}) return?',
        options: ['"unknown"', '"spam"', 'It crashes with KeyError', 'None'],
        answer: 0,
        explain: 'Dict keys are case-sensitive: "Label" is not "label", so `d["label"]` raises KeyError, which the except block turns into "unknown". Silent key mismatches like this are a common bug when parsing model output.',
        topic: 'l2m2',
      },
      {
        id: 'l2t-q4', type: 'mc',
        q: 'Project A needs version 1 of a library and Project B needs version 2, both on the same laptop. What is the standard solution?',
        options: [
          'Install version 2 globally and hope Project A still works',
          'Uninstall and reinstall the right version every time you switch projects',
          'Give each project its own virtual environment with its own requirements.txt',
          'Copy the library source code into each project by hand',
        ],
        answer: 2,
        explain: 'Virtual environments isolate packages per project, and `requirements.txt` records exactly which versions each one needs, so both projects work side by side.',
        topic: 'l2m2',
      },
      {
        id: 'l2t-q5', type: 'mc',
        q: 'A DataFrame df of evaluation results has a True/False column named correct. Which expression gives the fraction of answers that were correct?',
        options: ['df["correct"].count()', 'len(df["correct"])', 'df["correct"].max()', 'df["correct"].mean()'],
        answer: 3,
        explain: 'True counts as 1 and False as 0, so the mean is the share of correct answers. `count()` and `len()` return the number of rows, and `max()` only tells you whether any answer was correct.',
        topic: 'l2m3',
      },
      {
        id: 'l2t-q6', type: 'mc',
        q: 'A script summarizes 2,000 documents through a model API. Around document 300 it starts receiving status 429. What should you change?',
        options: [
          'Remove the Authorization header',
          'Add retries with exponential backoff and slow down the request rate',
          'Increase max_tokens on every request',
          'Switch the request method to GET',
        ],
        answer: 1,
        explain: '429 means you are being rate limited. Waiting progressively longer before retrying, and pacing requests, lets the job finish. Removing the key would only turn 429s into 401s.',
        topic: 'l2m4',
      },
      {
        id: 'l2t-q7', type: 'short',
        q: 'A model returned the text {"score": 0.9}. Your code runs result["score"] and gets TypeError: string indices must be integers, not \'str\'. What went wrong, and how do you fix it?',
        keywords: [
          ['string', 'str', 'text', 'json', 'not a dict', 'unparsed', 'raw', 'forgot', 'never'],
          ['json.loads', 'loads', 'pars', 'convert', 'decode', 'deserializ', 'into a dict', 'to a dict'],
        ],
        min: 2,
        sample: 'The response is still a JSON string, not a dict, so indexing it with "score" fails. Parse it first with data = json.loads(result), then read data["score"].',
        explain: 'Name the cause (the value is a string, not a parsed dict) and the fix (parse it with `json.loads`, ideally inside `try/except json.JSONDecodeError`).',
        topic: 'l2m3',
      },
      {
        id: 'l2t-q8', type: 'short',
        q: 'Why should an API key be read from an environment variable instead of being written into your Python file?',
        keywords: [
          ['leak', 'expos', 'commit', 'git', 'repo', 'share', 'public', 'steal', 'stolen', 'visible', 'see it', 'see the', 'anyone', 'secur', 'safe', 'push', 'upload'],
          ['key', 'secret', 'credential', 'password', 'code', 'environment', 'env', 'outside', 'separate'],
        ],
        min: 2,
        sample: 'Code gets committed, shared, and pushed to repositories, so a hard-coded key can leak and be abused. An environment variable keeps the secret out of the code and lets each machine or deployment use its own key.',
        explain: 'A good answer says that keys in code end up in commits and shared files where they can leak, while environment variables keep the secret outside the code.',
        topic: 'l2m4',
      },
    ],
  },
  boss: {
    id: 'l2b',
    title: 'The Data Wrangler',
    story:
      'A teammate’s pipeline turns raw model responses into a clean dataset, and it keeps crashing the night before a demo. The Data Wrangler has tied five knots into the script; untangle at least four to get the data through.',
    minutes: 20,
    hp: 5,
    toWin: 4,
    questions: [
      {
        id: 'l2b-q1', type: 'mc',
        q: 'The script runs label = data["choices"][0]["label"] and crashes with KeyError: \'label\'. Printing data shows {\'choices\': [{\'text\': \'{"label": "spam"}\'}]}. What is the fix?',
        options: [
          'Change the key to "Label" with a capital L',
          'Wrap the line in try/except KeyError and continue',
          'Call resp.json() a second time on data',
          'The label sits inside a JSON string: parse data["choices"][0]["text"] with json.loads, then read ["label"]',
        ],
        answer: 3,
        explain: 'The "text" field holds a **string** that happens to contain JSON. The outer response was parsed, but the inner payload was not. Parse it with `json.loads`, inside `try/except json.JSONDecodeError`, because model text is not always valid JSON.',
        topic: 'l2m3',
      },
      {
        id: 'l2b-q2', type: 'mc',
        q: 'Line 3 of the script reads API_KEY = "a9f3c1..." and the repository is about to become public. The key has been in the git history for a month. What is the right move?',
        options: [
          'Read the key with os.environ, keep it in a git-ignored .env file locally, and revoke and rotate the old key',
          'Delete line 3 and push a new commit',
          'Base64-encode the key so it is not readable',
          'Rename the variable to something less obvious',
        ],
        answer: 0,
        explain: 'Once committed, a key lives in history and must be treated as compromised: revoke and rotate it, then load secrets from the environment. Encoding or renaming hides nothing — base64 is trivially reversible.',
        topic: 'l2m4',
      },
      {
        id: 'l2b-q3', type: 'mc',
        q: 'A loop adds up r["confidence"] over 5,000 parsed records and crashes on record 37, which has no "confidence" field. What is the best fix?',
        options: [
          'Wrap the whole loop in try/except: pass',
          'Delete record 37 by hand and rerun',
          'Use r.get("confidence"), skip records where it is None, and count how many were skipped',
          'Set every missing confidence to 1.0',
        ],
        answer: 2,
        explain: '`.get()` avoids the crash, and counting the skipped records keeps the data problem visible. A bare except around the loop stops at the first error and hides it, hand edits do not scale, and inventing 1.0 corrupts the average.',
        topic: 'l2m2',
      },
      {
        id: 'l2b-q4', type: 'mc',
        q: 'df["score"].mean() raises a TypeError. Inspecting the column shows strings such as "0.91", "0.78", and "n/a". Which fix gives a correct average?',
        options: [
          'df["score"].astype(str).mean()',
          'pd.to_numeric(df["score"], errors="coerce").mean(), which turns "n/a" into NaN and skips it',
          'Replace "n/a" with 0, then take the mean',
          'Sort the column first, then take the mean',
        ],
        answer: 1,
        explain: '`pd.to_numeric(..., errors="coerce")` converts valid numbers and turns unparseable values into NaN, and `.mean()` skips NaN by default. Replacing "n/a" with 0 silently drags the average down. Also report how many values were missing.',
        topic: 'l2m3',
      },
      {
        id: 'l2b-q5', type: 'short',
        q: 'The final step calls the model API 2,000 times. Sometimes a single call hangs forever, and sometimes the run dies on a 429 response. Name two changes that make this loop robust.',
        keywords: [
          ['timeout', 'time out', 'time-out', 'time limit'],
          ['retry', 'retries', 'backoff', 'back off', 'back-off', 'wait', 'sleep', 'delay', 'slow', 'pause', 'throttl', 'rate'],
        ],
        min: 2,
        sample: 'Pass a timeout to every request so a stuck call fails instead of hanging, and catch 429 (and 5xx) responses and retry them with exponential backoff while pacing the request rate.',
        explain: 'The two fixes are a request `timeout` (so hangs become catchable errors) and retries with exponential backoff plus rate pacing (so rate limits are survived instead of fatal).',
        topic: 'l2m4',
      },
    ],
    project: null,
  },
  review: [
    { missionId: 'l2m1', tip: 'Rewrite the review-cleaning example from memory, then predict the word-count challenge output again without looking.' },
    { missionId: 'l2m2', tip: 'Create a fresh virtual environment, install one package, and write a function that converts text to a float using try/except ValueError.' },
    { missionId: 'l2m3', tip: 'Parse a small JSON string with json.loads, then practice head, shape, value_counts, filtering, and isna on any CSV file.' },
    { missionId: 'l2m4', tip: 'Write down what 200, 400, 401, 429, and 5xx each tell you, and move any hard-coded key in your own projects into an environment variable.' },
  ],
};
