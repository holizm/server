import assert from 'assert/strict'
import test from 'node:test'
import { stripVTControlCharacters } from 'util'
import formatMachineTable from './formatMachineTable.js'

test('colors entire pass and fail rows while preserving column alignment', () => {
    const table = formatMachineTable([
        ['CPU cores', '8', '≥ 4', true],
        ['RAM', '4.0 GiB', '≥ 8 GiB', false],
        ['Machine', 'Unknown'],
    ])
    const [coloredHeader, , coloredCpu, coloredRam, coloredMachine] = table.split('\n')
    assert.match(coloredCpu, /^\x1b\[32mCPU cores\s+8\s+≥ 4\s+✓\x1b\[0m$/)
    assert.match(coloredRam, /^\x1b\[31mRAM\s+4\.0 GiB\s+≥ 8 GiB\s+×\x1b\[0m$/)
    assert.equal(stripVTControlCharacters(coloredHeader), coloredHeader)
    assert.equal(stripVTControlCharacters(coloredMachine), coloredMachine)
    const [header, , cpu, ram, machine] = stripVTControlCharacters(table).split('\n')
    assert.equal(cpu.indexOf('✓'), header.indexOf('Status'))
    assert.equal(ram.indexOf('×'), header.indexOf('Status'))
    assert.equal(machine.lastIndexOf('—'), header.indexOf('Status'))
})
