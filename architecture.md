# Todo App Architecture

## Overview

A purely client-side single-page application with no backend or persistent storage. All state lives in the DOM for the duration of the browser session.

## File Structure

```
todo-app/
├── index.html       # Application shell and markup
├── style.css        # All visual styles
├── app.js           # Business logic and DOM interaction
└── package.json     # Dev dependencies (Jest for testing)
```

## Component Responsibilities

| File | Responsibility |
|------|---------------|
| `index.html` | Static markup: input row, error message placeholder, empty task list container |
| `style.css` | Layout, theming, animations, responsive behaviour |
| `app.js` | Input validation, DOM mutation (add / delete tasks), event binding |

## Data Flow

1. User types text into `#task-input`.
2. User clicks **Add** or presses **Enter**.
3. `addTask()` calls `isValidTask()` to validate the trimmed input.
4. On failure — error message is shown; focus returns to input.
5. On success — `createTaskElement()` builds a `<li>` with a delete button and appends it to `#task-list`. Input is cleared.
6. User clicks the **✕** button on any task — the closure captured during creation removes that exact `<li>` from the list.

## Mermaid Diagram

```mermaid
flowchart TD
    A([User]) -->|types text| B[#task-input]
    A -->|clicks Add / presses Enter| C{isValidTask?}
    B --> C
    C -- No --> D[Show error message]
    D --> B
    C -- Yes --> E[createTaskElement]
    E --> F[Append li to #task-list]
    F --> G([Task visible in list])
    A -->|clicks ✕ on task| H[Delete listener]
    H --> I[Remove li from #task-list]
    I --> J([Task removed from list])
```

## Key Design Decisions

- **No framework** — requirements are simple enough that vanilla JS avoids unnecessary complexity.
- **Closure-based deletion** — each delete button captures a reference to its own `<li>`, so no IDs or index tracking are needed.
- **Pure helper functions** (`sanitize`, `isValidTask`, `createTaskElement`, `addTask`) — logic is separated from DOM bootstrap so it can be unit-tested in a jsdom environment without a real browser.
- **In-memory only** — tasks are intentionally not persisted to `localStorage` per the stated requirements.
