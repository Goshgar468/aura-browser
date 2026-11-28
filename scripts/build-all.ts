import { execFileSync } from 'node:child_process';
execFileSync('npm', ['run', 'build:chromium'], { stdio: 'inherit' });
execFileSync('npm', ['run', 'build:firefox'], { stdio: 'inherit' });
