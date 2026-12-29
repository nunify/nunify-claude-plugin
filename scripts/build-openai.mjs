// Assembles the ChatGPT and Codex package from openai/ and the Claude plugin's skills.
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const plugin = join(root, "plugins", "nunify");
const out = join(root, "dist", "nunify");
const zip = join(root, "dist", "nunify-openai-plugin.zip");

rmSync(join(root, "dist"), { recursive: true, force: true });
mkdirSync(join(out, "assets"), { recursive: true });

cpSync(join(root, "openai", "plugin.json"), join(out, "plugin.json"));
cpSync(join(root, "openai", "mcp.json"), join(out, "mcp.json"));
cpSync(join(plugin, "skills"), join(out, "skills"), { recursive: true });
cpSync(join(root, "LICENSE"), join(out, "LICENSE"));
for (const name of ["icon.png", "logo.png"]) {
  cpSync(join(plugin, ".claude-plugin", "icon.png"), join(out, "assets", name));
}

// The directory takes no agents, so the auditor's checks go into the skill's folder.
const agent = readFileSync(join(plugin, "agents", "prelaunch-auditor.md"), "utf8");
const checks = agent.replace(/^---\n[\s\S]*?\n---\n/, "").replace(/ If you find you have no Nunify tools, say exactly that and stop\./, "");
writeFileSync(join(out, "skills", "prelaunch-check", "checks.md"), checks.trimStart());

const skillPath = join(out, "skills", "prelaunch-check", "SKILL.md");
const skill = readFileSync(skillPath, "utf8");
const handOff = /## 2\. Run the audit\n[\s\S]*?(?=## 3\.)/;
if (!handOff.test(skill)) throw new Error("prelaunch-check no longer has the section this build rewrites");
writeFileSync(
  skillPath,
  skill.replace(
    handOff,
    "## 2. Run the audit\n\nRead `checks.md` in this skill's folder and work through every check in it, using the `read_*` tools and `list_flows` only.\n\n",
  ),
);

const version = JSON.parse(readFileSync(join(out, "plugin.json"), "utf8")).version;
const claudeVersion = JSON.parse(readFileSync(join(plugin, ".claude-plugin", "plugin.json"), "utf8")).version;
if (version !== claudeVersion) throw new Error(`openai/plugin.json is ${version} but the Claude plugin is ${claudeVersion}`);

execFileSync("zip", ["-qrX", zip, "."], { cwd: out });
console.log(`${zip} (version ${version})`);
