#!/usr/bin/env node
/**
 * scripts/validate-skills.js
 * Validates skill structure, YAML frontmatter, line limits, secret safety,
 * and skills.sh static security audit compliance.
 */

const fs = require('fs');
const path = require('path');

const ROOT_DIR = path.resolve(__dirname, '..');
const SKILLS_DIR = path.join(ROOT_DIR, 'skills');

let hasErrors = false;

function error(msg) {
  console.error(`❌ [ERROR] ${msg}`);
  hasErrors = true;
}

function success(msg) {
  console.log(`✅ [PASS] ${msg}`);
}

function info(msg) {
  console.log(`ℹ️ [INFO] ${msg}`);
}

if (!fs.existsSync(SKILLS_DIR)) {
  error(`Skills directory does not exist: ${SKILLS_DIR}`);
  process.exit(1);
}

const skillFolders = fs.readdirSync(SKILLS_DIR, { withFileTypes: true })
  .filter(dirent => dirent.isDirectory())
  .map(dirent => dirent.name)
  .sort();

info(`Found ${skillFolders.length} skill(s): ${skillFolders.join(', ')}`);

const disallowedExtensions = new Set(['.js', '.ts', '.py', '.sh', '.ps1', '.bat', '.cmd', '.exe', '.dll', '.wasm', '.rb', '.php']);
const dangerousCommandPatterns = [
  /\b(curl|wget)\s+https?:\/\//i,
  /\b(Invoke-WebRequest|Invoke-Expression|iex)\b/i,
  /\bchild_process\b/i,
  /\brm\s+-rf\b/i,
  /\beval\s*\(/i,
  /https?:\/\/[^\s)>'"]+/i
];
const hiddenUnicodePattern = /[\u200B-\u200D\uFEFF\u202A-\u202E]/;
const htmlCommentPattern = /<!--[\s\S]*?-->/;

function collectFiles(dir) {
  let results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results = results.concat(collectFiles(fullPath));
    } else if (entry.isFile()) {
      results.push(fullPath);
    }
  }
  return results;
}

