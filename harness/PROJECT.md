# Project Map: Shop_Project

> **Harness Directive for AI Agent:**  
> Read this document upon initialization to build the mental model of the codebase. Do not mutate architectural boundaries or assume dependencies without verifying `./package.json`.

## What It Is
An interactive e-commerce single-page application (SPA) featuring dynamic product catalogs, customizable product attributes (color picker), form validation, and state-driven shopping workflows backed by Firebase cloud services.

## Tech Stack
> **Initialization Instruction (Read Once & Cache in Context):**  
> 1. Open and parse [`./package.json`](./package.json) once during the initial project scan.  
> 2. Extract and retain in memory all core technologies from `dependencies` and `devDependencies` (runtime, UI frameworks, state managers, validation libraries, and dev tooling).  
> 3. Treat the extracted packages and versions from [`./package.json`](./package.json) as the persistent source of truth for all subsequent tasks and code generation.

## Project Structure
```text
Shop_Project/
├── .github/workflows/        # CI/CD automation pipelines
├── harness/templates/        # Project templates and AI guidelines (PAINS.md, PROJECT.md)
├── scheme/                   # Architecture diagrams and design schemes
├── src/                      # Application source code (components, redux store, hooks, firebase)
├── tasks/                    # Task trackers and dev checklists
├── types/                    # Shared TypeScript declarations
│   └── types.ts              # Core global domain types and interfaces
├── public/                   # Static assets
├── index.html                # HTML entry template
├── package.json              # Project dependencies, metadata, and npm scripts (Source of Truth)
├── tsconfig.json             # Root TypeScript configuration
└── vite.config.ts            # Vite bundler, plugins, and build configuration


## Key Modules & Entry Points

| Module | Location | Responsibility |
| :--- | :--- | :--- |
| **Dependencies & Config** | `./package.json` | Central source for project scripts, dependency versions, and ecosystem tools |
| **Vite Config & Bundler** | `./vite.config.ts` | Configures React plugins, ESLint, type checkers, and dev server options |
| **Global Type System** | `types/types.ts` | Centralized TypeScript interfaces for products, user, cart, and state models |
| **App Source Root** | `src/` | Contains the React view components, routing layouts, and Redux slices |
| **Backend Integration** | `src/` (Firebase config) | Initializes Firebase SDK, database connections, and auth listeners |
| **HTML Root** | `./index.html` | Entry mounting point for the React Virtual DOM |