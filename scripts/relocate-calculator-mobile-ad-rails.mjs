import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const scriptDirectory = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(scriptDirectory, "..");
const appDirectory = path.join(projectRoot, "src", "app");
const applyChanges = process.argv.includes("--apply");
const allowedArguments = new Set(["--apply", "--dry-run"]);
const unexpectedArguments = process.argv.slice(2).filter((argument) => !allowedArguments.has(argument));

if (unexpectedArguments.length > 0) {
  throw new Error(`Unsupported argument(s): ${unexpectedArguments.join(", ")}`);
}

function collectPageFiles(directory) {
  const files = [];
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const entryPath = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      files.push(...collectPageFiles(entryPath));
    } else if (entry.isFile() && entry.name === "page.tsx") {
      files.push(entryPath);
    }
  }
  return files;
}

function findTagEnd(source, tagStart) {
  let quote = null;
  let escaped = false;
  let expressionDepth = 0;

  for (let index = tagStart; index < source.length; index += 1) {
    const character = source[index];
    if (quote) {
      if (escaped) escaped = false;
      else if (character === "\\") escaped = true;
      else if (character === quote) quote = null;
      continue;
    }

    if (character === '"' || character === "'" || character === "`") {
      quote = character;
    } else if (character === "{") {
      expressionDepth += 1;
    } else if (character === "}") {
      expressionDepth -= 1;
    } else if (character === ">" && expressionDepth === 0) {
      return index;
    }
  }

  throw new Error(`Could not find the end of JSX tag at offset ${tagStart}`);
}

