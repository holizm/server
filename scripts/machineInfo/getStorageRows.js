export default run => {
    const output = run('lsblk --json --nodeps --output NAME,TYPE,SIZE,ROTA,MODEL')
    let disks = []
    try {
        if (output) disks = JSON.parse(output).blockdevices.filter(device => device.type === 'disk')
    }
    catch (e) {
        if (!(e instanceof SyntaxError)) throw e
    }
    const drives = disks.map(disk => {
        const model = disk.model?.trim() || 'Unknown model'
        const rota = disk.rota // ROTA=1 means spinning disk, 0 = SSD
        const isSsd = rota === false || rota === 0 || rota === '0' || /SSD|NVMe/i.test(model)
        const isHdd = !isSsd && (rota === true || rota === 1 || rota === '1')
        const storageType = isSsd ? 'SSD' : isHdd ? 'HDD' : 'Unknown type'
        const drive = {
            isHdd,
            isSsd,
            name: `Drive ${disk.name}`,
            value: `${disk.size || 'Unknown size'} · ${storageType} · ${model}`,
        }
        return drive
    })
    const hasSsd = drives.some(drive => drive.isSsd)
    const allHdd = drives.length > 0 && drives.every(drive => drive.isHdd)
    const rows = [
        ['Storage', hasSsd ? 'SSD detected' : allHdd ? 'HDD only' : 'Unknown', 'At least one SSD', hasSsd ? true : allHdd ? false : undefined],
        ...drives.map(drive => [drive.name, drive.value]),
    ]
    return rows
}
