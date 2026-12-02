import assert from 'assert/strict'
import test from 'node:test'
import { runOnTerminalAsync } from '../scripts/terminal.js'

test('the server machine command outputs a hardware table', async () => {
    const script = new URL('./machine', import.meta.url).pathname
    const output = await runOnTerminalAsync(`'${script}'`, { throwOnError: true })
    assert.match(output, /^Hardware\s+Detected\s+Expected\s+Status/m)
    assert.match(output, /^CPU cores\b/m)
    assert.match(output, /^RAM\b/m)
    assert.doesNotMatch(output, /BIOS date|Windowing system/)
})
