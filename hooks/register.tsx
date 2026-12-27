import type { Register } from 'claude-code'

const HAT = [
  '     /^\\',
  '   /     \\',
  ' /_________\\',
]
const CHIN = '   \\_ - _/'
const OPEN = ['  ( ò   ó )', CHIN]
const SHUT = ['  ( -   - )', CHIN]
// Hareket yalnız gövde ve bacaktadır; kafa ve yüz satırları hiçbir pozda değişmez.
const BODIES = {
  stand: ['   /|   |\\', '    d   b'],
  armLeft: ['o---|   |\\', '    d   b'],
  armRight: ['   /|   |--o', '    d   b'],
  armsWide: [' o--|   |--o', '    d   b'],
  legLeft: ['   /|   |\\', ' __/    b'],
  legRight: ['   /|   |\\', '    d    \\__'],
  legsWide: ['   /|   |\\', '  _/     \\_'],
  squat: ['  _/|___|\\_'],
}
const PHRASES = [
  'Trời ơi!',
  'Nhìn gì?',
  'Bực cả mình!',
  'Lượn đi!',
  'Vãi chưởng!',
  'Điên à?',
  'Toang rồi!',
  'Ối giồi ôi!',
]
// En uzun satır 12 harf: kalan 1 harflik pay, geniş çizilen harfte satırı kırdırmaz.
const WIDTH = 13
const HEIGHT = 7
const BUBBLE_HEIGHT = 3
const CYCLE = 40

type Move = keyof typeof BODIES
// Turun kaçıncı saniyesinde hangi hareket başlar.
const MOVES: readonly (readonly [number, Move])[] = [
  [0, 'stand'],
  [6, 'armLeft'],
  [8, 'armRight'],
  [10, 'armsWide'],
  [12, 'stand'],
  [16, 'legLeft'],
  [18, 'legRight'],
  [20, 'legsWide'],
  [22, 'stand'],
  [26, 'squat'],
  [34, 'stand'],
]

const sceneAt = (second: number) => {
  const at = second % CYCLE
  const turn = Math.floor(second / CYCLE) * 2
  const move = MOVES.filter(([start]) => start <= at).at(-1)![1]
  const isTalking = (at >= 6 && at < 12) || move === 'squat'
  return {
    face: at === 3 || at === 14 || at === 37 ? SHUT : OPEN,
    body: BODIES[move],
    phrase: isTalking ? PHRASES[(turn + (move === 'squat' ? 1 : 0)) % PHRASES.length] : undefined,
  }
}

export const register: Register = on => {
  let second = 0

  on('session.start', ($, e, next) => {
    $.clock.every(1000, () => {
      second += 1
      $.ui.invalidate('ui.render')
    })
    return next(e)
  })

  on('ui.render', { component: 'BesidePrompt' }, ($, e, next) => {
    const { maxColumns, floatColumns, floatRows } = e.props
    const fits = maxColumns >= WIDTH
    if (!fits && (floatColumns < WIDTH || floatRows < HEIGHT)) return next(e)
    const { Box, Text } = $.ui.resolve(e)
    const { face, body, phrase } = sceneAt(second)

    const child = (
      <Box mono flexDirection="column" width={WIDTH} height={HEIGHT} justifyContent="flex-end">
        {HAT.map(line => <Text color="#c8963e" wrap="truncate-end">{line}</Text>)}
        {face.map(line => <Text wrap="truncate-end">{line}</Text>)}
        {body.map(line => <Text color="#d9534f" wrap="truncate-end">{line}</Text>)}
      </Box>
    )
    const bubble = phrase && floatRows >= HEIGHT + BUBBLE_HEIGHT && (
      <Box borderStyle="round" paddingX={1}><Text wrap="truncate-end">{phrase}</Text></Box>
    )
    if (fits) {
      return (
        <Box width={WIDTH}>
          {child}
          {bubble && <Box position="absolute" anchor="above" right={0}>{bubble}</Box>}
        </Box>
      )
    }

    // Yanda yer yoksa mesaj kutusunun sağ üstünde durur.
    return (
      <Box width={0}>
        <Box position="absolute" anchor="above" right={0} flexDirection="column" alignItems="flex-end">
          {bubble}
          {child}
        </Box>
      </Box>
    )
  })
}
