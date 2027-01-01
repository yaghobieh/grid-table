// Home page strings per portal locale.
const en = {
  "title": "The React data grid for real work",
  "lead": "Sort, filter, edit, chart and export. Ask your table a question, or load rows from your server.",
  "start": "Get started",
  "demos": "View demos",
  "copy": "Copy",
  "copied": "Copied",
  "ask": "Ask your table: highest salaries in London",
  "tabs": {
    "all": "Everything",
    "server": "Server data",
    "tree": "Tree",
    "pivot": "Pivot"
  },
  "features": {
    "selection": "Selection",
    "editing": "Inline edit",
    "dataBars": "Data bars",
    "colorScale": "Color scale",
    "rangeChart": "Range chart",
    "rowGroups": "Row groups",
    "rtl": "RTL"
  },
  "video": "See it in action",
  "newTitle": "New in 1.1.9",
  "news": [
    [
      "Ask your table",
      "A sentence becomes filters and sorting, using your own AI model."
    ],
    [
      "Server data",
      "Paging, sorting and filtering from your API, with lazy tree rows."
    ],
    [
      "Charts and formatting",
      "Chart selected cells. Add data bars and color scales."
    ],
    [
      "Safer export",
      "Real Excel files, and CSV that will not run a cell as a formula."
    ]
  ],
  "speedTitle": "Try it with 100,000 rows",
  "speedText": "Only the rows on screen are drawn. Load them, then scroll and sort.",
  "load": "Load 100,000 rows",
  "live": "Live updates",
  "themeTitle": "Make it yours",
  "themeText": "The grid above changes as you pick.",
  "palettes": {
    "forest": "Forest",
    "ocean": "Ocean"
  },
  "densities": {
    "compact": "Compact",
    "comfortable": "Comfortable",
    "spacious": "Spacious"
  },
  "releases": "Releases",
  "notes": [
    [
      "1.1.9 · Jan 2027",
      "Ask your table, server data, Excel export, charts."
    ],
    [
      "1.1.8 · Nov 2026",
      "Bulk edit, nested headers, custom filters, column windows."
    ],
    [
      "1.1.7 · Oct 2026",
      "Languages, paging summary, column panel, sparklines."
    ]
  ],
  "questions": "Questions",
  "faq": [
    [
      "Is it free?",
      "Yes. It is MIT licensed, with no paid tier."
    ],
    [
      "What does it depend on?",
      "React 18 or newer, Bear UI and clsx."
    ],
    [
      "Does Ask your table send my data?",
      "It calls only the function you give it. The prompt holds column names and types, not rows."
    ],
    [
      "Can rows come from my server?",
      "Yes. Pass a dataSource and it requests each page."
    ]
  ]
};

export type HomeCopy = typeof en;

