import assert from 'assert/strict'
import test from 'node:test'
import { stripVTControlCharacters } from 'util'
import { runOnTerminalAsync } from '../scripts/terminal.js'

test('the server machine command clears the terminal before printing the hardware table', async () => {
    const script = new URL('./machine', import.meta.url).pathname
    const output = await runOnTerminalAsync(`'${script}'`, { throwOnError: true })
    assert.ok(output.startsWith('\x1bcHardware'))
    const table = stripVTControlCharacters(output)
    assert.match(table, /^Hardware\s+Detected\s+Expected\s+Status/m)
    assert.match(table, /^CPU cores\b/m)
    assert.match(table, /^RAM\b/m)
    assert.doesNotMatch(table, /BIOS date|Windowing system/)
})
