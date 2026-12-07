clearKeepingLastCommand() {
    if [[ ! -t 1 || -z ${TERM:-} || $TERM == dumb ]]; then
        return 0
    fi

    command clear -x 2>/dev/null || return 0
    printf '$'
    printf ' %q' "$@"
    printf '\n'
}