export const HOME_COPY: Record<'en' | 'es' | 'he', HomeCopy> = {
  en,
  es: {"title": "La tabla de datos de React para trabajo real", "lead": "Ordena, filtra, edita, grafica y exporta. Pregunta a tu tabla o carga filas desde tu servidor.", "start": "Empezar", "demos": "Ver demos", "copy": "Copiar", "copied": "Copiado", "ask": "Pregunta a tu tabla: highest salaries in London", "tabs": {"all": "Todo", "server": "Datos del servidor", "tree": "Árbol", "pivot": "Pivote"}, "features": {"selection": "Selección", "editing": "Edición", "dataBars": "Barras de datos", "colorScale": "Escala de color", "rangeChart": "Gráfico de rango", "rowGroups": "Grupos de filas", "rtl": "RTL"}, "video": "Míralo en acción", "newTitle": "Novedades en 1.1.9", "news": [["Pregunta a tu tabla", "Una frase se convierte en filtros y orden, con tu propio modelo de IA."], ["Datos del servidor", "Paginación, orden y filtros desde tu API, con filas de árbol diferidas."], ["Gráficos y formato", "Grafica las celdas seleccionadas. Añade barras y escalas de color."], ["Exportación más segura", "Archivos Excel reales y CSV que no ejecuta fórmulas."]], "speedTitle": "Pruébalo con 100.000 filas", "speedText": "Solo se dibujan las filas visibles. Cárgalas, desplázate y ordena.", "load": "Cargar 100.000 filas", "live": "Cambios en vivo", "themeTitle": "Hazlo tuyo", "themeText": "La tabla de arriba cambia según elijas.", "palettes": {"forest": "Bosque", "ocean": "Océano"}, "densities": {"compact": "Compacta", "comfortable": "Cómoda", "spacious": "Amplia"}, "releases": "Versiones", "notes": [["1.1.9 · ene 2027", "Preguntas a la tabla, datos del servidor, Excel, gráficos."], ["1.1.8 · nov 2026", "Edición masiva, encabezados anidados, filtros propios."], ["1.1.7 · oct 2026", "Idiomas, resumen de paginación, panel de columnas."]], "questions": "Preguntas", "faq": [["¿Es gratis?", "Sí. Licencia MIT, sin plan de pago."], ["¿De qué depende?", "React 18 o posterior, Bear UI y clsx."], ["¿Envía mis datos?", "Solo llama a tu función. El mensaje lleva nombres y tipos de columnas, no filas."], ["¿Pueden venir las filas de mi servidor?", "Sí. Pasa un dataSource y pedirá cada página."]]},
  he: {"title": "טבלת הנתונים ל-React לעבודה אמיתית", "lead": "מיון, סינון, עריכה, גרפים וייצוא. אפשר לשאול את הטבלה או לטעון שורות מהשרת.", "start": "להתחיל", "demos": "לדמואים", "copy": "העתקה", "copied": "הועתק", "ask": "שאלו את הטבלה: highest salaries in London", "tabs": {"all": "הכול", "server": "נתונים מהשרת", "tree": "עץ", "pivot": "ציר"}, "features": {"selection": "בחירה", "editing": "עריכה", "dataBars": "פסי נתונים", "colorScale": "סולם צבעים", "rangeChart": "גרף מטווח", "rowGroups": "קבוצות שורות", "rtl": "RTL"}, "video": "לראות את זה עובד", "newTitle": "חדש ב-1.1.9", "news": [["שאלו את הטבלה", "משפט הופך לסינון ולמיון, עם מודל ה-AI שלכם."], ["נתונים מהשרת", "עימוד, מיון וסינון מה-API, כולל טעינת ענפים לפי דרישה."], ["גרפים ועיצוב", "גרף מתאים נבחרים, פסי נתונים וסולמות צבע."], ["ייצוא בטוח יותר", "קובצי Excel אמיתיים ו-CSV שלא מריץ נוסחאות."]], "speedTitle": "נסו עם 100,000 שורות", "speedText": "מצוירות רק השורות שעל המסך. טענו, גללו ומיינו.", "load": "טעינת 100,000 שורות", "live": "עדכונים חיים", "themeTitle": "התאימו לעצמכם", "themeText": "הטבלה למעלה משתנה לפי הבחירה.", "palettes": {"forest": "יער", "ocean": "אוקיינוס"}, "densities": {"compact": "צפוף", "comfortable": "נוח", "spacious": "מרווח"}, "releases": "גרסאות", "notes": [["1.1.9 · ינואר 2027", "שאלות לטבלה, נתונים מהשרת, ייצוא Excel, גרפים."], ["1.1.8 · נובמבר 2026", "עריכה מרובה, כותרות מקוננות, מסננים מותאמים."], ["1.1.7 · אוקטובר 2026", "שפות, סיכום עימוד, חלונית עמודות."]], "questions": "שאלות", "faq": [["זה בחינם?", "כן. רישיון MIT, בלי מסלול בתשלום."], ["במה זה תלוי?", "React 18 ומעלה, Bear UI ו-clsx."], ["האם הנתונים שלי נשלחים?", "נקראת רק הפונקציה שלכם. הבקשה כוללת שמות וסוגי עמודות, לא שורות."], ["אפשר לטעון שורות מהשרת?", "כן. העבירו dataSource והוא יבקש כל עמוד."]]},
};
