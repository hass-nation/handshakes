import { cp, mkdir } from "node:fs/promises";
import * as esbuild from "esbuild";

const options: esbuild.BuildOptions = {
  entryPoints: ["web/main.ts", "web/history.ts", "web/butterfly.ts", "web/fix.ts", "web/cases.ts", "web/chat.ts"],
  outdir: "dist",
  bundle: true,
  format: "esm",
  target: "es2023",
  minify: true,
  sourcemap: true,
};

await mkdir("dist", { recursive: true });
for (const f of ["index.html", "history.html", "butterfly.html", "fix.html", "cases.html", "chat.html", "style.css"]) await cp(`web/${f}`, `dist/${f}`);
await cp("data/people.json", "dist/people.json");

if (process.argv.includes("--serve")) {
  const ctx = await esbuild.context(options);
  const { port } = await ctx.serve({ servedir: "dist", host: "127.0.0.1", port: 4174 });
  console.log(`http://localhost:${port}`);
} else {
  await esbuild.build(options);
}
