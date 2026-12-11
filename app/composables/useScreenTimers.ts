/* Count from `from` to `to` while the screen is active. */
export function useCount(active: () => boolean, from: number, to: number, delay = 300, step = 140) {
  const n = ref(to)
  onActive(active, (later) => {
    n.value = from
    for (let v = from + 1; v <= to; v++) later(() => (n.value = v), delay + (v - from) * step)
  })
  return n
}

/* Becomes true `ms` after the screen turns active. */
export function useAfter(active: () => boolean, ms: number) {
  const done = ref(false)
  onActive(active, (later) => {
    done.value = false
    later(() => (done.value = true), ms)
  })
  return done
}

type Later = (fn: () => void, ms: number) => void

function onActive(active: () => boolean, run: (later: Later) => void) {
  let timers: ReturnType<typeof setTimeout>[] = []
  const clear = () => {
    timers.forEach(clearTimeout)
    timers = []
  }
  const start = () => {
    clear()
    if (active()) run((fn, ms) => timers.push(setTimeout(fn, ms)))
  }
  onMounted(start)
  watch(active, start)
  onBeforeUnmount(clear)
}
