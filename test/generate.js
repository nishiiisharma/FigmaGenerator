const fs = require('fs');
const path = require('path');
const axios = require('axios');
const AdmZip = require('adm-zip');
const yargs = require('yargs/yargs');
const { hideBin } = require('yargs/helpers');
const fg = require('fast-glob');
const pdfParse = require('pdf-parse');
const mammoth = require('mammoth');
const readline = require('readline');
require('dotenv').config({ path: path.join(__dirname, '.env') });

const CONFIG_PATH = path.join(__dirname, 'config.json');

function ensureDir(dirPath) {
	if (!fs.existsSync(dirPath)) {
		fs.mkdirSync(dirPath, { recursive: true });
	}
}

function sanitizeForPath(name) {
	return name
		.replace(/[^a-zA-Z0-9-_\s]/g, '')
		.trim()
		.replace(/\s+/g, '-');
}

function loadConfig() {
	try {
		const raw = fs.readFileSync(CONFIG_PATH, 'utf-8');
		return JSON.parse(raw);
	} catch {
		return {};
	}
}

function saveConfig(cfg) {
	try {
		fs.writeFileSync(CONFIG_PATH, JSON.stringify(cfg, null, 2), 'utf-8');
	} catch (e) {
		console.warn('Warning: could not save config.json:', e.message);
	}
}

function extractCode(section, lang) {
	const fence = new RegExp("```" + lang + "\r?\n([\\s\\S]*?)```", 'i');
	const m = section.match(fence);
	return m ? m[1].trim() : '';
}

function parseMarkdownToModules(markdown) {
	const modules = [];
	const text = String(markdown);
	const headingRegex = /^###\s*\*\*Module:\s*(?:\[(.+?)\]|(.+?))\*\*/gim;
	let match;
	const indices = [];
	while ((match = headingRegex.exec(text)) !== null) {
		const name = (match[1] || match[2] || '').trim();
		indices.push({ name, index: match.index });
	}
	if (!indices.length) return modules;
	for (let i = 0; i < indices.length; i++) {
		const start = indices[i].index;
		const end = i + 1 < indices.length ? indices[i + 1].index : text.length;
		const section = text.slice(start, end);
		const name = indices[i].name;
		const html = extractCode(section, 'html');
		const css = extractCode(section, 'css');
		let jsCode = extractCode(section, '(?:js|javascript)');
		if (!jsCode) jsCode = extractCode(section, 'js') || extractCode(section, 'javascript');
		modules.push({ name, html, css, js: jsCode });
	}
	return modules.filter(m => (m.html && m.html.length) || (m.css && m.css.length));
}

async function callFlowise({ apiHost, chatflowid, question, overrideConfig }) {
	const url = `${apiHost.replace(/\/$/, '')}/api/v1/prediction/${chatflowid}`;
	const payload = { question, overrideConfig: overrideConfig || {} };
	console.log(`Calling Flowise API: ${url}`);
	console.log(`Payload size: ${JSON.stringify(payload).length} characters`);
	const res = await axios.post(url, payload, { timeout: 600000 });
	return res.data;
}

