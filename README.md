# Antigravity Custom SSG

A high-performance, visually stunning Static Site Generator built with Node.js and Express.

## Features
- 🚀 **Lightning Fast**: Generates pure static HTML.
- 🎨 **Premium Design**: Modern aesthetics out of the box with glassmorphism.
- 📝 **Markdown First**: Write content in Markdown, including front-matter support.
- 🛠 **Customizable**: Powered by Nunjucks for flexible templating.
- 🔄 **Live Reload**: Express server rebuilds automatically when you save files.

## Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Run in development mode**:
   ```bash
   npm run dev
   ```
   The site will be available at `http://localhost:3000`.

3. **Build for production**:
   ```bash
   npm run build
   ```
   Static files will be generated in the `dist/` directory.

## Project Structure
- `content/`: Your Markdown files (source).
- `templates/`: Nunjucks layout files.
- `static/`: CSS, JS, and image assets.
- `dist/`: Generated static site (ready for deployment).
- `src/`: The SSG engine logic.

## Front Matter
You can use YAML front-matter in your markdown files:
```markdown
---
title: My Title
date: 2026-01-31
---
Your content here...
```
