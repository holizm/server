import assert from 'assert/strict'
import test from 'node:test'
import getMachineRows from './getMachineRows.js'

test('checks older and newer memory and includes desktop checks only for workstations', () => {
    const getRows = (memory, isDevelopment) => getMachineRows(command => {
        if (command.endsWith('dmidecode -t memory')) return `Type: ${memory}`
        if (command === 'cat /sys/class/dmi/id/bios_date') return '01/01/2025'
        return ''
    }, isDevelopment)
    const workstation = getRows('DDR3', true)
    const server = getRows('DDR5', false)
    assert.deepEqual(workstation.find(([name]) => name === 'RAM type'), ['RAM type', 'DDR3', 'DDR4 or newer', false])
    assert.deepEqual(server.find(([name]) => name === 'RAM type'), ['RAM type', 'DDR5', 'DDR4 or newer', true])
    assert.deepEqual(workstation.find(([name]) => name === 'BIOS date'), ['BIOS date', '01/01/2025'])
    assert.ok(workstation.some(([name]) => name === 'Windowing system'))
    assert.ok(!server.some(([name]) => name === 'Windowing system' || name === 'BIOS date'))
})