function enhanceHtmlWithModernUI(html, moduleName) {
	// Add Tailwind CSS CDN and modern meta tags
	const enhancedHtml = html
		.replace(
			'<head>',
			`<head>
    <!-- Tailwind CSS -->
    <script src="https://cdn.tailwindcss.com"></script>
    <!-- Font Awesome Icons -->
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <!-- Google Fonts -->
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet">
    <!-- Custom Tailwind Config -->
    <script>
      tailwind.config = {
        theme: {
          extend: {
            fontFamily: {
              'sans': ['Inter', 'system-ui', 'sans-serif'],
            },
            colors: {
              primary: {
                50: '#eff6ff',
                500: '#3b82f6',
                600: '#2563eb',
                700: '#1d4ed8',
              },
              secondary: {
                50: '#f8fafc',
                500: '#64748b',
                600: '#475569',
              }
            }
          }
        }
      }
    </script>`
		)
		.replace(
			'<body',
			`<body class="bg-gradient-to-br from-slate-50 to-blue-50 min-h-screen font-sans"`
		)
		// Add modern classes to common elements
		.replace(/class="main-header"/g, 'class="bg-white/80 backdrop-blur-md shadow-lg border-b border-gray-200"')
		.replace(/class="side-nav"/g, 'class="bg-white/90 backdrop-blur-sm shadow-xl border-r border-gray-200"')
		.replace(/class="btn"/g, 'class="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-medium px-6 py-3 rounded-lg shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200"')
		.replace(/class="stat-box"/g, 'class="bg-white/80 backdrop-blur-sm rounded-xl shadow-lg hover:shadow-xl border border-gray-200 p-6 transform hover:-translate-y-1 transition-all duration-300"')
		.replace(/class="wireframe-table"/g, 'class="w-full bg-white rounded-xl shadow-lg overflow-hidden border border-gray-200"')
		.replace(/class="form-control"/g, 'class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"')
		.replace(/class="header"/g, 'class="bg-white/90 backdrop-blur-md rounded-xl shadow-lg p-6 mb-6 border border-gray-200"')
		.replace(/class="wireframe-container"/g, 'class="max-w-7xl mx-auto p-6"')
		.replace(/class="content"/g, 'class="bg-white/80 backdrop-blur-sm rounded-xl shadow-lg p-6 mb-6 border border-gray-200"')
		.replace(/class="form-section"/g, 'class="bg-white/80 backdrop-blur-sm rounded-xl shadow-lg p-6 border border-gray-200"');

	return enhancedHtml;
}

function enhanceCssWithModernStyling(css, moduleName) {
	const modernCss = `
/* Modern UI Enhancements */
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap');

/* Custom scrollbar */
::-webkit-scrollbar {
  width: 8px;
}

::-webkit-scrollbar-track {
  background: #f1f5f9;
  border-radius: 4px;
}

::-webkit-scrollbar-thumb {
  background: #cbd5e1;
  border-radius: 4px;
}

::-webkit-scrollbar-thumb:hover {
  background: #94a3b8;
}

/* Enhanced animations */
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes slideInLeft {
  from {
    opacity: 0;
    transform: translateX(-30px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

@keyframes pulse {
  0%, 100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.05);
  }
}

/* Enhanced component styles */
.animate-fade-in-up {
  animation: fadeInUp 0.6s ease-out;
}

.animate-slide-in-left {
  animation: slideInLeft 0.5s ease-out;
}

.animate-pulse-slow {
  animation: pulse 2s infinite;
}

/* Glass morphism effects */
.glass {
  background: rgba(255, 255, 255, 0.25);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.18);
}

/* Enhanced hover effects */
.hover-lift {
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.hover-lift:hover {
  transform: translateY(-4px);
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
}

/* Modern button styles */
.btn-modern {
  position: relative;
  overflow: hidden;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border: none;
  color: white;
  padding: 12px 24px;
  border-radius: 8px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
}

.btn-modern::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
  transition: left 0.5s;
}

.btn-modern:hover::before {
  left: 100%;
}

.btn-modern:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.2);
}

/* Enhanced table styles */
.modern-table {
  border-collapse: separate;
  border-spacing: 0;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
}

.modern-table th {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  font-weight: 600;
  padding: 16px;
  text-align: left;
}

.modern-table td {
  padding: 16px;
  border-bottom: 1px solid #e5e7eb;
  transition: background-color 0.2s ease;
}

.modern-table tr:hover td {
  background-color: #f8fafc;
}

.modern-table tr:last-child td {
  border-bottom: none;
}

/* Enhanced form styles */
.form-group {
  margin-bottom: 20px;
}

.form-group label {
  display: block;
  margin-bottom: 8px;
  font-weight: 500;
  color: #374151;
}

.form-control {
  width: 100%;
  padding: 12px 16px;
  border: 2px solid #e5e7eb;
  border-radius: 8px;
  font-size: 14px;
  transition: all 0.3s ease;
  background: white;
}

.form-control:focus {
  outline: none;
  border-color: #3b82f6;
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
}

/* Enhanced card styles */
.card {
  background: white;
  border-radius: 12px;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
  padding: 24px;
  transition: all 0.3s ease;
}

.card:hover {
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
  transform: translateY(-2px);
}

/* Responsive design */
@media (max-width: 768px) {
  .stats-container {
    flex-direction: column;
    gap: 16px;
  }
  
  .action-buttons {
    flex-direction: column;
    gap: 12px;
  }
  
  .side-nav {
    width: 100%;
    min-height: auto;
  }
  
  .page-wrapper {
    flex-direction: column;
  }
}

/* Dark mode support */
@media (prefers-color-scheme: dark) {
  body {
    background: linear-gradient(135deg, #1e293b 0%, #334155 100%);
    color: #f1f5f9;
  }
  
  .card, .glass {
    background: rgba(30, 41, 59, 0.8);
    color: #f1f5f9;
  }
  
  .form-control {
    background: #334155;
    border-color: #475569;
    color: #f1f5f9;
  }
}

${css}
`;

	return modernCss;
}

