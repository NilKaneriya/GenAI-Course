// Level 4 — Neural Networks and Deep Learning (Neuron Peaks)
export default {
  id: 'l4',
  num: 4,
  title: 'Neural Networks and Deep Learning',
  region: 'Neuron Peaks',
  tagline: 'Climb from a single artificial neuron to the deep networks behind modern AI.',
  overview:
    'Every modern generative model is a deep neural network. This level builds one up from a single neuron: weighted sums and activations, layers and the forward pass, the training loop driven by backpropagation, and the main architectures that led to the transformer. By the end you can read a training loop and diagnose a run that is going wrong.',
  objectives: [
    'Compute a neuron’s output from its inputs, weights, bias, and activation function',
    'Trace a forward pass through dense layers and count a network’s parameters',
    'Describe the training loop of forward pass, loss, backpropagation, and optimizer step over batches and epochs',
    'Match CNNs, RNNs, and transformers to the data they suit and explain why GPUs matter',
  ],
  skills: ['deep-learning'],
  missions: [
    {
      id: 'l4m1',
      title: 'The artificial neuron',
      goal: 'Compute a neuron’s output by hand and explain why activation functions are needed.',
      minutes: 12,
      skill: 'deep-learning',
      visual: 'nnLayers',
      visualCaption:
        'Drag the input sliders and watch values flow forward through the network. Look for neurons whose output drops to exactly zero (ReLU switching them off) and notice how a small input change ripples through to the output.',
      sections: [
        {
          h: 'A weighted sum plus a bias',
          body:
            'An artificial neuron takes several numeric inputs, multiplies each by a **weight**, adds the results, and adds a **bias**:\n\n```text\nz = w1·x1 + w2·x2 + … + wn·xn + b\n```\n\nA large positive weight means "this input pushes the output up", a negative weight pushes it down, and a weight near zero means "mostly ignore this input". The bias shifts the result, so the neuron can be active even when every input is zero. Weights and biases are the **parameters** that training adjusts.',
        },
        {
          h: 'Activation functions',
          body:
            'The neuron then passes `z` through an **activation function**:\n\n- **ReLU**: `max(0, z)` — keeps positive values and outputs 0 for negatives. Simple, fast, and the usual default in hidden layers.\n- **Sigmoid**: `1 / (1 + e^(−z))` — squashes any number into the range 0 to 1, handy for a yes/no probability at the output.\n- **Tanh** — squashes into the range −1 to 1.\n\nWhy bother? Without a non-linear activation, stacking layers just produces another linear function, so even a deep network could never model curved boundaries or complex patterns.',
        },
        {
          h: 'One neuron, worked by hand',
          body:
            'Inputs `x = [2, 3]`, weights `w = [0.5, −1]`, bias `b = 1`:\n\n1. Weighted sum: 0.5 × 2 + (−1) × 3 = 1 − 3 = −2\n2. Add the bias: z = −2 + 1 = −1\n3. ReLU(−1) = **0**, so the neuron stays silent.\n4. Sigmoid(−1) ≈ **0.269**, a "probably not" signal.\n\nSame weighted sum, different activation, different meaning. Raise the bias to 4 and z becomes 2: ReLU outputs 2 and sigmoid about 0.881.',
        },
      ],
      terms: [
        { term: 'Neuron', def: 'A unit that computes a weighted sum of its inputs plus a bias, then applies an activation function.' },
        { term: 'Weight', def: 'A learned number that scales how strongly one input influences a neuron.' },
        { term: 'Bias', def: 'A learned number added to the weighted sum, shifting when the neuron activates.' },
        { term: 'Activation function', def: 'A non-linear function, such as ReLU or sigmoid, applied to a neuron’s weighted sum.' },
        { term: 'ReLU', def: 'Rectified linear unit: outputs the input if it is positive, otherwise 0.' },
      ],
      example: {
        title: 'A neuron in a few lines of Python',
        lang: 'python',
        code:
          'import math\n\ndef relu(z):\n    return max(0.0, z)\n\ndef sigmoid(z):\n    return 1 / (1 + math.exp(-z))\n\ninputs = [2.0, 3.0]\nweights = [0.5, -1.0]\nbias = 1.0\n\nz = sum(x * w for x, w in zip(inputs, weights)) + bias   # -1.0\nprint(relu(z), round(sigmoid(z), 3))                     # 0.0 0.269',
        note: 'Everything a neural network does is built from this pattern: multiply, add, apply an activation. Networks repeat it millions or billions of times.',
      },
      check: [
        {
          id: 'l4m1-p1', type: 'mc',
          q: 'A ReLU neuron has inputs [1, 2], weights [3, −1], and bias 0.5. What does it output?',
          options: ['0', '2.5', '1.5', '5.5'],
          answer: 2,
          explain: 'Weighted sum: 3 × 1 + (−1) × 2 = 1. Adding the bias gives z = 1.5, and ReLU keeps positive values unchanged, so the output is 1.5.',
          topic: 'l4m1',
        },
        {
          id: 'l4m1-p2', type: 'mc',
          q: 'A developer removes every activation function from a 6-layer network. What happens to what it can represent?',
          options: [
            'It becomes equivalent to a single linear layer and cannot model non-linear patterns',
            'It becomes more powerful because nothing is clipped',
            'Nothing changes; activations only speed up training',
            'It can only output zeros',
          ],
          answer: 0,
          explain: 'A chain of linear functions is itself a linear function, so six linear layers collapse into one. Non-linear activations are what let depth add expressive power.',
          topic: 'l4m1',
        },
        {
          id: 'l4m1-p3', type: 'mc',
          q: 'The output neuron of a model must give the probability that a transaction is fraud. Which activation fits best?',
          options: [
            'ReLU, because it is the default',
            'No activation, because probabilities are linear',
            'Tanh, because it is centered on zero',
            'Sigmoid, because it maps any value into the range 0 to 1',
          ],
          answer: 3,
          explain: 'A probability must lie between 0 and 1. Sigmoid guarantees that, while ReLU is unbounded above and tanh produces negative values.',
          topic: 'l4m1',
        },
      ],
      drill: [
        { id: 'l4m1-d1', type: 'order', q: 'Put one neuron’s calculation in order.', items: ['Multiply each input by its weight', 'Add the products together', 'Add the bias', 'Apply the activation function'], explain: 'A neuron is a weighted sum plus a bias, passed through an activation. The activation always comes last.', topic: 'l4m1' },
        { id: 'l4m1-d2', type: 'mc', q: 'A neuron’s weighted sum is −2.4. What do ReLU and sigmoid output?', options: ['ReLU 0, sigmoid about 0.08', 'ReLU −2.4, sigmoid 0', 'ReLU 2.4, sigmoid 0.92', 'Both output 0'], answer: 0, explain: 'ReLU turns any negative value into 0. Sigmoid never reaches 0; for −2.4 it is small but positive (about 0.08).', topic: 'l4m1' },
      ],
      diagram: { type: 'flow', title: 'Inside one neuron', caption: 'Press Play to follow one decision through the neuron.', steps: [{ label: 'Inputs', sub: 'sun, tiredness, hours', detail: 'Numbers describing the situation. Here: sunshine 1.0, tiredness 0.5, free hours 2.0.', tone: 'input' }, { label: 'Weights', sub: 'how much each matters', detail: 'Each input is multiplied by its weight. A negative weight (tiredness) pushes the result down.', tone: 'model' }, { label: 'Sum + bias', sub: 'one number z', detail: 'The products are added, then the bias shifts the total. The bias sets how easily the neuron fires.', tone: 'process' }, { label: 'Activation', sub: 'ReLU or sigmoid', detail: 'A non-linear function. ReLU keeps positives and zeroes negatives; sigmoid squashes to 0–1.', tone: 'process' }, { label: 'Output', sub: 'goes to next layer', detail: 'The activation is the neuron’s output. In a network it becomes an input for neurons in the next layer.', tone: 'output' }], arrows: ['× weight', 'add up', 'z', 'activation'] },
      lab: {
        title: 'Build a neuron by hand',
        lang: 'python',
        goal: 'Compute one neuron’s output and see how the bias and the activation change its decision.',
        minutes: 8,
        code: 'import math\n\n# A neuron that decides "go for a run?" from three inputs:\n# sunshine (0 to 1), tiredness (0 to 1), and free hours today.\ninputs = [1.0, 0.5, 2.0]\nweights = [0.8, -0.4, 0.3]    # tiredness has a NEGATIVE weight: it pushes the output down\nbias = -0.5\n\ndef weighted_sum(xs, ws, b):\n    # multiply each input by its weight, add them up, then add the bias\n    return sum(x * w for x, w in zip(xs, ws)) + b\n\ndef relu(z):\n    # TODO (step 3): keep positive values, turn negative values into 0\n    return z\n\ndef sigmoid(z):\n    # squashes any number into the range 0 to 1\n    return 1 / (1 + math.exp(-z))\n\nz = weighted_sum(inputs, weights, bias)\nprint("z =", round(z, 3))\nprint("relu:", round(relu(z), 3), "  sigmoid:", round(sigmoid(z), 3))\n',
        steps: [
          { do: 'Press **Run**. The weighted sum z is positive. What do ReLU and sigmoid output?', hint: 'Read the two printed lines. With a positive z, ReLU just passes it through.', check: { type: 'run' } },
          { do: 'Predict: if the bias drops from −0.5 to −1.5, what will z be?', hint: 'The bias is added at the end, so z simply moves by the same amount as the bias.', check: { type: 'choice', options: ['−0.3', '0.7', '−1.5', '2.2'], answer: 0, explain: 'z was 0.7 with bias −0.5. Lowering the bias by 1.0 lowers z by 1.0, giving −0.3.' } },
          { do: 'Change `bias` to `-1.5` and run. Check that z is now −0.3.', hint: 'Edit the line `bias = -0.5`.', check: { type: 'output', includes: 'z = -0.3' } },
          { do: 'ReLU is still returning negative numbers. Finish `relu(z)` so negatives become 0 and positives pass through.', hint: 'Python’s `max` picks the larger of two values. Compare z with 0.0.', check: { type: 'tests', tests: [{ call: 'relu(-0.3)', expect: 0 }, { call: 'relu(2.5)', expect: 2.5 }, { call: 'relu(0)', expect: 0 }] } },
          { do: 'Run once more. The neuron now outputs 0 with ReLU, while sigmoid gives a small “maybe”.', hint: 'Just press Run after fixing relu.', check: { type: 'output', includes: 'relu: 0.0' } },
        ],
        solution: 'import math\n\n# A neuron that decides "go for a run?" from three inputs:\n# sunshine (0 to 1), tiredness (0 to 1), and free hours today.\ninputs = [1.0, 0.5, 2.0]\nweights = [0.8, -0.4, 0.3]    # tiredness has a NEGATIVE weight: it pushes the output down\nbias = -1.5\n\ndef weighted_sum(xs, ws, b):\n    # multiply each input by its weight, add them up, then add the bias\n    return sum(x * w for x, w in zip(xs, ws)) + b\n\ndef relu(z):\n    return max(0.0, z)\n\ndef sigmoid(z):\n    # squashes any number into the range 0 to 1\n    return 1 / (1 + math.exp(-z))\n\nz = weighted_sum(inputs, weights, bias)\nprint("z =", round(z, 3))\nprint("relu:", round(relu(z), 3), "  sigmoid:", round(sigmoid(z), 3))\n',
        takeaway: 'A neuron is weighted sum + bias + activation; the bias shifts when it fires and the activation decides what passes on.',
      },
      challengeId: null,
    },
    {
      id: 'l4m2',
      title: 'Layers and the forward pass',
      goal: 'Trace data through a small network and count its parameters.',
      minutes: 15,
      skill: 'deep-learning',
      visual: null,
      visualCaption: '',
      sections: [
        {
          h: 'From neurons to layers',
          body:
            'Neurons are organized in **layers**:\n\n- **Input layer** — just the raw numbers: pixel values, features, or token embeddings. It has no weights.\n- **Hidden layers** — in a **dense** (fully connected) layer, each neuron reads every output of the previous layer and applies its own weights, bias, and activation.\n- **Output layer** — produces the final answer: one number for regression, or one score per class for classification.\n\nA whole dense layer is a single matrix operation: `outputs = activation(W · inputs + b)`.',
        },
        {
          h: 'The forward pass',
          body:
            'Running inputs through the network layer by layer until the output appears is the **forward pass**. Each layer’s output becomes the next layer’s input.\n\nFor classification, the final raw scores (called **logits**) go through **softmax**, which turns them into probabilities that are positive and sum to 1. If the outputs for [cat, dog, fox] are [0.10, 0.75, 0.15], the model predicts "dog" with 75% confidence. That is a statement about this one input, not about the model’s accuracy.',
        },
        {
          h: 'Counting parameters',
          body:
            'A dense layer from `n` inputs to `m` neurons has `n × m` weights plus `m` biases. For a 4 → 8 → 3 network:\n\n- Hidden layer: 4 × 8 + 8 = 40\n- Output layer: 8 × 3 + 3 = 27\n- **Total: 67 parameters**\n\nParameter count drives memory use and compute cost. Language models apply exactly the same arithmetic at a vastly larger scale: billions of parameters.',
        },
        {
          h: 'Why depth helps',
          body:
            'Each layer builds new features out of the previous layer’s features. In an image model, early layers respond to edges, middle layers to textures and parts, and later layers to whole objects. Composing simple pieces this way lets deep networks represent complex functions far more efficiently than one very wide layer.\n\nDepth has a cost: signals and gradients must travel through many layers. Very deep networks became practical once ReLU, careful initialization, normalization layers, and **residual (skip) connections** became standard.',
        },
      ],
      terms: [
        { term: 'Hidden layer', def: 'A layer between input and output whose neurons learn intermediate features.' },
        { term: 'Dense layer', def: 'A fully connected layer in which every neuron receives every output of the previous layer.' },
        { term: 'Forward pass', def: 'Computing the network’s output by passing inputs through each layer in order.' },
        { term: 'Softmax', def: 'A function that converts a list of scores into probabilities that are positive and sum to 1.' },
        { term: 'Residual connection', def: 'A shortcut that adds a layer’s input to its output, making very deep networks easier to train.' },
      ],
      example: {
        title: 'Counting parameters in a digit classifier',
        lang: 'text',
        code:
          '784 inputs (28 × 28 pixels) → 128 hidden (ReLU) → 10 outputs (softmax)\n\nHidden layer:  784 × 128 weights + 128 biases = 100,480\nOutput layer:  128 × 10  weights +  10 biases =   1,290\n-----------------------------------------------------\nTotal parameters                              = 101,770',
        note: 'The input layer adds no parameters. Almost all of them sit in the first dense layer because it connects every pixel to every hidden neuron, which is one reason image models use convolutions instead (Mission 4).',
      },
      check: [
        {
          id: 'l4m2-p1', type: 'mc',
          q: 'How many parameters (weights plus biases) does a dense network with layer sizes 3 → 5 → 2 have?',
          options: ['25', '32', '10', '30'],
          answer: 1,
          explain: 'Hidden layer: 3 × 5 + 5 = 20. Output layer: 5 × 2 + 2 = 12. Total: 32. The answer 25 counts only the weights and forgets the biases.',
          topic: 'l4m2',
        },
        {
          id: 'l4m2-p2', type: 'mc',
          q: 'An image model with one huge hidden layer underperforms a deeper network that has fewer parameters in total. What best explains this?',
          options: [
            'Deeper networks always have more parameters',
            'Wide layers cannot use activation functions',
            'Each layer builds on the previous layer’s features, so depth composes simple patterns into complex ones efficiently',
            'Deeper networks do not need training data',
          ],
          answer: 2,
          explain: 'Depth lets the network reuse and combine features (edges into shapes into objects). A single wide layer has to learn every complex pattern directly, which takes far more units and data.',
          topic: 'l4m2',
        },
        {
          id: 'l4m2-p3', type: 'mc',
          q: 'What happens during a forward pass through a trained network?',
          options: [
            'The weights are updated to reduce the loss',
            'Gradients flow from the output back to the input',
            'The training data is split into batches',
            'Each layer transforms the previous layer’s output until the final prediction is produced',
          ],
          answer: 3,
          explain: 'The forward pass only computes outputs, layer by layer. Updating weights and sending gradients backward belong to training (Mission 3).',
          topic: 'l4m2',
        },
      ],
      drill: [
        { id: 'l4m2-d1', type: 'mc', q: 'A dense layer has 4 inputs and 3 neurons. How many parameters does it have?', options: ['12', '15', '7', '16'], answer: 1, explain: 'Each of the 3 neurons has 4 weights (12) plus 1 bias each (3): 15 parameters.', topic: 'l4m2' },
        { id: 'l4m2-d2', type: 'order', q: 'Order a classifier’s forward pass.', items: ['Input numbers', 'Hidden layer with ReLU', 'Output layer gives logits', 'Softmax turns logits into probabilities'], explain: 'Data flows forward layer by layer; softmax at the end turns raw scores (logits) into probabilities that sum to 1.', topic: 'l4m2' },
      ],
      diagram: { type: 'flow', title: 'A forward pass through a small network', caption: 'Tap each stage to see what it does to the numbers.', steps: [{ label: 'Input', sub: '3 numbers', detail: 'The features, e.g. [1.0, 2.0, 3.0]. Nothing is computed yet.', tone: 'input' }, { label: 'Hidden layer', sub: '2 neurons + ReLU', detail: 'Every neuron reads every input (dense). ReLU zeroes any negative result.', tone: 'model' }, { label: 'Output layer', sub: 'logits', detail: 'Raw scores, one per class. They can be any size and do not sum to 1.', tone: 'model' }, { label: 'Softmax', sub: 'normalise', detail: 'Exponentiate each logit and divide by the total, so all values are positive and sum to 1.', tone: 'process' }, { label: 'Probabilities', sub: 'the prediction', detail: 'The largest probability is the predicted class, e.g. 62% vs 38%.', tone: 'output' }], arrows: ['weights + bias', 'weights + bias', 'exp and divide', 'pick the top'] },
      lab: {
        title: 'Run a forward pass and add softmax',
        lang: 'python',
        goal: 'Push numbers through a 3→2→2 network, turn its logits into probabilities and count its parameters.',
        minutes: 10,
        code: 'import math\n\ndef dense(inputs, weights, biases, activation):\n    # One dense layer: each row of `weights` is one neuron that reads EVERY input\n    return [activation(sum(x * w for x, w in zip(inputs, row)) + b)\n            for row, b in zip(weights, biases)]\n\nrelu = lambda z: max(0.0, z)\nno_activation = lambda z: z\n\n# A tiny 3 -> 2 -> 2 network with made-up weights\nW1 = [[0.5, -0.2, 0.1], [0.3, -0.8, 0.2]]   # hidden layer: 2 neurons x 3 inputs\nb1 = [0.0, 0.1]\nW2 = [[1.0, -1.0], [0.5, 0.5]]              # output layer: 2 neurons x 2 hidden values\nb2 = [0.2, -0.1]\n\nx = [1.0, 2.0, 3.0]\nhidden = dense(x, W1, b1, relu)                  # forward pass, layer 1\nlogits = dense(hidden, W2, b2, no_activation)    # forward pass, layer 2\nprint("hidden:", [round(h, 3) for h in hidden])\nprint("logits:", [round(v, 3) for v in logits])\n\ndef softmax(scores):\n    # TODO (step 3): exponentiate each score (math.exp), divide each by the total\n    return scores\n\ndef count_params(sizes):\n    # TODO (step 5): weights + biases, e.g. [3, 2, 2] -> (3*2 + 2) + (2*2 + 2) = 14\n    return 0\n',
        steps: [
          { do: 'Press **Run** and read the hidden values and logits.', hint: 'Two lines are printed: the hidden layer, then the output logits.', check: { type: 'run' } },
          { do: 'Predict: why is the second hidden value exactly 0.0?', hint: 'Work out 0.3·1 − 0.8·2 + 0.2·3 + 0.1.', check: { type: 'choice', options: ['Its weighted sum was negative, so ReLU output 0', 'Its weights are all zero', 'Softmax removed it', 'The bias is zero'], answer: 0, explain: '0.3 − 1.6 + 0.6 + 0.1 = −0.6. ReLU turns negative values into 0.' } },
          { do: 'Finish `softmax(scores)`: exponentiate each score with `math.exp`, then divide each by the total.', hint: 'Build a list of exps, compute their sum, then return each exp divided by that sum.', check: { type: 'tests', tests: [{ call: '[round(p, 3) for p in softmax([0.6, 0.1])]', expect: [0.622, 0.378] }, { call: 'round(sum(softmax([1.0, 2.0, 3.0])), 6)', expect: 1 }] } },
          { do: 'Add `print("probs:", [round(p, 3) for p in softmax(logits)])` at the end and run.', hint: 'Paste the line after the softmax function.', check: { type: 'output', includes: 'probs: [0.622, 0.378]' } },
          { do: 'Finish `count_params(sizes)`: for each pair of neighbouring layers, add weights (n × m) plus biases (m).', hint: '`zip(sizes, sizes[1:])` gives the neighbouring pairs.', check: { type: 'tests', tests: [{ call: 'count_params([3, 2, 2])', expect: 14 }, { call: 'count_params([784, 128, 10])', expect: 101770 }] } },
        ],
        solution: 'import math\n\ndef dense(inputs, weights, biases, activation):\n    # One dense layer: each row of `weights` is one neuron that reads EVERY input\n    return [activation(sum(x * w for x, w in zip(inputs, row)) + b)\n            for row, b in zip(weights, biases)]\n\nrelu = lambda z: max(0.0, z)\nno_activation = lambda z: z\n\n# A tiny 3 -> 2 -> 2 network with made-up weights\nW1 = [[0.5, -0.2, 0.1], [0.3, -0.8, 0.2]]   # hidden layer: 2 neurons x 3 inputs\nb1 = [0.0, 0.1]\nW2 = [[1.0, -1.0], [0.5, 0.5]]              # output layer: 2 neurons x 2 hidden values\nb2 = [0.2, -0.1]\n\nx = [1.0, 2.0, 3.0]\nhidden = dense(x, W1, b1, relu)                  # forward pass, layer 1\nlogits = dense(hidden, W2, b2, no_activation)    # forward pass, layer 2\nprint("hidden:", [round(h, 3) for h in hidden])\nprint("logits:", [round(v, 3) for v in logits])\n\ndef softmax(scores):\n    exps = [math.exp(s) for s in scores]\n    total = sum(exps)\n    return [e / total for e in exps]\n\ndef count_params(sizes):\n    return sum(n * m + m for n, m in zip(sizes, sizes[1:]))\n\nprint("probs:", [round(p, 3) for p in softmax(logits)])\n',
        takeaway: 'A forward pass is just dense layers applied in order; softmax turns the final scores into probabilities, and parameter counts grow with layer widths.',
      },
      challengeId: 'c-l4-1',
    },
    {
      id: 'l4m3',
      title: 'How networks learn',
      goal: 'Describe the training loop and how backpropagation, batches, epochs, and the learning rate fit together.',
      minutes: 16,
      skill: 'deep-learning',
      visual: null,
      visualCaption: '',
      sections: [
        {
          h: 'Backpropagation: assigning blame',
          body:
            'After a forward pass, the loss says how wrong the network was. But which of its thousands of weights should change, and by how much? **Backpropagation** answers this. Using the chain rule from calculus, it works backward from the loss through each layer and computes the **gradient** of the loss with respect to every weight: how much the loss would change if that weight changed slightly.\n\nAn **optimizer** then applies gradient descent (Level 3) to all weights at once. Frameworks compute these gradients automatically, so you never derive them by hand.',
        },
        {
          h: 'Batches, steps, and epochs',
          body:
            '- A **batch** (mini-batch) is a small group of examples, such as 32 or 64, processed together for one update.\n- A **step** (iteration) is one forward pass, backward pass, and weight update on one batch.\n- An **epoch** is one full pass through the training set.\n\nWith 10,000 examples and a batch size of 100, one epoch is 100 steps. Larger batches give smoother gradients but need more memory. **Adam**, a popular optimizer, adapts the step size for each parameter, but the learning rate still matters most.',
        },
        {
          h: 'Watching a training run',
          body:
            'Log training and validation loss every epoch and read the curves:\n\n- Both falling — keep going.\n- Training falling, validation rising — overfitting: stop early and keep the best saved checkpoint.\n- Flat from the very start — suspect a bug: weights not updating, broken labels, or a learning rate far too small.\n- Jumping up to `NaN` — the learning rate is too high.\n\n**Dropout**, which randomly switches off neurons during training, is a common regularizer for networks that overfit.',
        },
      ],
      terms: [
        { term: 'Backpropagation', def: 'The algorithm that computes the gradient of the loss with respect to every weight by working backward through the layers.' },
        { term: 'Batch', def: 'A small group of training examples processed together for one weight update.' },
        { term: 'Epoch', def: 'One complete pass through the entire training set.' },
        { term: 'Optimizer', def: 'The algorithm, such as SGD or Adam, that uses gradients to update the weights.' },
        { term: 'Dropout', def: 'A regularization technique that randomly disables neurons during training to reduce overfitting.' },
      ],
      example: {
        title: 'The training loop (PyTorch-style)',
        lang: 'python',
        code:
          'model = MyNetwork()\noptimizer = torch.optim.Adam(model.parameters(), lr=1e-3)\nloss_fn = torch.nn.CrossEntropyLoss()\n\nfor epoch in range(10):\n    model.train()\n    for inputs, targets in train_loader:     # one mini-batch at a time\n        optimizer.zero_grad()                # clear old gradients\n        outputs = model(inputs)              # forward pass\n        loss = loss_fn(outputs, targets)     # how wrong?\n        loss.backward()                      # backpropagation: compute gradients\n        optimizer.step()                     # update the weights\n    val_loss = evaluate(model, val_loader)   # check generalization\n    print(f"epoch {epoch}: val_loss={val_loss:.3f}")',
        note: 'The five lines inside the inner loop are the heart of nearly all deep learning: zero the gradients, forward, loss, backward, step. Forgetting `zero_grad()` makes gradients pile up across batches.',
      },
      check: [
        {
          id: 'l4m3-p1', type: 'mc',
          q: 'You have 50,000 training examples and a batch size of 250. How many weight-update steps make up one epoch?',
          options: ['250', '50', '12,500,000', '200'],
          answer: 3,
          explain: 'One epoch covers every example once: 50,000 ÷ 250 = 200 batches, and each batch produces one update step.',
          topic: 'l4m3',
        },
        {
          id: 'l4m3-p2', type: 'mc',
          q: 'Which order matches one training step on a batch?',
          options: [
            'Backward pass → forward pass → compute loss → update weights',
            'Forward pass → compute loss → backward pass → update weights',
            'Update weights → forward pass → compute loss → backward pass',
            'Compute loss → update weights → forward pass → backward pass',
          ],
          answer: 1,
          explain: 'You need predictions (forward pass) before you can measure the loss, the loss before you can compute gradients (backward pass), and gradients before the optimizer can update the weights.',
          topic: 'l4m3',
        },
        {
          id: 'l4m3-p3', type: 'short',
          q: 'In your own words, what does backpropagation compute?',
          keywords: [
            ['gradient', 'derivative', 'slope', 'how much', 'contribut', 'blame', 'responsib', 'effect', 'sensitiv'],
            ['weight', 'parameter'],
            ['loss', 'error'],
          ],
          min: 2,
          sample: 'It computes the gradient of the loss with respect to every weight, working backward from the output, so the optimizer knows how much and in which direction to change each weight.',
          explain: 'A good answer says backpropagation finds the gradient (how much each weight contributed) of the loss for every weight, which the optimizer then uses to update them.',
          topic: 'l4m3',
        },
      ],
      drill: [
        { id: 'l4m3-d1', type: 'order', q: 'Order one training step.', items: ['Forward pass: make predictions', 'Compute the loss', 'Backward pass: compute gradients', 'Update the weights'], explain: 'Predict, measure how wrong, find which way each weight should move, then move it. Repeat.', topic: 'l4m3' },
        { id: 'l4m3-d2', type: 'mc', q: 'With learning rate 0.5 the loss explodes to huge numbers; with 0.05 it falls to 0. What is happening?', options: ['The large rate overshoots the minimum each step, so the weights diverge', 'The data is too small', 'Backpropagation has a bug', 'The model needs more layers'], answer: 0, explain: 'Each update jumps too far and lands further from the minimum than before, so errors grow. A smaller rate takes safe steps.', topic: 'l4m3' },
      ],
      diagram: { type: 'cycle', title: 'The training loop', caption: 'One trip round the loop is one step. Training repeats it thousands of times.', center: 'Repeat', steps: [{ label: 'Forward pass', sub: 'predict', detail: 'Run the current weights on a batch of examples to get predictions.', tone: 'model' }, { label: 'Loss', sub: 'how wrong', detail: 'Compare predictions with the true answers, e.g. mean squared error. One number to minimise.', tone: 'risk' }, { label: 'Backward pass', sub: 'gradients', detail: 'Backpropagation works out how the loss changes if each weight changes: the gradient.', tone: 'process' }, { label: 'Update', sub: 'step downhill', detail: 'Move each weight a small step against its gradient: w = w − learning_rate × gradient.', tone: 'output' }], arrows: ['predictions', 'error signal', 'gradients', 'new weights'] },
      lab: {
        title: 'Make a training loop actually learn',
        lang: 'python',
        goal: 'Add the missing update step so gradient descent finds y = 2x + 1.',
        minutes: 10,
        code: '# Train one linear neuron, pred = w * x + b, on 4 points that follow y = 2x + 1.\ndata = [(0.0, 1.0), (1.0, 3.0), (2.0, 5.0), (3.0, 7.0)]\n\ndef train(lr, epochs, log_every=0):\n    w, b = 0.0, 0.0                       # the model starts knowing nothing\n    n = len(data)\n    for epoch in range(1, epochs + 1):    # here the whole dataset is one batch\n        # 1. forward pass: a prediction for every point\n        preds = [w * x + b for x, _ in data]\n        # 2. loss: mean squared error\n        loss = sum((p - y) ** 2 for p, (_, y) in zip(preds, data)) / n\n        # 3. backward pass: how the loss changes when w or b changes\n        grad_w = sum(2 * (p - y) * x for p, (x, y) in zip(preds, data)) / n\n        grad_b = sum(2 * (p - y) for p, (_, y) in zip(preds, data)) / n\n        # 4. update: TODO (step 3) move w and b a step AGAINST their gradients\n\n        if log_every and (epoch == 1 or epoch % log_every == 0):\n            print(f"epoch {epoch:3}: loss = {loss:.4f}   w = {w:.3f}   b = {b:.3f}")\n    return round(w, 3), round(b, 3), round(loss, 4)\n\nprint("final (w, b, loss):", train(lr=0.05, epochs=40, log_every=10))\n',
        steps: [
          { do: 'Press **Run**. The loss never changes. Why?', hint: 'Look at step 4 in the loop: is anything assigned to w or b?', check: { type: 'run' } },
          { do: 'Add the update: move `w` and `b` a step against their gradients, scaled by `lr`.', hint: 'w = w − lr × grad_w, and the same for b. Put both lines under the step 4 comment.', check: { type: 'tests', tests: [{ call: 'train(0.05, 300)', expect: [2, 1, 0] }] } },
          { do: 'Train longer: call `train(lr=0.05, epochs=300, log_every=100)` and run. The model should find w = 2 and b = 1.', hint: 'Edit the last line’s numbers.', check: { type: 'output', includes: 'final (w, b, loss): (2.0, 1.0, 0.0)' } },
          { do: 'Predict: what happens with `lr=0.5`?', hint: 'Bigger steps are faster only up to a point.', check: { type: 'choice', options: ['Training diverges: the weights and loss blow up', 'It learns 10 times faster', 'Nothing changes', 'Loss becomes exactly 0 after one step'], answer: 0, explain: 'With lr 0.5 each step overshoots further than the last; after 20 epochs the loss is around 10^20. Try it.' } },
        ],
        solution: '# Train one linear neuron, pred = w * x + b, on 4 points that follow y = 2x + 1.\ndata = [(0.0, 1.0), (1.0, 3.0), (2.0, 5.0), (3.0, 7.0)]\n\ndef train(lr, epochs, log_every=0):\n    w, b = 0.0, 0.0                       # the model starts knowing nothing\n    n = len(data)\n    for epoch in range(1, epochs + 1):    # here the whole dataset is one batch\n        # 1. forward pass: a prediction for every point\n        preds = [w * x + b for x, _ in data]\n        # 2. loss: mean squared error\n        loss = sum((p - y) ** 2 for p, (_, y) in zip(preds, data)) / n\n        # 3. backward pass: how the loss changes when w or b changes\n        grad_w = sum(2 * (p - y) * x for p, (x, y) in zip(preds, data)) / n\n        grad_b = sum(2 * (p - y) for p, (_, y) in zip(preds, data)) / n\n        # 4. update: step against the gradients, scaled by the learning rate\n        w = w - lr * grad_w\n        b = b - lr * grad_b\n\n        if log_every and (epoch == 1 or epoch % log_every == 0):\n            print(f"epoch {epoch:3}: loss = {loss:.4f}   w = {w:.3f}   b = {b:.3f}")\n    return round(w, 3), round(b, 3), round(loss, 4)\n\nprint("final (w, b, loss):", train(lr=0.05, epochs=300, log_every=100))\n',
        takeaway: 'Learning is forward pass → loss → gradients → small update, repeated; the learning rate decides whether that walk converges or blows up.',
      },
      challengeId: null,
    },
    {
      id: 'l4m4',
      title: 'A tour of deep learning architectures',
      goal: 'Match CNNs, RNNs, and transformers to the data they suit, and explain why GPUs are essential.',
      minutes: 15,
      skill: 'deep-learning',
      visual: null,
      visualCaption: '',
      sections: [
        {
          h: 'CNNs: pattern detectors for images',
          body:
            'A **convolutional neural network (CNN)** slides small filters, for example 3 × 3 pixels, across an image. Each filter detects one local pattern (an edge, a corner, a texture) wherever it appears, using the **same weights** at every position. This weight sharing needs far fewer parameters than a dense layer wired to every pixel, and it builds in a useful assumption: an ear is an ear anywhere in the frame.\n\nStacked convolution layers build up from edges to parts to whole objects. CNNs dominated computer vision for about a decade.',
        },
        {
          h: 'RNNs: reading one step at a time',
          body:
            'A **recurrent neural network (RNN)** processes a sequence one element at a time, carrying a **hidden state**, a running summary, from step to step. That suits text, audio, and time series.\n\nTwo problems limited RNNs:\n\n- **Long-range memory**: information from early tokens must survive hundreds of updates, and gradients flowing back through many steps tend to vanish or explode. Gated variants (LSTM, GRU) helped but did not solve it.\n- **No parallelism over time**: step 500 must wait for step 499, which leaves most of a GPU idle.',
        },
        {
          h: 'Attention and transformers: next level',
          body:
            '**Attention** lets every position in a sequence look directly at every other position and decide what is relevant, instead of passing information along a chain. The **transformer** architecture is built around attention. It processes all positions in parallel during training and handles long-range relationships far better than RNNs.\n\nTransformers power today’s LLMs and are increasingly used for images and audio as well. Level 5 opens them up.',
        },
        {
          h: 'Why GPUs',
          body:
            'Neural networks are mostly huge matrix multiplications: millions of independent multiply-and-add operations. A **GPU** has thousands of simple cores that run these in parallel, often making training many times faster than on a CPU. Specialized AI accelerators follow the same idea.\n\nGPU memory is often the real limit: parameters, intermediate activations, and the optimizer’s extra state must all fit, which constrains both model size and batch size.',
        },
      ],
      terms: [
        { term: 'CNN', def: 'Convolutional neural network: slides shared filters over an input to detect local patterns, mainly used for images.' },
        { term: 'RNN', def: 'Recurrent neural network: processes a sequence step by step while carrying a hidden state.' },
        { term: 'Hidden state', def: 'The running summary an RNN passes from one step of a sequence to the next.' },
        { term: 'Vanishing gradient', def: 'Gradients shrinking toward zero as they flow back through many layers or steps, which stalls learning.' },
        { term: 'GPU', def: 'A processor with thousands of parallel cores, well suited to the matrix math of neural networks.' },
      ],
      example: {
        title: 'Picking a starting architecture',
        lang: 'text',
        code:
          'Data and task                        Common starting architecture\n-----------------------------------  -----------------------------------\nPhotos, scans, video frames          CNN or vision transformer\nText, code, long documents           Transformer (Level 5)\nSpeech and audio                     Transformer, or CNN over spectrograms\nShort sensor time series             1-D CNN, LSTM, or small transformer\nTabular rows (age, price, region)    Gradient-boosted trees; small MLP',
        note: 'Architecture follows the structure of the data. For plain tables of features, tree-based models often beat neural networks, so deep learning is not automatically the answer. (An MLP, multilayer perceptron, is a stack of dense layers.)',
      },
      check: [
        {
          id: 'l4m4-p1', type: 'mc',
          q: 'Why does a CNN need far fewer parameters than a dense network on 256 × 256 pixel images?',
          options: [
            'It reuses the same small filters at every position in the image (weight sharing)',
            'It converts images to text first',
            'It has no activation functions',
            'It only looks at the center of each image',
          ],
          answer: 0,
          explain: 'A 3 × 3 filter has only 9 weights per input channel, reused across the whole image. A dense neuron would need a separate weight for each of the 65,536 pixels.',
          topic: 'l4m4',
        },
        {
          id: 'l4m4-p2', type: 'mc',
          q: 'An RNN summarizer handles short reviews well but loses details from the opening of long reports. What is the main cause?',
          options: [
            'Its vocabulary is too small',
            'The learning rate is too low',
            'Information and gradients must pass through many sequential steps and fade along the way',
            'RNNs cannot process text',
          ],
          answer: 2,
          explain: 'Early information must survive every step of the hidden state, and gradients that link the end back to the beginning vanish over long sequences. Attention removes that long chain.',
          topic: 'l4m4',
        },
        {
          id: 'l4m4-p3', type: 'mc',
          q: 'Why are GPUs, rather than CPUs, the standard hardware for training neural networks?',
          options: [
            'GPUs have more disk storage for datasets',
            'GPUs run thousands of multiply-add operations in parallel, which is exactly what matrix math needs',
            'GPUs use a different programming language',
            'CPUs cannot do floating-point math',
          ],
          answer: 1,
          explain: 'Training is dominated by large matrix multiplications made of independent multiply-adds, which GPUs execute in parallel across thousands of cores.',
          topic: 'l4m4',
        },
      ],
      drill: [
        { id: 'l4m4-d1', type: 'mc', q: 'Why does a convolutional layer need far fewer parameters than a dense layer on a big image?', options: ['It reuses the same small filter at every position', 'It skips the bias', 'It only looks at the centre of the image', 'It works on fewer pixels'], answer: 0, explain: 'A 3×3 filter has 9 weights no matter how big the image is, because the same weights slide over every position.', topic: 'l4m4' },
        { id: 'l4m4-d2', type: 'short', q: 'Why do RNNs struggle with long texts, and what fixed it?', keywords: [['one at a time', 'sequential', 'step by step', 'hidden state', 'memory'], ['vanish', 'forget', 'long', 'distant', 'far'], ['attention', 'transformer']], min: 2, sample: 'RNNs read one token at a time through a hidden state, so information from far back fades (vanishing gradients); attention in transformers lets every token look at every other directly.', explain: 'Mention sequential processing / fading memory, and attention as the fix.', topic: 'l4m4' },
      ],
      diagram: { type: 'compare', title: 'Three architecture families', caption: 'Tap a column to focus on it.', columns: [{ title: 'CNN', tone: 'data', points: ['Slides small filters over images', 'Shares weights across positions', 'Great for images and audio'] }, { title: 'RNN', tone: 'process', points: ['Reads a sequence one step at a time', 'Carries a hidden state', 'Forgets distant context; slow to train'] }, { title: 'Transformer', tone: 'model', points: ['Attention: every token sees every other', 'Processes tokens in parallel on GPUs', 'The basis of today’s LLMs'] }], verdict: 'Pick the architecture whose built-in assumption matches the data: local patterns, order, or long-range links.' },
      lab: {
        title: 'Why convolutions are cheap',
        lang: 'python',
        goal: 'Slide an edge filter over an image row and compare parameter counts of dense and convolutional layers.',
        minutes: 8,
        code: '# One row of a grayscale image: pixel brightness from 0 (dark) to 9 (bright)\nrow = [0, 0, 0, 9, 9, 9, 9, 0, 0, 9, 9]\n\ndef convolve(signal, kernel):\n    # Slide ONE small filter along the signal, reusing the same weights everywhere\n    k = len(kernel)\n    out = []\n    for i in range(len(signal) - k + 1):\n        window = signal[i:i + k]\n        out.append(sum(s * w for s, w in zip(window, kernel)))\n    return out\n\nedge = [-1, 1]    # 2 weights: responds where brightness jumps between neighbours\nprint("edges:", convolve(row, edge))\n\ndef dense_params(n_inputs, n_neurons):\n    # every neuron has a weight for EVERY input, plus one bias\n    return n_inputs * n_neurons + n_neurons\n\ndef conv_params(kernel_h, kernel_w, n_filters):\n    # TODO (step 3): each filter has kernel_h * kernel_w weights plus 1 bias\n    # (grayscale input, so one channel)\n    return 0\n\npixels = 256 * 256\nprint("dense layer, 64 neurons:     ", dense_params(pixels, 64))\nprint("conv layer, 64 3x3 filters:  ", conv_params(3, 3, 64))\n',
        steps: [
          { do: 'Press **Run**. Where do the 9 and −9 appear in the edge output?', hint: 'Compare positions with the row: 9 where dark turns bright, −9 where bright turns dark.', check: { type: 'run' } },
          { do: 'Finish `conv_params(kernel_h, kernel_w, n_filters)`: each filter has kernel_h × kernel_w weights plus 1 bias.', hint: 'Multiply (weights per filter + 1) by the number of filters.', check: { type: 'tests', tests: [{ call: 'conv_params(3, 3, 64)', expect: 640 }, { call: 'conv_params(5, 5, 10)', expect: 260 }] } },
          { do: 'Make the image bigger: set `pixels = 512 * 512` and run. Watch which count changes.', hint: 'Edit the pixels line.', check: { type: 'output', includes: '16777280' } },
          { do: 'Predict: why did the convolutional count stay at 640?', hint: 'Does the filter get bigger when the image does?', check: { type: 'choice', options: ['The same small filters are reused at every position', 'Convolutions ignore extra pixels', 'Biases cancel out', 'It is a bug'], answer: 0, explain: 'Weight sharing: 64 filters of 3×3 weights cover any image size. A dense layer needs a weight per pixel per neuron.' } },
        ],
        solution: '# One row of a grayscale image: pixel brightness from 0 (dark) to 9 (bright)\nrow = [0, 0, 0, 9, 9, 9, 9, 0, 0, 9, 9]\n\ndef convolve(signal, kernel):\n    # Slide ONE small filter along the signal, reusing the same weights everywhere\n    k = len(kernel)\n    out = []\n    for i in range(len(signal) - k + 1):\n        window = signal[i:i + k]\n        out.append(sum(s * w for s, w in zip(window, kernel)))\n    return out\n\nedge = [-1, 1]    # 2 weights: responds where brightness jumps between neighbours\nprint("edges:", convolve(row, edge))\n\ndef dense_params(n_inputs, n_neurons):\n    # every neuron has a weight for EVERY input, plus one bias\n    return n_inputs * n_neurons + n_neurons\n\ndef conv_params(kernel_h, kernel_w, n_filters):\n    return (kernel_h * kernel_w + 1) * n_filters\n\npixels = 512 * 512\nprint("dense layer, 64 neurons:     ", dense_params(pixels, 64))\nprint("conv layer, 64 3x3 filters:  ", conv_params(3, 3, 64))\n',
        takeaway: 'Architectures encode assumptions: CNNs share small filters across an image, so their size does not grow with the image.',
      },
      challengeId: null,
    },
  ],
  challenges: [
    {
      id: 'c-l4-1', levelId: 'l4', missionId: 'l4m2', kind: 'code', lang: 'javascript',
      title: 'Build a layer from neurons', skill: 'deep-learning',
      prompt:
        'Implement a dense layer from scratch, one function at a time.\n\n1. `relu(x)` returns `x` if it is greater than 0, otherwise `0`.\n2. `neuron(inputs, weights, bias)` returns `relu(dot + bias)`, where `dot` is the sum of `inputs[i] * weights[i]` over all positions.\n3. `layer(inputs, weightRows, biases)` returns an **array** with one output per neuron. Neuron `i` uses `weightRows[i]` and `biases[i]`, and every neuron receives the same `inputs`.',
      starter:
        'function relu(x) {\n  // return x when it is positive, otherwise 0\n}\n\nfunction neuron(inputs, weights, bias) {\n  // weighted sum of the inputs, plus the bias, then relu\n}\n\nfunction layer(inputs, weightRows, biases) {\n  // one neuron per row of weights; return an array of outputs\n}\n\nconsole.log(neuron([2, 3], [0.5, -1], 1)); // try it\n',
      solution:
        'function relu(x) {\n  return x > 0 ? x : 0;\n}\n\nfunction neuron(inputs, weights, bias) {\n  let z = bias;\n  for (let i = 0; i < inputs.length; i++) {\n    z += inputs[i] * weights[i];\n  }\n  return relu(z);\n}\n\nfunction layer(inputs, weightRows, biases) {\n  return weightRows.map((weights, i) => neuron(inputs, weights, biases[i]));\n}',
      hints: [
        'Start `z` at the bias, then loop over the inputs adding `inputs[i] * weights[i]`. Return `relu(z)`.',
        'For `layer`, use `weightRows.map((w, i) => neuron(inputs, w, biases[i]))` so each row becomes one neuron output.',
      ],
      tests: [
        { call: 'relu(3.5)', expect: 3.5 },
        { call: 'relu(-2)', expect: 0 },
        { call: 'neuron([2, 3], [0.5, -1], 1)', expect: 0 },
        { call: 'neuron([1, 2], [3, -1], 0.5)', expect: 1.5 },
        { call: 'layer([1, 2], [[1, 1], [-1, 0.5], [0.5, -2]], [0, 1, 0])', expect: [3, 1, 0] },
        { call: 'layer([0.5, -1, 2], [[0.2, 0.4, 0.1], [1, 1, 1]], [0.3, -1])', expect: [0.2, 0.5] },
        { call: 'layer([4], [[0.5]], [-1])', expect: [1] },
      ],
    },
  ],
  test: {
    title: 'Neuron Peaks Checkpoint',
    intro: 'Eight questions on neurons, layers and parameters, the training loop, and choosing an architecture.',
    questions: [
      {
        id: 'l4t-q1', type: 'mc',
        q: 'A ReLU neuron has inputs [2, −1], weights [0.5, 2], and bias −0.5. What does it output?',
        options: ['0', '−1.5', '1.5', '3.5'],
        answer: 0,
        explain: 'Weighted sum: 0.5 × 2 + 2 × (−1) = 1 − 2 = −1. Adding the bias gives z = −1.5, and ReLU turns any negative value into 0.',
        topic: 'l4m1',
      },
      {
        id: 'l4t-q2', type: 'mc',
        q: 'A ReLU neuron receives inputs that are all 0. What determines its output?',
        options: [
          'Its largest weight',
          'Its bias: the output equals the bias if it is positive, otherwise 0',
          'Nothing; it always outputs 1',
          'The learning rate',
        ],
        answer: 1,
        explain: 'With every input at 0, all the weight terms vanish, so z equals the bias. ReLU then passes it through if positive or outputs 0 if not.',
        topic: 'l4m1',
      },
      {
        id: 'l4t-q3', type: 'mc',
        q: 'A dense network has layer sizes 10 → 16 → 16 → 1. How many parameters (weights plus biases) does it have?',
        options: ['43', '432', '2,560', '465'],
        answer: 3,
        explain: '(10 × 16 + 16) + (16 × 16 + 16) + (16 × 1 + 1) = 176 + 272 + 17 = 465. The answer 432 counts the weights but forgets the 33 biases.',
        topic: 'l4m2',
      },
      {
        id: 'l4t-q4', type: 'mc',
        q: 'An image classifier’s softmax output for the classes [cat, dog, fox] is [0.10, 0.75, 0.15]. Which statement is correct?',
        options: [
          'The model is 75% accurate on its test set',
          'The model predicts fox because it is the last class',
          'The model predicts dog for this image, and the three values sum to 1',
          'These numbers are the output layer’s weights',
        ],
        answer: 2,
        explain: 'Softmax turns scores into probabilities for this one input; the highest is dog at 0.75. It says nothing about accuracy across a test set.',
        topic: 'l4m2',
      },
      {
        id: 'l4t-q5', type: 'mc',
        q: 'You train on 12,800 examples with a batch size of 64 for 5 epochs. How many weight updates happen in total?',
        options: ['200', '1,000', '64,000', '12,800'],
        answer: 1,
        explain: 'Each epoch has 12,800 ÷ 64 = 200 steps, and 5 epochs give 200 × 5 = 1,000 updates. 200 is just a single epoch.',
        topic: 'l4m3',
      },
      {
        id: 'l4t-q6', type: 'mc',
        q: 'An RNN that summarizes documents misses facts stated in the first paragraph of long reports. What explains this, and which idea addresses it?',
        options: [
          'The vocabulary is too small, so add more tokens',
          'RNNs cannot read text, so convert it to images for a CNN',
          'The learning rate is too high, so lower it',
          'Information and gradients fade across many sequential steps; attention lets every position look directly at every other',
        ],
        answer: 3,
        explain: 'RNNs pass everything through a chain of hidden states, so early details fade and gradients vanish over long distances. Attention, the core of the transformer, connects any two positions directly.',
        topic: 'l4m4',
      },
      {
        id: 'l4t-q7', type: 'short',
        q: 'List, in order, what happens to one batch inside a training loop.',
        keywords: [
          ['forward', 'predict', 'output', 'run the model', 'feed', 'pass the input'],
          ['loss', 'error', 'compare'],
          ['backward', 'backprop', 'gradient'],
          ['step', 'update', 'adjust', 'optimiz', 'change the weight'],
        ],
        min: 3,
        sample: 'Run a forward pass to get predictions, compute the loss against the targets, backpropagate to get the gradient for every weight, then let the optimizer update the weights (clearing old gradients first).',
        explain: 'The four steps are forward pass, loss computation, backward pass (gradients), and an optimizer step that updates the weights. Naming at least three of them in order counts.',
        topic: 'l4m3',
      },
      {
        id: 'l4t-q8', type: 'short',
        q: 'Why are neural networks trained on GPUs rather than ordinary CPUs?',
        keywords: [
          ['parallel', 'simultaneous', 'at once', 'same time', 'many cores', 'thousands', 'concurrent'],
          ['matri', 'multipl', 'linear algebra', 'tensor', 'arithmetic', 'math', 'calculation', 'comput', 'dot product', 'operation'],
        ],
        min: 2,
        sample: 'Training is dominated by huge matrix multiplications made of independent multiply-adds, and a GPU runs thousands of them in parallel, so it is far faster than a CPU.',
        explain: 'Connect the workload (matrix multiplication, many independent multiply-adds) to the hardware strength (thousands of cores working in parallel).',
        topic: 'l4m4',
      },
    ],
  },
  boss: {
    id: 'l4b',
    title: 'The Gradient Golem',
    story:
      'The Gradient Golem guards the summit of Neuron Peaks, built from the logs of five failed training runs. Diagnose each run correctly to crack its stone layers; four direct hits bring it down.',
    minutes: 20,
    hp: 5,
    toWin: 4,
    questions: [
      {
        id: 'l4b-q1', type: 'mc',
        q: 'Run 1: training loss is identical to four decimal places for 30 epochs. The loop runs the forward pass, computes the loss, and calls loss.backward(). Which bug best explains it?',
        options: [
          'optimizer.step() is never called, so the weights never change',
          'The batch size is 32 instead of 64',
          'The validation set is too small',
          'The network uses ReLU activations',
        ],
        answer: 0,
        explain: '`backward()` only computes gradients. Without `optimizer.step()` the weights are never updated, so every epoch produces exactly the same loss.',
        topic: 'l4m3',
      },
      {
        id: 'l4b-q2', type: 'mc',
        q: 'Run 2: training loss falls steadily to 0.02. Validation loss reached its lowest value, 0.41, at epoch 8 and has climbed to 0.78 by epoch 30. What should you do?',
        options: [
          'Train for 100 more epochs',
          'Raise the learning rate',
          'Restore the epoch-8 checkpoint (early stopping) and add regularization such as dropout or more data',
          'Report the training loss as the final result',
        ],
        answer: 2,
        explain: 'Diverging training and validation curves mean overfitting. Keep the best validation checkpoint and reduce memorization with dropout, augmentation, or more data.',
        topic: 'l4m3',
      },
      {
        id: 'l4b-q3', type: 'mc',
        q: 'Run 3: loss goes 2.30, 5.10, 48.7, then NaN within the first 20 steps. The learning rate is set to 5.0. What is the first fix to try?',
        options: [
          'Add more hidden layers',
          'Train for more epochs',
          'Use a larger batch and keep the learning rate',
          'Lower the learning rate, for example to between 0.001 and 0.01, and rerun',
        ],
        answer: 3,
        explain: 'A loss that explodes to NaN in a few steps is the classic sign of a learning rate that is far too large: every update overshoots. Cut it by orders of magnitude.',
        topic: 'l4m3',
      },
      {
        id: 'l4b-q4', type: 'mc',
        q: 'Run 4 crashed with an out-of-memory error, so you need its size. It takes 20 inputs, has one hidden layer of 32 neurons, and outputs 4 class scores. How many parameters does it have?',
        options: ['768', '804', '672', '56'],
        answer: 1,
        explain: 'Hidden: 20 × 32 + 32 = 672. Output: 32 × 4 + 4 = 132. Total: 804. The answer 768 counts only the weights, and 672 stops after the hidden layer.',
        topic: 'l4m2',
      },
      {
        id: 'l4b-q5', type: 'short',
        q: 'Run 5 needs a plan: one model must sort 50,000 product photos into 12 categories, and another must answer questions about 30-page contracts. Which architecture would you start with for each, and why?',
        keywords: [
          ['cnn', 'convolution', 'vision transformer'],
          ['transformer', 'attention', 'llm', 'language model'],
          ['image', 'photo', 'pixel', 'local', 'pattern', 'long', 'context', 'sequence', 'text', 'document'],
        ],
        min: 2,
        sample: 'A CNN (or vision transformer) for the photos, because convolutions detect local visual patterns with shared weights; a transformer-based language model for the contracts, because attention handles long text and long-range references.',
        explain: 'Images suit CNNs or vision transformers; long documents suit transformers, whose attention connects distant parts of the text. A strong answer also says why.',
        topic: 'l4m4',
      },
    ],
    project: null,
  },
  review: [
    { missionId: 'l4m1', tip: 'Recompute the worked neuron with a bias of 4, check your ReLU and sigmoid results, then replay the network visual.' },
    { missionId: 'l4m2', tip: 'Count the parameters of a 784 → 128 → 10 network without looking, then redo the layer challenge.' },
    { missionId: 'l4m3', tip: 'Write the five lines of the inner training loop from memory and label each as forward, loss, backward, or update.' },
    { missionId: 'l4m4', tip: 'For images, text, audio, and tables, name a starting architecture and one reason it fits that data.' },
  ],
};
