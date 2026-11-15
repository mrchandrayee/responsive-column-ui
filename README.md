# Responsive Column UI

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-blue?style=for-the-badge&logo=github)](https://mrchandrayee.github.io/responsive-column-ui/)
[![HTML](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org) [![CSS](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org) [![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](./LICENSE)

A complete responsive HTML/CSS/JS recreation of the 12-second screen recording.

## What is visible in the video
- Heading: **Responsive Column UI**
- Four colored panels: **01 Design**, **02 Develop**, **03 Deploy**, **04 Deliver**
- A horizontal flex gallery.
- Hovering one column expands it while the other columns shrink and dim.
- The code pane visibly shows the `.column` flex rules and hover selectors.

## CSS transcribed from the video

```css
.column {
  flex-grow: 1;
  flex-basis: 0;
  height: 100%;
}

.gallery-container:hover .column:hover {
  flex-grow: 2;
}

.gallery-container:hover .column:not(:hover) {
  flex-grow: 0.6;
  filter: brightness(0.6);
}
```

These declarations are transcribed from the readable editor area. The remaining styles (colors, typography, spacing, responsive stacking) complete the visible design as a runnable project.

## Project files
- `index.html` — four column panels and page structure.
- `style.css` — layout, exact visible flex hover behavior, responsive layout and transitions.
- `script.js` — keyboard focus and touch interaction.
- `README.md` — instructions and extraction notes.

## Run
Extract the ZIP and open `index.html` in a modern browser. Or open the folder in VS Code and run with Live Server. No npm install or build step is needed.

## 👨‍💻 Author

**mrchandrayee** · [GitHub](https://github.com/mrchandrayee)

## 📄 License

[MIT License](./LICENSE)
