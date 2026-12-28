// The set row on the home pages works like the app: tick a set and the rest timer starts.
(() => {
  const fig = document.querySelector('.set')
  const rest = fig.querySelector('.rest')
  const time = rest.querySelector('.time')
  const bar = rest.querySelector('.bar i')
  const caption = fig.querySelector('figcaption')
  const text = caption.textContent
  const TOTAL = 150
  let end = 0, total = TOTAL, tick

  const stop = after => {
    clearInterval(tick)
    fig.classList.remove('resting')
    caption.textContent = after || text
  }
  const draw = () => {
    const left = Math.max(0, Math.ceil((end - Date.now()) / 1000))
    if (!left) return stop('Light weight, baby.')
    time.textContent = Math.floor(left / 60) + ':' + String(left % 60).padStart(2, '0')
    bar.style.transform = `scaleX(${left / total})`
  }
  const start = () => {
    clearInterval(tick)
    total = TOTAL
    end = Date.now() + TOTAL * 1000
    fig.classList.add('resting')
    draw()
    tick = setInterval(draw, 250)
  }

  fig.querySelectorAll('tbody tr').forEach(row => {
    const box = row.querySelector('input')
    row.addEventListener('click', e => { if (e.target !== box) box.click() })
    box.addEventListener('change', () => {
      if (!box.checked) return stop()
      navigator.vibrate?.(10)
      start()
    })
  })
  rest.addEventListener('click', e => {
    const button = e.target.closest('button')
    if (!button) return
    const add = Number(button.dataset.add)
    if (!add) {
      stop()
      return fig.querySelector('tbody tr:last-child input').focus({ preventScroll: true })
    }
    end += add * 1000
    total = Math.max(total, (end - Date.now()) / 1000)
    draw()
  })
})()
