import assert from 'assert/strict'
import test from 'node:test'
import { runOnTerminalAsync } from '../scripts/terminal.js'

test('pullServer needs no terminal to update repositories', async () => {
    const invocation = `unset TERM
timeout() { return 0; }
export -f timeout
bash "$pullServerCommand"`
    const output = await runOnTerminalAsync('bash -c "$pullServerInvocation"', {
        env: {
            ...process.env,
            pullServerCommand: `${import.meta.dirname}/pullServer`,
            pullServerInvocation: invocation,
        },
        throwOnError: true,
    })
    assert.match(output, /Done updating all repositories\.$/)
    assert.doesNotMatch(output, /TERM|tput/)
})
