set -euo pipefail

export clearCommandScript="${BASH_SOURCE[0]%/*}/clearKeepingLastCommand.sh"
. "$clearCommandScript"

output=$(clearKeepingLastCommand check folder)
[[ -z $output ]]

output=$(TERM=xterm script --quiet --return --command '
    . "$clearCommandScript"
    clearKeepingLastCommand check "two words" "\$value"
' /dev/null)
[[ $output == "$(TERM=xterm clear -x)"'$ check two\ words \$value'$'\r' ]]

output=$(TERM=dumb script --quiet --return --command '
    . "$clearCommandScript"
    clearKeepingLastCommand check folder
' /dev/null)
[[ -z $output ]]
