## Flowise Wireframe Zipper

Generate per-module HTML/CSS/JS from a Flowise chatflow and bundle into a zip. Supports single files or entire directories of scope documents.

### Prereqs
- Node.js 18+
- Flowise server running and accessible (default: `http://localhost:3000`) if using `flowise` mode
- Your chatflow returns Markdown in this format:
  - `### Identified Modules:` list
  - For each module: section like `### **Module: [Module Name]**` with code fences for HTML, CSS, and optional JS

### Setup
1. Open this `test` folder in VS Code.
2. Install deps:
   - PowerShell:
     - `cd test`
     - `npm install`
3. Configure (any of these):
   - Flags `--apiHost` and `--chatflowid`
   - `.env` file (see `.env.example`):
     - `FLOWISE_API_HOST=http://localhost:3000`
     - `FLOWISE_CHATFLOW_ID=763b33f4-b11d-48c7-adfd-dc37be87b2ff`
   - Embed `chatflowid: <id>` inside the document text
   - Persistent `config.json` (auto-created by wizard) stores your last `apiHost` and `chatflowid`

### Modes
- **flowise**: Read your requirement file(s), call Flowise, parse, write modules, zip.
- **parse-only**: Skip Flowise. Parse an existing Markdown (`--fromMarkdown` or `output/<doc>/flowise_output.md`) and write modules.
- **zip-only**: Skip processing and just zip whatever is under `--out`.
- **wizard**: Interactive prompts to collect missing values; remembers `apiHost` and `chatflowid` in `config.json`; can list a folder of documents and let you pick by number.

Pass with `--mode flowise|parse-only|zip-only|wizard`.

### Run

#### Wizard (recommended for clients)
```powershell
node generate.js --input "path\to\document_or_folder" --out output --mode wizard
```
- Prompts for `apiHost`, `chatflowid` (saved to `config.json`), and mode if missing.
- Optionally asks for a documents folder, lists files as `1, 2, 3...`, and you can choose a number or `all`.

#### Single File (flowise)
```powershell
node generate.js --input "path\to\document.docx" --out output --apiHost http://localhost:3000 --chatflowid 763b33f4-b11d-48c7-adfd-dc37be87b2ff
```

#### Directory (All Files)
```powershell
node generate.js --input "path\to\scopes" --out output --apiHost http://localhost:3000 --chatflowid <your-id>
```

#### Directory (Select One File)
```powershell
node generate.js --input "path\to\scopes" --select "librarymanagement" --out output --apiHost http://localhost:3000 --chatflowid <your-id>
```

#### Parse-Only from Existing Markdown
```powershell
node generate.js --input "path\to\scopes" --out output --mode parse-only --fromMarkdown ".\output\FRD_LibraryManagementSystem\flowise_output.md"
```

#### Zip-Only
```powershell
node generate.js --input ".\anything" --out output --mode zip-only --zip all-designs.zip
```

### Supported File Types
- `.txt`, `.md`, `.markdown` - plain text
- `.pdf` - extracted text
- `.docx` - extracted text

### Output Layout
- `output/[document-name]/flowise_output.md` - raw Flowise response (also used by parse-only)
- `output/[document-name]/[module-name]/index.html`
- `output/[document-name]/[module-name]/style.css`
- `output/[document-name]/[module-name]/app.js` (if present)
- `[document-name].zip` or custom zip name

### Troubleshooting
- If API is unreachable, you'll see a network error. Verify `--apiHost`, server running, and firewall.
- If chatflow id is missing/invalid, you'll get a clear message to supply it via flag, `.env`, a file, or inline in the doc (`chatflowid: <id>`). Wizard will save it so you won't be asked again.
- If parsing fails, `flowise_output.md` will be written to help debug. Use `--mode parse-only` to re-parse without calling Flowise.

### .env.example
```
FLOWISE_API_HOST=http://localhost:3000
FLOWISE_CHATFLOW_ID=763b33f4-b11d-48c7-adfd-dc37be87b2ff
```
Copy to `.env` and adjust as needed.
