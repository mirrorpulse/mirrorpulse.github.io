const rnd = (s: number) => () => (s = (s * 16807) % 2147483647) / 2147483647
const $ = (id: string) => document.getElementById(id)!
const motion = matchMedia('(prefers-reduced-motion: reduce)')
let timer = 0,
  paused = false,
  visible = false,
  px = -500,
  py = -500
export function initDemo() {
  const rows = Array.from(document.querySelectorAll<HTMLButtonElement>('.item'))
  const state = $('state'),
    save = $('save') as HTMLButtonElement
  let idx = 0
  function select(i: number) {
    idx = i
    const item = rows[i]
    rows.forEach((el, n) => el.setAttribute('aria-pressed', String(n === i)))
    $('filename').textContent = item.querySelector('bdi')!.textContent
    const local = item.dataset.local === 'true'
    state.textContent =
      (local ? state.dataset.offline : state.dataset.online) +
      ' · ' +
      item.querySelector('small')!.textContent
    save.textContent = (local ? save.dataset.free : save.dataset.pin)!
    land(i)
  }
  rows.forEach((el, n) => {
    el.disabled = false
    el.onclick = () => select(n)
  })
  const working = new Set<number>()
  save.onclick = () => {
    const active = idx
    if (working.has(active)) return
    const item = rows[active]
    working.add(active)
    let progress = 0
    const tick = setInterval(() => {
      progress += 5
      if (idx === active)
        state.textContent = state.dataset.transfer + ' ' + progress + '%'
      if (progress === 100) {
        clearInterval(tick)
        working.delete(active)
        item.dataset.local = String(item.dataset.local !== 'true')
        if (active === idx) select(active)
      }
    }, 55)
  }
  $('play').onclick = () => {
    if (!working.has(0)) {
      rows[0].dataset.local = 'false'
      select(0)
      save.click()
    }
  }
  select(0)
  const toggle = $('motion')
  toggle.onclick = () => {
    paused = !paused
    toggle.setAttribute('aria-pressed', String(!paused))
    skyDraw()
  }
  const sky = $('sky')
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    skyDraw()
  }).observe(sky)
  document.addEventListener('visibilitychange', skyDraw)
  window.addEventListener('resize', skyDraw)
  motion.onchange = skyDraw
  window.addEventListener(
    'pointermove',
    (e) => {
      if (e.pointerType !== 'mouse' || !visible || motion.matches || paused)
        return
      px = e.pageX
      py = e.pageY
    },
    { passive: true },
  )
  document.documentElement.addEventListener('pointerleave', () => {
    px = py = -500
  })
  document.addEventListener('themechange', skyDraw)
}
function land(i: number) {
  const a = ($('art') as HTMLCanvasElement).getContext('2d')!,
    r = rnd(200 + i * 128),
    h = [0, 251, 116, 348, 317, 277][i]
  a.save()
  a.filter = 'hue-rotate(' + h + 'deg)'
  let g = a.createLinearGradient(0, 0, 0, 400)
  ;['#16164e', '#6946cd', '#e99cea', '#ffc8b6', '#7c69e4', '#201456'].forEach(
    (v, j) => g.addColorStop([0, 0.32, 0.52, 0.59, 0.65, 1][j], v),
  )
  a.fillStyle = g
  a.fillRect(0, 0, 660, 400)
  for (let j = 0; j < 240; j++) {
    a.fillStyle = 'rgba(255,255,255,' + r() + ')'
    a.fillRect(r() * 660, r() * 190, 2, 2)
  }
  let x = 377 + i * 12
  a.shadowColor = '#fff0dd'
  a.shadowBlur = 36
  a.fillStyle = '#fff2db'
  a.beginPath()
  a.arc(x, 143, 36, 0, 7)
  a.fill()
  a.shadowBlur = 0
  for (let j = 0; j < 4; j++) {
    a.beginPath()
    a.moveTo(0, 245)
    let noise = 0
    for (let u = 0; u <= 660; u += 2) {
      noise = 0.9 * noise + 8 * (r() - 0.5)
      let y =
        205 +
        j * 14 -
        Math.abs(u - x) * 0.19 +
        28 * Math.sin(u * 0.018 + j * 3 + i) +
        11 * Math.sin(u * 0.043 + j) +
        noise
      a.lineTo(u, Math.min(241, y))
    }
    a.lineTo(660, 245)
    a.fillStyle = ['#7950b8', '#573ba2', '#312575', '#151442'][j]
    a.fill()
  }
  a.restore()
  for (let y = 245; y < 400; y++) {
    a.globalAlpha = 0.51
    a.drawImage(
      a.canvas,
      0,
      244 - (y - 245) * 0.81,
      660,
      1,
      (r() - 0.5) * 19,
      y,
      660,
      1,
    )
    a.globalAlpha = r() * 0.6
    a.fillStyle = '#ffefe7'
    a.fillRect(x + (r() - 0.6) * (y - 222), y, r() * 34, 1)
  }
  a.globalAlpha = 1
}
function skyDraw() {
  cancelAnimationFrame(timer)
  if (!visible || document.hidden) return
  const light = document.documentElement.classList.contains('light')
  let cv = $('sky') as HTMLCanvasElement,
    w = cv.clientWidth,
    H = cv.clientHeight,
    d = Math.min(devicePixelRatio, 1.5),
    ctx = cv.getContext('2d')!,
    r = rnd(115)
  cv.width = w * d
  cv.height = H * d
  ctx.scale(d, d)
  let y0 = $('demo').getBoundingClientRect().top + scrollY
  function glow(x: number, y: number, rad: number, c: string) {
    let g = ctx.createRadialGradient(x, y, 0, x, y, rad)
    g.addColorStop(0, c)
    g.addColorStop(1, c.slice(0, 7) + '00')
    ctx.fillStyle = g
    ctx.fillRect(x - rad, y - rad, rad * 2, rad * 2)
  }
  glow(w * 0.5, y0 + 40, w * 0.5, light ? '#9781ff38' : '#5e3ca236')
  glow(w * 0.03, y0 + 60, 330, light ? '#ab88ff42' : '#532aae52')
  glow(w * 0.97, y0 - 40, 350, light ? '#71ceff40' : '#333ab348')
  function wave(x: number) {
    return y0 + (w < 760 ? 84 : 169) * Math.sin(x * 4.85 - 0.19) + 26
  }
  for (let k = 0; k <= 66; k++) {
    ctx.beginPath()
    for (let j = 0; j <= 300; j++) {
      let t = j / 300
      ctx.lineTo(
        t * w,
        wave(t) +
          (k - 32) * (1.7 + 2 * Math.cos(t * 8 + k * 0.012)) +
          (k - 32) ** 2 * 0.055,
      )
    }
    let g = ctx.createLinearGradient(0, 0, w, 0)
    ;[
      light ? '#9142ff' : '#d4adff',
      '#9461ff',
      '#be8cff',
      light ? '#287be8' : '#95d1ff',
    ].forEach((v, j) => g.addColorStop(j / 3, v))
    ctx.strokeStyle = g
    ctx.lineWidth = 1
    ctx.globalAlpha = 0.025 + 0.14 * Math.exp(-Math.abs(k - 32) / 5)
    ctx.stroke()
    if (k === 32) {
      ctx.globalAlpha = 0.96
      ctx.shadowColor = light ? '#835bff' : '#b184ff'
      for (let b of [40, 18, 6]) {
        ctx.shadowBlur = b * d
        ctx.lineWidth = b / 9
        ctx.stroke()
      }
      ctx.shadowBlur = 0
      ctx.strokeStyle = 'white'
      ctx.lineWidth = 1.25
      ctx.stroke()
    }
  }
  ctx.globalAlpha = 1
  const base = document.createElement('canvas')
  base.width = cv.width
  base.height = cv.height
  base.getContext('2d')!.drawImage(cv, 0, 0)
  let dots = Array.from({ length: Math.min(w, 1050) }, (_, i) => {
    let t = r()
    return [
      t * w,
      i % 3 ? wave(t) + (r() - 0.5) * r() * 360 : r() * (y0 + 180),
      0.35 + r() ** 4 * 1.2,
      r() * 7,
      0,
      0,
    ]
  })

  let last = -80
  const still = motion.matches || paused || navigator.hardwareConcurrency <= 2
  function tick(t: number) {
    if (!still) timer = requestAnimationFrame(tick)
    if (t - last < 40) return
    last = t
    ctx.clearRect(0, 0, w, H)
    ctx.drawImage(base, 0, 0, w, H)
    if (!still && px > 0) glow(px, py, 180, light ? '#9062ff21' : '#ab78ff2a')
    ctx.fillStyle = light ? '#6035c0' : '#efe5ff'
    for (const dot of dots) {
      const [x, y, s, q] = dot
      const dx = px - x,
        dy = py - y
      const weight = still ? 0 : Math.max(0, 1 - (dx * dx + dy * dy) / 62500)
      // Pull nearby points towards the cursor, easing back to their own orbits.
      dot[4] += (dx * weight * weight * 0.63 - dot[4]) * 0.14
      dot[5] += (dy * weight * weight * 0.63 - dot[5]) * 0.14
      ctx.globalAlpha = Math.min(
        1,
        (0.36 + 0.3 * Math.sin(q + t * 0.0015) + weight * 0.65) *
          (light ? 0.68 : 1),
      )
      ctx.beginPath()
      ctx.arc(
        x + Math.sin(q + t * 0.0006) * 7 + dot[4],
        y + 5 * Math.cos(q + t * 0.0009) + dot[5],
        s * (1 + weight * 0.65),
        0,
        7,
      )
      ctx.fill()
    }
    ctx.globalAlpha = 1
  }
  tick(0)
}
