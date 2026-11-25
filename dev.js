#!/usr/bin/env node
/**
 * ==============================================================================
 * Interview IQ — Unified Cross-Platform Launcher (Windows, macOS, Linux)
 * ==============================================================================
 * Usage:
 *    node dev.js
 *
 * Capabilities:
 *  - 100% Cross-platform: Native Windows (CMD/PowerShell) & macOS/Linux support
 *  - Auto-detects Python executable & virtual environment paths
 *  - Resolves port collisions (Port 8001 for FastAPI, Port 5173 for Vite)
 *  - Sets cross-platform environment variables (PYTHONPATH, UTF-8 encoding)
 *  - Pings backend health endpoint and prints accessible URLs
 *  - Clean process termination on Ctrl+C (Windows taskkill tree & Unix signals)
 * ==============================================================================
 */

import { spawn, execSync, execFileSync } from 'child_process';
import path from 'path';
import fs from 'fs';
import http from 'http';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PROJECT_ROOT = path.resolve(__dirname);
const IS_WIN = process.platform === 'win32';

// ANSI Colors (fallback safely if not supported)
const supportsColor = !process.env.NO_COLOR && (process.stdout.isTTY || IS_WIN);
const colors = {
  reset: supportsColor ? '\x1b[0m' : '',
  bold: supportsColor ? '\x1b[1m' : '',
  dim: supportsColor ? '\x1b[2m' : '',
  cyan: supportsColor ? '\x1b[36m' : '',
  green: supportsColor ? '\x1b[32m' : '',
  yellow: supportsColor ? '\x1b[33m' : '',
  blue: supportsColor ? '\x1b[34m' : '',
  magenta: supportsColor ? '\x1b[35m' : '',
  red: supportsColor ? '\x1b[31m' : '',
  gray: supportsColor ? '\x1b[90m' : ''
};

console.log(`\n${colors.bold}${colors.cyan}====================================================================${colors.reset}`);
console.log(`${colors.bold}${colors.cyan}   INTERVIEW IQ — FULL-STACK MULTI-MODAL PLATFORM (AI/ML)          ${colors.reset}`);
console.log(`${colors.bold}${colors.cyan}====================================================================${colors.reset}`);
console.log(` ${colors.gray}System:${colors.reset}    ${process.platform} (${process.arch}) | Node.js ${process.version}`);
console.log(` ${colors.gray}Directory:${colors.reset} ${PROJECT_ROOT}\n`);

const [nodeMajor, nodeMinor] = process.versions.node.split('.').map(Number);
const supportsVite = (nodeMajor === 20 && nodeMinor >= 19) || (nodeMajor >= 22 && (nodeMajor > 22 || nodeMinor >= 12));
if (!supportsVite) {
  console.error(`${colors.red}[Error] Vite 8 requires Node.js 20.19+ or 22.12+. Please upgrade Node.js and run this launcher again.${colors.reset}`);
  process.exit(1);
}

// -----------------------------------------------------------------------------
// 1. Resolve Port Collisions (Port 8001 & Port 5173)
// -----------------------------------------------------------------------------
function freePort(port) {
  try {
    if (IS_WIN) {
      // Windows netstat command
      const output = execSync(`netstat -ano -p tcp`, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] });
      const lines = output.split('\n');
      const pids = new Set();
      for (const line of lines) {
        if (line.includes(`:${port}`) && line.includes('LISTENING')) {
          const parts = line.trim().split(/\s+/);
          const pid = parts[parts.length - 1];
          if (pid && pid !== '0' && pid !== `${process.pid}`) {
            pids.add(pid);
          }
        }
      }
      for (const pid of pids) {
        try {
          execSync(`taskkill /F /PID ${pid}`, { stdio: 'ignore' });
          console.log(`${colors.yellow}>> [Port Guard] Terminated orphaned process on port ${port} (PID ${pid})${colors.reset}`);
        } catch {}
      }
    } else {
      // Unix lsof command
      const pids = execSync(`lsof -ti :${port} 2>/dev/null || true`, { encoding: 'utf8' }).trim();
      if (pids) {
        for (const pid of pids.split('\n')) {
          const cleanPid = pid.trim();
          if (cleanPid && cleanPid !== `${process.pid}`) {
            try {
              process.kill(parseInt(cleanPid, 10), 'SIGKILL');
              console.log(`${colors.yellow}>> [Port Guard] Freed port ${port} (PID ${cleanPid})${colors.reset}`);
            } catch {}
          }
        }
      }
    }
  } catch {
    // Port freeing is best-effort
  }
}

