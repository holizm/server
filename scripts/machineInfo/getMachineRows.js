import { totalmem } from 'os'
import getProcessorRows from './getProcessorRows.js'
import getStorageRows from './getStorageRows.js'

export default (run, isDevelopment) => {
    const dmi = command => run(`${isDevelopment ? 'sudo -n ' : ''}dmidecode ${command}`)
    const getSystemField = (field, key) => run(`cat /sys/class/dmi/id/${field}`) || dmi(`-s ${key}`)
    const system = [
        getSystemField('sys_vendor', 'system-manufacturer'),
        getSystemField('product_name', 'system-product-name'),
        getSystemField('product_version', 'system-version'),
    ].filter(Boolean).join(' ')
    const memory = totalmem() / 1024 ** 3
    const memoryType = dmi('-t memory').match(/^\s*Type:\s*((?:LP)?DDR\d*\S*|SDRAM)\s*$/m)?.[1]
    const memoryGeneration = memoryType && Number(memoryType.match(/DDR(\d+)/)?.[1] || 1)
    const rows = [['Machine', system || 'Unknown']]
    if (isDevelopment) rows.push(['BIOS date', getSystemField('bios_date', 'bios-release-date') || 'Unknown'])
    rows.push(
        ...getProcessorRows(run),
        ['RAM', `${memory.toFixed(1)} GiB`, '≥ 8 GiB', memory >= 8],
        ['RAM type', memoryType || 'Unknown', 'DDR4 or newer', memoryGeneration ? memoryGeneration >= 4 : undefined],
        ...getStorageRows(run),
    )
    if (isDevelopment) {
        const session = process.env.XDG_SESSION_TYPE
        rows.push(['Windowing system', session || 'Unknown', 'x11', session ? session === 'x11' : undefined])
    }
    return rows
}
