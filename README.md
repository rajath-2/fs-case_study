# FS Case Study — Full Stack Practice Solutions

![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?logo=mongodb&logoColor=white)
![React](https://img.shields.io/badge/React-61DAFB?logo=react&logoColor=black)

A comprehensive collection of **42 solved case studies** covering TypeScript, Express.js, MongoDB, and React — designed for full-stack developers seeking structured, hands-on practice with modern TypeScript-based technologies.

## 📚 Table of Contents

- [Overview](#overview)
- [Repository Structure](#repository-structure)
- [Solutions](#solutions)
  - [TypeScript (TS-01 → TS-19)](#typescript-ts-01--ts-19)
  - [Express (EX-01 → EX-10)](#express-ex-01--ex-10)
  - [MongoDB (MG-01 → MG-03)](#mongodb-mg-01--mg-03)
  - [React (RC-01 → RC-10)](#react-rc-01--rc-10)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Running TypeScript Solutions](#running-typescript-solutions)
  - [Running Express Solutions](#running-express-solutions)
  - [Running MongoDB Scripts](#running-mongodb-scripts)
  - [Viewing React Components](#viewing-react-components)
- [Verification](#verification)
- [Acknowledgments](#acknowledgments)

## Overview

This repository contains:

- **Case Studies**: The original problem statements (markdown files) organized by topic.
- **Solutions**: Fully implemented, tested, and documented solutions for every case study.

The challenges progress from foundational syntax to advanced patterns including generics, dependency injection, aggregation pipelines, state management, memoization, and bundle optimization.

## Repository Structure

```
fs-case_study/
├── case_studies/               # Original challenge markdowns
│   ├── TS-01-introduction-to-typescript.md
│   ├── TS-02-basic-syntax-in-typescript.md
│   ├── ... (19 TypeScript case studies)
│   ├── EX-01-getting-started-with-express.md
│   ├── EX-02-organizing-your-express-project-for-scalability.md
│   ├── ... (10 Express case studies)
│   ├── MG-01-aggregation-framework.md
│   ├── MG-02-crud-operations.md
│   ├── MG-03-transactions.md
│   ├── RC-01-tsx-typed-components.md
│   ├── ... (10 React case studies)
│   └── RC-10-bundle-analysis.md
└── solutions/                  # Working solutions
    ├── TypeScript/             # 19 .ts files
    ├── Express/                # 10 .ts files (run by ts-node)
    ├── MongoDB/                # 3 .js files (for mongosh)
    ├── React/                  # 10 .tsx files
    ├── package.json
    ├── tsconfig.json
    └── package-lock.json
```

## Solutions

### TypeScript (TS-01 → TS-19)

| # | File | Topics Covered |
|---|------|----------------|
| 01 | `TypeScript/01-introduction-to-typescript.ts` | Basic types, type annotations, static type checking |
| 02 | `TypeScript/02-basic-syntax-in-typescript.ts` | Syntax overview, interfaces, classes, typed functions |
| 03 | `TypeScript/03-variables-in-typescript.ts` | `var`, hoisting, function vs block scope |
| 04 | `TypeScript/04-let-const.ts` | `let` and `const`, block scoping, temporal dead zone |
| 05 | `TypeScript/05-any-type-in-typescript.ts` | `any` type, when to avoid it, type narrowing |
| 06 | `TypeScript/06-built-in-types-in-typescript.ts` | `number`, `string`, `boolean`, `void`, `never`, `unknown` |
| 07 | `TypeScript/07-user-defined-types-in-typescript.ts` | Enums, interfaces, tuples, union types |
| 08 | `TypeScript/08-null-vs-undefined.ts` | `null` vs `undefined`, strict null checks, optional chaining |
| 09 | `TypeScript/09-type-aliases.ts` | Type aliases, generic types, union & intersection aliases |
| 10 | `TypeScript/10-conditional-logic-in-typescript.ts` | `if`/`else`, ternary, `switch`, exhaustiveness checks |
| 11 | `TypeScript/11-mastering-loops-in-typescript.ts` | `for`, `for...of`, `for...in`, `while`, `do...while` |
| 12 | `TypeScript/12-mastering-functions-in-typescript.ts` | Typed functions, overloads, callbacks, rest/spread |
| 13 | `TypeScript/13-optional-and-default-parameters-in-typescript.ts` | Optional `?`, default values, `??` nullish coalescing |
| 14 | `TypeScript/14-generics.ts` | Generic functions, classes, constraints (`extends`) |
| 15 | `TypeScript/15-advanced-types.ts` | Union, intersection, mapped, conditional, template literal types |
| 16 | `TypeScript/16-design-patterns.ts` | Singleton, Factory Method, Observer, Strategy |
| 17 | `TypeScript/17-classes-access-modifiers.ts` | `public`, `private`, `protected`, `readonly`, `abstract` classes |
| 18 | `TypeScript/18-dependency-injection.ts` | Constructor DI, interface segregation, testability |
| 19 | `TypeScript/19-ioc-containers-advanced-dependency-management.ts` | Inversion of Control, TypeDI container, service lifetimes |

### Express (EX-01 → EX-10)

| # | File | Topics Covered |
|---|------|----------------|
| 01 | `Express/01-getting-started-with-express.ts` | Basic HTTP server, routing |
| 02 | `Express/02-organizing-your-express-project-for-scalability.ts` | Modular routing, `express.Router()`, separation of concerns |
| 03 | `Express/03-http-methods-status-codes.ts` | GET, POST, PUT, PATCH, DELETE with proper status codes |
| 04 | `Express/04-request-response.ts` | Request validation, body parsing, error response formatting |
| 05 | `Express/05-routing-controllers.ts` | Controller classes, typed request/response |
| 06 | `Express/06-middleware.ts` | Application-level, router-level, error-handling middleware |
| 07 | `Express/07-request-validation.ts` | Input sanitization, type validation |
| 08 | `Express/08-mvc-pattern.ts` | Model-View-Controller architecture |
| 09 | `Express/09-repository-pattern.ts` | Data access abstraction, repository interfaces |
| 10 | `Express/10-dependency-injection.ts` | DI container for services, inversify pattern |

### MongoDB (MG-01 → MG-03)

| # | File | Topics Covered |
|---|------|----------------|
| 01 | `MongoDB/01-aggregation-framework.js` | `$match`, `$group`, `$project`, `$sort`, `$unwind` aggregation stages |
| 02 | `MongoDB/02-crud-operations.js` | `insertOne`, `find`, `updateOne`, `deleteOne`, bulk writes |
| 03 | `MongoDB/03-transactions.js` | ACID `startTransaction`, `commitTransaction`, `abortTransaction`, `session` |

### React (RC-01 → RC-10)

| # | File | Topics Covered |
|---|------|----------------|
| 01 | `React/01-tsx-typed-components.tsx` | `React.FC`, typed props, `useReducer`, class components |
| 02 | `React/02-tsx-typed-components-type-safety.tsx` | Multi-currency budget tracker, type-safe state, negative balance prevention |
| 03 | `React/03-routing.tsx` | Type-safe route params with React Router v6 patterns |
| 04 | `React/04-state-management-in-react.tsx` | React Context, Zustand-style stores, notification system |
| 05 | `React/05-testing-debugging-react-apps-with-typescript.tsx` | Jest + React Testing Library, CommentBox with `onPost` callback |
| 06 | `React/06-zustand-slices-and-modular-state-architecture.tsx` | Slice pattern for scalable state, user/file/notification slices |
| 07 | `React/07-advanced-state-management-with-zustand.tsx` | Persistence, migration (schema versioning), middleware, React Query pattern |
| 08 | `React/08-memoization.tsx` | `React.memo`, `useMemo`, `useCallback`, selective re-render prevention |
| 09 | `React/09-lazy-loading.tsx` | `React.lazy()`, `Suspense`, Error Boundary, code splitting strategies |
| 10 | `React/10-bundle-analysis.tsx` | Bundle analysis, tree shaking, selective imports, `module: "esnext"` |

## Getting Started

### Prerequisites

- **[Node.js](https://nodejs.org/)** v18+ (for running TypeScript and Express solutions)
- **TypeScript** installed globally or via `npx`
- **[MongoDB](https://www.mongodb.com/try/download/shell)** `mongosh` (for MongoDB scripts)

### Running TypeScript Solutions

Each TypeScript file is fully self-contained and executable:

```bash
cd solutions

# Run a TypeScript solution
npx ts-node TypeScript/14-generics.ts

# Or install ts-node globally
npm install -g ts-node
ts-node TypeScript/14-generics.ts
```

### Running Express Solutions

Express solutions start a local HTTP server and run automated tests:

```bash
cd solutions
npx ts-node Express/03-http-methods-status-codes.ts
```

The server will:
1. Start on a port (e.g., `3000`)
2. Run HTTP tests using `fetch()` against its own endpoints
3. Print test results to the console
4. Exit after all tests pass

### Running MongoDB Scripts

MongoDB solutions require a running MongoDB instance:

```bash
# Connect to your MongoDB instance and load a script
mongosh "mongodb://localhost:27017" --file solutions/MongoDB/01-aggregation-framework.js
```

### Viewing React Components

React solutions demonstrate patterns using TSX. They can be integrated into a Vite or Create React App project:

```bash
# Example: Create a new Vite project and copy a solution
npm create vite@latest my-app -- --template react-ts
cd my-app
cp ../solutions/React/08-memoization.tsx src/App.tsx
npm run dev
```

## Verification

All 42 solutions compile without errors:

```bash
cd solutions
npx tsc --noEmit
# ✓ No output = clean compilation
```

Each Express solution was verified with automated HTTP integration tests. TypeScript solutions were spot-checked with `ts-node` for correct runtime behavior.

## Acknowledgments

Original case studies sourced from the [Vinternship](https://github.com/sudarshansudarshan/vinternship) repository. Solutions were implemented independently as learning exercises.

---

<div align="center">
<sub>Built with ❤️ for the full-stack learning community</sub>
</div>
