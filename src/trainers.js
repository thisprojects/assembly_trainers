import { lazy } from 'react'

// One entry per trainer. `id` is the URL hash (#/z80); each app loads on demand.
// The apps live in the sibling folders (../z80_trainer, ../gameboy_trainer, ../6502_trainer).
export const TRAINERS = [
  {
    id: 'z80',
    title: 'Z80 Trainer',
    chip: 'Zilog Z80',
    blurb: 'Learn Z80 assembly (ZX Spectrum, MSX, Game Gear era) with lessons, challenges and a sandbox.',
    accent: 'emerald',
    Component: lazy(() => import('../z80_trainer/src/App.jsx')),
  },
  {
    id: 'gameboy',
    title: 'Game Boy Trainer',
    chip: 'Sharp SM83',
    blurb: 'Learn Game Boy assembly in RGBDS syntax, with a built-in emulator, screen and ROM export.',
    accent: 'lime',
    Component: lazy(() => import('../gameboy_trainer/src/App.jsx')),
  },
  {
    id: '6502',
    title: '6502 Trainer',
    chip: 'MOS 6502',
    blurb: 'Learn 6502 assembly (Commodore 64 style) with lessons, challenges and a sandbox, on a built-in emulator checked against real-chip data.',
    accent: 'sky',
    Component: lazy(() => import('../6502_trainer/src/App.jsx')),
  },
]
