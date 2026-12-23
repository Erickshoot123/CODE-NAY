// Las demostraciones sólo usan datos de ejemplo en esta página.
(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  const motion = window.Motion
  const reveal = el => {
    if (reduced.matches || !motion) return
    motion.animate(el, { opacity:[0,1], transform:['translateY(18px)','translateY(0)'] },
      { duration:.55, ease:[.22,1,.36,1] })
  }
  if (motion && !reduced.matches) {
    motion.inView('article, .catalog a, .consult, .demo, .related', el => { reveal(el) })
  }

  function choose(group, callback) {
    const buttons = [...group.querySelectorAll('button')]
    buttons.forEach((button, index) => button.addEventListener('click', () => {
      buttons.forEach(b => b.setAttribute('aria-pressed', String(b === button)))
      callback(index, button)
    }))
  }
  for (const demo of document.querySelectorAll('[data-demo]')) {
    const get = selector => demo.querySelector(selector)
    const type = demo.dataset.demo
    if (type === 'evaluation') {
      const questions = [
        get('h3').textContent,
        '¿Cuánto puedes invertir al mes en publicidad digital?',
        '¿Cuánto gasta un cliente en cada compra?',
        '¿Puedes adaptar tu operación para atender más ventas?',
        '¿Estás dispuesto a ajustar ofertas o procesos comerciales?'
      ]
      let step = 0
      const [back, next] = demo.querySelectorAll('button')
      function show(index) {
        step = index
        get('progress').value = step + 1
        get('.micro').textContent = 'Pregunta ' + (step + 1) + ' de ' + questions.length
        get('h3').textContent = questions[step]
        back.disabled = step === 0
        next.textContent = step === questions.length - 1 ? 'Reiniciar ↻' : 'Siguiente →'
        reveal(get('h3'))
      }
      back.onclick = () => show(step - 1)
      next.onclick = () => show((step + 1) % questions.length)
    }
    if (type === 'ticket') {
      let folio = 84
      get('.between span:last-child').setAttribute('aria-live', 'polite')
      get('.run').onclick = () => {
        const paper = get('.paper')
        get('.between span:last-child').textContent = 'FOLIO '+String(++folio).padStart(4,'0')
        if (!reduced.matches) {
          paper.getAnimations().forEach(animation => animation.cancel())
          paper.animate([
            {transform:'translateY(-100%)'}, {transform:'translateY(-55%)', offset:.42},
            {transform:'translateY(-55%)',offset:.52},{transform:'translateY(0)'}
          ],{duration:940,easing:'ease-out'})
        }
      }
    }
    if (type === 'orders') choose(get('.tabs'), index => {
      for (const [i,row] of [...demo.querySelectorAll('tbody tr')].entries()) {
        row.hidden = index !== 0 && i % 2 !== index - 1
        if (!row.hidden) reveal(row)
      }
    })
    if (type === 'calendar') {
      let day = 1, hour = '11:30'
      const update = () => {
        const label = ['Lunes','Martes','Miércoles','Jueves','Viernes'][day]
        get('.selection').textContent = '✓ '+label+' '+(day+9)+' · '+hour+' h'
        reveal(get('.selection'))
      }
      choose(get('.days'), index => { day = index; update() })
      choose(get('.hours'), (_, button) => { hour = button.textContent; update() })
    }
    if (type === 'web') choose(get('.tabs'), index => demo.classList.toggle('mobile-site', index===1))
    if (type === 'flow') {
      const run = () => {
        if (reduced.matches) {
          get('.run').textContent='✓ Solicitud procesada'
          return
        }
        demo.querySelectorAll('.node').forEach((node,i) => {
          node.getAnimations().forEach(a => a.cancel())
          node.animate([{opacity:.35, transform:'translateY(6px)'},{opacity:1, transform:'none'}],
            {duration:400, delay:i*410, fill:'backwards'})
          node.querySelector('b').animate([{opacity:0,transform:'scale(.3)'},{opacity:1,transform:'scale(1)'}],
            {duration:300,delay:i*410+160,fill:'backwards'})
        })
      }
      get('.run').onclick=run
      if (!reduced.matches) run()
    }
  }
})()
