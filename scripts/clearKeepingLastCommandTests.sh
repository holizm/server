set -euo pipefail

export clearCommandScript="${BASH_SOURCE[0]%/*}/clearKeepingLastCommand.sh"
. "$clearCommandScript"

output=$(clearKeepingLastCommand check folder)
[[ -z $output ]]

output=$(TERM=xterm script --quiet --return --command '
    . "$clearCommandScript"
    clearKeepingLastCommand check "two words" "\$value"
    echo result
' /dev/null)
[[ $output == $'\e[H\e[2J\e[3J''$ check two\ words \$value'$'\r\nresult\r' ]]

output=$(TERM=dumb script --quiet --return --command '
    . "$clearCommandScript"
    clearKeepingLastCommand check folder
' /dev/null)
[[ -z $output ]]
