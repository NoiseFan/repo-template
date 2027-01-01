import { execFileSync } from 'node:child_process'
import { version } from '../package.json'

const tag = version.split('-')[1]?.split('.')[0] ?? 'latest'
execFileSync('pnpm', ['pack', '--out', 'package.tgz'], { stdio: 'inherit' })
execFileSync('npm', ['publish', 'package.tgz', '--tag', tag], { stdio: 'inherit' })
