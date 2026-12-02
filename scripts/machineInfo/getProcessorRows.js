const releaseYears = [
    '~2008–2010', '~2011–2012', '~2012–2013', '~2013–2014',
    '~2015', '~2015–2016', '~2016–2017', '~2017–2018',
    '~2018–2019', '~2019–2020', '~2020–2021', '~2021–2022',
]

export default run => {
    const cores = Number(run('nproc'))
    const cpu = run('LC_ALL=C lscpu')
    const fields = cpu.split('\n')
    const getCpuField = label => fields.find(line => line.startsWith(`${label}:`))?.split(':').slice(1).join(':').trim()
    const clock = getCpuField('CPU MHz') || run(`awk -F: '/^cpu MHz/ { print $2; exit }' /proc/cpuinfo`)
    const model = getCpuField('Model name')

    // Extract generation from model number
    const modelNumber = model?.match(/i[3579]-(\d{3,5})[A-Z]*/i)?.[1]
    const generation = Math.floor(Number(modelNumber) / 1000)
    const releaseYear = releaseYears[generation - 1]
    const suffix = ['st', 'nd', 'rd'][generation - 1] || 'th'
    const rows = [
        ['CPU cores', cores > 0 ? String(cores) : 'Unknown', '≥ 4', cores > 0 ? cores >= 4 : undefined],
        ['Clock speed', Number(clock) > 0 ? `${(Number(clock) / 1000).toFixed(2)} GHz` : 'Unknown'],
        ['CPU vendor', getCpuField('Vendor ID') || 'Unknown'],
        ['CPU model', model || 'Unknown'],
        ['Likely generation', releaseYear ? `${generation}${suffix}` : 'Unknown'],
        ['Estimated release year', releaseYear || 'Unknown'],
    ]
    return rows
}