function findContentGrid(source) {
  const openingDivs = source.matchAll(/<div\b[^>]*>/g);
  let gridOpening = null;

  for (const match of openingDivs) {
    if (/\bclassName\s*=\s*(["'])[^"']*\bcontent-grid\b[^"']*\1/.test(match[0])) {
      gridOpening = { start: match.index, end: match.index + match[0].length };
      break;
    }
  }

  if (!gridOpening) throw new Error("Could not find the content-grid wrapper");

  let depth = 1;
  for (const match of source.matchAll(/<\/?div\b[^>]*>/g)) {
    if (match.index < gridOpening.end) continue;
    const isClosing = match[0].startsWith("</");
    const isSelfClosing = match[0].endsWith("/>");
    if (isClosing) depth -= 1;
    else if (!isSelfClosing) depth += 1;

    if (depth === 0) {
      return { ...gridOpening, closeStart: match.index, closeEnd: match.index + match[0].length };
    }
  }

  throw new Error("Could not find the matching content-grid closing div");
}

function getStaticAttribute(tag, name, relativePath) {
  const match = tag.match(new RegExp(`\\b${name}\\s*=\\s*(["'])(.*?)\\1`));
  if (!match) throw new Error(`${relativePath}: PageAdRailLayout is missing static ${name}`);
  return match[2];
}

function updateLayoutImport(source, relativePath) {
  const importPattern = /import\s*\{([\s\S]*?)\}\s*from\s*(["'])@\/components\/page-ad-rail-layout\2\s*;/;
  const importMatch = source.match(importPattern);
  if (!importMatch || !/\bPageAdRailLayout\b/.test(importMatch[1])) {
    throw new Error(`${relativePath}: Could not find the PageAdRailLayout named import`);
  }
  if (/\bPageAdRailMobileInline\b/.test(importMatch[1])) return source;

  const updatedImports = `${importMatch[1].trimEnd()}, PageAdRailMobileInline`;
  return source.replace(importPattern, `import {${updatedImports} } from ${importMatch[2]}@/components/page-ad-rail-layout${importMatch[2]};`);
}

function addResponsiveFlag(source, tagStart, tagEnd, relativePath) {
  const lineStart = source.lastIndexOf("\n", tagStart - 1) + 1;
  const indent = source.slice(lineStart, tagStart).match(/^[\t ]*/)?.[0] ?? "";
  const endOfLine = source.includes("\r\n") ? "\r\n" : "\n";
  const attributes = source
    .slice(tagStart, tagEnd)
    .replace(/\s+mobileRailAtContentBreak\b/g, "")
    .trimEnd();
  if (!attributes.startsWith("<PageAdRailLayout")) {
    throw new Error(`${relativePath}: could not normalize the PageAdRailLayout opening tag`);
  }
  const updatedTag = `${attributes}${endOfLine}${indent}  mobileRailAtContentBreak>`;
  return source.slice(0, tagStart) + updatedTag + source.slice(tagEnd + 1);
}

function prepareFile(filePath) {
  const relativePath = path.relative(projectRoot, filePath).split(path.sep).join("/");
  let source = fs.readFileSync(filePath, "utf8");
  const layoutStarts = [...source.matchAll(/<PageAdRailLayout\b/g)];
  if (layoutStarts.length !== 1) {
    throw new Error(`${relativePath}: expected one PageAdRailLayout, found ${layoutStarts.length}`);
  }

  const layoutStart = layoutStarts[0].index;
  const layoutEnd = findTagEnd(source, layoutStart);
  const layoutTag = source.slice(layoutStart, layoutEnd + 1);
  const inlineMatches = [...source.matchAll(/<PageAdRailMobileInline\b/g)];
  if (inlineMatches.length > 1) {
    throw new Error(`${relativePath}: found more than one PageAdRailMobileInline`);
  }
  const inlineAlreadyPresent = inlineMatches.length === 1;

  const categoryId = getStaticAttribute(layoutTag, "categoryId", relativePath);
  const currentPath = getStaticAttribute(layoutTag, "currentPath", relativePath);
  const contentGrid = findContentGrid(source);
  const notesIndex = source.indexOf('<section className="notes-card"', contentGrid.start);
  if (notesIndex < contentGrid.start || notesIndex >= contentGrid.closeStart) {
    throw new Error(`${relativePath}: assumptions/limits notes-card is not inside content-grid`);
  }
  if (inlineAlreadyPresent && inlineMatches[0].index < contentGrid.closeEnd) {
    throw new Error(`${relativePath}: mobile rail must follow the content-grid and assumptions/limits block`);
  }

  const lineStart = source.lastIndexOf("\n", contentGrid.start - 1) + 1;
  const indent = source.slice(lineStart, contentGrid.start).match(/^[\t ]*/)?.[0] ?? "";
  const endOfLine = source.includes("\r\n") ? "\r\n" : "\n";
  if (!inlineAlreadyPresent) {
    const inlineRail = `${endOfLine}${indent}<PageAdRailMobileInline categoryId="${categoryId}" currentPath="${currentPath}" />`;
    source = source.slice(0, contentGrid.closeEnd) + inlineRail + source.slice(contentGrid.closeEnd);
  }

  const currentLayoutStart = source.indexOf("<PageAdRailLayout");
  const currentLayoutEnd = findTagEnd(source, currentLayoutStart);
  source = addResponsiveFlag(source, currentLayoutStart, currentLayoutEnd, relativePath);
  source = updateLayoutImport(source, relativePath);

  const original = fs.readFileSync(filePath, "utf8");
  return {
    status: source === original ? "already-complete" : "planned",
    filePath,
    relativePath,
    source,
  };
}

const sourcePages = collectPageFiles(appDirectory).filter((filePath) => {
  const relativePath = path.relative(projectRoot, filePath).split(path.sep).join("/");
  return relativePath.startsWith("src/app/")
    && relativePath !== "src/app/page.tsx"
    && !relativePath.startsWith("src/app/[calculator]/")
    && fs.readFileSync(filePath, "utf8").includes("<PageAdRailLayout");
});

const results = sourcePages.map(prepareFile);
const planned = results.filter((result) => result.status === "planned");
const complete = results.filter((result) => result.status === "already-complete");

console.log(`Calculator pages scanned: ${results.length}`);
console.log(`Already using mobile content-break rail: ${complete.length}`);
console.log(`Pages ready to update: ${planned.length}`);

if (applyChanges) {
  for (const result of planned) {
    fs.writeFileSync(result.filePath, result.source, "utf8");
  }
  console.log("Applied responsive mobile rail placement to all eligible calculator pages.");
} else {
  console.log("Dry run only. Re-run with --apply to write the planned changes.");
}
