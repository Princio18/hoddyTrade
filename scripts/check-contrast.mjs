#!/usr/bin/env node
// WCAG 2.1 contrast checker for the HoddyTrade palette.
// channel = c/255 ; lin = c <= 0.04045 ? c/12.92 : ((c+0.055)/1.055)^2.4
// L = 0.2126R + 0.7152G + 0.0722B ; ratio = (Llight+0.05)/(Ldark+0.05)

const hexToRgb = (hex) => {
  const h = hex.replace('#', '').trim()
  const full = h.length === 3 ? h.split('').map((c) => c + c).join('') : h
  return [0, 2, 4].map((i) => parseInt(full.slice(i, i + 2), 16))
}

const luminance = (hex) => {
  const [r, g, b] = hexToRgb(hex).map((c) => {
    const s = c / 255
    return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

const ratio = (a, b) => {
  const [l1, l2] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (l1 + 0.05) / (l2 + 0.05)
}

const BG = {
  wallTop: '#f8f4ed',
  wallBottom: '#eee6d9',
  vignette: '#e2d8c9',
  tag: '#f4ecd8',
  ink: '#111111',
  orange: '#f08a24',
}

// Text colours that are used on the site (logotype orange is intentionally exempt).
const TEXT = {
  muted: '#5c574f',
  ink: '#111111',
  body: '#4b463f',
  tagPrice: '#2b2620',
  white: '#ffffff',
  badgeInk: '#111111',
}

// Each pair is [label, fg, bgName, minimum]
const TEXT_PAIRS = [
  ['muted hints/counter on wall top', TEXT.muted, 'wallTop', 4.5],
  ['muted hints/counter on wall bottom', TEXT.muted, 'wallBottom', 4.5],
  ['muted hints/counter on vignette', TEXT.muted, 'vignette', 4.5],
  ['muted brand/CFA on hang-tag', TEXT.muted, 'tag', 4.5],
  ['ink body on wall top', TEXT.ink, 'wallTop', 4.5],
  ['ink body on wall bottom', TEXT.ink, 'wallBottom', 4.5],
  ['ink body on vignette', TEXT.ink, 'vignette', 4.5],
  ['ink body on hang-tag', TEXT.ink, 'tag', 4.5],
  ['description on wall top', TEXT.body, 'wallTop', 4.5],
  ['description on wall bottom', TEXT.body, 'wallBottom', 4.5],
  ['description on vignette', TEXT.body, 'vignette', 4.5],
  ['tag price on hang-tag', TEXT.tagPrice, 'tag', 4.5],
  ['add-to-bag white on ink', TEXT.white, 'ink', 4.5],
  ['bag badge ink on orange', TEXT.badgeInk, 'orange', 4.5],
  ['selected size white on ink', TEXT.white, 'ink', 4.5],
]

// Non-text UI (focus rings, boundaries) must reach 3:1.
const UI_PAIRS = [
  ['focus ring on wall top', TEXT.ink, 'wallTop', 3],
  ['focus ring on wall bottom', TEXT.ink, 'wallBottom', 3],
  ['focus ring on vignette', TEXT.ink, 'vignette', 3],
  ['focus ring on hang-tag', TEXT.ink, 'tag', 3],
]

let failures = 0
const run = (title, pairs) => {
  console.log(`\n${title}`)
  console.log('-'.repeat(64))
  for (const [label, fg, bgName, min] of pairs) {
    const value = ratio(fg, BG[bgName])
    const ok = value >= min
    if (!ok) failures++
    console.log(
      `${ok ? 'PASS' : 'FAIL'}  ${value.toFixed(2).padStart(5)}:1  (min ${min})  ${label}  [${fg} on ${BG[bgName]}]`,
    )
  }
}

run('WCAG AA text (>= 4.5:1)', TEXT_PAIRS)
run('WCAG AA non-text UI (>= 3:1)', UI_PAIRS)

if (failures > 0) {
  console.error(`\n${failures} contrast check(s) failed.`)
  process.exit(1)
}
console.log('\nAll contrast checks passed.')
