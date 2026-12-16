# InnerEarth

A learning project on working with a team of AI agents: Claude writes the code using spec-driven development (SDD) with OpenSpec, while specialist agents test, review and check facts and rights. The result is Inside Earth, a free web app in German and English that explains volcanoes: explore them on an interactive world map, then understand them.

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 22.1.6.

## The AI agent team

> [!TIP]
> ### 🌋 Try Inside Earth live: **[inner-earth.jspieckermann.workers.dev/map](https://inner-earth.jspieckermann.workers.dev/map)**
>
> The current version from `main`, deployed automatically to Cloudflare. Open the world map and tap a volcano.

Inside Earth is built by a team of AI agents. Claude is the main agent and writes the code. Five specialists, each with its own area of expertise, review and support that work. The specialists are Claude Code subagents; their definitions live in [.claude/agents/](.claude/agents/).

### Claude, the main agent

Claude, running in Claude Code, does the development work and leads the team:

- **Plans** each change with OpenSpec (`/opsx:propose`): proposal, specs, design and tasks.
- **Implements** the tasks (`/opsx:apply`): writes the Angular and TypeScript code and the unit tests, following the rules in `CLAUDE.md`.
- **Brings in the specialists** at the right points and acts on their results: it fixes every "must" finding and every mismatch between spec and application, and passes the other findings on to you.
- **Completes** the change (`/opsx:archive`): syncs the specs and commits the change.

You decide what gets built and approve each step. Claude does the coding and coordinates the specialists.

### The specialists

![The five specialist agents: Mr. Blonde, Mr. White, Mr. Orange, Mr. Pink and Mr. Blue](docs/images/ai-agents.jpg)

| Agent | Role | What it does | Changes files? |
|---|---|---|---|
| [Mr. Blonde](.claude/agents/mr-blonde.md) | Software patent attorney | Lists patentable concepts, graphical solutions and algorithms, and possible patent infringements | No |
| [Mr. White](.claude/agents/mr-white.md) | IT and copyright attorney | Lists the licenses of all dependencies (including transitive ones) and the rights for images and data sources, each with a criticality rating | No |
| [Mr. Orange](.claude/agents/mr-orange.md) | Test automation expert | Writes and runs Playwright end-to-end tests for the specs in `openspec/specs/`. Covers the requirements pragmatically and keeps the run time short | Yes, tests in `e2e/` only |
| [Mr. Pink](.claude/agents/mr-pink.md) | Senior developer | Reviews TypeScript and Angular code against clean code, SOLID and the rules in `CLAUDE.md`. Reports at most about ten findings, rated must / should / could | No |
| [Mr. Blue](.claude/agents/mr-blue.md) | Geologist, volcanology | Checks the volcanology content for accuracy and consistency and lists the statements that a panel of experts must verify | No |

The reports of Mr. Blonde and Mr. White are preliminary reviews. They do not replace binding legal advice.

### When the specialists run

Mr. Orange and Mr. Pink run automatically as part of `/opsx:apply`. This is set up in the `apply` guidance in [openspec/config.yaml](openspec/config.yaml):

1. Claude implements the tasks of the change and writes the unit tests.
2. **Mr. Orange** writes and runs the e2e tests for the change's specs.
3. **Mr. Pink** reviews the code of the change.
4. Claude fixes every "must" finding from Mr. Pink and every mismatch between spec and application that Mr. Orange reported, then re-runs the affected tests. "Should" and "could" findings are only reported.
5. Lint must pass without errors.

The other three agents run on request, at these points:

| Agent | When to run it |
|---|---|
| Mr. White | Before a release, and after adding dependencies or new image or data sources |
| Mr. Blue | After new or changed subject content in `concepts/`, in the app texts (`src/app/core/i18n/`) or in `public/data/` |
| Mr. Blonde | Before a release, or when a new concept, graphical solution or algorithm is added |

To run an agent by hand, ask Claude Code, for example: "Let mr-white check the licenses" or "Run mr-blue on the volcano knowledge concept".

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Vitest](https://vitest.dev/) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
