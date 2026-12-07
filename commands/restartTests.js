import assert from 'assert/strict'
import {
    mock,
    test,
} from 'node:test'

const calls = []
mock.module('../scripts/os.js', { namedExports: {
    getDirs: () => [],
    isFile: () => true,
    isSite: params => params.process === 'site',
} })
mock.module('../scripts/extract.js', { defaultExport: ({ process }) => {
    const params = {
        fullProcessName: process,
        level: 'process',
        process,
    }
    return params
} })
mock.module('../scripts/terminal.js', { namedExports: {
    clearKeepingLastCommand: () => {},
    runOnTerminal: command => {
        calls.push(command)
        if (command.startsWith('pm2 pid ')) return '123'
    },
} })

const { restart } = await import('./restart')

test('applies proxy headers to running sites and saves the PM2 configuration', () => {
    restart({ process: 'site' })
    assert.deepEqual(calls.splice(0), [
        'pm2 pid site',
        'PROTOCOL_HEADER=x-forwarded-proto HOST_HEADER=x-forwarded-host pm2 restart site --update-env',
        'pm2 save',
    ])
})

test('restarts APIs with their existing environment', () => {
    restart({ process: 'api' })
    assert.deepEqual(calls.splice(0), [
        'pm2 pid api',
        'pm2 restart api --update-env',
    ])
})