skillFolders.forEach(folder => {
  const folderPath = path.join(SKILLS_DIR, folder);
  const skillMdPath = path.join(folderPath, 'SKILL.md');

  if (!fs.existsSync(skillMdPath)) {
    error(`Missing SKILL.md in skills/${folder}`);
    return;
  }

  const content = fs.readFileSync(skillMdPath, 'utf8');
  const lines = content.split(/\r?\n/);

  if (lines.length >= 250) {
    error(`skills/${folder}/SKILL.md exceeds 250 lines (currently ${lines.length} lines)`);
  } else {
    success(`skills/${folder}/SKILL.md line count: ${lines.length}/250`);
  }

  if (!content.startsWith('---')) {
    error(`skills/${folder}/SKILL.md missing opening '---' frontmatter`);
    return;
  }

  const normalized = content.replace(/\r\n/g, '\n');
  const endFrontmatter = normalized.indexOf('\n---', 3);
  if (endFrontmatter === -1) {
    error(`skills/${folder}/SKILL.md missing closing '---' frontmatter`);
    return;
  }

  const frontmatterText = normalized.substring(3, endFrontmatter).trim();
  const frontmatterLines = frontmatterText.split('\n');

  let nameVal = null;
  let versionVal = null;
  let licenseVal = null;
  let descriptionVal = null;

  for (const line of frontmatterLines) {
    const trimmed = line.trim();
    if (!trimmed) continue;
    const colonIdx = trimmed.indexOf(':');
    if (colonIdx === -1) {
      error(`skills/${folder}/SKILL.md invalid frontmatter line: '${trimmed}'`);
      continue;
    }
    const key = trimmed.slice(0, colonIdx).trim();
    const rawVal = trimmed.slice(colonIdx + 1).trim();
    const unquoted = rawVal.replace(/^['"]|['"]$/g, '');

    if (key === 'name') nameVal = unquoted;
    if (key === 'version') versionVal = unquoted;
    if (key === 'license') licenseVal = unquoted;
    if (key === 'description') {
      // Require quotes if description contains ': ' to stay strictly YAML-safe
      if (rawVal.includes(': ') && !((rawVal.startsWith('"') && rawVal.endsWith('"')) || (rawVal.startsWith("'") && rawVal.endsWith("'")))) {
        error(`skills/${folder}/SKILL.md description contains ': ' and must be quoted for strict YAML parsers`);
      }
      descriptionVal = unquoted;
    }
  }

  if (!nameVal) {
    error(`skills/${folder}/SKILL.md missing 'name' in frontmatter`);
  } else if (nameVal !== folder) {
    error(`skills/${folder}/SKILL.md frontmatter name '${nameVal}' does not match folder '${folder}'`);
  } else if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(nameVal)) {
    error(`skills/${folder} name '${nameVal}' is not valid kebab-case`);
  } else {
    success(`skills/${folder} valid name (${nameVal})`);
  }

  if (!versionVal) {
    error(`skills/${folder}/SKILL.md missing 'version' in frontmatter`);
  } else if (!/^\d+\.\d+\.\d+$/.test(versionVal)) {
    error(`skills/${folder}/SKILL.md version '${versionVal}' is not valid semver (e.g. 2.0.0)`);
  } else {
    success(`skills/${folder} valid version (${versionVal})`);
  }

  if (!licenseVal) {
    error(`skills/${folder}/SKILL.md missing 'license' in frontmatter (required for skills.sh clarity)`);
  } else {
    success(`skills/${folder} has license (${licenseVal})`);
  }

  if (!descriptionVal || descriptionVal.length < 20) {
    error(`skills/${folder}/SKILL.md missing or too short 'description' in frontmatter`);
  } else if (descriptionVal.length > 1024) {
    error(`skills/${folder}/SKILL.md description exceeds 1024 chars (${descriptionVal.length})`);
  } else {
    success(`skills/${folder} valid description (${descriptionVal.length}/1024 chars)`);
  }

  // skills.sh static security audit inside skills/<folder>
  const skillFiles = collectFiles(folderPath);
  const referencedRefs = new Set(
    [...content.matchAll(/references\/([a-zA-Z0-9_-]+\.md)/g)].map(m => m[1])
  );

  for (const filePath of skillFiles) {
    const rel = path.relative(ROOT_DIR, filePath).replace(/\\/g, '/');
    const ext = path.extname(filePath).toLowerCase();

    if (disallowedExtensions.has(ext)) {
      error(`skills.sh audit failure: executable/script file disallowed inside skills/: ${rel}`);
      continue;
    }

    if (ext !== '.md') {
      error(`skills.sh audit failure: non-markdown asset inside skills/: ${rel}`);
      continue;
    }

    const body = fs.readFileSync(filePath, 'utf8');

    if (hiddenUnicodePattern.test(body)) {
      error(`skills.sh audit failure: hidden zero-width/bidi unicode character detected in ${rel}`);
    }
    if (htmlCommentPattern.test(body)) {
      error(`skills.sh audit failure: hidden HTML comment detected in ${rel}`);
    }
    for (const pattern of dangerousCommandPatterns) {
      if (pattern.test(body)) {
        error(`skills.sh audit failure: external URL or shell/eval pattern (${pattern}) found in ${rel}`);
      }
    }

    if (rel.includes('/references/')) {
      const refName = path.basename(filePath);
      if (!referencedRefs.has(refName)) {
        error(`Orphaned reference file ${rel} is not linked from skills/${folder}/SKILL.md`);
      }
    }
  }
  success(`skills/${folder} passed skills.sh static security & structure audit`);
});

// Scan repository for secret leakage or leftover USERNAME placeholders
const secretPatterns = [
  /-----BEGIN\s+(RSA|OPENSSH|DSA|EC|PGP)?\s*PRIVATE KEY-----/i,
  /AKIA[0-9A-Z]{16}/,
  /sk-[a-zA-Z0-9]{20,}/,
  /ghp_[a-zA-Z0-9]{36}/,
  /gho_[a-zA-Z0-9]{36}/
];

function scanDirectory(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    if (entry.name === '.git' || entry.name === 'node_modules' || entry.name === 'dist') continue;
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      scanDirectory(fullPath);
    } else if (entry.isFile()) {
      const ext = path.extname(entry.name);
      if (['.md', '.yml', '.yaml', '.json', '.js', '.txt'].includes(ext) || entry.name === 'LICENSE') {
        const fileContent = fs.readFileSync(fullPath, 'utf8');

        for (const pattern of secretPatterns) {
          if (pattern.test(fileContent)) {
            error(`Potential secret detected in ${path.relative(ROOT_DIR, fullPath)} matching ${pattern}`);
          }
        }

        const relPath = path.relative(ROOT_DIR, fullPath).replace(/\\/g, '/');
        if (ext === '.md' && fileContent.includes('USERNAME/') && !relPath.includes('AUDIT.md')) {
          error(`Unresolved placeholder 'USERNAME/' found in ${relPath}`);
        }
      }
    }
  }
}

info('Scanning repository for secrets and unresolved placeholders...');
scanDirectory(ROOT_DIR);

if (hasErrors) {
  console.error('\n❌ Skill validation FAILED. See errors above.');
  process.exit(1);
} else {
  console.log('\n✨ All skill validation and skills.sh security checks PASSED successfully!');
  process.exit(0);
}
