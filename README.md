# Mr. SeniorD

Mr. SeniorD is a local-first JavaScript learning website built from the uploaded Thunder lesson PDFs and images.

## Open the site

Use a local web server and open:

```text
http://127.0.0.1:4173/index.html
```

The current Codex session is already serving that URL.

## Current learning content

- JavaScript 1: why JavaScript exists, browser security, C++, Java applets, WebAssembly, and the frontend triad.
- JavaScript 2: V8, Node.js, variables, `let`, `const`, primitive data types, non-primitive data types, `undefined`, and `null`.
- JavaScript 3: copy by value, copy by reference, mutability, `const` behavior, `var`, hoisting, block scope, and operators.

## Security notes

- No backend, authentication, or remote tracking.
- No external scripts or network calls.
- A strict Content Security Policy is set in `index.html`.
- The JavaScript visualizer simulates a safe subset of JavaScript instead of executing arbitrary learner code.
- Roadmap progress is saved only in browser `localStorage`.

## Expanding later

Add new topics, lessons, roadmap items, source files, and pipeline steps in `app.js`. Add new PDFs or images under `assets/`, then reference them in the `sources` array.
