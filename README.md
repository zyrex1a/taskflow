# 📋 TaskFlow

A Kanban-style task manager built with vanilla HTML, CSS, Bootstrap, JavaScript (ES6) and jQuery.
Tasks are saved in the browser, no backend needed.

🔗 **Live demo:** https://zyrex1a.github.io/taskflow/

![TaskFlow light mode](screenshots/light.png)
![TaskFlow dark mode](screenshots/dark.png)

## Features

- Add, edit and delete tasks (title, description, priority)
- Three columns: **À faire**, **En cours**, **Terminé**
- Drag and drop tasks between columns (jQuery UI)
- Search by text and filter by priority
- Task counter per column and empty-state message
- Dark mode, remembered between visits
- Data persisted with `localStorage`
- Responsive layout (desktop and mobile)

## Tech stack

| Technology | Usage |
|---|---|
| HTML5 | Page structure, forms, modal |
| CSS3 | Custom styles, dark mode, empty state |
| Bootstrap 5 | Grid, cards, modal, navbar, theming |
| JavaScript (ES6) | Modules, arrow functions, destructuring, template literals |
| jQuery + jQuery UI | DOM events and drag and drop |
| Git and GitHub | Feature branches, pull requests, issues |

## Project structure

```
taskflow/
├── index.html
├── css/
│   └── style.css
├── js/
│   ├── app.js        # main logic and events
│   ├── storage.js    # localStorage helpers
│   ├── ui.js         # rendering and counters
│   └── theme.js      # dark mode toggle
├── screenshots/
└── README.md
```

## Run locally

ES6 modules need a local server (opening `index.html` directly will not work).

```bash
git clone https://github.com/zyrex1a/taskflow.git
cd taskflow
```

Then open the folder in VS Code and use the **Live Server** extension, or run:

```bash
npx serve
```

## Git workflow

Each feature was developed on its own branch and merged through a pull request:

`feature/ui-layout` → `feature/add-task` → `feature/drag-drop` → `feature/edit-delete` → `feature/filter-search` → `feature/dark-mode` → `feature/polish` → `docs/readme`

## Author

**zyrex1a**: [GitHub](https://github.com/zyrex1a)