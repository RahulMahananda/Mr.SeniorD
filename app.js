"use strict";

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

const topics = [
  {
    id: "javascript",
    label: "JavaScript",
    x: 50,
    y: 50,
    root: true,
    what: "A lightweight programming language that adds behavior, logic, and dynamic interaction to web pages.",
    why: "Static pages could show information, but they could not validate forms or react instantly without asking a server.",
    internal: "Browsers pass JavaScript source text to an engine such as V8, SpiderMonkey, or JavaScriptCore. The engine parses, compiles, optimizes, and executes it inside a sandbox.",
    usage: "Buttons, search boxes, forms, dashboards, browser apps, Node.js servers, build tools, and automation scripts.",
    senior: "Do not memorize syntax alone. Ask what runtime owns the work: browser, JavaScript engine, Web API, event loop, server, or operating system."
  },
  {
    id: "variables",
    label: "Variables",
    x: 27,
    y: 19,
    what: "Names that point to values held by the JavaScript runtime.",
    why: "Programs need a way to remember state between steps.",
    internal: "With primitives, the value is copied. With objects and arrays, the variable stores a reference to a memory location.",
    usage: "Use let for values that change and const for bindings that should not be reassigned.",
    senior: "const locks the binding, not the inside of an object. That one distinction prevents many bugs."
  },
  {
    id: "types",
    label: "Data Types",
    x: 73,
    y: 19,
    what: "JavaScript values are primitive or non-primitive.",
    why: "The runtime needs different memory behavior for small fixed values and larger structured data.",
    internal: "Primitives include number, string, boolean, undefined, null, bigint, and symbol. Non-primitives include object, array, and function.",
    usage: "Choose primitives for direct values and objects or arrays for grouped data.",
    senior: "When debugging equality, ask whether JavaScript is comparing values or memory addresses."
  },
  {
    id: "browser",
    label: "Browser",
    x: 17,
    y: 43,
    what: "A secure runtime that displays pages and runs JavaScript with controlled access.",
    why: "Web code comes from many sites, so browsers must run it without giving it direct system control.",
    internal: "The browser builds DOM and CSSOM trees, lays out the page, paints pixels, and gives JavaScript Web APIs.",
    usage: "DOM updates, events, fetch requests, timers, rendering, storage, and user interface logic.",
    senior: "Browser code is powerful because it is constrained. Respect the sandbox and design with it."
  },
  {
    id: "v8",
    label: "V8 Engine",
    x: 83,
    y: 43,
    what: "Google's high-performance JavaScript engine used in Chrome, Edge, and Node.js.",
    why: "Human-readable JavaScript must become machine instructions the CPU can execute.",
    internal: "V8 parses source, creates internal structures, interprets bytecode, optimizes hot paths, and produces machine code.",
    usage: "Runs browser JavaScript and powers server-side JavaScript through Node.js.",
    senior: "Performance work starts by understanding what the engine can optimize and what forces it to guess."
  },
  {
    id: "node",
    label: "Node.js",
    x: 17,
    y: 67,
    what: "A JavaScript runtime that runs outside the browser.",
    why: "Developers wanted JavaScript for command-line tools, servers, files, and networking.",
    internal: "Node combines V8 with libuv and core APIs for filesystem, networking, OS interaction, and asynchronous work.",
    usage: "Build servers, CLIs, local tools, APIs, scripts, package tooling, and real-time systems.",
    senior: "Node is not a browser. Same language, different host powers."
  },
  {
    id: "event-loop",
    label: "Event Loop",
    x: 50,
    y: 83,
    what: "The scheduling system that coordinates synchronous code, Web APIs, callbacks, and microtasks.",
    why: "JavaScript can stay single-threaded while still handling timers, promises, events, and network responses.",
    internal: "The call stack runs first. Microtasks such as Promise callbacks run before timer callbacks when the stack clears.",
    usage: "Explaining async order, UI responsiveness, and why blocking code freezes the page.",
    senior: "When async behavior looks strange, draw the queues before changing code."
  },
  {
    id: "security",
    label: "Security",
    x: 50,
    y: 15,
    what: "The constraints that keep web code from harming the user's computer.",
    why: "A website should not freely read files, control the OS, or run unsafe machine code.",
    internal: "Browsers apply sandboxing, permissions, same-origin rules, CSP, and restricted APIs.",
    usage: "Content Security Policy, safe DOM updates, avoiding eval, careful storage, and permission prompts.",
    senior: "Security is architecture. The safest feature is the one that does not need dangerous power."
  },
  {
    id: "objects",
    label: "Objects",
    x: 35,
    y: 65,
    what: "Containers that group related values under properties.",
    why: "Real programs need structured data: users, settings, products, state, and responses.",
    internal: "Variables hold references to objects. Copying the variable copies the reference, not the object itself.",
    usage: "Application state, API data, configuration, component props, and domain models.",
    senior: "Shared references are useful and dangerous. Know when you are mutating the same object."
  },
  {
    id: "operators",
    label: "Operators",
    x: 65,
    y: 65,
    what: "Symbols or keywords that perform work on values.",
    why: "Programs need compact ways to calculate, compare, assign, and combine logic.",
    internal: "Operators follow precedence rules and may perform type coercion depending on the operator.",
    usage: "Arithmetic, assignment, comparison, logical decisions, and increments.",
    senior: "Prefer clear comparisons. Use strict equality unless you intentionally want coercion."
  }
];