// -----------------------------------------------------------------------------
// 2. Detect & Configure Python Environment
// -----------------------------------------------------------------------------
function findPython() {
  const backendDir = path.join(PROJECT_ROOT, 'backend');
  const candidates = [];

  if (IS_WIN) {
    for (const envDir of ['.venv', 'venv', '.venv-py312', '.venv-py311', '.venv-py310', '.venv-py39']) {
      candidates.push({
        executable: path.join(backendDir, envDir, 'Scripts', 'python.exe'),
        args: [],
        isVirtualEnv: true
      });
    }

    for (const minor of [12, 11, 10, 9]) {
      candidates.push({ executable: 'py.exe', args: [`-3.${minor}`], isVirtualEnv: false });
    }

    const installRoots = [
      path.join(process.env.LOCALAPPDATA || '', 'Programs', 'Python'),
      process.env.ProgramFiles,
      process.env['ProgramFiles(x86)'],
      'C:\\'
    ].filter(Boolean);
    for (const minor of [12, 11, 10, 9]) {
      const version = `Python3${minor}`;
      for (const root of installRoots) {
        candidates.push({
          executable: path.join(root, version, 'python.exe'),
          args: [],
          isVirtualEnv: false
        });
      }
    }

    candidates.push(
      { executable: 'python.exe', args: [], isVirtualEnv: false },
      { executable: 'python', args: [], isVirtualEnv: false },
      { executable: 'python3', args: [], isVirtualEnv: false }
    );
  } else {
    for (const envDir of ['.venv', 'venv', '.venv-py312', '.venv-py311', '.venv-py310', '.venv-py39']) {
      candidates.push(
        { executable: path.join(backendDir, envDir, 'bin', 'python3'), args: [], isVirtualEnv: true },
        { executable: path.join(backendDir, envDir, 'bin', 'python'), args: [], isVirtualEnv: true }
      );
    }
    candidates.push(
      { executable: 'python3', args: [], isVirtualEnv: false },
      { executable: 'python', args: [], isVirtualEnv: false }
    );
  }

  for (const candidate of candidates) {
    try {
      if (path.isAbsolute(candidate.executable) && !fs.existsSync(candidate.executable)) {
        continue;
      }

      const version = execFileSync(
        candidate.executable,
        [...candidate.args, '-c', 'import sys; print(f"{sys.version_info.major}.{sys.version_info.minor}")'],
        { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }
      ).trim();
      const [major, minor] = version.split('.').map(Number);
      if (major === 3 && minor >= 9 && minor <= 12) {
        return { ...candidate, version };
      }
    } catch {
      continue;
    }
  }

  return null;
}

let python = findPython();
if (!python) {
  console.error(`\n${colors.red}${colors.bold}[Error] No compatible Python runtime was found.${colors.reset}`);
  console.error(`This project's pinned NumPy and SciPy versions require Python 3.9–3.12 (Python 3.12 is recommended).`);
  console.error(`Install Python 3.12 from https://www.python.org/downloads/ and enable the Python Launcher, then run this command again.\n`);
  process.exit(1);
}

