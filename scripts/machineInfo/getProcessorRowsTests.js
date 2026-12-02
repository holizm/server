import assert from 'assert/strict'
import test from 'node:test'
import getProcessorRows from './getProcessorRows.js'

test('checks CPU core count and preserves processor details without a localized lscpu report', () => {
    const commands = {
        'LC_ALL=C lscpu': 'Vendor ID: GenuineIntel\nModel name: Intel Core i7-10700\nCPU MHz: 2800',
        nproc: '2',
    }
    const rows = getProcessorRows(command => commands[command])
    assert.deepEqual(rows[0], ['CPU cores', '2', '≥ 4', false])
    assert.deepEqual(rows[1], ['Clock speed', '2.80 GHz'])
    assert.deepEqual(rows[4], ['Likely generation', '10th'])
    commands.nproc = '4'
    assert.equal(getProcessorRows(command => commands[command])[0][3], true)
})
