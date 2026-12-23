// Todos los datos son ilustrativos y se restablecen al recargar.
(() => {
  const demo = document.querySelector('[data-demo]')
  const find = selector => demo.querySelector(selector)
  const reduce = matchMedia('(prefers-reduced-motion: reduce)')
  const money = n => '$' + Math.round(n).toLocaleString('en-US')
  const choose = (buttons, selected) => buttons.forEach((b,i) => b.setAttribute('aria-pressed',i===selected))

  if (demo.dataset.demo === 'metrics') {
    const periods = [
      {labels:['L','M','M','J','V','S','D'], values:[2450,3650,2970,4270,3950,5960,5150], sales:142, clients:119},
      {labels:['1–5','6–10','11–15','16–20','21–25','26–30'], values:[17850,21300,15420,22900,18200,24500], sales:583, clients:435},
      {labels:[...'EFMAMJJASOND'], values:[82500,93000,88000,110000,94000,102500,122000,115800,97800,120400,139000,148900], sales:6251, clients:3620}
    ]
    const buttons = demo.querySelectorAll('.tabs button')
    function draw(i) {
      choose(buttons,i)
      const {values,labels,sales,clients} = periods[i]
      const sum = values.reduce((a,b)=>a+b,0)
      const peak = Math.max(...values)
      find('.revenue strong').textContent = money(sum)
      const stats = [sales.toLocaleString('en-US'), clients.toLocaleString('en-US'), money(sum/sales)]
      demo.querySelectorAll('.numbers b').forEach((el,k)=>el.textContent=stats[k])
      const bars = values.map((v,k)=>{
        const bar = document.createElement('button')
        const label = labels[k]+' · '+money(v)
        bar.setAttribute('aria-label',label)
        bar.innerHTML = '<i style="height:'+v/peak*100+'%"></i><span>'+labels[k]+'</span>'
        const show = () => {
          find('.revenue span').textContent = 'Ingresos  /  '+label
          choose(bars,k)
        }
        bar.addEventListener('click',show)
        bar.addEventListener('mouseenter',show)
        bar.addEventListener('focus',show)
        return bar
      })
      find('.revenue span').textContent = 'Ingresos del periodo'
      find('.graph').replaceChildren(...bars)
      choose(bars, values.indexOf(peak))
      if(!reduce.matches) bars.forEach((b,k)=>b.firstChild.animate(
        [{transform:'scaleY(0)'},{transform:'scaleY(1)'}],
        {duration:450,delay:k*35,fill:'backwards',easing:'ease-out'}))
    }
    buttons.forEach((b,i)=>b.onclick=()=>draw(i))
    draw(0)
  }

  if (demo.dataset.demo === 'staff') {
    const clock = find('.clock')
    clock.onclick = () => {
      const active = clock.getAttribute('aria-pressed') !== 'true'
      clock.setAttribute('aria-pressed',active)
      clock.textContent = active ? 'Registrar salida' : 'Registrar entrada'
      const time = new Date().toLocaleTimeString('es-MX',{hour:'2-digit',minute:'2-digit',hourCycle:'h23'})
      find('.presence').textContent = '✓ '+(active?'Entrada':'Salida')+' registrada · '+time
    }
    const tasks = [...demo.querySelectorAll('input')]
    tasks.forEach(task=>task.onchange=()=>{
      const done = tasks.filter(t=>t.checked).length
      find('progress').value = done
      find('output').textContent = done===3?'✓ Todo listo':done+' de 3'
    })
  }

  if (demo.dataset.demo === 'handset') {
    const nav = demo.querySelectorAll('.phone-nav button')
    const page = find('.phone-page')
    let read = false
    function open(i) {
      choose(nav,i)
      if(i===2) read=true
      nav[2].classList.toggle('unread',!read)
      const plant = '<svg aria-hidden="true" viewBox="0 0 120 120"><path fill="#356248" d="M58 90Q15 94 12 37Q64 42 58 90M60 78Q49 13 101 6Q112 65 60 78"/><path fill="#719e59" d="M60 85Q82 53 114 64Q100 98 60 85"/><path fill="#c67545" d="M35 82h52l-8 33H43Z"/></svg>'
      page.innerHTML = [
        '<div class="store">Vivero Sol</div><strong>Hola, Alex.</strong><div class="plant">'+plant+'</div><b>Tu planta está lista</b><span>Recoge tu pedido #142</span><button>Ver pedido →</button>',
        '<strong>Mis pedidos</strong><div class="notice"><b>#142 · Monstera</b><span>Lista para recoger</span><span>Sucursal Centro · 9 a 18 h</span></div><div class="notice"><b>#138 · Maceta</b><span>Entregada</span></div><button>Ver avisos →</button>',
        '<strong>Avisos</strong><div class="notice"><b>¡Ya puedes pasar!</b><span>Muestra el folio #142 en caja para recoger tu planta.</span></div><button>Volver al inicio →</button>'
      ][i]
      page.querySelector('button').onclick=()=>{open((i+1)%3);nav[(i+1)%3].focus({preventScroll:true})}
      if(!reduce.matches) page.animate([{opacity:.25,transform:'translateX(14px)'},{opacity:1,transform:'none'}],{duration:280,easing:'ease-out'})
    }
    nav.forEach((b,i)=>b.onclick=()=>open(i))
    open(0)
  }
})()
