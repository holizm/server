import { stripVTControlCharacters } from 'util'

export default checks => {
    const rows = [
        ['Hardware', 'Detected', 'Expected', 'Status'],
        ...checks.map(([name, value, expected, passed]) => [
            name,
            value,
            expected || '—',
            passed === true ? '✓' : passed === false ? '×' : '—',
        ]),
    ]
    const widths = rows[0].map((_, column) => Math.max(...rows.map(row => stripVTControlCharacters(row[column]).length)))
    const format = row => row.map((value, column) => value + ' '.repeat(widths[column] - stripVTControlCharacters(value).length)).join('  ').trimEnd()
    const formattedChecks = rows.slice(1).map((row, index) => {
        const passed = checks[index][3]
        const line = format(row)
        if (passed === true) return `\x1b[32m${line}\x1b[0m`
        if (passed === false) return `\x1b[31m${line}\x1b[0m`
        return line
    })
    const table = [format(rows[0]), format(widths.map(width => '─'.repeat(width))), ...formattedChecks].join('\n')
    return table
}