function enhanceJsWithInteractivity(js, moduleName) {
	const enhancedJs = `
// Modern JavaScript enhancements
document.addEventListener('DOMContentLoaded', function() {
    // Add smooth scrolling
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Add loading states to buttons
    document.querySelectorAll('.btn').forEach(button => {
        button.addEventListener('click', function() {
            if (!this.classList.contains('loading')) {
                this.classList.add('loading');
                this.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i>Loading...';
                
                // Simulate loading (remove in production)
                setTimeout(() => {
                    this.classList.remove('loading');
                    this.innerHTML = this.innerHTML.replace('<i class="fas fa-spinner fa-spin mr-2"></i>Loading...', 'Success!');
                }, 2000);
            }
        });
    });

    // Add hover effects to cards
    document.querySelectorAll('.stat-box, .card').forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-4px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });

    // Add form validation
    document.querySelectorAll('form').forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const inputs = this.querySelectorAll('input[required], select[required]');
            let isValid = true;
            
            inputs.forEach(input => {
                if (!input.value.trim()) {
                    input.style.borderColor = '#ef4444';
                    isValid = false;
                } else {
                    input.style.borderColor = '#10b981';
                }
            });
            
            if (isValid) {
                // Show success message
                showNotification('Form submitted successfully!', 'success');
            } else {
                showNotification('Please fill in all required fields', 'error');
            }
        });
    });

    // Add search functionality to tables
    const searchInputs = document.querySelectorAll('input[type="search"]');
    searchInputs.forEach(input => {
        input.addEventListener('input', function() {
            const searchTerm = this.value.toLowerCase();
            const table = this.closest('.content, .form-section').querySelector('table');
            
            if (table) {
                const rows = table.querySelectorAll('tbody tr');
                rows.forEach(row => {
                    const text = row.textContent.toLowerCase();
                    row.style.display = text.includes(searchTerm) ? '' : 'none';
                });
            }
        });
    });

    // Add notification system
    function showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = \`fixed top-4 right-4 p-4 rounded-lg shadow-lg z-50 \${type === 'success' ? 'bg-green-500' : type === 'error' ? 'bg-red-500' : 'bg-blue-500'} text-white\`;
        notification.textContent = message;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.remove();
        }, 3000);
    }

    // Add keyboard shortcuts
    document.addEventListener('keydown', function(e) {
        // Ctrl/Cmd + K for search
        if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
            e.preventDefault();
            const searchInput = document.querySelector('input[type="search"]');
            if (searchInput) {
                searchInput.focus();
            }
        }
        
        // Escape to close modals
        if (e.key === 'Escape') {
            const modals = document.querySelectorAll('.modal');
            modals.forEach(modal => {
                modal.style.display = 'none';
            });
        }
    });

    // Add smooth animations on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-fade-in-up');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.stat-box, .card, .content').forEach(el => {
        observer.observe(el);
    });
});

${js}
`;

	return enhancedJs;
}

