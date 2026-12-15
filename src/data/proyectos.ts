/**
 * ════════════════════════════════════════════════════════════════
 *  PROYECTOS
 *  Cada bloque { … } es un proyecto y su caso de estudio.
 *  Para añadir uno: copia un bloque, cambia el slug y sus datos.
 *  El orden de esta lista es el orden de la web.
 *
 *  Todo lo que se dice aquí se ha comprobado en el código o en la web
 *  publicada de cada proyecto. Si algo cambia, cámbialo aquí.
 * ════════════════════════════════════════════════════════════════
 */
import type { Proyecto } from './tipos'

export const proyectos: Proyecto[] = [
  /* ─── 01 · NARA'S CRAFT ──────────────────────────────────── */
  {
    slug: 'naras-craft',
    nombre: 'Nara’s Craft',
    lema: 'La tienda online de mis fundas, estuches y mantas hechos a mano',
    categoria: 'E-commerce',
    tipo: 'Proyecto propio',
    estado: {
      tipo: 'demostracion',
      texto: 'Publicada como tienda de demostración: el catálogo y el carrito funcionan; todavía no cobra ni envía pedidos.',
    },
    destacado: true,
    grupo: 'principal',
    repositorio: 'gabrielgilbord/naras-craft',
    demo: 'https://gabrielgilbord.github.io/naras-craft/',
    codigo: 'https://github.com/gabrielgilbord/naras-craft',
    incrustable: true,
    tecnologias: ['Vue 3', 'TypeScript', 'Vite', 'Vue Router', 'Pinia', 'Vitest', 'CSS con tokens', 'Lucide'],
    resumen:
      'Coso y tejo fundas para libros y lectores, estuches, llaveros y mantas. Esta es su tienda: un catálogo con variantes de tela, un probador que cambia la pieza de tela y un carrito que se guarda en el navegador.',
    imagenes: {
      principal: { src: 'capturas/naras-craft/portada', alt: 'Portada de Nara’s Craft: el titular «Ropa de abrigo para libros» sobre rosa y una escena ilustrada de fundas de crochet y tela sobre verde.' },
      movil: { src: 'capturas/naras-craft/movil-producto', alt: 'Ficha de una funda de crochet para libro en un móvil, con su selector de variantes.' },
    },
    caso: {
      introduccion:
        'Nara’s Craft es mi marca de costura y crochet. Nara es nuestra perrita y puso el nombre. Quería que la tienda tuviera el mismo cuidado que las piezas: que se notara que están hechas a mano y que comprar fuera fácil.',
      problema:
        'Una pieza hecha a mano se valora por sus materiales, sus telas y por quien la hace. En una tienda genérica todo eso se pierde: una funda de crochet acaba pareciendo un producto más de catálogo.',
      objetivo:
        'Una tienda que se sienta como el propio costurero. Que deje elegir tela y ver el resultado, que explique medidas y plazos de encargo, y que lleve a comprar sin dudas.',
      rol: 'Todo el proyecto: identidad digital a partir del logotipo, diseño de la tienda, contenido y desarrollo frontend. Las piezas también son mías.',
      publico: 'Quien busca una funda bonita para su libro o lector electrónico, y quien busca un regalo hecho a mano.',
      decisiones: [
        { titulo: 'La tienda es un muestrario', texto: 'Paneles unidos por costuras y retales cortados en zigzag. Al elegir una tela, la pieza cambia de tela.' },
        { titulo: 'La paleta sale del logotipo', texto: 'Rosa de la oreja de Nara, verde de sus ojos, amarillo de la margarita y chocolate de la nariz, sobre blanco.' },
        { titulo: 'El pespunte significa algo', texto: 'Marca botones, uniones y lo que está seleccionado. No se usa como adorno suelto, y el zigzag queda solo para la tela.' },
        { titulo: 'Paneles rectos que no flotan', texto: 'Controles con 4 px de radio y sin sombras de tarjeta. Cada sección cambia de color para que nunca haya dos paneles iguales seguidos.' },
        { titulo: 'Dos tipografías con oficio', texto: 'Young Serif para los titulares y Figtree para todo lo demás, con cifras tabulares en los precios.' },
        { titulo: 'El movimiento responde', texto: 'Solo hay una entrada automática: las piezas que se posan en la portada. Todo lo demás se mueve cuando la persona actúa.' },
      ],
      funciones: [
        { texto: 'Catálogo por categorías con búsqueda y filtros que se guardan en la dirección', estado: 'funciona' },
        { texto: 'Fichas con galería, medidas, materiales y variantes de tela que cambian la imagen', estado: 'funciona' },
        { texto: 'Probador de telas: la misma funda con otra tela', estado: 'funciona' },
        { texto: 'Disponibilidad en stock, por encargo con plazo o agotado', estado: 'funciona', nota: 'Con productos y precios de ejemplo' },
        { texto: 'Carrito lateral que se guarda en el navegador, con deshacer al quitar', estado: 'funciona' },
        { texto: 'Finalizar pedido con validación al salir de cada campo y resumen de errores', estado: 'demostracion', nota: 'Valida los datos, pero no los envía ni cobra' },
        { texto: 'Aviso de novedades por correo', estado: 'demostracion', nota: 'Solo comprueba el correo' },
        { texto: 'Pagos, stock real y tarifa de envío', estado: 'pendiente', nota: 'Necesitan un servidor y una pasarela de pago' },
        { texto: 'Fotografías de las piezas', estado: 'pendiente', nota: 'Ahora hay ilustraciones provisionales que desaparecen solas al añadir fotos' },
      ],
      extras: [
        {
          titulo: 'Estructura de navegación',
          puntos: [
            'Inicio, Tienda, Sobre Tatiana, Preguntas frecuentes y Contacto en la cabecera.',
            'Tienda con categorías, búsqueda y filtros; de ahí, cada ficha de producto.',
            'Carrito, finalizar pedido y confirmación como recorrido de compra.',
            'Envíos y plazos, devoluciones, cuidados y textos legales en el pie.',
          ],
        },
        {
          titulo: 'Experiencia de compra',
          puntos: [
            'Elegir tela y tamaño: la imagen cambia con la variante y el precio suma el suplemento.',
            'Añadir al carrito sin salir de la ficha, en un cajón lateral.',
            'Finalizar pedido con errores junto a cada campo y un resumen que recibe el foco.',
            'La página de pago avisa de que el pedido es de prueba mientras no haya cobros.',
          ],
        },
      ],
      proceso: [
        'Empecé por la dirección visual y descarté la primera idea (crema, serifa fina y terracota) porque podía ser de cualquier tienda.',
        'Separé todo lo editable en una carpeta de contenido: productos, telas, categorías y textos se cambian sin tocar componentes.',
        'Añadí pruebas para los cálculos del carrito y para que ningún producto tenga datos incompletos o repetidos.',
        'Cada cambio en GitHub pasa las pruebas y se publica solo en GitHub Pages.',
      ],
      capturas: [
        { src: 'capturas/naras-craft/portada', alt: 'Portada de la tienda con el titular «Ropa de abrigo para libros».', pie: 'Portada. La escena ilustrada se sustituirá por una fotografía real.' },
        { src: 'capturas/naras-craft/tienda', alt: 'Página de tienda con categorías, filtros y tarjetas de producto.', pie: 'Tienda con categorías y filtros.' },
        { src: 'capturas/naras-craft/producto', alt: 'Ficha de la funda de tela para lector electrónico con muestras de tela y selector de tamaño.', pie: 'Ficha de producto: cada muestra de tela cambia la pieza.' },
        { src: 'capturas/naras-craft/creadora', alt: 'Página «Tatiana y Nara» sobre la creadora de la tienda.', pie: 'La página de la creadora.' },
        { src: 'capturas/naras-craft/movil-portada', alt: 'Portada de la tienda en un móvil.', pie: 'Portada en móvil.' },
        { src: 'capturas/naras-craft/movil-producto', alt: 'Ficha de la funda de crochet para libro en un móvil.', pie: 'Ficha en móvil.' },
      ],
      aprendizajes: [
        'Una primera idea correcta no es suficiente si podría ser de cualquiera. La identidad salió del logotipo, no de una tendencia.',
        'Las herramientas proponen y el proyecto decide: no usé la paleta ni la tipografía que me sugería una de ellas porque no encajaban con la marca.',
        'Separar el contenido del código hace que la tienda sea fácil de mantener: cambiar un precio no exige tocar un componente.',
        'Una tienda de demostración tiene que decir con claridad qué hace y qué no.',
      ],
      limites: [
        'No cobra ni envía pedidos: falta conectar un servidor y una pasarela de pago.',
        'El stock no baja al comprar.',
        'Los productos, precios y textos legales son provisionales.',
      ],
    },
  },

  /* ─── 02 · GESTOR DE FACTURACIÓN ─────────────────────────── */
  {
    slug: 'gestor-facturacion',
    nombre: 'Gestor de facturación',
    lema: 'Las facturas de un obrador, hechas en un momento',
    categoria: 'Herramienta web',
    tipo: 'Herramienta para un negocio',
    estado: {
      tipo: 'publicado',
      texto: 'Publicada y utilizable. Los datos se guardan solo en el navegador de quien la usa; incluye datos ficticios para probarla.',
    },
    grupo: 'principal',
    repositorio: 'gabrielgilbord/la-aldea-facturacion',
    demo: 'https://gabrielgilbord.github.io/la-aldea-facturacion/',
    incrustable: true,
    tecnologias: ['Vue 3', 'Vue Router', 'Pinia', 'IndexedDB', 'jsPDF', 'PDF.js'],
    resumen:
      'Una aplicación para el obrador de repostería M La Aldea: elegir el cliente, escribir los albaranes y descargar el PDF. Las sumas, la numeración y el archivo por meses van solos.',
    imagenes: {
      principal: { src: 'capturas/gestor-facturacion/editor', alt: 'Editor de una factura nueva con los albaranes a la izquierda y la vista previa del PDF a la derecha, con datos ficticios.' },
      movil: { src: 'capturas/gestor-facturacion/movil-facturas', alt: 'Lista de facturas en un móvil, con datos ficticios.' },
    },
    caso: {
      introduccion:
        'Una herramienta interna para crear, organizar y descargar facturas. Está pensada para un proceso concreto y repetitivo: facturar a clientes habituales a partir de sus albaranes.',
      problema:
        'Hacer cada factura a mano obliga a copiar los datos del cliente, sumar albaranes, numerar sin saltos y archivar los PDF por meses. Es fácil equivocarse: un número repetido, un importe mal escrito o un albarán facturado dos veces.',
      objetivo:
        'Que hacer una factura sea elegir el cliente, escribir los albaranes y descargarla. Y que los errores habituales se avisen antes de que lleguen a un PDF.',
      rol: 'Diseño de la experiencia y de la interfaz, y desarrollo de la aplicación.',
      decisiones: [
        { titulo: 'Tres pasos y nada más', texto: 'Tus datos, un cliente y los albaranes. Al elegir un cliente se rellenan solos sus condiciones de pago, su referencia y su centro habitual.' },
        { titulo: 'La vista previa es el documento', texto: 'La factura se ve mientras se escribe, y el PDF que se descarga es idéntico a la vista previa.' },
        { titulo: 'Teclado primero', texto: 'Intro pasa de la referencia al importe y abre el albarán siguiente. También se pueden pegar dos columnas copiadas de Excel.' },
        { titulo: 'Estados que no admiten dudas', texto: 'Borrador se puede cambiar y su PDF lleva la marca «BORRADOR». Finalizada queda bloqueada. Rectificada se corrige con otra factura y se conservan las dos.' },
        { titulo: 'Avisar a tiempo', texto: 'Números repetidos, importes mal escritos y albaranes que ya se facturaron aparecen antes de finalizar.' },
        { titulo: 'El archivo se ordena solo', texto: 'Las facturas se agrupan por años y meses en la barra lateral, con búsqueda por número, cliente o albarán.' },
      ],
      funciones: [
        { texto: 'Gestión de clientes con NIF, dirección, forma de pago y centro habitual', estado: 'funciona' },
        { texto: 'Datos del emisor y logotipo en los ajustes', estado: 'funciona' },
        { texto: 'Numeración automática o manual', estado: 'funciona' },
        { texto: 'Albaranes uno detrás de otro o pegados desde Excel', estado: 'funciona' },
        { texto: 'Cálculo automático de subtotal, impuesto, manipulación, envío y descuentos', estado: 'funciona' },
        { texto: 'Vista previa en vivo y descarga en PDF', estado: 'funciona' },
        { texto: 'Facturas rectificativas', estado: 'funciona' },
        { texto: 'Archivo por años y meses con búsqueda y orden', estado: 'funciona' },
        { texto: 'Descarga del mes en un ZIP para la asesoría', estado: 'funciona' },
        { texto: 'Copia de seguridad con recordatorio', estado: 'funciona' },
        { texto: 'Datos de prueba ficticios para conocerla sin riesgo', estado: 'demostracion' },
      ],
      extras: [
        {
          titulo: 'El flujo de una factura',
          puntos: [
            'Elegir el cliente: sus datos y condiciones se rellenan solos.',
            'Escribir los albaranes: referencia e importe, uno detrás de otro.',
            'Revisar los totales en la vista previa.',
            'Finalizar y descargar: la factura queda bloqueada y archivada en su mes.',
            '«Guardar y crear otra» mantiene el cliente y la fecha para la siguiente.',
          ],
        },
      ],
      capturas: [
        { src: 'capturas/gestor-facturacion/portada', alt: 'Inicio de la aplicación con el titular «Las facturas del obrador, hechas en un momento» y una factura de muestra.', pie: 'Inicio. La factura de muestra lleva datos inventados.' },
        { src: 'capturas/gestor-facturacion/editor', alt: 'Editor de factura con la sección de albaranes y la vista previa del PDF.', pie: 'Editor con vista previa en vivo.' },
        { src: 'capturas/gestor-facturacion/facturas', alt: 'Listado de facturas con resumen del mes, estados y archivo por meses en la barra lateral.', pie: 'Archivo por años y meses.' },
        { src: 'capturas/gestor-facturacion/detalle', alt: 'Detalle de una factura finalizada con su PDF.', pie: 'Una factura finalizada.' },
        { src: 'capturas/gestor-facturacion/clientes', alt: 'Listado de clientes de prueba.', pie: 'Clientes.' },
        { src: 'capturas/gestor-facturacion/movil-facturas', alt: 'Listado de facturas en un móvil.', pie: 'También en el móvil.' },
      ],
      aprendizajes: [
        'En una herramienta que se usa cada semana, ahorrar una pulsación importa más que cualquier adorno.',
        'Los estados de un documento tienen que ser imposibles de confundir: un borrador lo dice hasta en el PDF.',
        'Guardar los datos solo en el navegador protege la privacidad, pero obliga a cuidar las copias de seguridad. Por eso la aplicación las recuerda.',
      ],
      limites: [
        'Organiza y genera facturas; no es un programa de facturación homologado ni garantiza por sí solo el cumplimiento de la normativa fiscal.',
        'Los datos viven en un solo navegador: no se sincronizan entre dispositivos.',
        'El repositorio público contiene la versión compilada, no el código fuente.',
      ],
      aviso: 'Todas las capturas usan los datos ficticios que trae la propia aplicación. No aparece ningún cliente ni factura real.',
    },
  },

  /* ─── 03 · TRACKING DE ENVÍOS ────────────────────────────── */
  {
    slug: 'tracking-envios',
    nombre: 'Tracking de envíos',
    lema: 'Dónde está tu envío y cuándo llega, de un vistazo',
    categoria: 'Producto digital',
    tipo: 'Prototipo interactivo',
    estado: {
      tipo: 'prototipo',
      texto: 'Prototipo publicado. Los envíos, las fechas y la posición del camión son simulados: no hay GPS ni conexión con ninguna empresa de transporte.',
    },
    grupo: 'principal',
    repositorio: 'gabrielgilbord/tracking-envios',
    demo: 'https://gabrielgilbord.github.io/tracking-envios/tracking/ENV-28493',
    codigo: 'https://github.com/gabrielgilbord/tracking-envios',
    incrustable: true,
    tecnologias: ['Vue 3', 'TypeScript', 'Vite', 'Vue Router', 'SVG', 'Vitest', 'TopoJSON', 'Lucide'],
    resumen:
      'Una página de seguimiento que habla el idioma de la carretera: un panel de autopista con el estado, un mapa esquemático y una línea de tiempo. Pensada para entenderse en dos segundos, también cuando hay un retraso.',
    imagenes: {
      principal: { src: 'capturas/tracking-envios/retraso', alt: 'Seguimiento de un envío retrasado: panel amarillo con la nueva franja de entrega sobre un mapa esquemático de España con la ruta Sevilla–Barcelona.' },
      movil: { src: 'capturas/tracking-envios/movil-incidencia', alt: 'Seguimiento de un envío con incidencia en un móvil: panel blanco con borde rojo que explica qué hacer.' },
    },
    caso: {
      introduccion:
        'Este proyecto explora cómo podría ser la página que consulta el cliente final para seguir su envío. Es un prototipo: todo lo que se ve se calcula con escenarios de demostración.',
      problema:
        'Quien espera un paquete solo quiere dos respuestas: dónde está y cuándo llega. Cuando algo va mal, además necesita saber qué ha cambiado y qué puede hacer. Esas respuestas suelen quedar escondidas entre códigos internos.',
      objetivo:
        'Que la respuesta se entienda de un vistazo, y que los retrasos y las incidencias se comuniquen con claridad y con empatía, sin inventar causas.',
      rol: 'Diseño de producto, dirección visual y desarrollo frontend.',
      decisiones: [
        { titulo: 'Un panel de autopista', texto: 'El estado y la entrega viven en un panel colgado de su pórtico que cambia de código como las señales reales: azul en ruta, amarillo si hay retraso, blanco con borde rojo si hay incidencia y verde al entregar.' },
        { titulo: 'Forma, además de color', texto: 'El icono del estado va dentro de una forma de señal: cuadrado, rombo, triángulo o círculo. El estado se distingue sin ver el color.' },
        { titulo: 'El aviso vive junto a la fecha', texto: 'La nueva estimación ocupa el sitio de la anterior, que queda tachada debajo. Si no se conoce el motivo del retraso, la página lo dice en vez de inventarlo.' },
        { titulo: 'Un mapa que se nota que es un esquema', texto: 'Costa real simplificada y carreteras a 45°, como un croquis. No se arrastra, para no atrapar el dedo al hacer scroll: se recorre con cuatro vistas.' },
        { titulo: 'La misma carretera en vertical', texto: 'La línea de tiempo usa el mismo grosor, los mismos puntos y la misma línea discontinua que la ruta del mapa.' },
        { titulo: 'Una sola tipografía', texto: 'Overpass, heredera de la Highway Gothic de las autopistas, con números anchos y claros para las franjas horarias.' },
      ],
      funciones: [
        { texto: 'Búsqueda por código de envío con validación del formato', estado: 'funciona' },
        { texto: 'Panel de estado con franja de entrega y avisos de retraso e incidencia', estado: 'funciona' },
        { texto: 'Mapa esquemático con ruta recorrida, pendiente y cuatro vistas', estado: 'funciona' },
        { texto: 'Línea de tiempo de eventos enlazada con el mapa', estado: 'funciona' },
        { texto: 'Animaciones de entrada, cambio de estado y avance del camión, con movimiento reducido', estado: 'funciona' },
        { texto: 'Quince escenarios: en tránsito, retrasado, incidencia, entregado, errores…', estado: 'demostracion' },
        { texto: 'Datos de contacto de la empresa', estado: 'pendiente', nota: 'Se muestran como pendientes, sin enlaces rotos' },
        { texto: 'Conexión con una API real de envíos', estado: 'concepto', nota: 'El contrato de datos está preparado para conectarla' },
      ],
      extras: [
        {
          titulo: 'Pensado primero para el móvil',
          puntos: [
            'En móvil el orden es panel, mapa y línea de tiempo: primero la respuesta.',
            'El mapa es uno solo: la cámara mide el hueco que deja el panel y encuadra la ruta ahí.',
            'A partir de 900 px, el panel pasa a la izquierda del mapa.',
          ],
        },
      ],
      capturas: [
        { src: 'capturas/tracking-envios/transito', alt: 'Envío en tránsito: panel azul de autopista sobre el mapa.', pie: 'En tránsito: panel azul.' },
        { src: 'capturas/tracking-envios/retraso', alt: 'Envío retrasado: panel amarillo con la franja nueva y la anterior tachada.', pie: 'Retraso: la hora nueva sustituye a la anterior, que queda tachada.' },
        { src: 'capturas/tracking-envios/incidencia', alt: 'Envío con incidencia: panel blanco con borde rojo.', pie: 'Incidencia: qué ha pasado y qué puedes hacer.' },
        { src: 'capturas/tracking-envios/entregado', alt: 'Envío entregado: panel verde.', pie: 'Entregado.' },
        { src: 'capturas/tracking-envios/buscador', alt: 'Buscador por código de envío.', pie: 'Buscador por código.' },
        { src: 'capturas/tracking-envios/movil-retraso', alt: 'Envío retrasado en un móvil.', pie: 'Retraso en móvil.' },
        { src: 'capturas/tracking-envios/movil-incidencia', alt: 'Envío con incidencia en un móvil.', pie: 'Incidencia en móvil.' },
      ],
      aprendizajes: [
        'Comunicar un retraso con empatía es dar la hora nueva, enseñar la anterior y explicar el motivo solo si se conoce.',
        'El color no basta: la forma de la señal hace que el estado se entienda también sin verlo.',
        'Las guías también tienen idioma: la norma inglesa de mayúsculas en cada palabra de un título no se aplica en español.',
        'Separar los datos de la interfaz deja el prototipo listo para conectarse a una API real.',
      ],
      limites: [
        'Los envíos, las fechas y las posiciones son ficticios.',
        'No hay GPS, ni servidor, ni conexión con ninguna empresa de transporte.',
      ],
    },
  },

  /* ─── 04 · ESCUADRA (DESIGN SYSTEM) ──────────────────────── */
  {
    slug: 'design-system',
    nombre: 'Escuadra',
    lema: 'Un mini sistema de diseño para Vue 3, con una pantalla real hecha con él',
    categoria: 'Design system',
    tipo: 'Proyecto propio',
    estado: {
      tipo: 'publicado',
      texto: 'Publicado: laboratorio, Operations Dashboard y Storybook. El nombre, el logotipo y los datos del dashboard son ficticios.',
    },
    grupo: 'principal',
    repositorio: 'gabrielgilbord/escuadra',
    demo: 'https://gabrielgilbord.github.io/escuadra/#/operaciones',
    codigo: 'https://github.com/gabrielgilbord/escuadra',
    incrustable: true,
    tecnologias: ['Vue 3', 'TypeScript', 'Vite', 'Storybook', 'Vitest', 'Playwright', 'axe', 'CSS con capas', 'Lucide'],
    resumen:
      'Tokens, tema claro y oscuro y dieciséis componentes documentados en Storybook. Para comprobar que funcionan juntos, una pantalla real construida solo con ellos: el Operations Dashboard.',
    imagenes: {
      principal: { src: 'capturas/design-system/operaciones', alt: 'Operations Dashboard de Escuadra: tabla de órdenes de servicio con filtros, insignias de estado y resumen, con datos ficticios.' },
      movil: { src: 'capturas/design-system/movil-operaciones', alt: 'Operations Dashboard en un móvil.' },
    },
    caso: {
      introduccion:
        'Escuadra es un sistema de diseño pequeño. El objetivo no era hacer botones bonitos por separado, sino una familia de componentes que funcionen juntos y se vean coherentes en cualquier pantalla.',
      problema:
        'Sin un sistema, cada pantalla decide sus propios colores, espacios y estados. Aparecen tres grises casi iguales, botones que no se parecen entre sí y estados de error que cambian de una página a otra.',
      objetivo:
        'Un conjunto de tokens y componentes reutilizables, documentados y probados, y una pantalla real que demuestre que encajan.',
      rol: 'Diseño del sistema, desarrollo de los componentes, documentación y pruebas.',
      decisiones: [
        { titulo: 'Dos niveles de tokens', texto: 'Los primitivos dicen qué color es (--primary-800). Los semánticos dicen para qué sirve (--color-action-primary). Un componente solo puede usar los segundos.' },
        { titulo: 'Escalas en OKLCH', texto: 'El mismo paso tiene la misma luminosidad en todas las familias de color, así que un 700 es intercambiable entre tonos.' },
        { titulo: 'Colores con significado', texto: 'Mora para actuar, cardenillo para ubicar. Los neutros llevan un poco de mora para que los grises pertenezcan a la marca.' },
        { titulo: 'Capas de CSS', texto: 'Los estilos viven en capas, así que una aplicación puede sobrescribirlos sin !important.' },
        { titulo: 'Claro y oscuro sin destellos', texto: 'Sin elección, sigue al sistema. La elección se guarda y se aplica antes de pintar la página.' },
        { titulo: 'Cada componente, completo', texto: 'Historia, documentación y prueba para cada uno. Si falta alguno, las pruebas lo detectan.' },
      ],
      funciones: [
        { texto: 'Tokens de color, tipografía, espaciado, radios, sombras y movimiento', estado: 'funciona' },
        { texto: 'Temas claro y oscuro', estado: 'funciona' },
        { texto: 'Button, Input, Textarea, Select, Checkbox, RadioGroup y Switch', estado: 'funciona' },
        { texto: 'Badge, Tabs, DataTable, Pagination y EmptyState', estado: 'funciona' },
        { texto: 'Modal, Toast, Tooltip y NavItem', estado: 'funciona' },
        { texto: 'Documentación en Storybook con ejemplos que se pueden copiar', estado: 'funciona' },
        { texto: 'Pruebas de comportamiento, contraste de los dos temas, axe y recorridos en navegador', estado: 'funciona' },
        { texto: 'Operations Dashboard construido con los componentes', estado: 'demostracion', nota: 'Con datos ficticios' },
        { texto: 'Publicación como paquete de npm', estado: 'pendiente', nota: 'Hoy se usa como alias interno' },
      ],
      extras: [
        {
          titulo: 'Cómo se definen los estados',
          puntos: [
            'Los controles definen reposo, cursor encima, pulsado, foco visible y deshabilitado; los que lo necesitan, también error y carga.',
            'Los estados se expresan con tokens semánticos, así funcionan igual en claro y en oscuro.',
            'El contraste de cada pareja de colores se calcula en las pruebas de los dos temas.',
          ],
        },
      ],
      capturas: [
        { src: 'capturas/design-system/operaciones', alt: 'Operations Dashboard en tema claro.', pie: 'Operations Dashboard, tema claro.' },
        { src: 'capturas/design-system/operaciones-oscuro', alt: 'Operations Dashboard en tema oscuro.', pie: 'El mismo dashboard en tema oscuro.' },
        { src: 'capturas/design-system/laboratorio', alt: 'Laboratorio con las medidas y los tokens de los componentes.', pie: 'Laboratorio: medidas y tokens en vivo.' },
        { src: 'capturas/design-system/storybook', alt: 'Documentación del componente Button en Storybook.', pie: 'Documentación en Storybook.' },
        { src: 'capturas/design-system/movil-operaciones', alt: 'Operations Dashboard en un móvil.', pie: 'Dashboard en móvil.' },
      ],
      aprendizajes: [
        'Un sistema de diseño es sobre todo un conjunto de decisiones: los componentes son la consecuencia.',
        'Prohibir que un componente use colores primitivos parece una restricción, pero es lo que hace posible el tema oscuro.',
        'La herramienta automática de accesibilidad no lo ve todo: también hay que recorrer cada componente con el teclado y con zoom.',
      ],
      enlaces: [{ texto: 'Abrir Storybook', url: 'https://gabrielgilbord.github.io/escuadra/storybook/' }],
    },
  },

  /* ─── PUBLICADO · MAI'S STYLE ────────────────────────────── */
  {
    slug: 'mais-style',
    nombre: 'Mai’s Style Estética',
    lema: 'La web de una compañera que hace manicura y nail art',
    categoria: 'Web para una profesional',
    tipo: 'Proyecto publicado',
    estado: { tipo: 'publicado', texto: 'Publicada en Vercel.' },
    grupo: 'publicado',
    demo: 'https://maisnails.vercel.app/',
    incrustable: true,
    tecnologias: ['Next.js', 'Vercel'],
    resumen:
      'La web de Mai: sus trabajos reales, su estudio y una agenda para pedir cita en tres pasos. Ella confirma cada reserva personalmente.',
    imagenes: {
      principal: { src: 'capturas/mais-style/trabajos', alt: 'Galería de trabajos reales de manicura en la web de Mai’s Style Estética.' },
      movil: { src: 'capturas/mais-style/movil-portada', alt: 'Portada de Mai’s Style Estética en un móvil.' },
    },
    caso: {
      introduccion:
        'Mai es una compañera que presta servicios de manicura y nail art. Su web enseña su trabajo y le permite recibir solicitudes de cita sin intermediarios.',
      problema: 'Una profesional que trabaja sola necesita enseñar su trabajo y organizar su agenda sin pasarse el día respondiendo mensajes.',
      objetivo: 'Una web que muestre sus trabajos reales y deje pedir cita en pocos pasos, con Mai confirmando cada reserva.',
      rol: 'Diseño y desarrollo de la web.',
      decisiones: [
        { titulo: 'Solo trabajos reales', texto: 'La galería enseña manicuras hechas por Mai. No hay equipo inventado ni fotos de personas que no existen.' },
        { titulo: 'Reservar en tres pasos', texto: 'Día, hora y datos. El calendario distingue días libres, ocupados y sin abrir, con una leyenda que lo explica.' },
        { titulo: 'La agenda la abre ella', texto: 'Quien visita solicita la cita y Mai la confirma. La web no promete lo que la profesional no ha aceptado.' },
      ],
      funciones: [
        { texto: 'Galería de trabajos reales', estado: 'funciona' },
        { texto: 'Presentación del estudio', estado: 'funciona' },
        { texto: 'Calendario de disponibilidad y solicitud de cita en tres pasos', estado: 'funciona' },
        { texto: 'Cuenta opcional para no repetir los datos', estado: 'funciona' },
      ],
      capturas: [
        { src: 'capturas/mais-style/portada', alt: 'Portada de Mai’s Style Estética con el titular «Nail art que se nota».', pie: 'Portada.' },
        { src: 'capturas/mais-style/trabajos', alt: 'Galería de trabajos reales.', pie: 'Trabajos reales.' },
        { src: 'capturas/mais-style/reserva', alt: 'Calendario para pedir cita.', pie: 'Reserva en tres pasos.' },
        { src: 'capturas/mais-style/movil-portada', alt: 'Portada en un móvil.', pie: 'En el móvil.' },
      ],
      aprendizajes: [],
      aviso: 'Ficha breve: describe lo que se puede comprobar en la web publicada.',
    },
  },
]

/** Proyectos visibles, en el orden de la lista. */
export const proyectosVisibles = proyectos.filter((p) => p.visible !== false)

export const buscarProyecto = (slug: string) => proyectosVisibles.find((p) => p.slug === slug)
