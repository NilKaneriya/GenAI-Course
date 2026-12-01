// Level 3 — Machine Learning Essentials (Data Delta)
export default {
  id: 'l3',
  num: 3,
  title: 'Machine Learning Essentials',
  region: 'Data Delta',
  tagline: 'How machines learn from examples, and how to tell when they have not.',
  overview:
    'Generative models are machine learning models, so the core ideas carry straight over: data, features, loss, optimization, and honest evaluation. This level gives you the vocabulary and the diagnostic instincts to split data correctly, read training results, and choose metrics that reflect what really matters.',
  objectives: [
    'Classify a problem as supervised, unsupervised, or reinforcement learning and identify its features and label',
    'Split data into training, validation, and test sets and diagnose overfitting and underfitting',
    'Explain how a loss function and gradient descent train a model, and how the learning rate changes the outcome',
    'Compute accuracy, precision, recall, and F1 from a confusion matrix and choose the metric that fits the problem',
  ],
  skills: ['ml'],
  missions: [
    {
      id: 'l3m1',
      title: 'What machine learning is',
      goal: 'Identify the learning type, the features, and the label for a real problem.',
      minutes: 12,
      skill: 'ml',
      visual: null,
      visualCaption: '',
      sections: [
        {
          h: 'Rules from examples',
          body:
            'In traditional programming you write the rules yourself: `if "free money" in email: mark_spam()`. In **machine learning** you supply many examples with the right answers, and an algorithm finds the rules for you. The result is a **model**: a function whose parameters were learned from data.\n\nA model is only as good as its examples. Biased, noisy, or unrepresentative data produces a model with the same problems, no matter how clever the algorithm.',
        },
        {
          h: 'Three ways to learn',
          body:
            '- **Supervised learning** — every example has a known answer, the **label**. Predicting a category is **classification** (spam or not); predicting a number is **regression** (a house price).\n- **Unsupervised learning** — no labels; the algorithm finds structure on its own, such as **clustering** customers into groups.\n- **Reinforcement learning** — an agent takes actions in an environment and learns from **rewards**, like a program that learns a game by playing it.\n\nLLM pre-training is **self-supervised**: the label at each position is simply the next token of the text, so no human labeling is needed.',
        },
        {
          h: 'Features and labels',
          body:
            '**Features** are the inputs the model sees; the **label** (or target) is what it must predict. For a loan-default model:\n\n- Features: income, existing debt, years employed, loan amount.\n- Label: defaulted, yes or no.\n\nEach row of data is one **example**. Choosing informative features and cleaning them often matters more than choosing a fancier algorithm. Deep learning (Level 4) goes further and learns useful features by itself from raw inputs such as pixels or tokens.',
        },
      ],
      terms: [
        { term: 'Model', def: 'A function with learned parameters that maps inputs to predictions.' },
        { term: 'Feature', def: 'An input variable the model uses, such as word count or price.' },
        { term: 'Label', def: 'The correct answer for an example, which a supervised model learns to predict.' },
        { term: 'Classification', def: 'Supervised learning that predicts a category.' },
        { term: 'Regression', def: 'Supervised learning that predicts a continuous number.' },
      ],
      example: {
        title: 'A tiny labeled dataset',
        lang: 'text',
        code:
          'features ------------------------------------------   label\nword_count  has_link  exclamations  known_sender       is_spam\n       120         0             0             1       0\n        35         1             4             0       1\n        80         1             0             1       0\n        22         1             6             0       1',
        note: 'Each row is one example. A supervised classifier learns how the four feature columns relate to the label, then predicts the label for new emails it has never seen.',
      },
      check: [
        {
          id: 'l3m1-p1', type: 'mc',
          q: 'A store wants to group its customers by purchase behavior but has no predefined groups. Which approach fits?',
          options: ['Supervised classification', 'Supervised regression', 'Unsupervised clustering', 'Reinforcement learning'],
          answer: 2,
          explain: 'With no labels to learn from, the task is to discover structure, which is unsupervised learning. Clustering groups similar customers together.',
          topic: 'l3m1',
        },
        {
          id: 'l3m1-p2', type: 'mc',
          q: 'You predict how many minutes a food delivery will take from distance, time of day, and weather. What is the label, and what type of task is this?',
          options: ['Delivery minutes; regression', 'Weather; classification', 'Distance; regression', 'There is no label; clustering'],
          answer: 0,
          explain: 'The value you want to predict, delivery minutes, is the label, and because it is a continuous number the task is regression. Distance, time of day, and weather are features.',
          topic: 'l3m1',
        },
        {
          id: 'l3m1-p3', type: 'mc',
          q: 'Why does LLM pre-training not need humans to label billions of examples?',
          options: [
            'It uses reinforcement learning only',
            'The next token in the text serves as the label (self-supervised learning)',
            'It does not use any labels or loss function',
            'It copies labels from search results',
          ],
          answer: 1,
          explain: 'In self-supervised learning the data provides its own labels: for every position in a text, the true next token is the answer the model is trained to predict.',
          topic: 'l3m1',
        },
      ],
      drill: [
        {
          id: 'l3m1-d1', type: 'mc',
          q: 'A music app wants two things: predict how many minutes each user will listen tomorrow, and discover groups of users with similar taste when no groups are defined in advance. Which pair of task types is this?',
          options: ['Classification, then regression', 'Clustering, then reinforcement learning', 'Regression, then classification', 'Regression, then clustering'],
          answer: 3,
          explain: 'Minutes listened is a number predicted from labeled history, so it is regression. Finding groups that nobody defined in advance has no labels to learn from, so it is unsupervised clustering.',
          topic: 'l3m1',
        },
        {
          id: 'l3m1-d2', type: 'short',
          q: 'You want to predict whether a flight will be delayed by more than 30 minutes. Name two useful features and the label.',
          keywords: [
            ['weather', 'time', 'hour', 'day', 'month', 'season', 'airport', 'route', 'distance', 'airline', 'carrier', 'traffic', 'congestion', 'aircraft', 'previous', 'history', 'departure', 'holiday'],
            ['label', 'target', 'delayed', 'delay', 'late', 'yes or no', 'on time'],
          ],
          min: 2,
          sample: 'Features: the departure hour and the weather at the airport. Label: whether the flight was delayed by more than 30 minutes, yes or no.',
          explain: 'Features are facts known before the flight leaves, such as time, weather, route, or airport traffic. The label is the answer to predict: delayed by more than 30 minutes or not, which makes this a classification task.',
          topic: 'l3m1',
        },
        {
          id: 'l3m1-d3', type: 'mc',
          q: 'Which training setup is self-supervised?',
          options: [
            'Annotators tag 50,000 photos as cat or dog',
            'A robot gets +1 each time it stacks a block',
            'A model hides one word in each sentence and learns to fill it back in',
            'An algorithm groups news articles by topic without any labels',
          ],
          answer: 2,
          explain: 'The hidden word comes from the text itself, so the data supplies its own labels with no human tagging, the same trick as next-token prediction in LLM pre-training. The other options are supervised, reinforcement, and unsupervised learning.',
          topic: 'l3m1',
        },
      ],
      diagram: {
        type: 'tree',
        title: 'The machine learning family',
        caption: 'Each branch learns from a different kind of feedback. Tap a branch to see what its data looks like and a typical task.',
        root: {
          label: 'Machine learning',
          detail: 'Algorithms that learn a model’s parameters from data instead of following hand-written rules. The branches differ in what feedback the data provides.',
          tone: 'model',
          children: [
            {
              label: 'Supervised',
              detail: 'Every example comes with the right answer, its label. The model learns to predict that label for examples it has never seen.',
              tone: 'data',
              children: [
                { label: 'Classification', detail: 'The label is a category: spam or not, which of ten digits. The model outputs a class, often with a probability.', tone: 'output' },
                { label: 'Regression', detail: 'The label is a number: a house price, delivery minutes. The model outputs a continuous value.', tone: 'output' },
              ],
            },
            {
              label: 'Unsupervised',
              detail: 'No labels at all. The algorithm finds structure on its own, so a person must judge whether that structure is useful.',
              tone: 'data',
              children: [
                { label: 'Clustering', detail: 'Groups similar examples, such as customers with similar buying habits, without being told what the groups should be.', tone: 'output' },
              ],
            },
            {
              label: 'Reinforcement',
              detail: 'An agent takes actions and receives rewards or penalties. There are no labeled examples, only feedback on how its actions turned out.',
              tone: 'human',
              children: [
                { label: 'Game-playing agent', detail: 'A program that plays many practice games learns which moves tend to lead to wins, guided only by the score.', tone: 'output' },
              ],
            },
            {
              label: 'Self-supervised',
              detail: 'A twist on supervised learning: the data labels itself. Hide part of the input and train the model to predict it.',
              tone: 'model',
              children: [
                { label: 'Next-token prediction', detail: 'In LLM pre-training, the true next token at every position is the label, so ordinary text yields billions of free training examples.', tone: 'output' },
              ],
            },
          ],
        },
      },
      lab: {
        title: 'Learn a spam rule from examples',
        lang: 'python',
        goal: 'See learning in its simplest form: try many candidate rules and keep the one that best fits labeled examples.',
        minutes: 8,
        code: '# Supervised learning in miniature: learn a spam rule from labeled examples.\n# Each example is (exclamation_marks, is_spam): one feature, then the label.\nemails = [(0, 0), (1, 0), (4, 1), (2, 0), (6, 1),\n          (5, 1), (1, 0), (3, 1), (5, 0), (0, 0)]\n\ndef predict(marks, t):\n    # The rule: call it spam when there are MORE than t exclamation marks\n    return 1 if marks > t else 0\n\ndef accuracy(data, t):\n    # Share of examples where the rule agrees with the label\n    correct = sum(1 for marks, label in data if predict(marks, t) == label)\n    return round(correct / len(data), 2)\n\n# A rule written by hand: any exclamation mark at all means spam\nprint("hand-written rule t = 0, accuracy:", accuracy(emails, 0))\n\n# TODO (step 3): try every threshold t from 0 to 6 on `data`\n# and return the one with the highest accuracy (the first one if tied)\ndef learn_threshold(data):\n    return 0\n\nbest = learn_threshold(emails)\nprint("learned t =", best, "accuracy:", accuracy(emails, best))\n',
        steps: [
          { do: 'Press **Run**. A hand-written rule, "any exclamation mark means spam" (t = 0), gets 0.6 accuracy. Which emails does it get wrong?', hint: 'Look for examples with 1 or 2 exclamation marks whose label is 0: the rule calls them spam.', check: { type: 'run' } },
          { do: 'Learning means trying rules and keeping the best one. Add this line right under the first `print` and run: `for t in range(7): print("t =", t, "accuracy:", accuracy(emails, t))`. Which threshold scores highest?', hint: 'Paste the line exactly as shown, with no indentation, directly below the line that prints the hand-written rule.', check: { type: 'output', includes: 't = 2 accuracy: 0.9' } },
          { do: 'Now let the code do the choosing. Finish `learn_threshold(data)` so it tries every `t` from 0 to 6 on `data` and returns the most accurate one (the first one if two are tied).', hint: 'Keep two variables: the best t so far and its accuracy. Loop over range(7) and replace them only when accuracy(data, t) is strictly higher.', check: { type: 'tests', tests: [{ call: 'learn_threshold(emails)', expect: 2 }, { call: 'learn_threshold([(3, 0), (4, 0), (6, 1)])', expect: 4 }, { call: 'learn_threshold([(1, 0), (2, 0), (5, 1), (6, 1)])', expect: 2 }] } },
          { do: 'Even the learned rule stops at 0.9. Why can no threshold on this one feature reach 1.0?', hint: 'Find the example with 5 exclamation marks and label 0, and compare it with its neighbours.', check: { type: 'choice', options: ['The search only tried 7 thresholds', 'One email has 5 marks but is not spam, so no single cut-off separates every example', 'The training set is too large', 'The rule needs a learning rate'], answer: 1, explain: 'The (5, 0) email sits among the spam examples. Real data is noisy and one feature is rarely enough: adding features such as "has a link" or "known sender" would help more than a cleverer threshold.' } },
        ],
        solution: '# Supervised learning in miniature: learn a spam rule from labeled examples.\n# Each example is (exclamation_marks, is_spam): one feature, then the label.\nemails = [(0, 0), (1, 0), (4, 1), (2, 0), (6, 1),\n          (5, 1), (1, 0), (3, 1), (5, 0), (0, 0)]\n\ndef predict(marks, t):\n    # The rule: call it spam when there are MORE than t exclamation marks\n    return 1 if marks > t else 0\n\ndef accuracy(data, t):\n    # Share of examples where the rule agrees with the label\n    correct = sum(1 for marks, label in data if predict(marks, t) == label)\n    return round(correct / len(data), 2)\n\n# A rule written by hand: any exclamation mark at all means spam\nprint("hand-written rule t = 0, accuracy:", accuracy(emails, 0))\nfor t in range(7): print("t =", t, "accuracy:", accuracy(emails, t))\n\ndef learn_threshold(data):\n    best_t, best_acc = 0, -1\n    for t in range(7):\n        acc = accuracy(data, t)\n        if acc > best_acc:\n            best_t, best_acc = t, acc\n    return best_t\n\nbest = learn_threshold(emails)\nprint("learned t =", best, "accuracy:", accuracy(emails, best))\n',
        takeaway: 'Machine learning replaces hand-written rules with rules chosen to fit labeled examples, and the data itself, its noise and its features, limits how good any rule can be.',
      },
      challengeId: null,
    },
    {
      id: 'l3m2',
      title: 'Data splits and generalization',
      goal: 'Split a dataset correctly and diagnose overfitting or underfitting from training and validation results.',
      minutes: 15,
      skill: 'ml',
      visual: null,
      visualCaption: '',
      sections: [
        {
          h: 'Generalization is the goal',
          body:
            'A model is useful only if it performs well on **new** data: this is **generalization**. Scoring it on the examples it trained on is like grading students with the exact questions they memorized.\n\nSo split the data before training:\n\n- **Training set** (e.g. 70–80%) — used to fit the parameters.\n- **Validation set** (e.g. 10–15%) — used to compare models and tune **hyperparameters** such as the learning rate or model size.\n- **Test set** (e.g. 10–15%) — used **once**, at the end, for an honest final score.',
        },
        {
          h: 'Underfitting and overfitting',
          body:
            'Compare training and validation performance:\n\n- **Underfitting** — poor on both. The model is too simple or undertrained to capture the pattern.\n- **Overfitting** — excellent on training, clearly worse on validation. The model memorized noise and quirks of its training examples.\n- **Good fit** — strong on both, with a small gap.\n\nDuring training, overfitting often appears as training loss still falling while validation loss starts to **rise**.',
        },
        {
          h: 'What to do about it',
          body:
            '**Overfitting fixes:** get more or more varied data, use a simpler model, add regularization (a penalty on complexity), or stop training when validation loss stops improving (**early stopping**).\n\n**Underfitting fixes:** use a more capable model, add better features, or train longer.\n\nIf you keep tuning against the test set, it quietly becomes a second validation set and the final score turns optimistic. Keep the test set locked away until the end.',
        },
        {
          h: 'Data leakage',
          body:
            '**Leakage** happens when information the model would not have in real use sneaks into training: duplicate rows in both training and test sets, a feature computed from the label, or future data used to predict the past. Scores look amazing, then collapse in production.\n\nSplit by time for forecasting, and by user or document when the same source appears many times, so the test set truly represents unseen cases.',
        },
      ],
      terms: [
        { term: 'Validation set', def: 'Held-out data used to compare models and tune hyperparameters during development.' },
        { term: 'Test set', def: 'Held-out data used once, at the end, to estimate real-world performance.' },
        { term: 'Overfitting', def: 'Fitting the training data so closely, noise included, that performance on new data suffers.' },
        { term: 'Underfitting', def: 'Being too simple or undertrained to capture the pattern, so performance is poor even on training data.' },
        { term: 'Data leakage', def: 'Information unavailable at prediction time slipping into training, inflating evaluation scores.' },
      ],
      example: {
        title: 'Reading train and validation scores',
        lang: 'text',
        code:
          'Model            Train acc   Val acc   Diagnosis\n---------------  ---------   -------   ---------------------------\nLinear model        71%        70%     underfitting (both low)\nSmall network       90%        88%     good fit (small gap)\nHuge network      99.8%        76%     overfitting (large gap)',
        note: 'The diagnosis comes from comparing the two columns. A training score on its own tells you almost nothing about real-world performance.',
      },
      check: [
        {
          id: 'l3m2-p1', type: 'mc',
          q: 'A model scores 99% accuracy on its training data and 68% on validation data. What is the most likely diagnosis?',
          options: ['Underfitting', 'A good fit', 'The validation set is too easy', 'Overfitting'],
          answer: 3,
          explain: 'A large gap between excellent training and much weaker validation performance is the signature of overfitting: the model memorized the training examples instead of learning the general pattern.',
          topic: 'l3m2',
        },
        {
          id: 'l3m2-p2', type: 'mc',
          q: 'A teammate tried 50 hyperparameter settings and reports the best test-set accuracy among them as the final result. What is wrong?',
          options: [
            'Nothing; the test set is the most accurate measure',
            'Choosing by test score makes it optimistic; tune on the validation set and use the test set once at the end',
            'They should have reported training accuracy instead',
            'Fifty settings is too few to find a good model',
          ],
          answer: 1,
          explain: 'Picking the best of 50 runs by test score fits the choice to the test set, so the number overstates real performance. The validation set exists for exactly this selection step.',
          topic: 'l3m2',
        },
        {
          id: 'l3m2-p3', type: 'short',
          q: 'A model scores 55% on training data and 54% on validation data for a task where 90% is achievable. What is the problem, and what would you try?',
          keywords: [
            ['underfit', 'too simple', 'not complex', 'high bias', 'not learn', 'capacity', 'too small', 'too weak'],
            ['bigger', 'larger', 'more complex', 'more powerful', 'more capable', 'features', 'train longer', 'longer', 'more epochs', 'deeper', 'more layers', 'more parameters'],
          ],
          min: 2,
          sample: 'The model is underfitting: it is poor on both training and validation data. I would try a more capable model, better features, or training for longer.',
          explain: 'Low scores on both sets with no gap point to underfitting. Fixes add capacity or information: a larger model, better features, or more training.',
          topic: 'l3m2',
        },
      ],
      drill: [
        {
          id: 'l3m2-d1', type: 'order',
          q: 'Put the steps of an honest model-building workflow in order.',
          items: [
            'Remove duplicate rows from the dataset',
            'Split into training, validation, and test sets',
            'Fit candidate models on the training set',
            'Choose the best model and settings on the validation set',
            'Score the chosen model once on the test set',
          ],
          explain: 'Deduplicate before splitting so no example lands in two sets, and split before any training. Models learn from the training set, choices are made on the validation set, and the test set is opened once at the end for an honest score.',
          topic: 'l3m2',
        },
        {
          id: 'l3m2-d2', type: 'mc',
          q: 'A model scores 99% on training data and 70% on validation data. Which change is LEAST likely to help?',
          options: [
            'Collect more, and more varied, training data',
            'Switch to a larger model with more layers',
            'Stop training when validation loss stops improving',
            'Use a simpler model or add regularization',
          ],
          answer: 1,
          explain: 'The large gap means overfitting: the model already memorizes too well, and a larger model can memorize even more. More data, early stopping, a simpler model, and regularization all push it toward the general pattern instead.',
          topic: 'l3m2',
        },
        {
          id: 'l3m2-d3', type: 'short',
          q: 'A model that predicts which customers will buy again scores 97% on validation, but many customers have rows in both the training and the validation set. Why is that score suspicious, and how should you split instead?',
          keywords: [
            ['leak', 'memor', 'already seen', 'seen before', 'same customer', 'recogni', 'optimistic', 'inflat', 'too high', 'overestimat', 'cheat'],
            ['by customer', 'per customer', 'customer level', 'group', 'each customer', 'separate customer', 'different customer', 'new customer', 'unseen customer', 'one set'],
          ],
          min: 2,
          sample: 'It is data leakage: the model has already seen those same customers during training, so the score is inflated. Split by customer, so each customer appears in only one set.',
          explain: 'When the same source appears on both sides of the split, the model can recognize it instead of generalizing. Split by customer (or user, or document) so validation contains only truly unseen cases.',
          topic: 'l3m2',
        },
      ],
      diagram: {
        type: 'flow',
        title: 'From raw data to an honest score',
        caption: 'Press Play to follow the data. Notice that the test set is touched only once, at the very end.',
        steps: [
          { label: 'Raw dataset', sub: 'clean it first', detail: 'Remove duplicates and broken rows before splitting. A duplicate that lands in both training and test lets the model recognize test answers.', tone: 'data' },
          { label: 'Split', sub: 'before any training', detail: 'Divide the data, for example 80 / 10 / 10. Split by date for forecasting, and by user when one person has many rows, so held-out data is truly unseen.', tone: 'process' },
          { label: 'Training set', sub: 'fits the parameters', detail: 'The only data the model learns from. A high score here proves little on its own, because a model can simply memorize it.', tone: 'data' },
          { label: 'Validation set', sub: 'compare and tune', detail: 'Used to pick models, hyperparameters, and when to stop. Comparing its score with the training score is how you spot overfitting or underfitting.', tone: 'process' },
          { label: 'Test set', sub: 'opened once', detail: 'Used once, after every choice is made, for the final score. Tune against it and it quietly stops being honest.', tone: 'risk' },
          { label: 'Real world', sub: 'new, unseen data', detail: 'What you actually care about. A test set that resembles real use is your best estimate of how the model will do here.', tone: 'output' },
        ],
        arrows: ['deduplicate, then', 'about 80%', 'candidate models', 'best model only', 'ship if it holds up'],
      },
      lab: {
        title: 'Catch an overfitting model',
        lang: 'python',
        goal: 'Split a dataset, score three models on training and validation data, and write the function that diagnoses each one.',
        minutes: 9,
        code: '# Each example: (hours_studied, passed_exam). Mostly "5+ hours passes", plus some noise.\ndata = [(6.5, 1), (2.0, 0), (8.0, 1), (4.5, 0), (3.0, 1),\n        (9.0, 1), (1.5, 0), (5.5, 1), (2.5, 0), (7.0, 0),\n        (4.0, 0), (6.0, 1), (3.5, 0), (9.5, 1), (5.0, 1),\n        (1.0, 0), (7.5, 1), (8.5, 1), (0.5, 0), (4.8, 1)]\n\n# Deterministic split: every 4th example is held out for validation\ntrain = [row for i, row in enumerate(data) if i % 4 != 0]\nval = [row for i, row in enumerate(data) if i % 4 == 0]\nprint("train:", len(train), "examples   val:", len(val), "examples")\n\nmemory = {h: y for h, y in train}   # the memorizer stores every training answer\nmodels = {\n    "lazy": lambda h: 0,                        # always says "fail"\n    "rule": lambda h: 1 if h >= 5 else 0,       # one simple cut-off\n    "memorizer": lambda h: memory.get(h, 0),    # recall the answer, else say "fail"\n}\n\ndef accuracy(model, rows):\n    return round(sum(model(h) == y for h, y in rows) / len(rows), 2)\n\n# TODO (step 3): return "underfitting" if train_acc < 0.7, otherwise\n# "overfitting" if train_acc - val_acc > 0.1, otherwise "good fit"\ndef diagnose(train_acc, val_acc):\n    return "good fit"\n\nfor name, model in models.items():\n    tr, va = accuracy(model, train), accuracy(model, val)\n    print(f"{name:10} train {tr:.2f}   val {va:.2f}   -> {diagnose(tr, va)}")\n',
        steps: [
          { do: 'Press **Run**. The data is split 15 / 5, and three models are scored on both sets. If you looked only at the **train** column, which model would you pick?', hint: 'Find the highest number in the train column, then look at the same model’s val number.', check: { type: 'run' } },
          { do: 'The memorizer scores 1.00 on training but only 0.40 on validation. Why?', hint: 'Look at what the memorizer does with an input it has never seen.', check: { type: 'choice', options: ['The validation set is too small to count', 'It stored the exact training answers and has no real rule for new inputs, so it falls back to saying "fail"', 'Its learning rate is too high', 'Validation data is always harder than training data'], answer: 1, explain: 'Every validation example is new, so `memory.get` finds nothing and returns 0. Perfect recall of the training set says nothing about new cases: that is overfitting in its purest form.' } },
          { do: 'Every row says "good fit", which cannot be right. Finish `diagnose(train_acc, val_acc)` using the rules in the comment above it.', hint: 'Check the underfitting condition first, then the size of the gap between train and val. Two if statements and a final return are enough.', check: { type: 'tests', tests: [{ call: 'diagnose(0.47, 0.4)', expect: 'underfitting' }, { call: 'diagnose(1.0, 0.4)', expect: 'overfitting' }, { call: 'diagnose(0.87, 0.8)', expect: 'good fit' }, { call: 'diagnose(0.99, 0.68)', expect: 'overfitting' }, { call: 'diagnose(0.92, 0.9)', expect: 'good fit' }] } },
          { do: 'Run again. Each model should now get a different diagnosis. Which one would you keep?', hint: 'If a row still says "good fit" when it should not, check that `diagnose` returns a string on every path.', check: { type: 'output', includes: ['-> underfitting', '-> good fit', '-> overfitting'] } },
          { do: 'You keep the rule model (0.87 train, 0.80 val). Your manager wants one honest number for how it will do on next year’s students. What should you report?', hint: 'The validation set already helped you choose this model. Which data has never influenced any decision?', check: { type: 'choice', options: ['Its score on a separate test set that was never used for any choice', 'The validation score, 0.80', 'The training score, 0.87', 'The average of the training and validation scores'], answer: 0, explain: 'You picked the rule model because of its validation score, so that number is slightly optimistic. A test set kept aside until the very end gives the honest estimate.' } },
        ],
        solution: '# Each example: (hours_studied, passed_exam). Mostly "5+ hours passes", plus some noise.\ndata = [(6.5, 1), (2.0, 0), (8.0, 1), (4.5, 0), (3.0, 1),\n        (9.0, 1), (1.5, 0), (5.5, 1), (2.5, 0), (7.0, 0),\n        (4.0, 0), (6.0, 1), (3.5, 0), (9.5, 1), (5.0, 1),\n        (1.0, 0), (7.5, 1), (8.5, 1), (0.5, 0), (4.8, 1)]\n\n# Deterministic split: every 4th example is held out for validation\ntrain = [row for i, row in enumerate(data) if i % 4 != 0]\nval = [row for i, row in enumerate(data) if i % 4 == 0]\nprint("train:", len(train), "examples   val:", len(val), "examples")\n\nmemory = {h: y for h, y in train}   # the memorizer stores every training answer\nmodels = {\n    "lazy": lambda h: 0,                        # always says "fail"\n    "rule": lambda h: 1 if h >= 5 else 0,       # one simple cut-off\n    "memorizer": lambda h: memory.get(h, 0),    # recall the answer, else say "fail"\n}\n\ndef accuracy(model, rows):\n    return round(sum(model(h) == y for h, y in rows) / len(rows), 2)\n\ndef diagnose(train_acc, val_acc):\n    if train_acc < 0.7:\n        return "underfitting"\n    if train_acc - val_acc > 0.1:\n        return "overfitting"\n    return "good fit"\n\nfor name, model in models.items():\n    tr, va = accuracy(model, train), accuracy(model, val)\n    print(f"{name:10} train {tr:.2f}   val {va:.2f}   -> {diagnose(tr, va)}")\n',
        takeaway: 'Never trust a training score on its own: compare it with held-out validation data, and keep a test set untouched for the final, honest number.',
      },
      challengeId: null,
    },
    {
      id: 'l3m3',
      title: 'Loss functions and gradient descent',
      goal: 'Explain how a loss function and gradient descent adjust parameters, and predict the effect of the learning rate.',
      minutes: 16,
      skill: 'ml',
      visual: 'gradient',
      visualCaption:
        'Start with a small learning rate and watch the point creep downhill. Then try a medium rate that settles quickly, and finally a rate that is too large: the steps overshoot the minimum, bounce from side to side, and may fly off entirely.',
      sections: [
        {
          h: 'Loss: one number for "how wrong"',
          body:
            'A **loss function** turns a model’s errors into a single number that training tries to make as small as possible.\n\n- **Mean squared error (MSE)** for regression: the average of `(prediction − target)²`. Squaring makes large misses count much more than small ones.\n- **Cross-entropy** (log loss) for classification: small when the model gives the correct class high probability, very large when it is confidently wrong.\n\nLLMs are trained with cross-entropy on the next token: the loss is low when the model gave high probability to the token that actually came next.',
        },
        {
          h: 'Gradient descent: walk downhill',
          body:
            'Picture the loss as a landscape over all possible parameter values. The **gradient** is the slope at your current position: it points in the direction where the loss increases fastest. Gradient descent repeatedly steps the other way:\n\n```text\nw_new = w − learning_rate × gradient\n```\n\nEach step makes the loss a little smaller. Repeat thousands of times and the parameters settle near a minimum. In practice the gradient is computed on a small random **mini-batch** of examples rather than the whole dataset: cheaper, slightly noisy, and it works well.',
        },
        {
          h: 'The learning rate',
          body:
            'The **learning rate** sets the step size, and it is the most important training setting to get right:\n\n- **Too small** — the loss falls very slowly; training wastes time and may stall.\n- **About right** — the loss drops quickly, then levels off smoothly.\n- **Too large** — steps overshoot the minimum, the loss bounces or climbs, and values can blow up to `NaN`.\n\nA common workflow is to try values spaced by factors of 10 (0.1, 0.01, 0.001) and compare validation loss.',
        },
      ],
      terms: [
        { term: 'Loss function', def: 'A formula that scores how wrong a model’s predictions are; training minimizes it.' },
        { term: 'Mean squared error', def: 'The average of squared differences between predictions and targets, used for regression.' },
        { term: 'Cross-entropy', def: 'A classification loss that heavily penalizes giving low probability to the correct class.' },
        { term: 'Gradient', def: 'The direction and rate of steepest increase of the loss with respect to the parameters.' },
        { term: 'Learning rate', def: 'The step size used when updating parameters against the gradient.' },
      ],
      example: {
        title: 'One parameter, three learning rates',
        lang: 'python',
        code:
          '# Fit y = w * x by gradient descent on mean squared error\nxs = [1, 2, 3, 4]\nys = [2, 4, 6, 8]          # the true w is 2\n\ndef train(lr, steps=20):\n    w = 0.0\n    for _ in range(steps):\n        grad = sum(2 * (w * x - y) * x for x, y in zip(xs, ys)) / len(xs)\n        w = w - lr * grad\n    return w\n\nfor lr in [0.001, 0.05, 0.2]:\n    print(lr, round(train(lr), 3))\n# 0.001 0.522         too small: barely moved\n# 0.05 2.0            good: converged to the true value\n# 0.2 -2097150.0      too large: every step overshoots further',
        note: 'Same data, same model, same number of steps. Only the learning rate changed, and it decided between crawling, converging, and exploding.',
      },
      check: [
        {
          id: 'l3m3-p1', type: 'mc',
          q: 'In the first few steps, training loss goes 2.3, 4.8, 19.6, then NaN. What is the most likely cause?',
          options: ['The learning rate is too small', 'The learning rate is too large', 'The model is underfitting', 'The test set leaked into training'],
          answer: 1,
          explain: 'A loss that grows rapidly and then becomes NaN means each update overshoots the minimum by more than the last. Lowering the learning rate is the first fix to try.',
          topic: 'l3m3',
        },
        {
          id: 'l3m3-p2', type: 'mc',
          q: 'Predictions are [3, 5] and targets are [1, 5]. What is the mean squared error?',
          options: ['1', '4', '2', '0.5'],
          answer: 2,
          explain: 'The errors are 2 and 0, the squared errors are 4 and 0, and their mean is (4 + 0) / 2 = 2.',
          topic: 'l3m3',
        },
        {
          id: 'l3m3-p3', type: 'mc',
          q: 'In the update w_new = w − learning_rate × gradient, why is the gradient subtracted?',
          options: [
            'The gradient points toward increasing loss, so moving against it reduces the loss',
            'Subtracting keeps the weights positive',
            'It makes the learning rate shrink over time',
            'The gradient is always negative',
          ],
          answer: 0,
          explain: 'The gradient points uphill on the loss surface. Stepping in the opposite direction is what makes the loss go down.',
          topic: 'l3m3',
        },
      ],
      drill: [
        {
          id: 'l3m3-d1', type: 'order',
          q: 'Put one step of gradient descent in order.',
          items: [
            'Make predictions with the current weights',
            'Measure the loss against the targets',
            'Compute the gradient of the loss for each weight',
            'Move each weight a small step against its gradient',
          ],
          explain: 'You need predictions to measure the loss, the loss to compute gradients, and the gradients to know which way to move. Then the loop starts again with the new weights.',
          topic: 'l3m3',
        },
        {
          id: 'l3m3-d2', type: 'mc',
          q: 'Model A misses each of 4 targets by exactly 1. Model B is perfect on 3 targets and misses the 4th by 4. Which has the lower mean squared error?',
          options: [
            'Model A: its MSE is 1, while B’s is 4',
            'Model B, because it is perfect on most targets',
            'They are tied, because both have a total error of 4',
            'Model A: its MSE is 0.25, while B’s is 1',
          ],
          answer: 0,
          explain: 'A: (1 + 1 + 1 + 1) / 4 = 1. B: (0 + 0 + 0 + 16) / 4 = 4. Squaring makes one big miss count far more than several small ones, so MSE prefers A even though B is exactly right more often.',
          topic: 'l3m3',
        },
        {
          id: 'l3m3-d3', type: 'short',
          q: 'Training loss jumps up and down from step to step and never settles near a low value. What would you change first, and why?',
          keywords: [
            ['learning rate', 'step size', 'lr'],
            ['lower', 'reduce', 'smaller', 'decrease', 'cut', 'shrink', 'divide'],
            ['overshoot', 'too big', 'too large', 'jump over', 'past the minimum', 'bounc'],
          ],
          min: 2,
          sample: 'Lower the learning rate: the steps are too large, so each update overshoots the minimum and the loss bounces around instead of settling.',
          explain: 'A bouncing loss means each update jumps past the minimum. Reducing the learning rate, for example by a factor of 10, shrinks the steps so the loss can settle.',
          topic: 'l3m3',
        },
      ],
      diagram: {
        type: 'cycle',
        title: 'One lap of gradient descent',
        caption: 'Press Play to go around the loop. Training repeats it thousands of times, and the learning rate sets the size of every step.',
        steps: [
          { label: 'Current weights', sub: 'start from a guess', detail: 'Training begins from a guess, often small random numbers. Every lap of the loop nudges these values a little.', tone: 'model' },
          { label: 'Predict', sub: 'on a mini-batch', detail: 'Run the model on a small batch of examples with the current weights. Using a batch instead of the full dataset makes each lap cheap.', tone: 'process' },
          { label: 'Measure loss', sub: 'one number', detail: 'Compare predictions with targets using MSE or cross-entropy. Big or confident misses make the loss large.', tone: 'risk' },
          { label: 'Compute gradient', sub: 'which way is uphill', detail: 'For every weight, the gradient says how the loss would change if that weight grew slightly. It points uphill, toward more loss.', tone: 'process' },
          { label: 'Step downhill', sub: 'w − lr × gradient', detail: 'Move each weight a small step against its gradient. Too small a learning rate crawls; too large overshoots and can blow up.', tone: 'output' },
        ],
        arrows: ['run the model', 'compare with targets', 'find the slope', 'scale by learning rate', 'new weights, next lap'],
      },
      lab: {
        title: 'Gradient descent by hand',
        lang: 'python',
        goal: 'Write the loss function, watch gradient descent pull a weight toward its best value, and see the learning rate decide the outcome.',
        minutes: 8,
        code: '# Fit the model  prediction = w * x  to four points.\n# The data follows y = 3x, so the best w is 3 and the best possible loss is 0.\nxs = [1.0, 2.0, 3.0, 4.0]\nys = [3.0, 6.0, 9.0, 12.0]\n\ndef mse(w):\n    # TODO (step 2): return the average of (w * x - y) ** 2 over all points\n    return 0.0\n\ndef gradient(w):\n    # Slope of the MSE with respect to w (the calculus is done for you)\n    return sum(2 * (w * x - y) * x for x, y in zip(xs, ys)) / len(xs)\n\nw = 0.0      # start far from the answer\nlr = 0.01    # learning rate: how big each step is\nprint(f"start:  w = {w:.3f}  loss = {mse(w):.3f}")\nfor step in range(1, 6):\n    w = w - lr * gradient(w)   # step AGAINST the gradient, i.e. downhill\n    print(f"step {step}: w = {w:.3f}  loss = {mse(w):.3f}")\n',
        steps: [
          { do: 'Press **Run**. The weight `w` moves from 0 toward 3, but the loss column shows 0.000 because `mse` is not written yet. How far does `w` get in 5 steps?', hint: 'Read the w value on the "step 5" line. The best possible value is 3.', check: { type: 'run' } },
          { do: 'Finish `mse(w)`: return the average of `(w * x - y) ** 2` over the four points.', hint: 'Use zip(xs, ys) to pair each x with its y, add up the squared errors, then divide by len(xs).', check: { type: 'tests', tests: [{ call: 'mse(3.0)', expect: 0 }, { call: 'mse(2.0)', expect: 7.5 }, { call: 'mse(0.0)', expect: 67.5 }] } },
          { do: 'Predict before you try it: what happens if you set `lr = 0.15`? Then try it and watch both columns.', hint: 'For this data, each step moves w by lr × 15 × (w − 3). What if that step is more than twice the distance to 3?', check: { type: 'choice', options: ['w creeps toward 3 even more slowly', 'w jumps past 3 to the other side, lands further away each step, and the loss grows', 'w reaches exactly 3 after one step', 'Nothing changes; the learning rate only affects speed'], answer: 1, explain: 'With lr = 0.15, each step multiplies the distance from 3 by −1.25: w flips to the other side and ends up 25% further away every time. That is divergence, the "too large" case from the lesson.' } },
          { do: 'Now use a well-chosen learning rate. Set `lr = 0.05` and run. How close is `w` to 3 after 5 steps, and what happened to the loss?', hint: 'Change only the number on the `lr =` line, then press Run.', check: { type: 'output', includes: 'step 5: w = 2.997' } },
        ],
        solution: '# Fit the model  prediction = w * x  to four points.\n# The data follows y = 3x, so the best w is 3 and the best possible loss is 0.\nxs = [1.0, 2.0, 3.0, 4.0]\nys = [3.0, 6.0, 9.0, 12.0]\n\ndef mse(w):\n    return sum((w * x - y) ** 2 for x, y in zip(xs, ys)) / len(xs)\n\ndef gradient(w):\n    # Slope of the MSE with respect to w (the calculus is done for you)\n    return sum(2 * (w * x - y) * x for x, y in zip(xs, ys)) / len(xs)\n\nw = 0.0      # start far from the answer\nlr = 0.05    # learning rate: how big each step is\nprint(f"start:  w = {w:.3f}  loss = {mse(w):.3f}")\nfor step in range(1, 6):\n    w = w - lr * gradient(w)   # step AGAINST the gradient, i.e. downhill\n    print(f"step {step}: w = {w:.3f}  loss = {mse(w):.3f}")\n',
        takeaway: 'Gradient descent repeats one simple move, w − lr × gradient: the loss measures how wrong you are, and the learning rate decides whether you crawl, converge, or explode.',
      },
      challengeId: null,
    },
    {
      id: 'l3m4',
      title: 'Evaluating models honestly',
      goal: 'Compute accuracy, precision, recall, and F1 from a confusion matrix and choose the metric that fits the cost of errors.',
      minutes: 18,
      skill: 'ml',
      visual: null,
      visualCaption: '',
      sections: [
        {
          h: 'The confusion matrix',
          body:
            'For a binary classifier, every prediction lands in one of four cells:\n\n- **True positive (TP)** — predicted positive, actually positive.\n- **False positive (FP)** — predicted positive, actually negative: a false alarm.\n- **False negative (FN)** — predicted negative, actually positive: a miss.\n- **True negative (TN)** — predicted negative, actually negative.\n\n**Accuracy** = (TP + TN) / total: the share of all predictions that were right.',
        },
        {
          h: 'Precision, recall, and F1',
          body:
            '- **Precision** = TP / (TP + FP): of everything flagged positive, how much was right?\n- **Recall** = TP / (TP + FN): of all real positives, how many did we catch?\n- **F1** = 2 × P × R / (P + R): their harmonic mean, high only when both are high.\n\nMost classifiers output a score, and a **threshold** turns it into yes or no. Raising the threshold usually raises precision and lowers recall; lowering it does the opposite. Pick the trade-off based on which mistake costs more.',
        },
        {
          h: 'Why accuracy can mislead',
          body:
            'If 1% of transactions are fraud, a model that **always** says "not fraud" scores 99% accuracy and catches zero fraud: recall 0. On **imbalanced** data, accuracy mostly reflects the majority class.\n\nChoose metrics from the cost of errors:\n\n- Missing a disease is worse than an extra follow-up test → prioritize **recall**.\n- Sending a real customer’s email to spam is costly → prioritize **precision**.\n- Need one balanced number → report **F1** alongside the full confusion matrix.',
        },
      ],
      terms: [
        { term: 'Confusion matrix', def: 'A table counting true positives, false positives, false negatives, and true negatives.' },
        { term: 'Precision', def: 'The fraction of positive predictions that are actually positive: TP / (TP + FP).' },
        { term: 'Recall', def: 'The fraction of actual positives the model finds: TP / (TP + FN).' },
        { term: 'F1 score', def: 'The harmonic mean of precision and recall.' },
        { term: 'Class imbalance', def: 'When one class is much rarer than another, which makes accuracy a weak metric.' },
      ],
      example: {
        title: 'A fraud detector, scored four ways',
        lang: 'text',
        code:
          '1,000 transactions, 50 of them fraud\n\n                    actual fraud   actual legit\npredicted fraud        TP = 40        FP = 20\npredicted legit        FN = 10        TN = 930\n\nAccuracy  = (40 + 930) / 1000 = 0.970\nPrecision = 40 / (40 + 20)    = 0.667\nRecall    = 40 / (40 + 10)    = 0.800\nF1        = 2 × 0.667 × 0.800 / (0.667 + 0.800) ≈ 0.727\n\nBaseline that always says "legit": accuracy 0.950, recall 0.000',
        note: 'The detector beats the lazy baseline by only 2 points of accuracy, yet it catches 80% of fraud instead of none. Precision and recall reveal what accuracy hides.',
      },
      check: [
        {
          id: 'l3m4-p1', type: 'mc',
          q: 'A screening model for a serious but treatable disease flags patients for a cheap follow-up test. Which metric should you prioritize?',
          options: ['Precision', 'Recall', 'Accuracy', 'Training loss'],
          answer: 1,
          explain: 'A missed case (false negative) is far more costly than an unnecessary cheap test (false positive), so you want to catch as many real cases as possible: high recall.',
          topic: 'l3m4',
        },
        {
          id: 'l3m4-p2', type: 'mc',
          q: 'A spam filter flags 50 emails, and 45 of them really are spam. There were 90 spam emails in total. What are its precision and recall?',
          options: ['Precision 0.50, recall 0.90', 'Precision 0.90, recall 0.90', 'Precision 0.45, recall 0.50', 'Precision 0.90, recall 0.50'],
          answer: 3,
          explain: 'TP = 45 and FP = 5, so precision = 45 / 50 = 0.90. FN = 90 − 45 = 45, so recall = 45 / 90 = 0.50. The filter is usually right when it flags, but misses half the spam.',
          topic: 'l3m4',
        },
        {
          id: 'l3m4-p3', type: 'short',
          q: 'A fraud model reports 98% accuracy on data where 2% of transactions are fraud. Why might this model be useless?',
          keywords: [
            ['imbalanc', '2%', 'rare', 'minority', 'majority', 'most transactions', 'few', 'skew', 'uncommon', '98%'],
            ['always', 'every', 'never', 'predict', 'catch', 'miss', 'recall', 'precision', 'f1', 'no fraud', 'zero fraud'],
          ],
          min: 2,
          sample: 'Because fraud is so rare, a model that always predicts "not fraud" already gets 98% accuracy while catching no fraud at all. You need recall and precision to see whether it actually finds fraud.',
          explain: 'The key idea: with a 2% positive class, the trivial "always negative" model scores 98%, so accuracy says nothing about whether fraud is caught. Check recall, precision, or F1.',
          topic: 'l3m4',
        },
      ],
      drill: [
        {
          id: 'l3m4-d1', type: 'mc',
          q: 'You lower a classifier’s decision threshold from 0.7 to 0.3, so more items get flagged as positive. What usually happens?',
          options: ['Precision rises and recall falls', 'Both precision and recall rise', 'Recall rises and precision falls', 'Nothing changes; the threshold only affects speed'],
          answer: 2,
          explain: 'Flagging more items catches more real positives, so recall rises, but it also lets in more false alarms, so precision falls. Raising the threshold does the opposite.',
          topic: 'l3m4',
        },
        {
          id: 'l3m4-d2', type: 'mc',
          q: 'A model has precision 0.5 and recall 1.0. What is its F1 score?',
          options: ['0.75', '0.5', '1.0', 'About 0.667'],
          answer: 3,
          explain: 'F1 = 2 × 0.5 × 1.0 / (0.5 + 1.0) = 1.0 / 1.5 ≈ 0.667. The plain average would be 0.75, but the harmonic mean is pulled toward the weaker of the two numbers.',
          topic: 'l3m4',
        },
        {
          id: 'l3m4-d3', type: 'short',
          q: 'An email system automatically and permanently deletes every message it flags as phishing. Which metric matters most here, and why?',
          keywords: [
            ['precision'],
            ['false positive', 'false alarm', 'real email', 'legitimate', 'genuine', 'good email', 'safe email', 'important email', 'normal email', 'wrongly', 'mistakenly', 'innocent'],
          ],
          min: 2,
          sample: 'Precision, because every false positive permanently deletes a legitimate email, so anything the system flags must really be phishing.',
          explain: 'When acting on a positive is costly and cannot be undone, false positives hurt most, so prioritize precision (or quarantine flagged mail instead of deleting it).',
          topic: 'l3m4',
        },
      ],
      diagram: {
        type: 'tree',
        title: 'Where every prediction lands',
        caption: 'Each prediction goes down one branch, then lands in one cell. Precision looks only inside the "flagged positive" branch; recall gathers the real positives from both branches.',
        root: {
          label: 'All predictions',
          detail: 'Every prediction ends up in exactly one of four cells. Accuracy is the share that landed in a correct cell: (TP + TN) / total.',
          tone: 'model',
          children: [
            {
              label: 'Flagged positive',
              detail: 'Everything the model called positive. Precision asks what share of this branch was really positive: TP / (TP + FP).',
              tone: 'process',
              children: [
                { label: 'True positive', detail: 'Flagged and really positive: a catch. It counts toward both precision and recall.', tone: 'output' },
                { label: 'False positive', detail: 'Flagged but actually negative: a false alarm, such as a real email sent to spam. Every one lowers precision.', tone: 'risk' },
              ],
            },
            {
              label: 'Flagged negative',
              detail: 'Everything the model let through. On imbalanced data this branch is huge, which is why accuracy can look great while positives slip by.',
              tone: 'process',
              children: [
                { label: 'False negative', detail: 'Let through but actually positive: a miss, such as undetected fraud. Recall = TP / (TP + FN), so every miss lowers recall.', tone: 'risk' },
                { label: 'True negative', detail: 'Correctly let through. Often the biggest cell; it boosts accuracy but appears in neither precision nor recall.', tone: 'output' },
              ],
            },
          ],
        },
      },
      lab: {
        title: 'Build a confusion matrix by hand',
        lang: 'python',
        goal: 'Turn model scores into yes/no decisions, count the four confusion-matrix cells, and watch precision and recall trade off as the threshold moves.',
        minutes: 9,
        code: '# A fraud model gave 10 transactions a score from 0 to 1. Label 1 = really fraud.\nscores = [0.95, 0.80, 0.72, 0.65, 0.40, 0.35, 0.30, 0.20, 0.10, 0.05]\nlabels = [1,    1,    0,    1,    1,    0,    0,    0,    0,    0]\n\ndef confusion(threshold):\n    tp = fp = fn = tn = 0\n    for score, label in zip(scores, labels):\n        pred = 1 if score >= threshold else 0   # the threshold turns a score into yes/no\n        # TODO (step 3): add 1 to exactly one of tp, fp, fn, tn\n        # by comparing pred with label\n    return tp, fp, fn, tn\n\ndef precision_recall(threshold):\n    tp, fp, fn, tn = confusion(threshold)\n    precision = tp / (tp + fp) if tp + fp else 0.0   # of everything flagged, how much was fraud?\n    recall = tp / (tp + fn) if tp + fn else 0.0      # of all fraud, how much did we flag?\n    return round(precision, 3), round(recall, 3)\n\nt = 0.5\nprint("threshold", t, "-> (tp, fp, fn, tn) =", confusion(t))\nprint("precision, recall =", precision_recall(t))\n',
        steps: [
          { do: 'Press **Run**. Every count is 0 because `confusion` does not count anything yet. Look at the `labels` list: how many of the 10 transactions are really fraud?', hint: 'Count the 1s in the labels list.', check: { type: 'run' } },
          { do: 'Before you write code: at threshold 0.5, which cell does the transaction with score **0.72** and label **0** belong in?', hint: 'Is 0.72 at least 0.5? Then compare what the model said with what was true.', check: { type: 'choice', options: ['True positive', 'False positive', 'False negative', 'True negative'], answer: 1, explain: 'A score of 0.72 clears the 0.5 threshold, so the model says "fraud", but the label is 0. That is a false alarm: a false positive.' } },
          { do: 'Finish the loop in `confusion` so each transaction adds 1 to exactly one of `tp`, `fp`, `fn`, or `tn`.', hint: 'Use if / elif / else on pred and label. There are four combinations: (1, 1), (1, 0), (0, 1), and (0, 0).', check: { type: 'tests', tests: [{ call: 'confusion(0.5)', expect: [3, 1, 1, 5] }, { call: 'confusion(0.3)', expect: [4, 3, 0, 3] }, { call: 'confusion(0.9)', expect: [1, 0, 3, 6] }] } },
          { do: 'Compare thresholds. Add this line at the very bottom and run: `for t in [0.3, 0.5, 0.9]: print(t, "->", precision_recall(t))`. What happens to precision and recall as the threshold rises?', hint: 'Put the line at the end with no indentation. Each output line shows (precision, recall).', check: { type: 'output', includes: ['0.3 -> (0.571, 1.0)', '0.9 -> (1.0, 0.25)'] } },
          { do: 'The fraud team says a missed fraud costs thousands, while a false alarm costs one quick phone call. Which threshold should they use?', hint: 'Which mistake is expensive here? Pick the threshold that makes that mistake least often.', check: { type: 'choice', options: ['0.9, because its precision is perfect', '0.5, because precision and recall are balanced', '0.3, because it catches every fraud and the extra false alarms are cheap', 'It does not matter, because accuracy is what counts'], answer: 2, explain: 'Misses (false negatives) are the costly error, so maximize recall. At 0.3 all 4 frauds are caught for the price of 3 cheap false alarms; at 0.9, three frauds slip through.' } },
        ],
        solution: '# A fraud model gave 10 transactions a score from 0 to 1. Label 1 = really fraud.\nscores = [0.95, 0.80, 0.72, 0.65, 0.40, 0.35, 0.30, 0.20, 0.10, 0.05]\nlabels = [1,    1,    0,    1,    1,    0,    0,    0,    0,    0]\n\ndef confusion(threshold):\n    tp = fp = fn = tn = 0\n    for score, label in zip(scores, labels):\n        pred = 1 if score >= threshold else 0   # the threshold turns a score into yes/no\n        if pred == 1 and label == 1:\n            tp += 1\n        elif pred == 1 and label == 0:\n            fp += 1\n        elif pred == 0 and label == 1:\n            fn += 1\n        else:\n            tn += 1\n    return tp, fp, fn, tn\n\ndef precision_recall(threshold):\n    tp, fp, fn, tn = confusion(threshold)\n    precision = tp / (tp + fp) if tp + fp else 0.0   # of everything flagged, how much was fraud?\n    recall = tp / (tp + fn) if tp + fn else 0.0      # of all fraud, how much did we flag?\n    return round(precision, 3), round(recall, 3)\n\nt = 0.5\nprint("threshold", t, "-> (tp, fp, fn, tn) =", confusion(t))\nprint("precision, recall =", precision_recall(t))\nfor t in [0.3, 0.5, 0.9]: print(t, "->", precision_recall(t))\n',
        takeaway: 'Precision and recall come straight from the four confusion-matrix cells, and the threshold trades one for the other, so set it by the cost of each kind of mistake.',
      },
      challengeId: 'c-l3-1',
    },
  ],
  challenges: [
    {
      id: 'c-l3-1', levelId: 'l3', missionId: 'l3m4', kind: 'code', lang: 'javascript',
      title: 'Precision and recall from scratch', skill: 'ml',
      prompt:
        'Write `classificationMetrics(preds, labels)` for a binary classifier. Both arguments are arrays of the same non-zero length containing only `0` and `1`, where `1` means positive.\n\nReturn an object `{ accuracy, precision, recall }`:\n\n- **accuracy** = (TP + TN) / total\n- **precision** = TP / (TP + FP), or `0` if the model predicted no positives\n- **recall** = TP / (TP + FN), or `0` if there are no actual positives\n\nReturn plain numbers; do not round.',
      starter:
        'function classificationMetrics(preds, labels) {\n  let tp = 0, fp = 0, fn = 0, tn = 0;\n  // 1. count the four confusion-matrix cells\n\n  // 2. compute the metrics (watch out for division by zero)\n  return { accuracy: 0, precision: 0, recall: 0 };\n}\n\nconsole.log(classificationMetrics([1, 0, 1, 1], [1, 0, 0, 1])); // try it\n',
      solution:
        'function classificationMetrics(preds, labels) {\n  let tp = 0, fp = 0, fn = 0, tn = 0;\n  for (let i = 0; i < preds.length; i++) {\n    if (preds[i] === 1 && labels[i] === 1) tp++;\n    else if (preds[i] === 1 && labels[i] === 0) fp++;\n    else if (preds[i] === 0 && labels[i] === 1) fn++;\n    else tn++;\n  }\n  const accuracy = (tp + tn) / preds.length;\n  const precision = tp + fp === 0 ? 0 : tp / (tp + fp);\n  const recall = tp + fn === 0 ? 0 : tp / (tp + fn);\n  return { accuracy, precision, recall };\n}',
      hints: [
        'Loop once over the arrays and compare `preds[i]` with `labels[i]` to increment exactly one of tp, fp, fn, or tn.',
        'Guard each division: `const precision = tp + fp === 0 ? 0 : tp / (tp + fp);` and use the same pattern for recall with `tp + fn`.',
      ],
      tests: [
        { call: 'classificationMetrics([1, 0, 1, 1], [1, 0, 0, 1])', expect: { accuracy: 0.75, precision: 2 / 3, recall: 1 } },
        { call: 'classificationMetrics([1, 0, 1], [1, 0, 1])', expect: { accuracy: 1, precision: 1, recall: 1 } },
        { call: 'classificationMetrics([1, 1, 0, 0, 1, 0], [1, 0, 1, 0, 1, 1])', expect: { accuracy: 0.5, precision: 2 / 3, recall: 0.5 } },
        { call: 'classificationMetrics([0, 0, 0, 0], [1, 0, 0, 1])', expect: { accuracy: 0.5, precision: 0, recall: 0 } },
        { call: 'classificationMetrics([1, 0, 0], [0, 0, 0])', expect: { accuracy: 2 / 3, precision: 0, recall: 0 } },
        { call: 'classificationMetrics([0, 1], [1, 0])', expect: { accuracy: 0, precision: 0, recall: 0 } },
        { call: 'classificationMetrics(Array(100).fill(0), [1].concat(Array(99).fill(0)))', expect: { accuracy: 0.99, precision: 0, recall: 0 } },
      ],
    },
  ],
  test: {
    title: 'Data Delta Checkpoint',
    intro: 'Eight questions on learning types, data splits, gradient descent, and choosing the right evaluation metric.',
    questions: [
      {
        id: 'l3t-q1', type: 'mc',
        q: 'A program learns to control a warehouse robot by trying moves and receiving +1 for each delivered package and −1 for each collision. Which type of learning is this?',
        options: ['Supervised classification', 'Unsupervised clustering', 'Supervised regression', 'Reinforcement learning'],
        answer: 3,
        explain: 'There are no labeled examples, only rewards and penalties for actions taken in an environment. Learning from rewards is reinforcement learning.',
        topic: 'l3m1',
      },
      {
        id: 'l3t-q2', type: 'mc',
        q: 'A model predicts whether a support ticket is urgent from its text length, the customer’s plan, and keywords in the subject line. Which statement is correct?',
        options: [
          'Urgent or not is the label, the other three are features, and it is a classification task',
          'Text length is the label because it is a number',
          'It is a regression task because one feature is numeric',
          'There are no labels, so it is unsupervised learning',
        ],
        answer: 0,
        explain: 'The label is what you predict (urgent or not), and because it is a category the task is classification. Whether features are numeric does not decide the task type; the label does.',
        topic: 'l3m1',
      },
      {
        id: 'l3t-q3', type: 'mc',
        q: 'Training loss keeps falling, but validation loss reached its lowest point at epoch 6 and has risen ever since. What should you do?',
        options: [
          'Keep training; validation loss will come back down',
          'Use the checkpoint from around epoch 6 (early stopping) and consider regularization or more data',
          'Make the model larger to fix underfitting',
          'Merge the validation set into the training set and keep going',
        ],
        answer: 1,
        explain: 'Rising validation loss while training loss falls is overfitting. Early stopping keeps the best checkpoint, and regularization or more data reduces the tendency to memorize.',
        topic: 'l3m2',
      },
      {
        id: 'l3t-q4', type: 'mc',
        q: 'A customer-churn model scores 97% on its test set but performs poorly in production. You discover it used a feature called days_since_cancellation. What went wrong?',
        options: [
          'The learning rate was too high',
          'The model underfit the data',
          'Data leakage: that feature only exists after a customer has already churned',
          'The test set was too large',
        ],
        answer: 2,
        explain: 'The feature encodes the answer and is unavailable when a real prediction must be made. That is leakage: test scores look excellent, then collapse in production.',
        topic: 'l3m2',
      },
      {
        id: 'l3t-q5', type: 'mc',
        q: 'Loss decreases smoothly but extremely slowly; after many hours it is still dropping by tiny amounts each epoch. What adjustment should you try first?',
        options: [
          'Increase the learning rate, for example by a factor of 10',
          'Decrease the learning rate further',
          'Use accuracy as the loss function',
          'Shuffle the test set',
        ],
        answer: 0,
        explain: 'Smooth but very slow progress means each step is too small. A larger learning rate takes bigger steps; just watch for bouncing or rising loss, the sign of going too far.',
        topic: 'l3m3',
      },
      {
        id: 'l3t-q6', type: 'mc',
        q: 'A classifier’s confusion matrix shows TP = 30, FP = 10, FN = 20, TN = 940. What are its precision and recall?',
        options: ['Precision 0.60, recall 0.75', 'Precision 0.97, recall 0.60', 'Precision 0.75, recall 0.97', 'Precision 0.75, recall 0.60'],
        answer: 3,
        explain: 'Precision = 30 / (30 + 10) = 0.75. Recall = 30 / (30 + 20) = 0.60. The 0.97 is the accuracy, (30 + 940) / 1000, inflated by the many true negatives.',
        topic: 'l3m4',
      },
      {
        id: 'l3t-q7', type: 'short',
        q: 'Explain why accuracy can be misleading on a dataset where only 1% of examples are positive, and name a better metric to look at.',
        keywords: [
          ['imbalanc', '1%', '99%', 'rare', 'minority', 'majority', 'most examples', 'few', 'skew', 'uncommon'],
          ['always', 'every', 'never', 'all negative', 'predict', 'miss', 'catch'],
          ['recall', 'precision', 'f1', 'confusion'],
        ],
        min: 2,
        sample: 'With only 1% positives, a model that always predicts negative gets 99% accuracy while missing every positive. Recall, precision, and F1 show whether it actually finds the rare class.',
        explain: 'A good answer explains that the majority class dominates accuracy (an always-negative model scores 99%) and names recall, precision, F1, or the confusion matrix.',
        topic: 'l3m4',
      },
      {
        id: 'l3t-q8', type: 'short',
        q: 'In one or two sentences, describe what one step of gradient descent does to a model’s parameters.',
        keywords: [
          ['gradient', 'slope', 'derivative', 'direction', 'downhill'],
          ['loss', 'error', 'cost', 'wrong'],
          ['step', 'update', 'adjust', 'move', 'nudge', 'change', 'shift', 'subtract'],
        ],
        min: 2,
        sample: 'It computes the gradient of the loss with respect to each parameter and moves every parameter a small step, scaled by the learning rate, in the opposite direction so the loss decreases.',
        explain: 'Mention the gradient (slope of the loss) and that parameters are moved a small step against it to reduce the loss, with the learning rate setting the step size.',
        topic: 'l3m3',
      },
    ],
  },
  boss: null,
  review: [
    { missionId: 'l3m1', tip: 'For three apps you use daily, name the learning type, one feature, and the label each one would need.' },
    { missionId: 'l3m2', tip: 'Redraw the train-versus-validation table and write the fix you would apply to each row.' },
    { missionId: 'l3m3', tip: 'Replay the gradient visual at a small, a good, and a too-large learning rate, and describe how the loss behaves in each.' },
    { missionId: 'l3m4', tip: 'Recompute the fraud example’s precision, recall, and F1 by hand, then redo the metrics challenge.' },
  ],
};