const lessons = [
  {
    id: "lesson-1",
    title: "JavaScript 1: Why JavaScript Exists",
    focus: "History, browser security, C++ vs JavaScript, Java applets, WebAssembly, and the frontend triad.",
    cards: [
      {
        title: "Frontend Triad",
        body: "HTML gives structure, CSS gives presentation, and JavaScript gives behavior. The web became powerful when those responsibilities were separated.",
        bullets: ["HTML creates the static document.", "CSS controls layout and styling.", "JavaScript responds to user action and changes the page."]
      },
      {
        title: "The 1995 Problem",
        body: "Early browsers were mostly static. A simple form mistake could require sending the whole page to a server and waiting for the response.",
        bullets: ["Client-side validation reduced round trips.", "Instant interaction made pages feel alive.", "Netscape needed a small language that web developers could learn quickly."]
      },
      {
        title: "Why Not C++ or Java Applets",
        body: "C++ was too low-level and dangerous for arbitrary websites. Java applets were heavy, plugin-based, and repeatedly hit security problems.",
        bullets: ["Browser JavaScript runs in a sandbox.", "No direct file-system access by default.", "WebAssembly now handles high-performance compiled code safely."]
      }
    ]
  },
  {
    id: "lesson-2",
    title: "JavaScript 2: Under the Hood and Types",
    focus: "V8, Node.js, variables, let vs const, primitive and non-primitive data types, undefined and null.",
    cards: [
      {
        title: "How JavaScript Runs",
        body: "JavaScript source goes into an engine such as V8. The engine parses and compiles it into instructions the CPU can execute.",
        bullets: ["JavaScript code enters the engine.", "The engine creates executable machine-level work.", "The browser or Node.js host provides the surrounding APIs."]
      },
      {
        title: "Node.js Outside the Browser",
        body: "Node.js combines V8 with libuv and core APIs, letting JavaScript work with files, networks, processes, and servers.",
        bullets: ["V8 executes JavaScript.", "libuv handles asynchronous OS-level work.", "Core APIs expose filesystem, network, and process features."]
      },
      {
        title: "Types and Empty Values",
        body: "undefined means a variable exists but has not received a value. null means the developer intentionally assigned an empty or non-existent value.",
        bullets: ["Primitive: number, string, boolean, undefined, null, bigint, symbol.", "Non-primitive: object, array, function.", "JavaScript is dynamically typed at runtime."]
      }
    ]
  },
  {
    id: "lesson-3",
    title: "JavaScript 3: Memory, Mutability, and Operators",
    focus: "Copy by value, copy by reference, comparison behavior, mutability, var hoisting, and operators.",
    cards: [
      {
        title: "Copy by Value vs Reference",
        body: "Primitive assignment creates a fresh copy. Object and array assignment copies the memory address, so both variables can point to the same data.",
        bullets: ["Changing a copied primitive does not affect the original.", "Changing an object through one reference is visible through the other.", "This design avoids expensive copies of large structures."]
      },
      {
        title: "Mutability and const",
        body: "Primitive values are immutable. Objects and arrays are mutable. const stops reassignment of the variable binding, not mutation of the referenced object.",
        bullets: ["const a = 10 means a cannot point to another value.", "const obj = {} still lets obj.name change.", "Senior rule: distinguish binding from content."]
      },
      {
        title: "Operators and var",
        body: "Operators calculate, assign, compare, and combine logic. var is legacy because hoisting and lack of block scope can create confusing bugs.",
        bullets: ["Use === for strict equality.", "&& and || short-circuit left to right.", "Prefer let and const over var in modern JavaScript."]
      }
    ]
  }
];

