// Solo se aceptan opciones del catálogo. Ningún dato de contacto viaja en la URL.
(() => {
  const catalog = [
  {
    "topic": "Diseño de páginas web en Tepic",
    "slug": "desarrollo-web-tepic",
    "options": [
      "Mostrar mis servicios",
      "Recibir solicitudes de cotización",
      "Agendar desde la web"
    ]
  },
  {
    "topic": "Desarrollo de software a medida en Tepic",
    "slug": "software-a-medida-tepic",
    "options": [
      "Organizar pedidos",
      "Separar permisos por equipo",
      "Consultar reportes"
    ]
  },
  {
    "topic": "Sistemas de punto de venta en Tepic",
    "slug": "puntos-de-venta-tepic",
    "options": [
      "Tomar pedidos",
      "Imprimir tickets",
      "Hacer cortes por turno"
    ]
  },
  {
    "topic": "Sistemas de reservas y citas en Tepic",
    "slug": "sistemas-de-reservas",
    "options": [
      "Publicar horarios",
      "Coordinar varias agendas",
      "Enviar recordatorios"
    ]
  },
  {
    "topic": "Automatización de negocios en Tepic y Nayarit",
    "slug": "automatizacion-de-negocios",
    "options": [
      "Conectar formularios",
      "Asignar tareas",
      "Enviar avisos"
    ]
  },
  {
    "topic": "ANOVA MKT · Sitio web y formulario de evaluación",
    "slug": "proyectos/anova-mkt",
    "options": []
  },
  {
    "topic": "Aguachiles del Estado · Punto de venta para restaurante",
    "slug": "proyectos/aguachiles-del-estado",
    "options": []
  },
  {
    "topic": "¿Cuánto cuesta una página web en Tepic?",
    "slug": "blog/cuanto-cuesta-una-pagina-web-en-tepic",
    "options": []
  },
  {
    "topic": "¿Cuánto cuesta un punto de venta para restaurante?",
    "slug": "blog/costo-punto-de-venta-restaurante",
    "options": []
  },
  {
    "topic": "Cómo automatizar citas en una barbería",
    "slug": "blog/automatizar-citas-barberia",
    "options": []
  },
  {
    "topic": "Cuándo necesita tu negocio software a medida",
    "slug": "blog/cuando-necesitas-software-a-medida",
    "options": []
  },
  {
    "topic": "Proyectos de desarrollo web y software en Tepic",
    "slug": "proyectos",
    "options": []
  },
  {
    "topic": "Guías de software y páginas web para negocios",
    "slug": "blog",
    "options": []
  },
  {
    "slug": "panel-de-administracion",
    "options": [
      "Comparar ingresos por periodo",
      "Filtrar por sucursal",
      "Exportar reportes"
    ],
    "topic": "Panel de administración"
  },
  {
    "slug": "panel-para-empleados",
    "options": [
      "Organizar turnos",
      "Registrar asistencia",
      "Asignar tareas"
    ],
    "topic": "Panel para empleados"
  },
  {
    "slug": "apps-moviles-tipo-nativa",
    "options": [
      "Mostrar un catálogo móvil",
      "Consultar pedidos desde el celular",
      "Enviar avisos de estado"
    ],
    "topic": "App móvil"
  }
]
  const query = new URLSearchParams(location.search)
  const source = query.get('origen')
  if (!source || !/^\d+$/.test(source)) return
  const service = catalog[Number(source)]
  if (!service) return
  const form = document.getElementById('contact-form')
  const field = form.elements.message
  const selected = service.options.filter((_,i) => query.getAll('opcion').includes(String(i)))
  form.dataset.service = service.slug
  if (!field.value) field.value = 'Hola, Code Nay. Me interesa ' + (selected.length ? selected.join(', ').toLowerCase() : 'recibir información sobre «'+service.topic+'»') + '.'
})()
