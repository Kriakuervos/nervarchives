export type Employee = {
  slug: string
  number: string
  name: string
  surname: string
  role: string
  department: string
  status: string
  accent: string
  theme: string
  image: string
  imageAlt: string
  summary: string
  profile: [string, string][]
}

export const employees: Employee[] = [
  {
    slug: "misato", number: "01", name: "MISATO", surname: "KATSURAGI",
    role: "COMANDANTE DE OPERACIONES TACTICAS", department: "OPERACIONES // GEOFRONT", status: "ACTIVA",
    accent: "#d55e68", theme: "ESTRATEGIA // LIDERAZGO EN CAMPO",
    image: "https://i.pinimg.com/originals/f7/2e/40/f72e4050ac34d052ab93dd1d923393a7.jpg",
    imageAlt: "Misato Katsuragi con su uniforme y chaqueta roja, de cuerpo completo",
    summary: "Responsable de coordinar las operaciones contra los Ángeles y dirigir el despliegue de las unidades Evangelion. Su criterio táctico y su capacidad para decidir bajo presión son esenciales para la defensa de Tokyo-3.",
    profile: [["CARGO", "Comandante de Operaciones"], ["DIVISION", "Operaciones Tácticas"], ["AFILIACION", "NERV, cuartel general"], ["ESPECIALIDAD", "Estrategia y mando de campo"], ["IDENTIFICACION", "Katsuragi, Misato"], ["ESTADO", "En servicio"]],
  },
  {
    slug: "gendo", number: "02", name: "GENDO", surname: "IKARI",
    role: "COMANDANTE SUPREMO", department: "COMANDO // GEOFRONT", status: "ACTIVO",
    accent: "#c5444b", theme: "COMANDO // PROYECTO E",
    image: "https://ami.animecharactersdatabase.com/uploads/chars/35236-1595003087.png",
    imageAlt: "Gendo Ikari con uniforme oscuro, de cuerpo completo",
    summary: "Comandante de NERV y máxima autoridad del cuartel general. Supervisa las operaciones de la organización y el desarrollo del Proyecto E desde el centro de mando.",
    profile: [["CARGO", "Comandante"], ["DIVISION", "Comando central"], ["AFILIACION", "NERV, cuartel general"], ["ESPECIALIDAD", "Dirección estratégica"], ["IDENTIFICACION", "Ikari, Gendo"], ["ESTADO", "En servicio"]],
  },
  {
    slug: "fuyutsuki", number: "03", name: "KŌZŌ", surname: "FUYUTSUKI",
    role: "VICECOMANDANTE", department: "COMANDO // GEOFRONT", status: "ACTIVO",
    accent: "#aaa9a0", theme: "SUPERVISION // ARCHIVO HISTORICO",
    image: "https://neoapo.com/images/character/1480/0eac450e8504f393b500b3a7aec10bda.webp",
    imageAlt: "Kōzō Fuyutsuki de pie con su uniforme de NERV, de cuerpo completo",
    summary: "Vicecomandante y segundo al mando de NERV. Asiste a Gendo Ikari en la dirección de la organización y participa en las decisiones del centro de mando.",
    profile: [["CARGO", "Vicecomandante"], ["DIVISION", "Comando central"], ["AFILIACION", "NERV, cuartel general"], ["ESPECIALIDAD", "Supervisión ejecutiva"], ["IDENTIFICACION", "Fuyutsuki, Kōzō"], ["ESTADO", "En servicio"]],
  },
  {
    slug: "kaji", number: "04", name: "RYŌJI", surname: "KAJI",
    role: "INSPECTOR ESPECIAL // INTELIGENCIA", department: "INSPECCION // ENLACE EXTERNO", status: "REGISTRO RESTRINGIDO",
    accent: "#6ea99b", theme: "INTELIGENCIA // INFORMES RESERVADOS",
    image: "https://images.ponychar.com/avatars/kaji_ryoji-neon_genesis_evangelion.webp",
    imageAlt: "Ryōji Kaji con camisa azul y corbata roja, retrato de cuerpo completo",
    summary: "Agente con funciones de inspección e inteligencia. Se mueve entre NERV y otras instituciones, reuniendo información sobre el Proyecto E y los acontecimientos que rodean a la organización.",
    profile: [["CARGO", "Inspector especial"], ["DIVISION", "Inteligencia y enlace"], ["AFILIACION", "NERV / enlace gubernamental"], ["ESPECIALIDAD", "Investigación e inteligencia"], ["IDENTIFICACION", "Kaji, Ryōji"], ["ESTADO", "Acceso restringido"]],
  },
  {
    slug: "ritsuko", number: "05", name: "DRA. RITSUKO", surname: "AKAGI",
    role: "JEFA DE DESARROLLO TECNICO", department: "CIENCIA // SISTEMA MAGI", status: "ACTIVA",
    accent: "#83b7bc", theme: "CIENCIA // SISTEMAS Y BIOINGENIERIA",
    image: "https://i.pinimg.com/originals/1c/c7/9d/1cc79da1ebe9a51847542808e95217e3.jpg",
    imageAlt: "Doctora Ritsuko Akagi con bata de laboratorio, de cuerpo completo",
    summary: "Científica principal de NERV y responsable del área técnica. Supervisa el sistema MAGI y la investigación relacionada con las unidades Evangelion y sus sistemas de soporte.",
    profile: [["CARGO", "Jefa de Desarrollo Técnico"], ["DIVISION", "Departamento de Ciencia"], ["AFILIACION", "NERV, cuartel general"], ["ESPECIALIDAD", "MAGI e investigación EVA"], ["IDENTIFICACION", "Akagi, Ritsuko"], ["ESTADO", "En servicio"]],
  },
  {
    slug: "hyuga", number: "06", name: "MAKOTO", surname: "HYUGA",
    role: "TENIENTE // OPERACIONES", department: "CENTRAL DOGMA // CONTROL", status: "ACTIVO",
    accent: "#83a9c3", theme: "ANALISIS // COMUNICACIONES",
    image: "https://neoapo.com/images/character/1487/72db4bde21d2d2c5951e3e87c8ee9674.webp",
    imageAlt: "Makoto Hyuga con uniforme de operaciones de NERV, de cuerpo completo",
    summary: "Oficial de operaciones en Central Dogma. Trabaja en el seguimiento de las misiones, las comunicaciones y el análisis de información para el centro de mando.",
    profile: [["GRADO", "Teniente"], ["DIVISION", "Oficina de Operaciones"], ["AFILIACION", "NERV, Central Dogma"], ["ESPECIALIDAD", "Comunicaciones y análisis"], ["IDENTIFICACION", "Hyuga, Makoto"], ["ESTADO", "En servicio"]],
  },
  {
    slug: "maya", number: "07", name: "MAYA", surname: "IBUKI",
    role: "TENIENTE // ANALISIS TECNICO", department: "CIENCIA // SALA DE CONTROL", status: "ACTIVA",
    accent: "#aa9acb", theme: "SISTEMAS // MONITOREO BIOLOGICO",
    image: "https://www.nicepng.com/png/detail/240-2402178_neon-genesis-evangelion-maya-ibuki.png",
    imageAlt: "Maya Ibuki con uniforme de NERV y portapapeles, de cuerpo completo",
    summary: "Oficial técnica del departamento de ciencia. Apoya la supervisión de los sistemas informáticos y biomédicos, incluido el análisis de datos de las unidades desde la sala de control.",
    profile: [["GRADO", "Teniente"], ["DIVISION", "Departamento de Ciencia"], ["AFILIACION", "NERV, cuartel general"], ["ESPECIALIDAD", "Análisis técnico y monitoreo"], ["IDENTIFICACION", "Ibuki, Maya"], ["ESTADO", "En servicio"]],
  },
  {
    slug: "aoba", number: "08", name: "SHIGERU", surname: "AOBA",
    role: "TENIENTE // OPERADOR DE COMUNICACIONES", department: "OPERACIONES // CENTRO DE MANDO", status: "ACTIVO",
    accent: "#77a6ad", theme: "COMUNICACIONES // ANALISIS DE INFORMACION",
    image: "https://www.absoluteanime.com/neon_genesis_evangelion/shigeru.jpg",
    imageAlt: "Shigeru Aoba con uniforme de NERV, retrato de cuerpo completo",
    summary: "Teniente y operador técnico del centro de mando de NERV. Junto con Hyuga e Ibuki, monitoriza los sistemas y apoya las comunicaciones y el análisis de información durante las operaciones.",
    profile: [["GRADO", "Teniente"], ["DIVISION", "Centro de Operaciones"], ["AFILIACION", "NERV, cuartel general"], ["ESPECIALIDAD", "Comunicaciones y análisis"], ["IDENTIFICACION", "Aoba, Shigeru"], ["ESTADO", "En servicio"]],
  },
  {
    slug: "naoko", number: "09", name: "DRA. NAOKO", surname: "AKAGI",
    role: "CIENTIFICA // CREADORA DE MAGI", department: "ARCHIVO HISTORICO // GEHIRN", status: "FALLECIDA",
    accent: "#b98776", theme: "MAGI // ARCHIVO HISTORICO",
    image: "https://ami.animecharactersdatabase.com/uploads/chars/12602-2052750281.jpg",
    imageAlt: "Doctora Naoko Akagi con bata de laboratorio y portapapeles",
    summary: "Científica principal de Gehirn y creadora del sistema MAGI, en cuyo diseño incorporó tres facetas de su personalidad. Murió antes de la fundación de NERV, tras un incidente en el que estranguló a Rei I y después se suicidó.",
    profile: [["CARGO", "Científica principal de Gehirn"], ["DIVISION", "Desarrollo del sistema MAGI"], ["AFILIACION", "Gehirn, predecesora de NERV"], ["APORTACION", "Diseño y creación de MAGI"], ["ESTADO", "Fallecida"], ["CAUSA DE MUERTE", "Suicidio: se arrojó desde una pasarela sobre MAGI"], ["INCIDENTE PREVIO", "Estranguló a Rei I durante un arrebato"], ["CONTEXTO", "Tras descubrir que Gendo la había manipulado"]],
  },
]

export function getEmployee(slug: string) {
  return employees.find((employee) => employee.slug === slug)
}
