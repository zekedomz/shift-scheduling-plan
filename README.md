# Shift Scheduling System: Project Plan and Prototype

A plan for replacing a restaurant's group-chat schedule with a simple scheduling tool, plus a working prototype of the hardest part: building a fair week that respects everyone's availability.

**This is a practice project.** The restaurant is fictional, and the requirements are based on common restaurant scheduling problems, not interviews with a client. Anything I assumed is labeled.

![Prototype](docs/prototype.png)

## Start here

| Document | What it covers |
|---|---|
| [Requirements](docs/requirements.md) | The problem, scope, must-haves and assumptions |
| [Process map](docs/process-map.md) | How scheduling works today and how it would work |
| [User stories](docs/user-stories.md) | Backlog with acceptance criteria and priorities |
| [Data model](docs/data-model.md) | Tables and how they connect |
| [Project plan](docs/project-plan.md) | Sprints, risks and how to measure success |

## Try the prototype

Open `prototype/index.html` in a browser. There's nothing to install.

1. Click a day under a person's name to change when they can work.
2. Select **Build schedule**.
3. Check the open shifts and hours, then change an assignment yourself. Anything that breaks a rule is flagged.

The rules live in `prototype/scheduler.js`, apart from the page, so they can be tested:

```bash
node --test
```

## How the scheduler decides

It fills the hardest shifts first, meaning those with the fewest available people. For each spot it picks whoever has the fewest hours so far. If nobody can work, it leaves the spot open and says so; it never breaks a rule to fill it.

This approach is easy to explain to a manager, but it doesn't always find the best possible schedule. A real version might need an optimization solver.

Built with help from Claude, an AI assistant.
