import { expect, mock, test } from 'claude-code/testing'

const props = (maxColumns: number, isWorking: boolean, floatRows = 10) => ({
  maxColumns, isWorking, floatRows, floatColumns: 40, view: { isScrolledBack: false },
})
const at = { plugin: 'sapkali-cocuk', component: 'BesidePrompt' } as const

test('yer yoksa cizilmez', async $ => {
  const ui = await $.ui.mount({ ...at, surface: 'desktop', props: props(8, false, 3) })
  expect(await ui.find({ type: 'Text' })).toBeUndefined()
  await ui.unmount()
})

test('esner, comelir, konusur; kafasi ve yuzu bozulmaz', async ($, on) => {
  on('session.start', (_, e) => ({ cwd: e.cwd }))
  const clock = mock.clock(on)
  await $.session.start({ cwd: 'C:/x', surface: 'desktop', isInteractive: true })
  for (const surface of ['terminal', 'desktop'] as const) {
    for (const [maxColumns, isWorking] of [[20, false], [0, true]] as const) {
      const phrases = new Set<string>()
      const bodies = new Set<string>()
      const ui = await $.ui.mount({ ...at, surface, props: props(maxColumns, isWorking) })
      for (let s = 0; s < 160; s++) {
        await clock.advance(1000)
        const texts = (await ui.findAll({ type: 'Text' })).map(t => t.text)
        const hat = texts.findIndex(t => t.includes('/^\\'))
        texts.filter(t => /[!?]$/.test(t)).forEach(t => phrases.add(t))
        const child = texts.slice(hat).filter(t => !/[!?]$/.test(t))
        expect(child.every(t => t.length <= 12)).toBe(true)
        expect(/^  \( (ò   ó|-   -) \)$/.test(child[3]!)).toBe(true)
        expect(child[4]).toBe('   \\_ - _/')
        bodies.add(child.slice(5).join('\n'))
      }
      expect(phrases.size).toBe(8)
      expect(bodies.size).toBe(8)
      await ui.unmount()
    }
  }
})
