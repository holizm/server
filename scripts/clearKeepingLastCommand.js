import { execFileSync } from 'child_process'
import { basename } from 'path'

export default () => {
    if (!process.stdout.isTTY || !process.argv[1]) return
    const helper = `${import.meta.dirname}/clearKeepingLastCommand.sh`
    execFileSync('bash', [
        '-c',
        '. "$1"; clearKeepingLastCommand "$2"',
        'clearKeepingLastCommand',
        helper,
        basename(process.argv[1]),
    ], { stdio: 'inherit' })
}
