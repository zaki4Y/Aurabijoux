/**
 * Run TestSprite CLI (execute step only).
 * Loads .env from project root; set API_KEY= or TESTSPRITE_API_KEY= in .env.
 *
 * Important: The CLI only runs the *execute* step. The *generate* step (which
 * fills config with execution arguments) runs only when you use TestSprite
 * from Cursor: ask "Can you test this project with TestSprite?" in Cursor
 * chat (with TestSprite MCP configured). Do that first, then you can re-run
 * from terminal with this script or: npx @testsprite/testsprite-mcp reRunTests
 */
import { spawn } from 'child_process';
import { existsSync, readFileSync } from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, '..');
const envPath = path.join(projectRoot, '.env');
const fileEnv = existsSync(envPath) ? dotenv.parse(readFileSync(envPath)) : {};
const apiKey = fileEnv.API_KEY || fileEnv.TESTSPRITE_API_KEY || process.env.TESTSPRITE_API_KEY;

if (!apiKey) {
  console.error('Set a TestSprite API key before running this optional integration.');
  process.exit(1);
}

// Do not pass Stripe/admin credentials or the rest of the developer environment to the CLI.
const childEnv = {};
for (const name of [
  'PATH', 'Path', 'SystemRoot', 'SYSTEMROOT', 'WINDIR', 'ComSpec', 'COMSPEC',
  'TEMP', 'TMP', 'HOME', 'USERPROFILE', 'APPDATA', 'LOCALAPPDATA', 'HOMEDRIVE', 'HOMEPATH',
]) {
  if (process.env[name]) childEnv[name] = process.env[name];
}
childEnv.API_KEY = apiKey;

const cli = spawn(
  process.platform === 'win32' ? 'npx.cmd' : 'npx',
  ['--yes', '@testsprite/testsprite-mcp@0.0.48', 'generateCodeAndExecute'],
  { cwd: projectRoot, shell: process.platform === 'win32', stdio: ['ignore', 'inherit', 'pipe'], env: childEnv }
);

let stderr = '';
cli.stderr.on('data', (d) => {
  stderr += d;
  process.stderr.write(d);
});

cli.on('close', (code) => {
  if (code !== 0 && stderr.includes('Execution arguments are not found in config')) {
    console.error('\n---\n');
    console.error('The TestSprite CLI only runs the execute step. The generate step (which');
    console.error('fills config with execution arguments) runs from Cursor with TestSprite MCP.');
    console.error('\nTo run the full test flow:');
    console.error('  1. In Cursor: Settings → Features → MCP → add TestSprite (see .cursor/mcp-testsprite.example.json)');
    console.error('  2. In Cursor chat ask: "Can you test this project with TestSprite?"');
    console.error('  3. Complete the config in the browser; the MCP will generate and run tests.');
    console.error('\nAfter the first run from Cursor, you can re-run from terminal with:');
    console.error('  npx @testsprite/testsprite-mcp reRunTests');
    console.error('---\n');
  }
  process.exit(code ?? 0);
});
