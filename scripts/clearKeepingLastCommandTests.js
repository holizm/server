import assert from 'assert/strict'
import test from 'node:test'
import { runOnTerminal } from './terminal.js'

test('the Node adapter clears only a terminal and displays the command without its arguments', () => {
    const script = `node --input-type=module -e "import clear from './clearKeepingLastCommand.js'; clear()" ./example 'private argument'`
    const command = `cd '${import.meta.dirname}' && ${script}`
    assert.equal(runOnTerminal(command), '')
    const escaped = command.replaceAll(`'`, `'\\''`)
    const output = runOnTerminal(`TERM=xterm script -qec '${escaped}' /dev/null`)
    assert.equal(output, '\u001b[H\u001b[2J\u001b[3J$ example')
})
