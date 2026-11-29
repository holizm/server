import assert from 'assert/strict'
import {
    mkdtemp,
    rm,
} from 'fs/promises'
import test from 'node:test'
import { runOnTerminalAsync } from '../scripts/terminal.js'

test('installPackages skips a directory without a package without terminal output', async t => {
    const cwd = await mkdtemp('/tmp/installPackages')
    t.after(() => rm(cwd, { recursive: true }))
    const output = await runOnTerminalAsync('env -u TERM bash "$installPackagesCommand"', {
        cwd,
        env: {
            ...process.env,
            installPackagesCommand: `${import.meta.dirname}/installPackages`,
        },
        throwOnError: true,
    })
    assert.equal(output, '')
})
