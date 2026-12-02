import { stripVTControlCharacters } from 'util'

export default checks => {
    const rows = [
        ['Hardware', 'Detected', 'Expected', 'Status'],
        ...checks.map(([name, value, expected, passed]) => [
            name,
            value,
            expected || '—',
            passed === true ? '\x1b[32m✓\x1b[0m' : passed === false ? '\x1b[31m×\x1b[0m' : '—',
        ]),
    ]
    const widths = rows[0].map((_, column) => Math.max(...rows.map(row => stripVTControlCharacters(row[column]).length)))
    const format = row => row.map((value, column) => value + ' '.repeat(widths[column] - stripVTControlCharacters(value).length)).join('  ').trimEnd()
    const table = [format(rows[0]), format(widths.map(width => '─'.repeat(width))), ...rows.slice(1).map(format)].join('\n')
    return table
}