const pipelines = {
  v8: [
    ["Source Code", "Human-readable JavaScript text."],
    ["Parser", "Turns text into structures the engine understands."],
    ["AST", "A tree-shaped representation of the program."],
    ["Ignition", "Interprets bytecode for fast startup."],
    ["TurboFan", "Optimizes hot code paths."],
    ["Machine Code", "CPU-ready instructions."]
  ],
  browser: [
    ["HTML", "Document structure arrives."],
    ["DOM", "Browser creates the document tree."],
    ["CSSOM", "Styles become a separate tree."],
    ["Render Tree", "Visible nodes and styles combine."],
    ["Layout", "Browser calculates positions and sizes."],
    ["Paint + Composite", "Pixels are drawn and layered."]
  ],
  node: [
    ["JavaScript", "Your source code."],
    ["V8", "Executes the language."],
    ["libuv", "Coordinates async filesystem, network, and timers."],
    ["Core APIs", "Expose OS, files, streams, and HTTP."],
    ["Process", "Runs outside the browser sandbox."]
  ]
};

const roadmap = [
  ["Foundations", "HTML, CSS, and why JavaScript exists."],
  ["JavaScript Basics", "Variables, types, operators, and memory behavior."],
  ["Runtime Internals", "Execution context, call stack, V8, and Node.js."],
  ["Browser", "DOM, rendering pipeline, security sandbox, and Web APIs."],
  ["Backend", "Node.js services, APIs, files, and async systems."],
  ["System Design", "Connect frontend, backend, runtime, security, and scaling decisions."]
];

const sources = [
  {
    title: "Lecture 01: Introduction to JS",
    type: "PDF",
    description: "Core origin story: frontend triad, why JavaScript exists, browser security, C++, Java applets, and WebAssembly.",
    href: "assets/lecture-01-introduction-to-js.pdf"
  },
  {
    title: "Lecture 02: Under the Hood and Data Types",
    type: "PDF",
    description: "V8 engine, Node.js runtime, variables, let and const, primitive values, non-primitive values, undefined, and null.",
    href: "assets/lecture-02-js-under-the-hood-data-types.pdf"
  },
  {
    title: "JavaScript 1 Notes",
    type: "Image",
    description: "Handwritten visual map for the introduction lesson.",
    href: "assets/javascript-1-notes.jpeg",
    image: "assets/javascript-1-notes.jpeg"
  },
  {
    title: "JavaScript 2 Notes",
    type: "Image",
    description: "Handwritten visual map for V8, Node.js, variables, and data types.",
    href: "assets/javascript-2-notes.jpeg",
    image: "assets/javascript-2-notes.jpeg"
  },
  {
    title: "JavaScript 3 Notes",
    type: "Image",
    description: "Handwritten visual map for value/reference behavior, mutability, var, and operators.",
    href: "assets/javascript-3-notes.jpeg",
    image: "assets/javascript-3-notes.jpeg"
  },
  {
    title: "Web Technologies Map",
    type: "Image",
    description: "Full Day 01 overview connecting web evolution, browser engines, V8, WebAssembly, and business context.",
    href: "assets/javascript-web-technologies-map.png",
    image: "assets/javascript-web-technologies-map.png"
  }
];

function text(tag, value, className) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  element.textContent = value;
  return element;
}