function writeModulesToDisk(modules, outDir) {
	ensureDir(outDir);
	modules.forEach((m) => {
		const folder = path.join(outDir, sanitizeForPath(m.name || 'module'));
		ensureDir(folder);
		const htmlPath = path.join(folder, 'index.html');
		const cssPath = path.join(folder, 'style.css');
		const jsPath = path.join(folder, 'app.js');
		
		// Enhanced HTML with modern structure
		if (m.html) {
			const enhancedHtml = enhanceHtmlWithModernUI(m.html, m.name);
			fs.writeFileSync(htmlPath, enhancedHtml, 'utf-8');
		}
		
		// Enhanced CSS with Tailwind and modern styling
		if (m.css) {
			const enhancedCss = enhanceCssWithModernStyling(m.css, m.name);
			fs.writeFileSync(cssPath, enhancedCss, 'utf-8');
		}
		
		// Enhanced JavaScript with interactivity
		if (m.js) {
			const enhancedJs = enhanceJsWithInteractivity(m.js, m.name);
			fs.writeFileSync(jsPath, enhancedJs, 'utf-8');
		}
	});
}

function zipDirectory(srcDir, zipPath) {
	const zip = new AdmZip();
	zip.addLocalFolder(srcDir);
	zip.writeZip(zipPath);
}

async function readTextFromFile(filePath) {
	const ext = path.extname(filePath).toLowerCase();
	if (ext === '.txt' || ext === '.md' || ext === '.markdown') {
		return fs.readFileSync(filePath, 'utf-8');
	}
	if (ext === '.pdf') {
		const data = await pdfParse(fs.readFileSync(filePath));
		return data.text;
	}
	if (ext === '.docx') {
		const result = await mammoth.extractRawText({ path: filePath });
		return result.value;
	}
	throw new Error(`Unsupported file type: ${ext}`);
}

function extractChatflowIdFromText(text) {
	if (!text) return '';
	const m = String(text).match(/chatflowid\s*[:=]\s*([a-f0-9-]{10,})/i);
	return m ? m[1] : '';
}

function readChatflowIdFromFile(filePath) {
	try {
		const content = fs.readFileSync(filePath, 'utf-8');
		return content.trim();
	} catch {
		return '';
	}
}

function resolveChatflowId({ chatflowidFlag, chatflowFile, docText, envDefault }) {
	const fromDoc = extractChatflowIdFromText(docText);
	if (fromDoc) return fromDoc;
	if (chatflowidFlag && chatflowidFlag.trim().length) return chatflowidFlag.trim();
	if (chatflowFile && chatflowFile.trim().length) {
		const id = readChatflowIdFromFile(chatflowFile);
		if (id) return id;
	}
	return envDefault;
}

async function resolveInputs(inputArg, select, shallow) {
	const abs = path.resolve(process.cwd(), inputArg);
	if (!fs.existsSync(abs)) throw new Error(`Input not found: ${abs}`);
	const stats = fs.statSync(abs);
	if (stats.isDirectory()) {
		const base = shallow ? ['*.txt', '*.md', '*.markdown', '*.pdf', '*.docx'] : ['**/*.txt', '**/*.md', '**/*.markdown', '**/*.pdf', '**/*.docx'];
		let files = await fg(base, { cwd: abs, absolute: true, dot: false, onlyFiles: true });
		if (select && select.trim().length) {
			const needle = select.toLowerCase();
			files = files.filter(f => path.basename(f).toLowerCase().includes(needle));
			if (!files.length) throw new Error(`No files matched --select "${select}" in ${abs}`);
		}
		return files;
	}
	return [abs];
}

