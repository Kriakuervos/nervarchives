export type EvaUnit = {
  designation: string
  title: string
  continuity: string
  image: string
  imageAlt: string
  description: string
  connection: string
}

export const evaProfiles: Record<string, EvaUnit[]> = {
  rei: [
    { designation: "UNIT-00", title: "Prototipo de NERV", continuity: "SERIE ORIGINAL / REBUILD", image: "https://wallpapers.com/images/hd/eva-00-900-x-2340-wallpaper-ywq72uov5n3h4m6n.jpg", imageAlt: "Evangelion Unit-00, prototipo de armadura naranja", description: "El prototipo de NERV, reconocible por su armadura naranja y su desarrollo experimental. En Rebuild, la Unidad-00 tambien se despliega en el combate contra el Sexto Angel.", connection: "Unidad asignada a Rei Ayanami." },
    { designation: "MARK.09", title: "La nave de asalto", continuity: "REBUILD // REI Q", image: "https://static.wikia.nocookie.net/evangelion/images/8/8f/Evangelion_Mark.09.png/revision/latest?cb=20130923110012", imageAlt: "Evangelion Mark.09 de armadura blanca", description: "Unidad avanzada de NERV con armadura clara y capacidades de regeneracion. La pilota Rei Q, una iteracion distinta de Rei; se incluye como archivo relacionado, no como la misma Rei de esta ficha.", connection: "Piloto: Rei Q (Rebuild)." },
  ],
  shinji: [
    { designation: "UNIT-01", title: "Tipo de prueba", continuity: "SERIE ORIGINAL / REBUILD", image: "https://i.pinimg.com/originals/e6/e7/ee/e6e7eedb42234db2a766158e5a2fc818.png", imageAlt: "Evangelion Unit-01 con armadura violeta y verde", description: "El Eva violeta vinculado a Yui Ikari. Su nucleo y sus episodios de actividad autonoma hacen que cada sincronizacion tenga riesgos que van mas alla de una mision convencional.", connection: "Unidad asignada a Shinji Ikari." },
    { designation: "UNIT-13", title: "Unidad de doble entrada", continuity: "REBUILD // 3.0 Y 3.0+1.0", image: "https://s1.zerochan.net/Eva.13.600.3381010.jpg", imageAlt: "Evangelion Unit-13, unidad violeta de cuatro brazos", description: "Eva de cuatro brazos disenado para operar con dos plugs. Su activacion en Terminal Dogma desencadena el Cuarto Impacto.", connection: "Shinji y Kaworu entran como pilotos sincronizados." },
  ],
  asuka: [
    { designation: "UNIT-02", title: "Modelo de produccion", continuity: "SERIE ORIGINAL / REBUILD", image: "https://static.wikia.nocookie.net/evangelion/images/2/2b/Evangelion_Unit-02_V2_front.png/revision/latest?cb=20190519214357", imageAlt: "Evangelion Unit-02 de armadura roja", description: "El primer Eva de produccion completa, identificado por su armadura roja. Asuka es su piloto principal; en la serie, Kaworu la sustituye brevemente y, en Rebuild, Mari tambien la pilota durante una operacion.", connection: "Piloto principal: Asuka Langley." },
    { designation: "UNIT-03", title: "La prueba de activacion", continuity: "REBUILD // 2.0", image: "https://cdn.shopify.com/s/files/1/2786/5582/products/610VBILzEVL._AC_SL1356__clipped_rev_1.png?v=1634668323", imageAlt: "Evangelion Unit-03 de cuerpo completo con armadura oscura", description: "Unidad enviada desde la rama de NERV en Estados Unidos para una prueba de activacion. En Rebuild, Asuka ocupa el entry plug de prueba y la unidad queda infectada por el Noveno Angel.", connection: "Piloto de prueba: Asuka Shikinami." },
  ],
  toji: [
    { designation: "UNIT-03", title: "La unidad infectada", continuity: "SERIE ORIGINAL", image: "https://cdn.shopify.com/s/files/1/2786/5582/products/610VBILzEVL._AC_SL1356__clipped_rev_1.png?v=1634668323", imageAlt: "Evangelion Unit-03 de cuerpo completo con armadura oscura", description: "Unidad de produccion construida en Estados Unidos y trasladada a Japon. Durante la prueba de activacion, Bardiel toma el control y NERV la declara Angel.", connection: "Piloto de prueba: Toji Suzuhara." },
  ],
  kaworu: [
    { designation: "UNIT-02", title: "El reemplazo", continuity: "SERIE ORIGINAL", image: "https://static.wikia.nocookie.net/evangelion/images/2/2b/Evangelion_Unit-02_V2_front.png/revision/latest?cb=20190519214357", imageAlt: "Evangelion Unit-02 de armadura roja", description: "Tras la retirada de Asuka, Kaworu toma el control de la Unidad-02 y la conduce hasta Terminal Dogma. Su sincronizacion no sigue las reglas humanas habituales.", connection: "Piloto sustituto de la Unidad-02." },
    { designation: "MARK.06", title: "El Eva de la Luna", continuity: "REBUILD // 2.0 Y 3.0", image: "https://static.zerochan.net/Mark.06.full.3381016.jpg", imageAlt: "Evangelion Mark.06 azul con detalles naranjas", description: "Construido en la base lunar Tabgha y presentado como el Eva que descendio de la Luna. Kaworu lo pilota durante la operacion que detiene el Tercer Impacto.", connection: "Unidad asociada a Kaworu Nagisa." },
    { designation: "UNIT-13", title: "Unidad de doble entrada", continuity: "REBUILD // 3.0 Y 3.0+1.0", image: "https://s1.zerochan.net/Eva.13.600.3381010.jpg", imageAlt: "Evangelion Unit-13, unidad violeta de cuatro brazos", description: "Unidad de cuatro brazos con dos entry plugs. Kaworu y Shinji la activan juntos para recuperar las lanzas en Terminal Dogma.", connection: "Pilotos sincronizados: Kaworu y Shinji." },
  ],
  mari: [
    { designation: "PROVISIONAL UNIT-05", title: "El prototipo de Bethany", continuity: "REBUILD // 2.0", image: "https://static.wikia.nocookie.net/evangelion/images/5/55/Evangelion_Provisional_Unit-05_Front.png/revision/latest/scale-to-width-down/1200?cb=20200403061434", imageAlt: "Evangelion provisional Unit-05, prototipo verde de formas angulares", description: "Unidad provisional de defensa con cuatro extremidades mecanicas y una lanza integrada. Mari la activa en la base Bethany para enfrentarse al Tercer Angel.", connection: "Unidad asignada a Mari Makinami." },
    { designation: "UNIT-02", title: "Modo Bestia", continuity: "REBUILD // 2.0 Y 3.0+1.0", image: "https://static.wikia.nocookie.net/evangelion/images/2/2b/Evangelion_Unit-02_V2_front.png/revision/latest?cb=20190519214357", imageAlt: "Evangelion Unit-02 con armadura roja", description: "Mari toma los mandos de la Unidad-02 durante el combate y libera su modo Bestia. En la ultima pelicula vuelve a operar junto a Asuka en esta unidad.", connection: "Piloto de apoyo en operaciones seleccionadas." },
    { designation: "UNIT-08", title: "Modelo personalizado", continuity: "REBUILD // 3.0 Y 3.0+1.0", image: "https://vignette.wikia.nocookie.net/evangelion/images/e/e8/Eva-08C_Front.png/revision/latest?cb=20190520201636", imageAlt: "Evangelion Unit-08 rosa con ocho ojos verdes", description: "Eva personalizado de armadura rosa. Sus variantes evolucionan a lo largo de la historia: Alpha, Beta y Gamma, con equipamiento adaptado a misiones de rescate, combate y espacio.", connection: "Unidad habitual de Mari en WILLE." },
  ],
}
