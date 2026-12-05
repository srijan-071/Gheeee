import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";

const root = process.cwd();
const stageDir = path.join(root, ".gh-pages-stage");
const outDir = path.join(root, "out");

function copyProjectExcludingApi(srcBase, destBase) {
  fs.mkdirSync(destBase, { recursive: true });
  const copyEntries = [
    "src",
    "prisma",
    "public",
    "package.json",
    "next.config.ts",
    "tsconfig.json",
    "eslint.config.mjs",
  ];

  for (const name of copyEntries) {
    const srcPath = path.join(srcBase, name);
    const destPath = path.join(destBase, name);
    if (!fs.existsSync(srcPath)) continue;

    fs.cpSync(srcPath, destPath, {
      recursive: true,
      filter: (source) => {
        const rel = path.relative(srcBase, source).replace(/\\/g, "/");
        if (rel === "src/app/api" || rel.startsWith("src/app/api/")) {
          return false;
        }
        return true;
      },
    });
  }

  const nmSrc = path.join(srcBase, "node_modules");
  const nmDest = path.join(destBase, "node_modules");
  if (fs.existsSync(nmSrc)) {
    fs.symlinkSync(
      nmSrc,
      nmDest,
      process.platform === "win32" ? "junction" : "dir"
    );
  }
}

function cleanStageDir() {
  const nmDest = path.join(stageDir, "node_modules");
  try {
    fs.lstatSync(nmDest);
    fs.unlinkSync(nmDest);
  } catch {
    // Junction or symlink not present
  }
  if (fs.existsSync(stageDir)) {
    fs.rmSync(stageDir, { recursive: true, force: true });
  }
}

try {
  cleanStageDir();
  if (fs.existsSync(outDir)) {
    fs.rmSync(outDir, { recursive: true, force: true });
  }

  copyProjectExcludingApi(root, stageDir);

  const nextScript = path.join(root, "node_modules", "next", "dist", "bin", "next");
  const res = spawnSync(process.execPath, [nextScript, "build"], {
    cwd: stageDir,
    stdio: "inherit",
    env: {
      ...process.env,
      NEXT_PUBLIC_STATIC_EXPORT: "true",
      NEXT_PUBLIC_SITE_URL:
        process.env.NEXT_PUBLIC_SITE_URL ||
        "https://srijan-071.github.io/Gheeee",
    },
  });

  if (res.status !== 0) {
    process.exit(res.status ?? 1);
  }

  const stagedOut = path.join(stageDir, "out");
  if (!fs.existsSync(stagedOut)) {
    throw new Error("Expected ./out directory was not produced by Next static export.");
  }

  fs.cpSync(stagedOut, outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, ".nojekyll"), "");
  console.log("Static GitHub Pages export generated cleanly in ./out");
} finally {
  cleanStageDir();
}
