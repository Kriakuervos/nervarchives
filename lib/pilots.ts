export type Pilot = {
  slug: string
  number: string
  name: string
  surname: string
  designation: string
  eva: string
  image: string
  imageAlt: string
  summary: string
  theme: string
  status: string
  profile: [string, string][]
  records: [string, string, string, string][]
  reportTitle: string
  report: string
  accent: string
}

export const pilots: Pilot[] = [
  {
    slug: "shinji",
    number: "01",
    name: "SHINJI",
    surname: "IKARI",
    designation: "THIRD CHILD",
    eva: "EVANGELION UNIDAD-01",
    image: "https://miro.medium.com/v2/resize:fit:1400/1*65xo9hg8xJlNi66IxlhNqQ.png",
    imageAlt: "Retrato introspectivo de Shinji Ikari",
    summary: "Convocado a Tokyo-3 para pilotar la Unidad-01. Su sincronizacion y su respuesta emocional requieren seguimiento continuo.",
    theme: "El silencio antes del impacto",
    status: "ACTIVO / EVALUACION CONTINUA",
    profile: [["NOMBRE", "IKARI, SHINJI"], ["DESIGNACION", "THIRD CHILD"], ["PILOTA ASIGNADA", "EVANGELION UNIDAD-01"], ["TUTOR", "KATSURAGI, MISATO"], ["SINCRONIZACION", "VARIABLE / ALTO POTENCIAL"], ["NIVEL DE ACCESO", "BETA - RESTRINGIDO"]],
    records: [["01", "PRIMER CONTACTO CON UNIDAD-01", "OPERACIONES // HANGAR 7", "REGISTRADO"], ["02", "PATRON DE SINCRONIZACION", "ANALISIS // MAGI", "EN REVISION"], ["03", "INCIDENTE DEL ANGEL 03", "SEGURIDAD // TOKYO-3", "CLASIFICADO"]],
    reportTitle: "EL PESO DE ELEGIR",
    report: "El sujeto responde con mayor eficacia cuando establece un vinculo personal con quienes protege. Las ordenes coercitivas producen resistencia y deterioro de sincronizacion. Mantener apoyo psicologico y supervisar cada salida de la Unidad-01.",
    accent: "#9d8cff",
  },
  {
    slug: "asuka",
    number: "02",
    name: "ASUKA",
    surname: "LANGLEY",
    designation: "SECOND CHILD",
    eva: "EVANGELION UNIDAD-02",
    image: "https://s1.zerochan.net/Souryuu.Asuka.Langley.600.3381005.jpg",
    imageAlt: "Retrato de Asuka Langley con su traje de piloto rojo",
    summary: "Piloto de la Unidad-02, formada en Alemania. Su rendimiento tecnico es sobresaliente; su competitividad encubre una gran necesidad de reconocimiento.",
    theme: "Orgullo, fuego y voluntad",
    status: "ACTIVA / OBSERVACION PSICOLOGICA",
    profile: [["NOMBRE", "LANGLEY, ASUKA"], ["DESIGNACION", "SECOND CHILD"], ["PILOTA ASIGNADA", "EVANGELION UNIDAD-02"], ["NACIONALIDAD", "ESTADOUNIDENSE / ALEMANA"], ["SINCRONIZACION", "ALTA / COMPETITIVA"], ["NIVEL DE ACCESO", "BETA - RESTRINGIDO"]],
    records: [["01", "TRASLADO DESDE ALEMANIA", "LOGISTICA // EURO-NERV", "COMPLETADO"], ["02", "PRUEBA DE ACTIVACION EVA-02", "HANGAR // UNIDAD-02", "EXCELENTE"], ["03", "PROTOCOLO DE COMBATE EN EQUIPO", "OPERACIONES // TOKYO-3", "EN REVISION"]],
    reportTitle: "LA ARMADURA DEL ORGULLO",
    report: "La piloto busca superar a sus companeros y puede interpretar la cooperacion como una amenaza a su autonomia. Asignar objetivos claros, reconocer sus logros y evitar comparaciones directas durante las sesiones de evaluacion.",
    accent: "#ff6b4a",
  },
  {
    slug: "toji",
    number: "03",
    name: "TOJI",
    surname: "SUZUHARA",
    designation: "FOURTH CHILD",
    eva: "EVANGELION UNIDAD-03",
    image: "https://static.zerochan.net/Suzuhara.Touji.full.436857.jpg",
    imageAlt: "Retrato de Toji Suzuhara con su uniforme deportivo",
    summary: "Estudiante de Tokyo-3 y piloto designado de la Unidad-03. Su motivacion principal es proteger a su hermana y a las personas cercanas.",
    theme: "Lealtad bajo presion",
    status: "ARCHIVO HISTORICO / CLASIFICADO",
    profile: [["NOMBRE", "SUZUHARA, TOJI"], ["DESIGNACION", "FOURTH CHILD"], ["PILOTA ASIGNADA", "EVANGELION UNIDAD-03"], ["CENTRO DE ESTUDIOS", "ESCUELA MUNICIPAL 707"], ["VINCULO PRIORITARIO", "SUZUHARA, SAKURA"], ["NIVEL DE ACCESO", "GAMMA - RESTRINGIDO"]],
    records: [["01", "SELECCION COMO PILOTO", "PERSONAL // TOKYO-3", "CLASIFICADO"], ["02", "ACTIVACION DE UNIDAD-03", "INSTALACION // MATSUSHIRO", "INCIDENTE"], ["03", "EVALUACION DE RECUPERACION", "MEDICO // HOSPITAL NERV", "RESTRINGIDO"]],
    reportTitle: "UN DEBER ACEPTADO",
    report: "El sujeto acepto participar en el programa para facilitar la atencion medica de su hermana. La exposicion al incidente de la Unidad-03 dejo consecuencias fisicas y emocionales. Limitar consultas al personal directamente asignado.",
    accent: "#d5a45b",
  },
  {
    slug: "kaworu",
    number: "04",
    name: "KAWORU",
    surname: "NAGISA",
    designation: "FIFTH CHILD",
    eva: "EVANGELION UNIDAD-02 / MARK.06",
    image: "https://i.pinimg.com/1200x/81/20/77/81207742f09eeecfe8babec30deb6512.jpg",
    imageAlt: "Retrato de Kaworu Nagisa con el rostro completo visible",
    summary: "Transferido a NERV bajo circunstancias excepcionales. Su sincronizacion es extraordinaria y su serenidad resulta atipica para un piloto adolescente.",
    theme: "La calma frente al destino",
    status: "ESTADO DESCONOCIDO / ACCESO ALPHA",
    profile: [["NOMBRE", "NAGISA, KAWORU"], ["DESIGNACION", "FIFTH CHILD"], ["UNIDAD ASIGNADA", "UNIDAD-02 / MARK.06"], ["ORIGEN", "RESTRINGIDO"], ["SINCRONIZACION", "EXCEPCIONAL"], ["NIVEL DE ACCESO", "ALPHA - RESTRINGIDO"]],
    records: [["01", "TRANSFERENCIA A TOKYO-3", "PERSONAL // NERV", "CLASIFICADO"], ["02", "LECTURA DE SINCRONIZACION", "SISTEMA // MAGI", "ANOMALA"], ["03", "OPERACION TERMINAL DOGMA", "SEGURIDAD // NIVEL 5", "SELLADO"]],
    reportTitle: "UNA VOZ EN EL SILENCIO",
    report: "La documentacion de origen presenta lagunas deliberadas. El sujeto manifiesta una capacidad inusual para establecer confianza y comprende informacion restringida sin acceso aparente. Cualquier entrevista requiere autorizacion del comandante.",
    accent: "#e8a8b8",
  },
  {
    slug: "mari",
    number: "05",
    name: "MARI",
    surname: "MAKINAMI",
    designation: "PILOTO EXTERNA",
    eva: "EVANGELION MARK.05 / MARK.09",
    image: "https://assets.st-note.com/production/uploads/images/189981917/rectangle_large_type_2_441e7e40987e33ce6ba01d85fe259444.png?fit=bounds&height=2000&quality=85&width=2000",
    imageAlt: "Retrato de Mari Makinami con gafas y traje de piloto rosa",
    summary: "Piloto independiente vinculada a las operaciones de Wille. Su estilo de combate es audaz, adaptable y marcadamente distinto al protocolo de NERV.",
    theme: "La piloto que rompe el ritmo",
    status: "ACTIVA / AFILIACION EXTERNA",
    profile: [["NOMBRE", "MAKINAMI, MARI"], ["DESIGNACION", "PILOTO EXTERNA"], ["UNIDADES", "MARK.05 / MARK.09"], ["AFILIACION", "WILLE"], ["ESTILO DE COMBATE", "AGRESIVO / ADAPTABLE"], ["NIVEL DE ACCESO", "DESCONOCIDO"]],
    records: [["01", "APARICION EN OPERACION EXTERNA", "CAMPO // UNIDAD-05", "CONFIRMADO"], ["02", "SINCRONIZACION MULTIUNIDAD", "ANALISIS // WILLE", "NO VERIFICADO"], ["03", "INTERVENCION SOBRE UNIDAD-01", "OPERACIONES // ANTARTIDA", "CLASIFICADO"]],
    reportTitle: "VARIABLE NO CONTEMPLADA",
    report: "La piloto conserva iniciativa incluso bajo presion extrema y altera sus tacticas durante el combate. Los registros disponibles no bastan para establecer su cadena de mando ni sus objetivos a largo plazo.",
    accent: "#f28cae",
  },
]
