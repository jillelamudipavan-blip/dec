import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import chokidar from 'chokidar';
import { build } from './generator.js'; // Note the .js extension in ESM
import chalk from 'chalk';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;
const DIST_DIR = path.join(__dirname, '../dist');
const WATCH_DIRS = [
    path.join(__dirname, '../content'),
    path.join(__dirname, '../templates'),
    path.join(__dirname, '../static')
];

// Initial build
build().then(() => {
    // Serve static files
    app.use(express.static(DIST_DIR));

    // Handle 404
    app.use((req, res) => {
        res.status(404).sendFile(path.join(DIST_DIR, '404.html'), (err) => {
            if (err) res.status(404).send('Page not found');
        });
    });

    // Start server
    app.listen(PORT, () => {
        console.log(chalk.cyan(`\n🌍 Server running at http://localhost:${PORT}`));
        console.log(chalk.yellow('Watching for changes...'));
    });

    // Watch for changes and rebuild
    const watcher = chokidar.watch(WATCH_DIRS, {
        ignoreInitial: true
    });

    watcher.on('all', async (event, path) => {
        console.log(chalk.magenta(`\n🔄 Change detected in ${path}. Rebuilding...`));
        await build();
    });
});
