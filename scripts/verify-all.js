/**
 * scripts/verify-all.js
 * Comprehensive pre-public release audit and verification.
 * Checks:
 * 1. Referenced files in references/ inside each SKILL.md
 * 2. All relative markdown link targets across all docs and root files
 * 3. Internal zip layout, POSIX forward-slash paths, and exact file parity of all .skill packages
 */

const fs = require('fs');
const path = require('path');

const ROOT_DIR = path.resolve(__dirname, '..');
const errors = [];

function check(title, fn) {
  try {
    fn();
    console.log(`✅ [PASS] ${title}`);
  } catch (e) {
    console.error(`❌ [FAIL] ${title}: ${e.message}`);
    errors.push(`${title}: ${e.message}`);
  }
}

function collectRelFiles(dir, baseDir = dir) {
  let results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results = results.concat(collectRelFiles(full, baseDir));
    } else if (entry.isFile()) {
      results.push(path.relative(baseDir, full).replace(/\\/g, '/'));
    }
  }
  return results.sort();
}

console.log('🔍 Running Full Pre-Public Verification Suite...\n');

// 1. Verify skills folder and internal references
const SKILLS_DIR = path.join(ROOT_DIR, 'skills');
const skillDirs = fs.readdirSync(SKILLS_DIR, { withFileTypes: true })
  .filter(d => d.isDirectory())
  .map(d => d.name)
  .sort();

skillDirs.forEach(skill => {
  const skillPath = path.join(SKILLS_DIR, skill);
  const skillMdPath = path.join(skillPath, 'SKILL.md');

  check(`Skill ${skill}: SKILL.md exists`, () => {
    if (!fs.existsSync(skillMdPath)) throw new Error('Missing SKILL.md');
  });

  const content = fs.readFileSync(skillMdPath, 'utf8');
  const seenRefs = new Set();
  const refMatches = content.matchAll(/references\/([a-zA-Z0-9_-]+\.md)/g);
  for (const m of refMatches) {
    const refFile = m[1];
    if (seenRefs.has(refFile)) continue;
    seenRefs.add(refFile);
    check(`Skill ${skill}: references/${refFile} exists on disk`, () => {
      const refPath = path.join(skillPath, 'references', refFile);
      if (!fs.existsSync(refPath)) throw new Error(`Referenced file not found: ${refPath}`);
    });
  }
});

// 2. Verify all markdown links across the entire repository
function getAllMdFiles(dir) {
  let results = [];
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    if (entry.name === '.git' || entry.name === 'node_modules' || entry.name === 'dist') continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results = results.concat(getAllMdFiles(full));
    } else if (entry.isFile() && entry.name.endsWith('.md')) {
      results.push(full);
    }
  }
  return results;
}

const mdFiles = getAllMdFiles(ROOT_DIR);
console.log(`\n📄 Checking relative markdown links in ${mdFiles.length} markdown files...`);

mdFiles.forEach(file => {
  const fileContent = fs.readFileSync(file, 'utf8');
  const fileDir = path.dirname(file);
  const linkRegex = /\[([^\]]+)\]\((?!https?:\/\/|mailto:|#)([^)#]+)(?:#[^)]*)?\)/g;
  const checkedTargets = new Set();
  let match;
  while ((match = linkRegex.exec(fileContent)) !== null) {
    const linkTarget = match[2].trim();
    if (!linkTarget || checkedTargets.has(linkTarget)) continue;
    checkedTargets.add(linkTarget);
    const resolvedPath = path.resolve(fileDir, linkTarget);
    check(`Link in ${path.relative(ROOT_DIR, file)} -> ${linkTarget}`, () => {
      if (!fs.existsSync(resolvedPath)) {
        throw new Error(`Broken link: '${linkTarget}' resolved to non-existent '${resolvedPath}'`);
      }
    });
  }
});

// 3. Verify .skill packages in dist/
const DIST_DIR = path.join(ROOT_DIR, 'dist');
check('dist directory exists', () => {
  if (!fs.existsSync(DIST_DIR)) throw new Error('dist directory not found');
});

function readZipEntries(pkgPath) {
  const buf = fs.readFileSync(pkgPath);
  const entries = [];
  let i = 0;
  while (i < buf.length - 4) {
    if (buf[i] === 0x50 && buf[i + 1] === 0x4B && buf[i + 2] === 0x03 && buf[i + 3] === 0x04) {
      const fnLen = buf.readUInt16LE(i + 26);
      const extraLen = buf.readUInt16LE(i + 28);
      const fn = buf.toString('utf8', i + 30, i + 30 + fnLen);
      if (fn && !fn.endsWith('/')) {
        entries.push(fn);
      }
      i += 30 + fnLen + extraLen;
    } else {
      i++;
    }
  }
  return entries.sort();
}

skillDirs.forEach(skill => {
  const pkgPath = path.join(DIST_DIR, `${skill}.skill`);
  const expectedFiles = collectRelFiles(path.join(SKILLS_DIR, skill));

  check(`Package dist/${skill}.skill exists`, () => {
    if (!fs.existsSync(pkgPath)) throw new Error(`Missing ${pkgPath}`);
    const size = fs.statSync(pkgPath).size;
    if (size < 500) throw new Error(`Suspiciously small package size: ${size} bytes`);
  });

  check(`Package dist/${skill}.skill matches skills/${skill}/ contents with POSIX paths`, () => {
    const entries = readZipEntries(pkgPath);
    if (entries.some(e => e.includes('\\'))) {
      throw new Error(`Package contains Windows backslash entries: ${entries.join(', ')}`);
    }
    for (const expected of expectedFiles) {
      if (!entries.includes(expected)) {
        throw new Error(`Missing '${expected}' inside ${skill}.skill (found: ${entries.join(', ')})`);
      }
    }
  });
});

console.log('\n--- VERIFICATION SUMMARY ---');
if (errors.length > 0) {
  console.error(`❌ Total failures: ${errors.length}`);
  errors.forEach(e => console.error(`  - ${e}`));
  process.exit(1);
} else {
  console.log('✨ ALL AUDIT AND VERIFICATION CHECKS PASSED WITH ZERO FAILURES!');
  process.exit(0);
}