async function processDocumentViaFlowise(filePath, options) {
	const requirementText = await readTextFromFile(filePath);
	const chatflowIdToUse = resolveChatflowId({
		chatflowidFlag: options.chatflowid,
		chatflowFile: options.chatflowFile,
		docText: requirementText,
		envDefault: options.envDefaultChatflowId
	});
	if (!chatflowIdToUse || !/^[a-f0-9-]{10,}$/i.test(chatflowIdToUse)) {
		throw new Error('Missing or invalid chatflow id. Provide --chatflowid, .env FLOWISE_CHATFLOW_ID, a chatflow id file, or embed "chatflowid: <id>" in the document.');
	}
	const response = await callFlowise({
		apiHost: options.apiHost,
		chatflowid: chatflowIdToUse,
		question: requirementText,
		overrideConfig: {}
	});
	let markdown;
	if (typeof response === 'string') markdown = response;
	else if (response?.text) markdown = response.text;
	else if (Array.isArray(response) && response[0]?.text) markdown = response[0].text;
	else if (response?.data?.text) markdown = response.data.text;
	else throw new Error('Unexpected Flowise response format');
	const modules = parseMarkdownToModules(markdown);
	return { markdown, modules };
}

async function processDocumentFromMarkdown(markdownPath) {
	const markdown = fs.readFileSync(markdownPath, 'utf-8');
	const modules = parseMarkdownToModules(markdown);
	return { markdown, modules };
}

function isLikelyUrl(url) {
	try {
		const u = new URL(url);
		return u.protocol === 'http:' || u.protocol === 'https:';
	} catch {
		return false;
	}
}

async function checkApiReachable(apiHost) {
	try {
		const base = apiHost.replace(/\/$/, '');
		// Try a lightweight GET to root; if server is down this will fail fast
		await axios.get(base, { timeout: 5000 }).catch(() => {});
		return true; // We don't strictly require 200 here
	} catch {
		return false;
	}
}

function createPromptInterface() {
	return readline.createInterface({ input: process.stdin, output: process.stdout });
}

function askQuestion(rl, question) {
	return new Promise((resolve) => rl.question(question, (answer) => resolve(answer)));
}

async function wizardSelectFiles(rl, initialFolderPath, shallow) {
	let folder = initialFolderPath;
	if (!folder) {
		folder = (await askQuestion(rl, 'Enter the documents folder path: ')).trim();
	}
	while (!folder || !fs.existsSync(folder) || !fs.statSync(folder).isDirectory()) {
		console.log('Path is not a valid directory.');
		folder = (await askQuestion(rl, 'Enter the documents folder path: ')).trim();
	}
	const patterns = shallow ? ['*.txt', '*.md', '*.markdown', '*.pdf', '*.docx'] : ['**/*.txt', '**/*.md', '**/*.markdown', '**/*.pdf', '**/*.docx'];
	const files = await fg(patterns, { cwd: folder, absolute: true, dot: false, onlyFiles: true });
	if (!files.length) {
		console.log('No supported documents found in this folder.');
		return [];
	}
	console.log('\nSelect documents to process:');
	files.forEach((f, i) => {
		console.log(`${i + 1}. ${path.relative(folder, f)}`);
	});
	let selection = (await askQuestion(rl, "Enter number(s) (e.g., 1 or 1,3 or 'all'): ")).trim().toLowerCase();
	while (!selection || (selection !== 'all' && !/^\d+(,\s*\d+)*$/.test(selection))) {
		console.log('Invalid selection.');
		selection = (await askQuestion(rl, "Enter number(s) (e.g., 1 or 1,3 or 'all'): ")).trim().toLowerCase();
	}
	if (selection === 'all') return files;
	const indices = selection.split(',').map(s => parseInt(s.trim(), 10) - 1);
	const chosen = indices.map(i => files[i]).filter(Boolean);
	return chosen;
}

