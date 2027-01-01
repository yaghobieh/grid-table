import type { TranslationStrings } from './types';

export const es: TranslationStrings = {
  nav: {
    demos: 'Demos',
    playground: 'Playground',
    themeBuilder: 'Constructor de Temas',
    docs: 'Documentación',
    api: 'API',
    changelog: 'Cambios',
    skills: 'Skills',
    getStarted: 'Comenzar',
    gridTable: 'Grid Table',
    toggleTheme: 'Cambiar tema',
    language: 'Idioma',
  },

  home: {
    badgeText: 'Resumen de páginas, idiomas, sparklines, panel de columnas',
    title: 'Grid Table',
    subtitle: 'El Data Grid de React para ForgeStack',
    typewriterTexts: [
      'Tabla con scroll móvil, diseño apilado opcional, hover más suave.',
      'Paneles financieros y organigramas de RRHH.',
      'Arrastrar y soltar, redimensionar, selección de filas.',
      'Totalmente personalizable vía props.',
      'Sin dependencias. 100% TypeScript.',
    ],
    viewDemos: 'Ver Demos',
    documentation: 'Documentación',
    themeBuilder: 'Constructor de Temas',
    seeItInAction: 'Véalo en Acción',
    seeItDescription: 'Desde paneles financieros hasta organigramas — Grid Table maneja cualquier escenario de datos.',
    interactivePreview: 'Vista previa interactiva',
    launchFinanceDemo: 'Abrir Demo Financiero',
    demosAndExamples: 'Demos y Ejemplos',
    exploreExamples: 'Escenarios reales impulsados por Grid Table.',
    clickToLaunch: 'Clic para abrir →',
    everythingYouNeed: 'Todo lo que Necesitas',
    featureRichDataGrid: 'Data Grid Completo',
    builtForReal: 'Construido para aplicaciones reales — cada función es personalizable vía props.',
    forgeStackEcosystem: 'Ecosistema ForgeStack',
    worksWith: 'Parte del ForgeStack Completo',
    showcaseTitle: 'Míralo',
    showcaseDescription: "Una tabla de personal con oficinas, paginación y un paquete de idioma — 1.1.9.",
    trailerTitle: 'Grid Table 1.1.9',
    showcase: {
      finance: { title: 'Modo Finanzas', description: 'Cotizaciones en tiempo real, gráficos, P&L en vivo — datos que nunca duermen.' },
      hr: { title: 'RRHH y Datos Jerárquicos', description: 'Organigramas, expandir/contraer, jerarquía — visualiza tu organización.' },
      effects: { title: 'Efectos de Tabla', description: 'Animaciones de orden, entrada de filas, acentos hover — configurable vía tableEffects.' },
      lazyLoad: { title: 'Carga Diferida', description: 'Scroll infinito, carga por lotes, esqueletos — maneja 100k+ filas.' },
    },
    demoPreview: {
      finance: 'AAPL +2.34%  ·  MSFT −0.12%  ·  GOOG +1.87%',
      hr: 'CEO → VP Ing → Sr. Dev → Jr. Dev',
      basic: 'Ordenar · Filtrar · Paginar · Seleccionar · Arrastrar',
      themeBuilder: '🎨  fondo · acento · borde · radio',
      'theme-playground': 'Color · tipo · espacio · grid en vivo',
      'release-1-1-9': "Pregunta a tu tabla · datos del servidor · gráficos · Excel",
      'release-1-1-8': 'Edición masiva · cabeceras anidadas · filtro propio · ventana de columnas',
      'release-1-1-7': 'Idioma · páginas · sparkline · panel',
      'release-1-1-6': 'Encabezado · columnas · col[1] · col[4]',
      'release-1-1-5': 'Pivot · comentarios · altura · span',
      'release-1-1-4': 'Autosize · chips · buscar · series',
      'touch-gestures': 'Deslizar · pulsación larga',
      'enterprise-grid': 'Rango · copiar · fill · exportar',
      'infinite-scroll': 'Bloques de filas · total',
      features: 'Selección · estado · exportar · fila fija',
      'pinned-row-groups': 'Grupos · suma · promedio',
      'column-formula-engine': 'profit = revenue - cost',
      'saved-views': 'Orden · filtros · anchos · página',
      'advanced-filter-builder': 'Grupos AND / OR',
      accessibility: 'Flechas · Enter · Escape',
      'master-detail': 'Expandir fila · líneas anidadas',
      'persisted-state': 'Página guardada',
      'server-driven': 'Un página · total en el servidor',
      'column-grouping': 'Cabeceras colspan',
      virtualization: 'Filas en ventana · lotes',
    },
    viewLive: 'Ver en Vivo →',
    ecosystemBanner: 'Totalmente compatible con todo el ecosistema ForgeStack.',
    visitForgeStack: 'Visitar ForgeStack',
    staff: {
      i18n: 'Totalmente internacionalizable',
      renderers: 'Renderizadores fáciles',
      paging: 'Paginación muy rápida',
      language: 'Idioma',
      multiSort: 'Orden por varias columnas',
      selection: 'Selecciona filas',
      search: 'Busca en cada columna',
    },
    marqueeItems: [
      "1.1.9 — pregunta a tu tabla, datos del servidor, Excel, gráficos",
      '1.1.8 — edición masiva, cabeceras anidadas, filtros propios, ventana de columnas',
      'Tabla con scroll móvil por defecto · apilado opcional',
      'lazyLoad por lotes en regiones largas',
      'MIT · @forgedevstack/grid-table · TypeScript primero',
    ],
  },

  stats: {
    features: 'Funciones',
    dependencies: 'Dependencias',
    bundleSize: 'Tamaño',
    typescript: 'TypeScript',
  },

  features: {
    sort: { title: 'Animaciones de Orden', description: 'Transiciones suaves al ordenar columnas — rotación de flechas, resaltado de columnas y efectos flash.' },
    tree: { title: 'Datos Jerárquicos', description: 'Datos jerárquicos con expandir/contraer, niveles de indentación y relaciones padre-hijo.' },
    filter: { title: 'Filtrado Avanzado', description: 'Filtrado a nivel de columna y global con 12+ operadores, funciones personalizadas y panel de filtros.' },
    drag: { title: 'Arrastrar y Soltar', description: 'Reordena columnas arrastrando, con retroalimentación visual y umbral para prevenir movimientos accidentales.' },
    theme: { title: 'Constructor de Temas', description: 'Personaliza cada aspecto — colores, fuentes, espaciado, bordes. Exporta código listo para usar.' },
    responsive: { title: 'Diseño Responsivo', description: 'Por defecto scroll horizontal mantiene la tabla completa; mobileLayout="stacked" para tarjetas. Cajón de filtros en pantallas pequeñas.' },
    selection: { title: 'Selección de Filas', description: 'Selección simple y múltiple con casillas, seleccionar todo y estado indeterminado.' },
    pagination: { title: 'Paginación', description: 'Paginación incorporada con tamaños de página personalizables, botones de primero/último.' },
    resize: { title: 'Redimensionar Columnas', description: 'Arrastra los bordes de las columnas para redimensionar con restricciones de ancho mín/máx.' },
    expand: { title: 'Expansión de Filas', description: 'Expande filas para mostrar contenido detallado con funciones de renderizado personalizadas.' },
    skeleton: { title: 'Carga Esqueleto', description: 'Hermoso marcador de posición de carga animado que coincide con la estructura de la tabla.' },
    typescript: { title: 'TypeScript Completo', description: 'Soporte de tipos genéricos, verificación de tipos estricta y definiciones de tipos exportadas.' },
  },

  demos: {
    finance: { title: 'Finanzas', description: 'Datos financieros en tiempo real con P&L, gráficos y cotizaciones en vivo.' },
    hr: { title: 'RRHH / Organigrama', description: 'Datos jerárquicos de empleados con vista de árbol, expandir/contraer y líneas de reporte.' },
    basic: { title: 'Tabla Básica', description: 'Tabla completa con ordenamiento, filtrado, paginación y selección de filas.' },
    features: {
      title: 'Novedades',
      description:
        'Menú contextual, barra de estado, exportación, navegación por teclado, reordenar filas, datos en árbol, deshacer/rehacer, filas congeladas, modo impresión. En pantallas estrechas el grid usa scroll horizontal por defecto; el diseño apilado solo si quieres filas tipo tarjeta.',
    },
    'theme-playground': { title: 'Tema y Playground', description: 'Constructor de temas y playground en un solo lugar.' },
    accessibility: { title: 'Accesibilidad', description: 'Navegación por teclado y patrones para lectores de pantalla.' },
    'master-detail': {
      title: 'Maestro-detalle',
      description:
        'Usa enableRowExpansion con renderRowExpansion para incrustar partidas, vistas previas o un segundo grid.',
    },
    'persisted-state': {
      title: 'Paginación persistente',
      description:
        'La página y el tamaño se restauran desde localStorage al cargar y se actualizan en cada cambio. Extiende el mismo patrón a la URL o a preferencias en el backend.',
    },
    'server-driven': {
      title: 'Paginación en servidor',
      description:
        'Pasa solo la página actual en data, activa manualPagination y totalRowCount, y vuelve a pedir datos en onPageChange. Orden y filtros sobre el dataset completo deben aplicarse en el servidor en producción.',
    },
    'column-grouping': {
      title: 'Cabeceras de grupo de columnas',
      description:
        'Cabeceras colspan nativas con columnGroups + alignColumnGroups — Catalog y Performance abarcan sus columnas hijas.',
    },
    'release-1-1-9': { title: "Pregunta a tu tabla, datos del servidor y gráficos", description: "Filas del servidor, árbol diferido, exportación a Excel, escalas de color, gráficos desde una selección, renombrar cabeceras y una ref imperativa." },
    'release-1-1-8': {
      title: 'Edición masiva, cabeceras anidadas y ventana de columnas',
      description: 'Un valor en la selección, grupos anidados, filtro propio, columnas en ventana y un pivot desde el servidor.',
    },
    'release-1-1-7': {
      title: 'Idiomas, páginas y paneles',
      description: 'Idiomas, resumen de páginas, columnas que se pliegan, panel, sumas de selección, sparklines y plugins.',
    },
    'release-1-1-6': {
      title: 'Colores de cabecera y columnas',
      description:
        'GridTableTheme independiente y theme en GridTable — encabezado, todas las columnas y columnas sueltas como col[1, 4].',
    },
    'release-1-1-5': {
      title: 'Pivot, comentarios y altura',
      description:
        'Pivot-lite, zona de agrupación, comentarios, altura de fila, span, densidad Bear, RTL y anuncios de rango.',
    },
    'touch-gestures': {
      title: 'Gestos táctiles',
      description: 'Acciones al deslizar y menú con pulsación larga, más cómo simularlos en escritorio.',
    },
        'release-1-1-4': {
      title: 'Autosize, chips y filtros',
      description:
        'Autosize del divisor, autosize-all, size-to-fit, chips de filtro, menú de columna, selector, filtros flotantes, cortar, series y búsqueda.',
    },
    'enterprise-grid': {
      title: 'Grid empresarial',
      description:
        'Selección de rango, fill handle, filtros set/fecha, exportScope, flash cells, applyTransaction y gestos táctiles.',
    },
    'infinite-scroll': {
      title: 'Scroll infinito (SSRM)',
      description:
        'Carga por bloques con onLoadBlock — distinto de lazyLoad, virtualize y manualPagination.',
    },
    virtualization: {
      title: 'Listas grandes y lazy load',
      description: 'Miles de filas en memoria con lazyLoad que revela lotes al scroll—ajusta initialRows, batchSize y maxHeight.',
    },
    themeBuilder: { title: 'Constructor de Temas', description: 'Personaliza cada color, fuente y espaciado — exporta código para tu proyecto.' },
  },

  tags: {
    popular: 'Popular',
    new: 'Nuevo',
    interactive: 'Interactivo',
    guide: 'Guía',
    pattern: 'Patrón',
  },

  footer: {
    partOfForgeStack: 'Parte de ForgeStack',
    mitLicense: 'Licencia MIT',
    builtWith: 'Construido con',
    ecosystemText: 'Grid Table, Bear UI, Harbor, Synapse, Compass, Relay, Crucible y Forge CLI son parte del',
  },

  themeBuilderPage: {
    title: 'Constructor de Temas',
    description: 'Personaliza cada color, fuente y espaciado. Vista previa en vivo y exporta código listo para usar.',
    presets: 'Preajustes',
    colors: 'Colores',
    layout: 'Diseño',
    background: 'Fondo',
    foreground: 'Texto Principal',
    accent: 'Acento',
    border: 'Borde',
    headerBg: 'Fondo Encabezado',
    headerText: 'Texto Encabezado',
    rowHover: 'Hover de Fila',
    fontSize: 'Tamaño de Fuente',
    radius: 'Radio',
    spacing: 'Espaciado',
    stripedRows: 'Filas Rayadas',
    mode: 'Modo',
    dark: 'Oscuro',
    light: 'Claro',
    livePreview: 'Vista Previa',
    exportCode: 'Exportar Código',
    hideCode: 'Ocultar Código',
  },

  docsPage: {
    documentation: 'Documentación',
    pageNotFound: 'Página No Encontrada',
    pageNotFoundDesc: 'La página de documentación no existe.',
    goToGettingStarted: 'Ir a Comenzar',
    apiReference: 'Referencia de API',
    apiDescription: 'Referencia completa para todos los props de Grid Table, definiciones de columnas y hooks.',
    selectSection: 'Seleccionar Sección',
    prop: 'Prop',
    type: 'Tipo',
    default: 'Defecto',
    description: 'Descripción',
    required: 'requerido',
  },

  financeDemo: {
    title: 'Panel Financiero',
    description: 'Datos bursátiles en tiempo real con gráficos, ratios P/E y rangos de 52 semanas.',
    live: 'EN VIVO',
    pause: 'Pausar',
    resume: 'Reanudar',
    refresh: 'Actualizar',
  },

  hrDemo: {
    title: 'RRHH / Organigrama',
    description: 'Datos jerárquicos de empleados con vista de árbol, expandir/contraer y líneas de reporte.',
    expandAll: 'Expandir Todo',
    collapseAll: 'Contraer Todo',
    employees: 'empleados',
  },

  basicDemo: {
    title: 'Tabla Básica',
    description: 'Tabla completa con ordenamiento, filtrado, paginación, arrastrar y soltar, y selección de filas.',
    mobileHint: 'Por debajo del ancho de escritorio este demo usa mobileLayout="stacked" (filas en tarjetas). Redimensiona o usa el modo dispositivo para compararlo con la tabla con scroll horizontal por defecto.',
    testLoading: 'Probar Carga',
    rows: 'filas',
  },

  featuresDemo: {
    badge: 'v1.1.4',
    title: 'Escaparate de funciones',
    description:
      'Grids interactivos para menú contextual, barra de estado, exportación, teclado, reordenar, árbol, deshacer/rehacer, filas congeladas e impresión. Las APIs 1.1.x tienen demos dedicados.',
    relatedTitle: 'Explorar demos dedicados',
    relatedDescription: 'Las superficies 1.1.x ya enviadas tienen rutas propias — ábrelas en lugar de tratarlas como “planificadas”.',
    relatedLinks: {
      'release-1-1-4': {
        title: 'Autosize, chips y filtros',
        summary: 'Autosize, chips, menú/selector de columnas, filtros flotantes, cortar, series y búsqueda.',
      },
      'enterprise-grid': {
        title: 'Grid empresarial',
        summary: 'Copia/pega de rango, Shift+flechas, Tab al editar, fill handle, exportScope, gestos táctiles.',
      },
      'infinite-scroll': {
        title: 'Scroll infinito (SSRM)',
        summary: 'Carga por bloques con onLoadBlock — aparte de lazyLoad y virtualize.',
      },
      'pinned-row-groups': {
        title: 'Grupos fijados',
        summary: 'Cabeceras por grupo y pies agregados fijados al scroll.',
      },
      'saved-views': {
        title: 'Vistas guardadas',
        summary: 'Presets con nombre para orden, filtros, columnas y densidad.',
      },
    },
    sections: [
      {
        title: 'Menú contextual, barra de estado y exportación',
        description: 'Clic derecho en una celda para acciones rápidas. El pie muestra conteos y agregaciones. Exporta a CSV, Excel, JSON o PDF.',
      },
      {
        title: 'Reordenar filas, deshacer/rehacer y teclado',
        description:
          'Arrastra filas para reordenar. Edita celdas con deshacer/rehacer (Ctrl+Z/Y). Flechas, Enter para editar, Escape para cancelar.',
      },
      {
        title: 'Datos en árbol — filas jerárquicas',
        description: 'Anida datos con flechas expandir/contraer e indentación automática.',
      },
      {
        title: 'Filas congeladas e impresión',
        description: 'Fija filas resumen al fondo. Usa el icono de impresión en la barra para una vista imprimible.',
      },
    ],
  },

  release114Demo: {
    title: 'Autosize, chips y filtros',
    description:
      'Paquete local — prueba las superficies 1.1.4. El portal resuelve @forgedevstack/grid-table desde el código fuente.',
    bullets: [
      'Doble clic en el divisor, o Autosize all / Size to fit en la barra.',
      'Filtra Región o Estado (busca en la lista set). Los chips aparecen encima.',
      'Menú ⋮ del encabezado: autosize, pin, ocultar. El botón Columns cambia visibilidad.',
      'Fila de filtros flotantes. Ctrl/Cmd+F enfoca la búsqueda.',
      'Selecciona Qty y arrastra el fill handle para 10, 20, 30… Corta con Ctrl/Cmd+X.',
    ],
  },

  enterpriseGridDemo: {
    title: 'Grid empresarial',
    description:
      'Arrastra para seleccionar un rango; copia con Ctrl/Cmd+C o pega con Ctrl/Cmd+V; Shift+flechas amplía el rango; Escape lo limpia. Tab confirma la edición y salta a la siguiente celda editable. Rellena con el handle o Ctrl/Cmd+D. El pin del encabezado fija columnas. Táctil: desliza a la izquierda y mantén pulsado para el menú.',
    exportScopeLabel: 'exportScope',
    addRow: 'Añadir fila (flash)',
    filtersHint: 'Abre el filtro de Región/Estado para checkboxes set, o Fecha de envío para un rango from/to. exportScope="selected" sin filas es un no-op.',
    swipeCopy: 'Copiar',
    swipeDelete: 'Eliminar',
    sections: {
      range: {
        title: 'Rango, fill handle, filtros y exportScope',
        description: 'Selecciona celdas, copia/pega o rellena, luego exporta con el alcance elegido. Flash cells resalta ediciones.',
      },
    },
  },

  infiniteScrollDemo: {
    title: 'Scroll infinito (SSRM)',
    description: 'Desplázate al final para cargar el siguiente bloque con onLoadBlock. totalRowCount indica cuántos bloques quedan.',
    compareHint:
      'Usa infiniteScroll para bloques del servidor. Prefiere lazyLoad si todas las filas ya están en memoria, virtualize para DOM en ventana y manualPagination para botones de página.',
    loading: 'Cargando siguiente bloque…',
  },

  accessibilityDemo: {
    badge: 'A11y',
    title: 'Accesibilidad',
    description:
      'Grid Table expone roles en el contenedor, admite teclado entre celdas, Enter para editar y Escape para cancelar. Añade anillos de foco visibles y prueba con VoiceOver o NVDA.',
    bullets: [
      'Activa keyboardNavigation para flechas, Inicio, Fin, RePág, AvPág.',
      'Mantén filtros y acciones de barra como elementos button (Bear lo cubre).',
      'No quites los contornos de foco sin sustituirlos por un anillo de alto contraste.',
      'En expansión de filas, asegura nombre accesible en el control de expandir.',
    ],
  },

  release119Demo: {
    title: "Pregunta a tu tabla, datos del servidor y gráficos",
    description: "Filas del servidor, árbol diferido, exportación a Excel, escalas de color, gráficos desde una selección, renombrar cabeceras y una ref imperativa.",
    bullets: ["Escribe “north over 1000, highest first” en la caja. Esta demo usa un analizador local; conecta tu propio modelo.", "Arrastra sobre las celdas de Revenue para graficarlas.", "Usa el lápiz de una cabecera para renombrar la columna.", "dataSource carga una página cada vez y la guarda en caché.", "Expande una carpeta para cargar sus hijos.", "La columna Profit es una fórmula, evaluada sin eval.", "Barras de datos, escala de color y una regla para márgenes negativos."],
    sortRevenue: "Ordenar por ingresos",
    clearSort: "Quitar orden",
    exportCsv: "Exportar CSV",
    askPlaceholder: "Prueba: north over 1000, highest first",
    serverTitle: "Datos del servidor",
    treeTitle: "Árbol diferido",
    mainTitle: "Formato, gráficos, preguntas, renombrar, ref y eventos",
    eventsLabel: "Eventos",
    fixesTitle: "Corregido en 1.1.9",
    fixes: ["La exportación CSV y el portapapeles ya no permiten que una celda se ejecute como fórmula; el CSV mantiene el texto Unicode en Excel.", "Las fórmulas de columna ya no ejecutan JavaScript y aceptan valores negativos.", "El título de impresión y PDF se escapa.", "Los filtros mayor, menor, entre y en ahora filtran por valor.", "onRowSelect, onSort, onFilter, onError, conditionalFormat y tableRef ahora funcionan.", "La tabla expone role=\"grid\" con índices de fila y columna.", "Los imports grid-table/hooks y grid-table/context ya resuelven.", "El paquete se marca \"use client\"; se declara React 18 o superior."],
  },

  release118Demo: {
    title: 'Edición masiva, cabeceras anidadas y ventana de columnas',
    description: 'Guarda un valor en la selección, añade una cabecera padre, dibuja tu filtro, recorta columnas anchas y devuelve un pivot con onQuery.',
    bullets: [
      'bulkEdit escribe el valor guardado en el rango, o en las filas seleccionadas.',
      'parentId en columnGroups añade una fila de cabecera sobre las etiquetas.',
      'filterType custom y renderFilter sustituyen el cuerpo del filtro.',
      'virtualize.columnThreshold mantiene las columnas fijadas y recorta el resto.',
      'pivot.onQuery devuelve filas y columnas y omite la agregación en memoria.',
    ],
    pivotTitle: 'Pivot del servidor',
    savedValue: 'Último valor guardado',
  },

  release117Demo: {
    title: 'Idiomas, páginas y paneles',
    description: 'Paquetes de idioma, frase de paginación, columnas que se ocultan en pantallas estrechas, panel lateral, sumas de la selección, sparklines y un plugin.',
    bullets: [
      'locale="es" o locale="he" cambia los textos del grid, incluido Mostrando {from} a {to} de {total}.',
      'responsive oculta columnas de menor prioridad y las lista bajo la fila.',
      'columnToolPanel muestra, oculta y fija columnas.',
      'Las agregaciones del statusBar pueden usar scope: "selected".',
      'column.sparkline dibuja un array numérico. La prop features añade UI de barra o estado.',
    ],
    selectedSum: 'Salario seleccionado',
    toolPanel: 'Panel de columnas',
  },

  release116Demo: {
    title: 'Colores de cabecera y columnas',
    description:
      'El aspecto del grid es independiente. Envuelve tablas con GridTableTheme o pasa theme en GridTable. El encabezado, todas las columnas y col[1] / col[4] tienen tokens propios.',
    bullets: [
      'GridTableTheme aplica tokens a cada tabla dentro del provider.',
      'El mismo objeto funciona en GridTable theme — gana sobre el provider.',
      'header estiliza cada celda de encabezado; columns estiliza el cuerpo.',
      'col[1] y col[4] son columnas visibles 1-based (SKU e Amount en este demo).',
    ],
  },

  release115Demo: {
    title: 'Pivot, comentarios y altura',
    description:
      'Agrupa soltando un encabezado, pivota en el cliente, deja notas y escucha el anuncio de rango. Prueba hebreo para RTL.',
    bullets: [
      'Suelta Región o Producto en la zona — las chips quitan el campo.',
      'Activa pivot para Región × Trimestre con suma de Amount.',
      'La esquina verde es un comentario. Las notas crecen con auto height.',
      'Selecciona un rango — la región viva anuncia el recuento. Rellena con Ctrl/Cmd+D.',
    ],
    pivotToggle: 'Pivot-lite',
  },

  touchGesturesDemo: {
    title: 'Gestos táctiles',
    description:
      'Desliza una fila para ver acciones. Pulsación larga abre el menú. En escritorio usa el modo dispositivo de DevTools.',
    steps: [
      'Chrome: DevTools → barra de dispositivo → elige un teléfono → desliza a la izquierda.',
      'Safari: Develop → Responsive Design Mode y arrastra como toque.',
      'Pulsación larga (~500 ms) abre el mismo menú que el clic derecho.',
      'El demo enterprise también incluye gestos; esta ruta es la guía de QA.',
    ],
    swipeCopy: 'Copiar',
    swipeDelete: 'Eliminar',
  },


  themePlaygroundPage: {
    title: 'Theme Builder y Playground',
    description:
      'Ajusta tokens en el Theme Builder y luego refleja props en código. Usa el Playground para alternar props y copiar el JSX generado de GridTable.',
    cardThemeTitle: 'Theme Builder',
    cardThemeDescription: 'Colores, tipografía, espaciado — exporta temas compatibles con Bear.',
    cardThemeCta: 'Abrir Theme Builder →',
    cardPlayTitle: 'Playground',
    cardPlayDescription: 'Interruptores de props en vivo con JSX listo para copiar.',
    cardPlayCta: 'Abrir Playground →',
  },

  demoCodeTitles: {
    basic: 'Copiar — boceto de grid completo',
    features: 'Copiar — grid de productos (menú contextual, barra de estado, exportación, fila congelada)',
    finance: 'Copiar — grid estilo finanzas (hover más suave)',
    hr: 'Copiar — patrón RRHH (expandir personalizado; o treeData)',
    accessibility: 'Copiar — teclado + edición',
    masterDetail: 'Copiar — render de expansión',
    persisted: 'Copiar — guardar página en localStorage',
    server: 'Copiar — patrón de paginación manual',
    columnGrouping: 'Copiar — columnGroups + alignColumnGroups',
    virtualization: 'Copiar — lazyLoad + opciones',
    themePlayground: 'Copiar — boceto de integración',
    enterpriseGrid: 'Copiar — grid empresarial (rango, fill, exportScope)',
    infiniteScroll: 'Copiar — infiniteScroll por bloques',
    release114: 'Copiar — novedades 1.1.4 (autosize, chips, cortar, series)',
    release115: 'Copiar — novedades 1.1.5',
    release116: 'Copiar — tema 1.1.6 (GridTableTheme, header, col[1, 4])',
    release117: 'Copiar — funciones 1.1.7 (locale, panel, sparkline, plugin)',
    release118: 'Copiar — edición masiva, cabeceras, filtro propio, ventana de columnas',
    release119: "Copiar — ref, formato, gráficos, preguntas, dataSource",
    touchGestures: 'Copiar — gestos táctiles',
  },

  demosIndex: {
    title: 'Demos y Ejemplos',
    description: 'Explora demos interactivos que muestran Grid Table en escenarios del mundo real — desde paneles financieros hasta organigramas de RRHH.',
    viewDemo: 'Ver Demo',
    whatsNew: 'Novedades de',
    seeAllFeatures: 'Ver todas las funciones en acción',
    releaseHighlights: [
      'Resumen de páginas y paquetes de idioma en / es / he',
      'Columnas de menor prioridad se pliegan en pantallas estrechas',
      'Panel de columnas para mostrar, ocultar y fijar',
      'Sumas de selección, sparklines y plugins de features',
      'Tabla de personal en inicio y /demos/release-1-1-7',
    ],
  },

  savedViewsDemo: {
    title: 'Vistas guardadas',
    description: 'Cambia presets con nombre que restauran orden, filtros, columnas ocultas y densidad.',
  },

  advancedFilterDemo: {
    title: 'Constructor de filtros avanzado',
    description: 'Crea reglas AND/OR anidadas con el panel FilterBuilder integrado.',
  },

  pinnedRowGroupsDemo: {
    title: 'Grupos fijados + pies agregados',
    description:
      'Pasa rowGroups con by, footer (p. ej. sum:amount) y pinned: true. Las filas de detalle hacen scroll; la cuadrícula genera un pie por grupo (Finance Total, Marketing Total) y lo fija al fondo del cuerpo. Distinto del total global en la barra de estado.',
    explainerTitle: 'Qué estás viendo',
    explainerItems: [
      'Filas de detalle agrupadas por la columna group — Finance, Marketing, Operations.',
      'Los pies son filas sintéticas generadas por la cuadrícula, no están en tus datos.',
      'Finance Total / Marketing Total / Operations Total suman amount por grupo.',
      'Al hacer scroll, los pies fijados permanecen visibles al fondo del área de scroll.',
      'Total Amount en la barra de estado es el gran total de todas las filas de detalle.',
    ],
    scrollHint: 'Consejo: desplázate dentro del cuerpo de la tabla para ver los pies fijados.',
  },

  formulaDemo: {
    title: 'Motor de fórmulas de columna',
    description: 'Columnas calculadas a partir de campos base con expresiones seguras.',
  },

  virtualizationDemo: {
    title: 'Listas grandes y lazy load',
    lead: 'La muestra mantiene 500 filas en memoria mientras lazyLoad las muestra por lotes al hacer scroll. Cambia preajustes o números, desactiva lazyLoad para cargar todo de golpe, y usa el tour para recorrer la UI.',
    presets: 'Preajustes',
    presetDense: 'Denso (rápido)',
    presetDefault: 'Por defecto',
    presetHeavy: 'Lotes grandes',
    initialRows: 'initialRows',
    batchSize: 'batchSize',
    maxHeight: 'maxHeight (px)',
    lazyEnabled: 'lazyLoad.enabled',
    virtualizeEnabled: 'virtualize (ventana)',
    startTour: 'Tour de controles',
    tourToolbarTitle: 'Ajustes de lazy load',
    tourToolbarBody: 'Cambia preajustes o edita números. Lotes pequeños se sienten más ágiles; los grandes reducen revelados al scroll.',
    tourGridTitle: 'Desplaza el cuerpo',
    tourGridBody: 'Solo las filas cargadas renderizan; baja para traer el siguiente lote hasta montar todas.',
  },

  changelog: {
    title: 'Historial de Cambios',
    description: 'Cada versión, cada mejora — registrada aquí.',
    latest: 'Última',
    versions: {
      '1.1.9': { highlights: ["Nuevo: Pregunta a tu tabla: una frase se convierte en filtros y orden, con tu propio modelo", "Nuevo: Datos del servidor con caché y árbol diferido", "Nuevo: Exportación .xlsx real, escalas de color, barras de datos y gráficos", "Nuevo: Renombrar cabeceras y tableRef imperativa", "Corregido: La exportación CSV y el portapapeles ya no permiten que una celda se ejecute como fórmula; el CSV mantiene el texto Unicode en Excel.", "Corregido: Las fórmulas de columna ya no ejecutan JavaScript y aceptan valores negativos.", "Corregido: El título de impresión y PDF se escapa.", "Corregido: Los filtros mayor, menor, entre y en ahora filtran por valor.", "Corregido: onRowSelect, onSort, onFilter, onError, conditionalFormat y tableRef ahora funcionan.", "Corregido: La tabla expone role=\"grid\" con índices de fila y columna.", "Corregido: Los imports grid-table/hooks y grid-table/context ya resuelven.", "Corregido: El paquete se marca \"use client\"; se declara React 18 o superior.", "/demos/release-1-1-9"] },
      '1.1.8': {
        highlights: [
          'La edición masiva escribe un valor en un rango o en las filas seleccionadas',
          'Grupos de columnas anidados con parentId',
          'Cuerpo de filtro propio con renderFilter',
          'Virtualización de columnas en tablas anchas',
          'El row span continúa en la primera fila visible',
          'pivot.onQuery puede devolver filas ya agregadas',
          '/demos/release-1-1-8',
        ],
      },
      '1.1.7': {
        highlights: [
          'Resumen de paginación: Mostrando {from} a {to} de {total}',
          'Paquetes de idioma en, es y he con la prop locale',
          'Columnas de menor prioridad se pliegan en pantallas estrechas',
          'Panel de columnas para mostrar, ocultar y fijar',
          'Las sumas de la barra de estado pueden usar las filas seleccionadas',
          'Celdas sparkline y plugins de features',
          'Tabla de personal en inicio y /demos/release-1-1-7',
        ],
      },
      '1.1.6': {
        highlights: [
          'Provider GridTableTheme — el color del grid ya no envuelve BearProvider',
          'theme en GridTable acepta header, columns y tokens col[n]',
          'Tokens 1-based: col[1], col[4] estilizan una columna visible',
          'themeOverride.colors sigue mapeando a variables --gt-*',
          'Docs de theming y /demos/release-1-1-6',
        ],
      },
      '1.1.5': {
        highlights: [
          'Pivot-lite: agregaciones cliente filas × columnas',
          'Arrastra un encabezado a la zona de grupos',
          'Comentarios, altura automática y span de celdas',
          'Densidad Bear, RTL y región viva de rango/relleno',
          'Demo dedicada de gestos táctiles',
        ],
      },
      '1.1.4': {
        highlights: [
          'Doble clic en el divisor del encabezado ajusta la columna al texto más largo',
          'Autosize all, size-to-fit, chips, menú de columna y selector de columnas',
          'Filtros flotantes, buscar con Ctrl/Cmd+F, búsqueda set, corte y series',
          'Fill handle con virtualize escribe las filas absolutas correctas tras el scroll',
          'Demo del portal en /demos/release-1-1-4',
        ],
      },
      '1.1.3': {
        highlights: [
          'Fix virtualize: bodyRows en ventana con offset de índice absoluto',
          'Copia de rango (Ctrl/Cmd+C), Shift+flechas, Escape limpia la selección',
          'Tab confirma edición y avanza; pin en encabezado + sombras de borde',
          'Export respeta orden/ocultas; selected vacío es no-op',
          'Portal y docs actualizados para 1.1.3',
        ],
      },
      '1.1.2': {
        highlights: [
          'Fill handle + Ctrl/Cmd+D para rellenar hacia abajo en selección de rango',
          'Gestos táctiles: swipeActions y longPressContextMenu',
          'Portal: demos enterprise e infinite scroll; colspan real en column grouping',
          'API reference con filterType set/date y hooks 1.1.x',
          'Playwright de interacción para rango, filtro set y exportScope',
        ],
      },
      '1.1.1': {
        highlights: [
          'exportScope — filas en exportar/copiar/imprimir: all, filtered, sorted o selected',
          'Filtros set y fecha, grupos expandibles, selección de rango + pegado desde portapapeles',
          'Scroll infinito (estilo SSRM), cabeceras de grupo de columnas, flash cells, applyTransaction',
          'Sincronización URL de vistas, página Skills, Husky pre-commit + Playwright',
          'Docs de funciones enterprise; demo de grupos con cabeceras colapsables',
        ],
      },
      '1.1.0': {
        highlights: [
          'Vistas guardadas — presets con orden, filtros, columnas, paginación y densidad',
          'Constructor de filtros avanzado — reglas AND/OR anidadas con FilterBuilder',
          'Grupos de filas fijados — agrupar por campo con pies agregados al fondo',
          'Motor de fórmulas de columna — columnas calculadas con expresiones seguras',
          'Virtualización por ventana — virtualize renderiza solo filas visibles',
          'Grupos de columnas, formato condicional, master-detail, densidad, persistencia',
        ],
      },
      '1.0.9': {
        highlights: [
          'mobileLayout — scroll horizontal por defecto en pantallas pequeñas',
          'manualPagination + totalRowCount para paginación en servidor',
          'Portal: hub Theme & Playground, nuevos demos, documentación de patrones',
          'Hover más suave; iconos táctiles; corrección popstate en Forge Compass',
        ],
      },
      '1.0.7': {
        highlights: [
          'Navegación por teclado',
          'Menú contextual, datos en árbol, barra de estado',
          'Reordenar filas, export Excel/PDF, portapapeles, deshacer/rehacer',
          'Fijar columnas, filas congeladas, modo impresión',
        ],
      },
      '1.0.6': {
        highlights: [
          'Edición de celdas, export CSV/JSON, Playground interactivo',
          'Búsqueda Cmd+K, changelog, efectos, lazy load, demos Finance y HR',
          'Theme Builder e internacionalización',
        ],
      },
      '1.0.2': {
        highlights: ['Migración a SCSS', 'CSS compilado incluido', 'Orden de exports en package.json'],
      },
      '1.0.1': {
        highlights: ['Primera publicación npm con alcance @forgedevstack'],
      },
      '1.0.0': {
        highlights: [
          'Lanzamiento inicial',
          'Ordenar, filtrar, paginar',
          'Arrastrar columnas, redimensionar',
          'Selección y expansión de filas',
          'Drawer móvil, tema claro/oscuro',
        ],
      },
    },
  },

  skillsPage: {
    badge: 'Agentes Cursor',
    title: 'Skills',
    description: 'Da a tu asistente IA conocimiento profundo de Grid Table, demos del portal y flujos de release.',
    installTitle: 'Instalar',
    installDescription: 'Los skills viven en grid-table/.cursor/skills/. Abre el proyecto en Cursor — se activan al referenciarlos o usar /grid-table-code-review.',
    includedTitle: 'Qué incluye',
    examplesTitle: 'Ejemplos de prompts',
    copy: 'Copiar',
    copied: '¡Copiado!',
    copyFor: 'Copiar para',
  },

  playground: {
    title: 'Playground',
    description: 'Activa props, efectos y temas — ve el resultado en vivo.',
    props: 'Props',
    effects: 'Efectos',
    theme: 'Tema',
    reset: 'Restaurar valores',
    generatedCode: 'Código Generado',
    livePreview: 'Vista Previa',
  },

  common: {
    demos: 'Demos',
    back: 'Volver',
    modeLabel: 'modo',
  },
};