if (!python.isVirtualEnv) {
  const backendDir = path.join(PROJECT_ROOT, 'backend');
  const standardEnv = path.join(backendDir, '.venv');
  const versionedEnv = path.join(backendDir, `.venv-py${python.version.replace('.', '')}`);
  const envDir = fs.existsSync(standardEnv) ? versionedEnv : standardEnv;
  const createEnvArgs = [...python.args, '-m', 'venv', envDir];

  console.log(`${colors.yellow}>> Creating isolated Python ${python.version} environment...${colors.reset}`);
  try {
    execFileSync(python.executable, createEnvArgs, { stdio: 'inherit', cwd: PROJECT_ROOT });
  } catch (error) {
    console.error(`${colors.red}[Error] Could not create the backend virtual environment: ${error.message}${colors.reset}`);
    process.exit(1);
  }

  python = {
    executable: path.join(envDir, IS_WIN ? 'Scripts' : 'bin', IS_WIN ? 'python.exe' : 'python'),
    args: [],
    isVirtualEnv: true,
    version: python.version
  };
}

const pythonExecutable = python.executable;
console.log(`${colors.green}>> Python ${python.version} detected:${colors.reset} ${pythonExecutable}`);

// Reconcile the environment with the pinned requirements before starting either server.
function installBackendDependencies(pyExec) {
  try {
    execFileSync(pyExec, ['-m', 'pip', 'install', '--disable-pip-version-check', '-r', path.join(PROJECT_ROOT, 'backend', 'requirements.txt')], {
      stdio: 'inherit',
      cwd: PROJECT_ROOT
    });
    return true;
  } catch (error) {
    console.error(`${colors.red}[Error] Backend dependency installation failed: ${error.message}${colors.reset}`);
    console.error(`${colors.yellow}Check your internet connection and confirm Python 3.9–3.12 is installed. No servers were started.${colors.reset}`);
    return false;
  }
}

if (!installBackendDependencies(pythonExecutable)) {
  process.exit(1);
}

console.log(`${colors.dim}>> Checking network ports...${colors.reset}`);
freePort(8001);
freePort(5173);

// -----------------------------------------------------------------------------
// 3. Child Process Management & Signal Handling
// -----------------------------------------------------------------------------
const runningProcesses = [];

function killProcessTree(proc) {
  if (!proc || !proc.pid) return;
  try {
    if (IS_WIN) {
      execSync(`taskkill /F /T /PID ${proc.pid}`, { stdio: 'ignore' });
    } else {
      process.kill(-proc.pid, 'SIGKILL');
    }
  } catch {
    try {
      proc.kill('SIGKILL');
    } catch {}
  }
}

function handleShutdown() {
  console.log(`\n\n${colors.yellow}>> Shutting down Interview IQ servers gracefully...${colors.reset}`);
  for (const proc of runningProcesses) {
    killProcessTree(proc);
  }
  // Free ports on exit
  freePort(8001);
  freePort(5173);
  console.log(`${colors.green}>> All processes terminated. Goodbye!${colors.reset}\n`);
  process.exit(0);
}

process.on('SIGINT', handleShutdown);
process.on('SIGTERM', handleShutdown);
if (IS_WIN) {
  process.on('SIGBREAK', handleShutdown);
}

// -----------------------------------------------------------------------------
// 4. Launch FastAPI Backend (Port 8001)
// -----------------------------------------------------------------------------
const backendEnv = {
  ...process.env,
  PYTHONPATH: PROJECT_ROOT + (process.env.PYTHONPATH ? path.delimiter + process.env.PYTHONPATH : ''),
  PYTHONUNBUFFERED: '1',
  PYTHONIOENCODING: 'utf-8',
  ENVIRONMENT: 'development'
};

console.log(`${colors.cyan}>> Launching FastAPI Backend on http://127.0.0.1:8001 ...${colors.reset}`);

const backendArgs = [
  '-m', 'uvicorn',
  'backend.app.main:app',
  '--host', '127.0.0.1',
  '--port', '8001',
  '--reload'
];

const backendProc = spawn(pythonExecutable, backendArgs, {
  cwd: PROJECT_ROOT,
  env: backendEnv,
  detached: !IS_WIN,
  stdio: ['pipe', 'pipe', 'pipe']
});

runningProcesses.push(backendProc);

backendProc.stdout.on('data', (data) => {
  const lines = data.toString().trim().split('\n');
  for (const line of lines) {
    if (line.trim()) {
      console.log(`${colors.cyan}[Backend]${colors.reset} ${line}`);
    }
  }
});