function renderGraph() {
  const canvas = $("#graphCanvas");
  const panel = $("#topicPanel");
  const root = topics.find((topic) => topic.root);

  topics.filter((topic) => !topic.root).forEach((topic) => {
    const dx = topic.x - root.x;
    const dy = topic.y - root.y;
    const length = Math.sqrt(dx * dx + dy * dy);
    const line = document.createElement("span");
    line.className = "graph-line";
    line.style.width = `${length}%`;
    line.style.transform = `rotate(${Math.atan2(dy, dx)}rad)`;
    canvas.append(line);
  });

  topics.forEach((topic) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `node-button${topic.root ? " root" : ""}`;
    button.style.left = `calc(${topic.x}% - ${topic.root ? 78 : 66}px)`;
    button.style.top = `calc(${topic.y}% - ${topic.root ? 34 : 26}px)`;
    button.textContent = topic.label;
    button.addEventListener("click", () => selectTopic(topic.id));
    canvas.append(button);
  });

  function selectTopic(id) {
    const topic = topics.find((item) => item.id === id) || topics[0];
    $$(".node-button", canvas).forEach((button) => {
      button.classList.toggle("active", button.textContent === topic.label);
    });

    panel.replaceChildren();
    panel.append(text("h3", topic.label));
    const dl = document.createElement("dl");
    [
      ["What it is", topic.what],
      ["Why it exists", topic.why],
      ["Internal working", topic.internal],
      ["Real-world use", topic.usage],
      ["Senior engineer mindset", topic.senior]
    ].forEach(([label, value]) => {
      dl.append(text("dt", label));
      dl.append(text("dd", value));
    });
    panel.append(dl);
  }

  selectTopic("javascript");
}

function renderLessons() {
  const tabs = $("#lessonTabs");
  const grid = $("#lessonGrid");

  lessons.forEach((lesson, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "tab-button";
    button.id = `${lesson.id}-tab`;
    button.setAttribute("role", "tab");
    button.setAttribute("aria-controls", "lessonGrid");
    button.textContent = lesson.title;
    button.addEventListener("click", () => selectLesson(lesson.id));
    tabs.append(button);
    if (index === 0) button.setAttribute("aria-selected", "true");
  });

  function selectLesson(id) {
    const lesson = lessons.find((item) => item.id === id) || lessons[0];
    $$(".tab-button", tabs).forEach((button) => {
      button.setAttribute("aria-selected", String(button.id === `${lesson.id}-tab`));
    });

    grid.replaceChildren();
    const intro = document.createElement("article");
    intro.className = "lesson-card";
    intro.append(text("h3", lesson.title));
    intro.append(text("p", lesson.focus));
    intro.append(text("p", "Mr. SeniorD path: definition, reason, internals, use, then engineering judgment."));
    grid.append(intro);

    lesson.cards.forEach((card) => {
      const article = document.createElement("article");
      article.className = "lesson-card";
      article.append(text("h3", card.title));
      article.append(text("p", card.body));
      const list = document.createElement("ul");
      card.bullets.forEach((bullet) => list.append(text("li", bullet)));
      article.append(list);
      grid.append(article);
    });
  }

  selectLesson(lessons[0].id);
}

function valueToText(value) {
  if (!value || value.type === "undefined") return "undefined";
  if (value.type === "string") return `"${value.value}"`;
  if (value.type === "null") return "null";
  if (value.type === "reference") return value.ref;
  if (value.type === "object") return JSON.stringify(value.value);
  return String(value.value);
}

function cloneValue(value) {
  if (!value) return { type: "undefined", value: undefined };
  if (value.type === "reference") return { ...value };
  if (value.type === "object") return { type: "object", value: { ...value.value } };
  return { ...value };
}

