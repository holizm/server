import assert from 'assert/strict'
import test from 'node:test'
import { stripVTControlCharacters } from 'util'
import formatMachineTable from './formatMachineTable.js'

test('aligns the status column and uses green checks and red multiplication signs', () => {
    const table = formatMachineTable([
        ['CPU cores', '8', '≥ 4', true],
        ['RAM', '4.0 GiB', '≥ 8 GiB', false],
        ['Machine', 'Unknown'],
    ])
    assert.match(table, /\x1b\[32m✓\x1b\[0m/)
    assert.match(table, /\x1b\[31m×\x1b\[0m/)
    const [header, , cpu, ram, machine] = stripVTControlCharacters(table).split('\n')
    assert.equal(cpu.indexOf('✓'), header.indexOf('Status'))
    assert.equal(ram.indexOf('×'), header.indexOf('Status'))
    assert.equal(machine.lastIndexOf('—'), header.indexOf('Status'))
})
