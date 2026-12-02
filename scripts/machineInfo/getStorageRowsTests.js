import assert from 'assert/strict'
import test from 'node:test'
import getStorageRows from './getStorageRows.js'

test('reports HDD-only machines as below target and passes mixed machines with an SSD', () => {
    const hdd = JSON.parse('{"model":"Hard drive","name":"sda","rota":true,"size":"1T","type":"disk"}')
    const ssd = JSON.parse('{"model":"Solid state drive","name":"nvme0n1","rota":false,"size":"512G","type":"disk"}')
    const getRows = blockdevices => getStorageRows(() => JSON.stringify({ blockdevices }))
    assert.deepEqual(getRows([hdd])[0], ['Storage', 'HDD only', 'At least one SSD', false])
    assert.deepEqual(getRows([hdd, ssd])[0], ['Storage', 'SSD detected', 'At least one SSD', true])
    assert.equal(getRows([hdd, ssd]).length, 3)
    assert.deepEqual(getRows([])[0], ['Storage', 'Unknown', 'At least one SSD', undefined])
})
