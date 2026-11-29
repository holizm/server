import assert from 'assert/strict'
import test from 'node:test'
import { runOnTerminalAsync } from '../scripts/terminal.js'

test('clearCache prints help without terminal diagnostics', async () => {
    const output = await runOnTerminalAsync('env -u TERM bash "$clearCacheCommand" --help', {
        env: {
            ...process.env,
            clearCacheCommand: `${import.meta.dirname}/clearCache`,
        },
        throwOnError: true,
    })
    assert.match(output, /^Usage: clearCache[^\n]+$/)
})