function tokenizeExpression(source) {
  const tokens = [];
  const pattern = /\s*(===|!==|==|!=|>=|<=|&&|\|\||\*\*|[()+\-*/%<>!]|\d+(?:\.\d+)?|"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|[A-Za-z_$][\w$]*|.)/g;
  let match;
  while ((match = pattern.exec(source)) !== null) {
    const token = match[1];
    if (!token.trim()) continue;
    if (/^.$/.test(token) && !/[()+\-*/%<>!]/.test(token) && !/[A-Za-z_$\d"'|&=]/.test(token)) {
      throw new Error(`Unsupported token: ${token}`);
    }
    tokens.push(token);
  }
  return tokens;
}

function evaluateExpression(source, memory, objectStore) {
  const trimmed = source.trim().replace(/;$/, "");
  if (!trimmed) return { type: "undefined", value: undefined };
  if (/^\{.*\}$/.test(trimmed)) {
    const ref = `object@${Object.keys(objectStore).length + 1}`;
    objectStore[ref] = { preview: trimmed };
    return { type: "reference", ref };
  }
  if (/^\[.*\]$/.test(trimmed)) {
    const ref = `array@${Object.keys(objectStore).length + 1}`;
    objectStore[ref] = { preview: trimmed };
    return { type: "reference", ref };
  }

  const tokens = tokenizeExpression(trimmed);
  let index = 0;

  const peek = () => tokens[index];
  const consume = () => tokens[index++];
  const expect = (value) => {
    if (consume() !== value) throw new Error(`Expected ${value}`);
  };

  function primary() {
    const token = consume();
    if (token === "(") {
      const value = logicalOr();
      expect(")");
      return value;
    }
    if (/^\d/.test(token)) return { type: "number", value: Number(token) };
    if (/^["']/.test(token)) return { type: "string", value: token.slice(1, -1) };
    if (token === "true" || token === "false") return { type: "boolean", value: token === "true" };
    if (token === "null") return { type: "null", value: null };
    if (token === "undefined") return { type: "undefined", value: undefined };
    if (/^[A-Za-z_$]/.test(token)) return cloneValue(memory[token]?.value);
    throw new Error(`Unsupported expression near ${token}`);
  }

  function unary() {
    if (peek() === "!") {
      consume();
      return { type: "boolean", value: !truthy(unary()) };
    }
    if (peek() === "-") {
      consume();
      return { type: "number", value: -Number(raw(unary())) };
    }
    return primary();
  }

  function power() {
    let left = unary();
    while (peek() === "**") {
      consume();
      left = { type: "number", value: Number(raw(left)) ** Number(raw(unary())) };
    }
    return left;
  }

  function multiply() {
    let left = power();
    while (["*", "/", "%"].includes(peek())) {
      const op = consume();
      const right = power();
      const a = Number(raw(left));
      const b = Number(raw(right));
      left = { type: "number", value: op === "*" ? a * b : op === "/" ? a / b : a % b };
    }
    return left;
  }

  function add() {
    let left = multiply();
    while (["+", "-"].includes(peek())) {
      const op = consume();
      const right = multiply();
      if (op === "+") {
        const a = raw(left);
        const b = raw(right);
        left = typeof a === "string" || typeof b === "string"
          ? { type: "string", value: String(a) + String(b) }
          : { type: "number", value: Number(a) + Number(b) };
      } else {
        left = { type: "number", value: Number(raw(left)) - Number(raw(right)) };
      }
    }
    return left;
  }

  function compare() {
    let left = add();
    while ([">", "<", ">=", "<="].includes(peek())) {
      const op = consume();
      const right = add();
      const a = raw(left);
      const b = raw(right);
      left = {
        type: "boolean",
        value: op === ">" ? a > b : op === "<" ? a < b : op === ">=" ? a >= b : a <= b
      };
    }
    return left;
  }

  function equality() {
    let left = compare();
    while (["==", "!=", "===", "!=="].includes(peek())) {
      const op = consume();
      const right = compare();
      const a = raw(left);
      const b = raw(right);
      const result = op === "===" ? a === b : op === "!==" ? a !== b : op === "==" ? a == b : a != b;
      left = { type: "boolean", value: result };
    }
    return left;
  }

  function logicalAnd() {
    let left = equality();
    while (peek() === "&&") {
      consume();
      const right = equality();
      left = truthy(left) ? right : left;
    }
    return left;
  }

  function logicalOr() {
    let left = logicalAnd();
    while (peek() === "||") {
      consume();
      const right = logicalAnd();
      left = truthy(left) ? left : right;
    }
    return left;
  }

  function raw(value) {
    if (!value || value.type === "undefined") return undefined;
    if (value.type === "null") return null;
    if (value.type === "reference") return value.ref;
    return value.value;
  }

  function truthy(value) {
    return Boolean(raw(value));
  }

  const result = logicalOr();
  if (index < tokens.length) throw new Error(`Unsupported trailing input: ${tokens.slice(index).join(" ")}`);
  return result;
}

function buildSimulation(source) {
  const memory = {};
  const objectStore = {};
  const output = [];
  const steps = [];
  const lines = source.split(/\r?\n/).map((line) => line.trim()).filter(Boolean);

  function snapshot(message) {
    const memoryRows = Object.entries(memory).map(([name, entry]) => ({
      name,
      kind: entry.kind,
      value: valueToText(entry.value)
    }));
    steps.push({ message, memory: memoryRows, output: [...output] });
  }

  snapshot("Create the global execution context.");

  lines.forEach((line) => {
    const clean = line.replace(/\/\/.*$/, "").trim();
    if (!clean) return;

    try {
      const declaration = clean.match(/^(let|const|var)\s+([A-Za-z_$][\w$]*)\s*(?:=\s*(.+?))?;?$/);
      const propertyWrite = clean.match(/^([A-Za-z_$][\w$]*)\.([A-Za-z_$][\w$]*)\s*=\s*(.+?);?$/);
      const assignment = clean.match(/^([A-Za-z_$][\w$]*)\s*=\s*(.+?);?$/);
      const log = clean.match(/^console\.log\((.*)\);?$/);

      if (declaration) {
        const [, kind, name, expression] = declaration;
        memory[name] = {
          kind,
          value: expression ? evaluateExpression(expression, memory, objectStore) : { type: "undefined", value: undefined }
        };
        snapshot(`${kind} ${name}: allocate binding and store ${valueToText(memory[name].value)}.`);
      } else if (propertyWrite) {
        const [, objectName, property, expression] = propertyWrite;
        const entry = memory[objectName];
        if (!entry || entry.value.type !== "reference") throw new Error(`${objectName} is not an object reference`);
        const value = evaluateExpression(expression, memory, objectStore);
        objectStore[entry.value.ref][property] = valueToText(value);
        snapshot(`Mutate ${objectName}.${property}: the reference stays the same, object content changes.`);
      } else if (assignment && !clean.startsWith("console.")) {
        const [, name, expression] = assignment;
        if (!memory[name]) throw new Error(`${name} has not been declared`);
        if (memory[name].kind === "const") throw new Error(`${name} is const and cannot be reassigned`);
        memory[name].value = evaluateExpression(expression, memory, objectStore);
        snapshot(`${name} now points to ${valueToText(memory[name].value)}.`);
      } else if (log) {
        const value = evaluateExpression(log[1], memory, objectStore);
        output.push(valueToText(value));
        snapshot(`console.log reads ${log[1].trim()} and writes ${valueToText(value)}.`);
      } else {
        snapshot(`Skipped unsupported line safely: ${clean}`);
      }
    } catch (error) {
      snapshot(`Stopped safely: ${error.message}`);
    }
  });

  return steps;
}

function renderSimulator() {
  const codeInput = $("#codeInput");
  const stepList = $("#executionSteps");
  const memoryView = $("#memoryView");
  const consoleView = $("#consoleView");
  let steps = buildSimulation(codeInput.value);
  let activeIndex = 0;

  function renderStep(index) {
    activeIndex = Math.max(0, Math.min(index, steps.length - 1));
    stepList.replaceChildren();
    steps.forEach((step, i) => {
      const item = text("li", step.message);
      if (i === activeIndex) item.classList.add("active");
      stepList.append(item);
    });

    memoryView.replaceChildren();
    const current = steps[activeIndex];
    if (!current.memory.length) {
      memoryView.append(text("p", "No variables allocated yet."));
    } else {
      current.memory.forEach((row) => {
        const element = document.createElement("div");
        element.className = "memory-row";
        element.append(text("strong", `${row.kind} ${row.name}`));
        element.append(text("span", row.value));
        memoryView.append(element);
      });
    }
    consoleView.textContent = current.output.join("\n");
  }

  $("#runCode").addEventListener("click", () => {
    steps = buildSimulation(codeInput.value);
    renderStep(steps.length - 1);
  });
  $("#stepCode").addEventListener("click", () => {
    if (activeIndex === steps.length - 1) {
      steps = buildSimulation(codeInput.value);
      renderStep(0);
    } else {
      renderStep(activeIndex + 1);
    }
  });
  $("#resetCode").addEventListener("click", () => {
    steps = buildSimulation(codeInput.value);
    renderStep(0);
  });
  renderStep(0);
}

function renderEventLoop() {
  const lanes = [
    ["script", "Script"],
    ["stack", "Call Stack"],
    ["web", "Web APIs"],
    ["micro", "Microtask Queue"],
    ["callback", "Callback Queue"]
  ];
  const frames = [
    {
      note: "The global script starts on the call stack.",
      script: ["console.log('A')", "setTimeout(...)", "Promise.then(...)", "console.log('D')"],
      stack: ["global()"],
      web: [],
      micro: [],
      callback: []
    },
    {
      note: "Synchronous code runs first. The timer moves to Web APIs and Promise.then schedules a microtask.",
      script: ["console.log('A') -> A", "console.log('D') -> D"],
      stack: ["global()"],
      web: ["timer callback"],
      micro: ["promise callback"],
      callback: []
    },
    {
      note: "The global call stack clears. Microtasks have priority over callback queue tasks.",
      script: [],
      stack: [],
      web: ["timer done"],
      micro: ["promise callback"],
      callback: ["timer callback"]
    },
    {
      note: "The promise callback runs before the timer callback.",
      script: [],
      stack: ["promise callback -> B"],
      web: [],
      micro: [],
      callback: ["timer callback"]
    },
    {
      note: "Now the callback queue can send the timer callback to the stack.",
      script: [],
      stack: ["timer callback -> C"],
      web: [],
      micro: [],
      callback: []
    }
  ];

  const grid = $("#eventGrid");
  let active = 0;
  let timer = null;

  function paint() {
    grid.replaceChildren();
    const frame = frames[active];
    lanes.forEach(([key, label]) => {
      const lane = document.createElement("section");
      lane.className = "event-lane";
      lane.append(text("h3", label));
      const items = frame[key];
      if (!items.length) lane.append(text("div", "empty", "event-token dim"));
      items.forEach((item) => lane.append(text("div", item, "event-token")));
      grid.append(lane);
    });
    $("#eventNote").textContent = `${active + 1}/${frames.length}: ${frame.note}`;
  }

  function step() {
    active = active === frames.length - 1 ? 0 : active + 1;
    paint();
  }

  $("#eventStep").addEventListener("click", step);
  $("#eventReset").addEventListener("click", () => {
    if (timer) window.clearInterval(timer);
    timer = null;
    active = 0;
    paint();
  });
  $("#eventRun").addEventListener("click", () => {
    if (timer) window.clearInterval(timer);
    active = 0;
    paint();
    timer = window.setInterval(() => {
      if (active === frames.length - 1) {
        window.clearInterval(timer);
        timer = null;
      } else {
        step();
      }
    }, 1050);
  });
  paint();
}

function renderPipelines() {
  Object.entries(pipelines).forEach(([key, steps]) => {
    const container = $(`[data-pipeline="${key}"]`);
    steps.forEach(([name, description]) => {
      const item = document.createElement("div");
      item.className = "pipeline-step";
      item.append(text("strong", name));
      item.append(text("span", description));
      container.append(item);
    });
  });
}

function renderRoadmap() {
  const container = $("#roadmapList");
  const key = "mr-seniord-roadmap";
  let saved = [];
  try {
    saved = JSON.parse(localStorage.getItem(key) || "[]");
  } catch {
    saved = [];
  }

  roadmap.forEach(([title, description], index) => {
    const label = document.createElement("label");
    label.className = "roadmap-item";
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = saved.includes(index);
    checkbox.addEventListener("change", () => {
      const checked = $$("input", container)
        .map((item, itemIndex) => item.checked ? itemIndex : null)
        .filter((item) => item !== null);
      try {
        localStorage.setItem(key, JSON.stringify(checked));
      } catch {
        // Browsers can disable storage. The UI still works for the session.
      }
    });
    const copy = document.createElement("span");
    copy.append(text("strong", title));
    copy.append(text("span", description));
    label.append(checkbox);
    label.append(copy);
    label.append(text("span", `Level ${index + 1}`, "level-pill"));
    container.append(label);
  });
}

function renderSources() {
  const grid = $("#sourceGrid");
  sources.forEach((source) => {
    const card = document.createElement("article");
    card.className = "source-card";
    if (source.image) {
      const image = document.createElement("img");
      image.src = source.image;
      image.alt = source.title;
      image.loading = "lazy";
      card.append(image);
    }
    const body = document.createElement("div");
    body.className = "source-body";
    body.append(text("h3", source.title));
    body.append(text("p", `${source.type}: ${source.description}`));
    const actions = document.createElement("div");
    actions.className = "source-actions";
    const open = document.createElement("a");
    open.href = source.href;
    open.target = "_blank";
    open.rel = "noopener noreferrer";
    open.textContent = "Open";
    const download = document.createElement("a");
    download.href = source.href;
    download.download = "";
    download.textContent = "Download";
    actions.append(open, download);
    body.append(actions);
    card.append(body);
    grid.append(card);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  renderGraph();
  renderLessons();
  renderSimulator();
  renderEventLoop();
  renderPipelines();
  renderRoadmap();
  renderSources();
});