async function wizardCollectConfig(argv) {
	const rl = createPromptInterface();
	try {
		const saved = loadConfig();
		let apiHost = argv.apiHost || process.env.FLOWISE_API_HOST || saved.apiHost || '';
		if (!apiHost || !isLikelyUrl(apiHost)) {
			const answer = (await askQuestion(rl, 'Enter Flowise API Host (e.g., http://localhost:3000): ')).trim();
			if (answer) apiHost = answer;
		}
		let chatflowid = argv.chatflowid || process.env.FLOWISE_CHATFLOW_ID || saved.chatflowid || '';
		if (!chatflowid) {
			const answer = (await askQuestion(rl, 'Enter Flowise Chatflow ID (leave blank to use parse-only mode): ')).trim();
			if (answer) chatflowid = answer;
		}
		let mode = argv.mode || '';
		if (!mode) {
			mode = (await askQuestion(rl, 'Mode [flowise|parse-only|zip-only] (default: flowise if chatflow provided, else parse-only): ')).trim();
		}
		if (!mode) mode = chatflowid ? 'flowise' : 'parse-only';

		// Save config if provided
		const toSave = { apiHost, chatflowid };
		if (toSave.apiHost || toSave.chatflowid) saveConfig({ ...saved, ...toSave });

		let selectedFiles = [];
		const doSelect = (await askQuestion(rl, 'Select documents from a folder now? [y/N]: ')).trim().toLowerCase();
		if (doSelect === 'y' || doSelect === 'yes') {
			const shallowAnswer = (await askQuestion(rl, 'Scan only this folder, not subfolders? [Y/n]: ')).trim().toLowerCase();
			const shallow = shallowAnswer !== 'n' && shallowAnswer !== 'no';
			const initialFolder = fs.existsSync(argv.input) && fs.statSync(argv.input).isDirectory() ? argv.input : '';
			selectedFiles = await wizardSelectFiles(rl, initialFolder, shallow);
			// Remember shallow preference
			saveConfig({ ...loadConfig(), shallow });
		}

		return { apiHost, chatflowid, mode, selectedFiles };
	} finally {
		rl.close();
	}
}

