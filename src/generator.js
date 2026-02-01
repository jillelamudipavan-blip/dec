import fs from 'fs-extra';
import path from 'path';
import { fileURLToPath } from 'url';
import { glob } from 'glob';
import markdownItLib from 'markdown-it';
import frontMatter from 'front-matter';
import nunjucks from 'nunjucks';
import chalk from 'chalk';

const markdownIt = markdownItLib({
    html: true,
    linkify: true,
    typographer: true
});

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const SRC_DIR = path.join(__dirname, '../content');
const DIST_DIR = path.join(__dirname, '../dist');
const TEMPLATES_DIR = path.join(__dirname, '../templates');
const STATIC_DIR = path.join(__dirname, '../static');

// Configure Nunjucks
nunjucks.configure(TEMPLATES_DIR, { autoescape: true });

export async function build() {
    console.log(chalk.blue('🚀 Starting build process...'));

    try {
        // Clean and prepare dist directory
        await fs.emptyDir(DIST_DIR);
        
        // Copy static files
        if (await fs.pathExists(STATIC_DIR)) {
            await fs.copy(STATIC_DIR, DIST_DIR);
            console.log(chalk.green('✔ Static assets copied'));
        }

        // Find all markdown files
        const files = await glob('**/*.md', { cwd: SRC_DIR });
        
        // Phase 1: Collect Metadata
        const pages = [];
        for (const file of files) {
            const filePath = path.join(SRC_DIR, file);
            const content = await fs.readFile(filePath, 'utf-8');
            const fm = frontMatter(content);
            pages.push({
                ...fm.attributes,
                url: '/' + file.replace(/\.md$/, '.html'),
                path: file
            });
        }

        // Phase 2: Render Pages
        for (let i = 0; i < files.length; i++) {
            const file = files[i];
            const filePath = path.join(SRC_DIR, file);
            const content = await fs.readFile(filePath, 'utf-8');
            const fm = frontMatter(content);
            
            // First pass: Nunjucks (allows templates inside MD)
            const nunjucksData = {
                ...fm.attributes,
                allPages: pages,
                filename: file
            };
            const renderedMarkdown = nunjucks.renderString(fm.body, nunjucksData);
            
            // Second pass: Markdown
            const htmlContent = markdownIt.render(renderedMarkdown);
            
            const templateData = {
                ...fm.attributes,
                content: htmlContent,
                filename: file,
                allPages: pages
            };

            // Render with Nunjucks
            const rendered = nunjucks.render('page.njk', templateData);
            
            // Determine output path
            const outputFileName = file.replace(/\.md$/, '.html');
            const outputPath = path.join(DIST_DIR, outputFileName);
            
            // Ensure directory exists
            await fs.ensureDir(path.dirname(outputPath));
            await fs.writeFile(outputPath, rendered);
            
            console.log(chalk.gray(`  Built: ${outputFileName}`));
        }

        console.log(chalk.green.bold('\n✨ Build complete!'));
    } catch (err) {
        console.error(chalk.red('❌ Build failed:'), err);
        process.exit(1);
    }
}

// Run if called directly
if (process.argv[1] === __filename) {
    build();
}
