# Interview Lab · TypeScript

Practice algorithms, types and asynchronous utilities in strict TypeScript. The entry point prints a readiness message when run directly. Imports stay silent for tests.

## Start

Use Node.js 24 and npm. From the repository root, run `npm ci` to install the locked dependencies.

Run `npm start` to execute `src/index.ts`. Run `node dist/index.js` after a build to check the compiled output.

## Verify

```powershell
npm run typecheck
npm test
npm run build
```

Start with [the smoke test](src/index.test.ts). Replace the readiness check when the task changes the behavior it covers. Use `npm run test:watch` for feedback while editing.

## Start a task

Check `git status --short`. With a clean working tree, run `git switch -c task/my-exercise main` using a unique name. Keep `main` as the starter and keep each attempt on its own branch.

Add the prompt, success criteria and later the review to this README on the task branch. Preserve the setup commands. Keep confidential prompts and personal feedback local.