async function main() {
	const saved = loadConfig();
	const argv = yargs(hideBin(process.argv))
		.option('input', { type: 'string', describe: 'Path to a file or directory of scope documents', demandOption: true })
		.option('select', { type: 'string', describe: 'When input is a directory, process only files whose name contains this value (case-insensitive)' })
		.option('out', { type: 'string', describe: 'Output folder root', default: 'output' })
		.option('zip', { type: 'string', describe: 'Zip file path to write (if omitted and exactly one document is processed, defaults to <document>.zip or dist.zip for many)' })
		.option('apiHost', { type: 'string', describe: 'Flowise API host', default: saved.apiHost || process.env.FLOWISE_API_HOST || 'http://localhost:3000' })
		.option('chatflowid', { type: 'string', describe: 'Flowise chatflow id (overrides env). You can also embed "chatflowid: <id>" in the document to override per-file.', default: saved.chatflowid || process.env.FLOWISE_CHATFLOW_ID })
		.option('chatflowFile', { type: 'string', describe: 'Path to a file that contains the chatflow id (used if not set in document or flag).' })
		.option('fromMarkdown', { type: 'string', describe: 'Path to a markdown file that already contains the Flowise response. Skips calling Flowise and only parses & writes modules.' })
		.option('mode', { type: 'string', describe: 'Mode: flowise | parse-only | zip-only | wizard', choices: ['flowise','parse-only','zip-only','wizard'] })
		.option('shallow', { type: 'boolean', describe: 'Only process files in the specified folder (non-recursive) when input is a directory', default: saved.shallow || false })
		.option('noPrompt', { type: 'boolean', describe: 'Disable interactive prompts (CI mode)', default: false })
		.help()
		.parse();

	let effective = { apiHost: argv.apiHost, chatflowid: argv.chatflowid, mode: argv.mode || '' };
	let wizardSelection = { selectedFiles: [] };
	if (!argv.noPrompt && (!effective.mode || effective.mode === 'wizard' || (!effective.chatflowid && !argv.fromMarkdown))) {
		const collected = await wizardCollectConfig(argv);
		effective = { ...effective, apiHost: collected.apiHost, chatflowid: collected.chatflowid, mode: collected.mode };
		wizardSelection = { selectedFiles: collected.selectedFiles || [] };
	}

	// Decide mode
	let mode = effective.mode || (argv.fromMarkdown ? 'parse-only' : (effective.chatflowid ? 'flowise' : 'parse-only'));
	if (!['flowise','parse-only','zip-only'].includes(mode)) mode = 'flowise';

	// Resolve inputs, possibly overridden by wizard selection
	let inputs = [];
	if (wizardSelection.selectedFiles && wizardSelection.selectedFiles.length) {
		inputs = wizardSelection.selectedFiles;
	} else {
		inputs = await resolveInputs(argv.input, argv.select, argv.shallow);
	}

	ensureDir(argv.out);

	if (mode === 'zip-only') {
		let zipTarget;
		if (argv.zip && argv.zip.trim().length) {
			zipTarget = path.resolve(process.cwd(), argv.zip);
		} else {
			zipTarget = path.resolve(process.cwd(), 'dist.zip');
		}
		zipDirectory(argv.out, zipTarget);
		console.log(`Zipped all results to ${zipTarget}`);
		return;
	}

	if (mode === 'flowise') {
		if (!isLikelyUrl(effective.apiHost)) {
			console.error('Invalid or missing --apiHost. Provide a full http(s) URL, e.g., http://localhost:3000');
			process.exit(1);
		}
		const reachable = await checkApiReachable(effective.apiHost);
		if (!reachable) {
			console.warn('Warning: Unable to reach apiHost. Continuing, but requests may fail...');
		}
	}

	for (const file of inputs) {
		const baseName = path.basename(file, path.extname(file));
		console.log(`Processing: ${file}`);
		try {
			let markdown, modules;
			if (mode === 'parse-only') {
				let mdPath = argv.fromMarkdown;
				if (!mdPath) {
					const guess = path.join(argv.out, sanitizeForPath(baseName), 'flowise_output.md');
					if (fs.existsSync(guess)) mdPath = guess;
				}
				if (!mdPath) {
					throw new Error('Parse-only mode requires --fromMarkdown or an existing flowise_output.md under the output folder.');
				}
				({ markdown, modules } = await processDocumentFromMarkdown(mdPath));
			} else {
				({ markdown, modules } = await processDocumentViaFlowise(file, {
					apiHost: effective.apiHost,
					chatflowid: effective.chatflowid,
					chatflowFile: argv.chatflowFile,
					envDefaultChatflowId: process.env.FLOWISE_CHATFLOW_ID || '763b33f4-b11d-48c7-adfd-dc37be87b2ff'
				}));
			}

			const docOutDir = path.join(argv.out, sanitizeForPath(baseName));
			ensureDir(docOutDir);
			fs.writeFileSync(path.join(docOutDir, 'flowise_output.md'), markdown);
			if (!modules.length) {
				console.warn(`No modules parsed for ${baseName}. See ${path.join(docOutDir, 'flowise_output.md')}`);
				continue;
			}
			writeModulesToDisk(modules, docOutDir);
			console.log(`  -> Wrote ${modules.length} module(s) to ${docOutDir}`);
		} catch (e) {
			console.error(`Failed: ${file}`);
			if (e?.response?.data) {
				console.error(e.response.data);
			} else if (e?.code === 'ECONNREFUSED' || e?.code === 'ENOTFOUND' || e?.code === 'ETIMEDOUT') {
				console.error('Network error calling Flowise. Check apiHost, server status, and firewall.');
				console.error(e.message);
			} else {
				console.error(e.message || e);
			}
		}
	}

	let zipTarget;
	if (argv.zip && argv.zip.trim().length) {
		zipTarget = path.resolve(process.cwd(), argv.zip);
	} else if (inputs.length === 1) {
		const only = inputs[0];
		const baseName = path.basename(only, path.extname(only));
		zipTarget = path.resolve(process.cwd(), `${sanitizeForPath(baseName)}.zip`);
	} else {
		zipTarget = path.resolve(process.cwd(), 'dist.zip');
	}

	zipDirectory(argv.out, zipTarget);
	console.log(`Zipped all results to ${zipTarget}`);
}

main().catch((err) => {
	console.error(err?.response?.data || err);
	process.exit(1);
});