backendProc.stderr.on('data', (data) => {
  const lines = data.toString().trim().split('\n');
  for (const line of lines) {
    if (line.trim()) {
      // Uvicorn writes info logs to stderr by default
      const prefix = line.includes('ERROR') || line.includes('Error') ? colors.red : colors.dim;
      console.log(`${prefix}[Backend]${colors.reset} ${line}`);
    }
  }
});

backendProc.on('error', (err) => {
  console.error(`${colors.red}[Backend Error] Failed to spawn FastAPI: ${err.message}${colors.reset}`);
});

// -----------------------------------------------------------------------------
// 5. Launch Vite React Frontend (Port 5173)
// -----------------------------------------------------------------------------
console.log(`${colors.magenta}>> Launching Vite Frontend on http://localhost:5173 ...${colors.reset}`);

const npmCmd = IS_WIN ? 'npm.cmd' : 'npm';
const frontendProc = spawn(npmCmd, ['run', 'dev'], {
  cwd: PROJECT_ROOT,
  shell: true,
  detached: !IS_WIN,
  stdio: ['pipe', 'pipe', 'pipe'],
  env: {
    ...process.env,
    VITE_API_URL: 'http://127.0.0.1:8001/api/v1'
  }
});

runningProcesses.push(frontendProc);

frontendProc.stdout.on('data', (data) => {
  const lines = data.toString().trim().split('\n');
  for (const line of lines) {
    if (line.trim()) {
      console.log(`${colors.magenta}[Frontend]${colors.reset} ${line}`);
    }
  }
});

frontendProc.stderr.on('data', (data) => {
  const lines = data.toString().trim().split('\n');
  for (const line of lines) {
    if (line.trim()) {
      console.log(`${colors.yellow}[Frontend]${colors.reset} ${line}`);
    }
  }
});

frontendProc.on('error', (err) => {
  console.error(`${colors.red}[Frontend Error] Failed to spawn Vite: ${err.message}${colors.reset}`);
});

// -----------------------------------------------------------------------------
// 6. Health Monitor & Ready Banner
// -----------------------------------------------------------------------------
let healthChecked = false;

function checkBackendHealth(attempts = 0) {
  if (healthChecked || attempts > 30) return;

  const req = http.get('http://127.0.0.1:8001/health', (res) => {
    if (res.statusCode === 200 && !healthChecked) {
      healthChecked = true;
      console.log(`\n${colors.bold}${colors.green}====================================================================${colors.reset}`);
      console.log(`${colors.bold}${colors.green}   INTERVIEW IQ PLATFORM IS READY FOR DEMONSTRATION & USE!         ${colors.reset}`);
      console.log(`${colors.bold}${colors.green}====================================================================${colors.reset}`);
      console.log(`   ${colors.bold}Frontend Web App:${colors.reset}     ${colors.cyan}http://localhost:5173/${colors.reset}`);
      console.log(`   ${colors.bold}FastAPI Backend:${colors.reset}      ${colors.cyan}http://127.0.0.1:8001/${colors.reset}`);
      console.log(`   ${colors.bold}Interactive API Docs:${colors.reset} ${colors.cyan}http://127.0.0.1:8001/docs${colors.reset}`);
      console.log(`   ${colors.bold}Health Status API:${colors.reset}    ${colors.cyan}http://127.0.0.1:8001/health${colors.reset}`);
      console.log(`${colors.dim}--------------------------------------------------------------------${colors.reset}`);
      console.log(`   ${colors.yellow}Tip:${colors.reset} Press ${colors.bold}Ctrl+C${colors.reset} at any time to cleanly stop all servers.`);
      console.log(`${colors.bold}${colors.green}====================================================================${colors.reset}\n`);
    }
  });

  req.on('error', () => {
    // Retry every 600ms until backend starts up
    setTimeout(() => checkBackendHealth(attempts + 1), 600);
  });
}

// Start checking after 1 second
setTimeout(() => checkBackendHealth(0), 1000);
