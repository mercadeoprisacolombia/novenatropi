/* ==========================================================================
   NOVENA DE AGUINALDOS · TROPICANA BOGOTÁ
   Contenido editorial del libro.
   --------------------------------------------------------------------------
   Este archivo contiene SOLO el contenido. El diseño (css/) y el motor del
   libro (js/) lo leen y lo distribuyen automáticamente en páginas según el
   tamaño de pantalla, así que puedes editar, agregar o quitar textos sin
   preocuparte por cuántas páginas ocupan.

   Cada sección tiene:
     id       → identificador único (se usa en la URL: #dia-1)
     nav      → nombre corto que aparece en el índice y en el indicador
     group    → grupo del índice
     layout   → "cover" | "flow" | "image" | "social" | "live"
     header   → tipo de encabezado ("prayer", "day", "carol", "recipe", "schedule")
     blocks   → bloques de contenido, en orden:
        { t: "p",       text }                 párrafo
        { t: "salute",  text }                 saludo / encabezado de carta
        { t: "rubric",  text }                 indicación litúrgica (amarillo)
        { t: "refrain", text }                 estribillo destacado
        { t: "stanza",  lines: [], chorus?, label? }   estrofa de canto
        { t: "recipe",  ingredients: [], steps: [] }   receta en dos columnas
        { t: "img",     src, alt, h }          imagen (h = alto relativo a la página)
        { t: "steps",   items: [{ label, note, goto }] }  lista con accesos
        { t: "days" }                          botones de acceso a los 9 días
        { t: "schedule", groups: [...] }       parrilla de programación
        { t: "next",    label, goto }          botón "Continúa con…"
        { t: "signature", text }               despedida + firma con el logo de Tropicana
   ========================================================================== */

window.NOVENA = {
  meta: {
    title: "Novena de Aguinaldos",
    station: "Tropicana Bogotá",
    tagline: "Villancicos · Oraciones · Recetas tradicionales",
    // Fechas tradicionales de la novena: del 16 al 24 de diciembre.
    startDay: 16,
    month: 12
  },

  sections: [
    /* --------------------------------------------------------------- */
    {
      id: "portada",
      nav: "Portada",
      group: "Inicio",
      layout: "cover"
    },

    {
      id: "carta",
      nav: "Queridos seguidores",
      group: "Inicio",
      layout: "flow",
      blocks: [
        { t: "salute", text: "Queridos seguidores:" },
        { t: "p", text: "La Navidad es mucho más que luces, regalos y celebraciones. Es una oportunidad para reunirnos, agradecer por lo vivido y abrir nuestro corazón a la esperanza." },
        { t: "p", text: "Durante estos días, nos encontraremos alrededor de la fe, la música y las tradiciones que hacen de la Navidad un momento especial. Cada oración, cada villancico y cada abrazo nos recordará el verdadero sentido de esta celebración: el nacimiento de Jesús y el amor que nos invita a compartir." },
        { t: "p", text: "Que esta novena sea un espacio para unir generaciones, fortalecer nuestros lazos y crear recuerdos que permanezcan en el corazón." },
        { t: "signature", text: "Con cariño," }
      ]
    },

    {
      id: "como-rezar",
      nav: "Cómo rezar la novena",
      group: "Inicio",
      layout: "flow",
      header: "prayer",
      accent: "Cómo rezar",
      title: "la novena",
      blocks: [
        { t: "rubric", text: "Del 16 al 24 de diciembre, cada noche, en este orden:" },
        {
          t: "steps",
          items: [
            { label: "Oración para todos los días", note: "Se reza tres veces Gloria al Padre.", goto: "oracion-todos-los-dias" },
            { label: "Consideración del día", note: "Elige el día que corresponde:", goto: "dia-1", days: true },
            { label: "Oración a la Virgen María", note: "Se reza tres veces el Avemaría.", goto: "oracion-virgen" },
            { label: "Oración a San José", note: "Se reza un Padrenuestro, un Avemaría y un Gloria.", goto: "oracion-san-jose" },
            { label: "Gozos navideños", goto: "gozos" },
            { label: "Oración al Niño Jesús", goto: "oracion-nino-jesus" },
            { label: "Villancicos", goto: "noche-de-paz" }
          ]
        }
      ]
    },

    /* ---------------------------- ORACIONES ------------------------- */
    {
      id: "oracion-todos-los-dias",
      nav: "Oración para todos los días",
      group: "Oraciones",
      layout: "flow",
      header: "prayer",
      accent: "Oración",
      title: "para todos los días",
      blocks: [
        { t: "p", text: "Benignísimo Dios de infinita caridad, que tanto amasteis a los hombres, que les dísteis en vuestro hijo la prenda de vuestro amor, para que hecho hombre en las entrañas de una Virgen naciese en un pesebre para nuestra salud y remedio; yo, en nombre de todos los mortales, os doy infinitas gracias por tan soberano beneficio. En retorno de él os ofrezco la pobreza, humildad y demás virtudes de vuestro hijo humanado, suplicándoos por sus divinos méritos, por las incomodidades en que nació y por las tiernas lágrimas que derramó en el pesebre, que dispongáis nuestros corazones con humildad profunda, con amor encendido, con tal desprecio de todo lo terreno, para que Jesús recién nacido tenga en ellos su cuna y more eternamente. Amén." },
        { t: "rubric", text: "(Se reza tres veces Gloria al Padre)." },
        { t: "next", label: "Consideración del día", goto: "dia-1", days: true }
      ]
    },

    {
      id: "oracion-virgen",
      nav: "Oración a la Virgen María",
      group: "Oraciones",
      layout: "flow",
      header: "prayer",
      accent: "Oración",
      title: "a la Virgen María",
      blocks: [
        { t: "p", text: "Soberana María que por vuestras grandes virtudes y especialmente por vuestra humildad, merecisteis que todo un Dios os escogiese por madre suya, os suplico que vos misma preparéis y dispongáis mi alma y la de todos los que en este tiempo hiciesen esta novena, para el nacimiento espiritual de vuestro adorado hijo. ¡Oh dulcísima madre!, comunicadme algo del profundo recogimiento y divina ternura con que lo aguardasteis vos, para que nos hagáis menos indignos de verle, amarle y adorarle por toda la eternidad. Amén." },
        { t: "rubric", text: "(Se reza tres veces el Avemaría)." },
        { t: "next", label: "Oración a San José", goto: "oracion-san-jose" }
      ]
    },

    {
      id: "oracion-san-jose",
      nav: "Oración a San José",
      group: "Oraciones",
      layout: "flow",
      header: "prayer",
      accent: "Oración",
      title: "a San José",
      blocks: [
        { t: "p", text: "¡Oh santísimo José, esposo de María y padre adoptivo de Jesús! Infinitas gracias doy a Dios porque os escogió para tan soberanos misterios y os adornó con todos los dones proporcionados a tan excelente grandeza. Os ruego, por el amor que tuvisteis al Divino Niño, me abracéis en fervoroso deseos de verle y recibirle sacramentalmente, mientras en su divina esencia le veo y le gozo en el cielo. Amén." },
        { t: "rubric", text: "(Se reza un Padrenuestro, un Avemaría y un Gloria)." },
        { t: "next", label: "Gozos navideños", goto: "gozos" }
      ]
    },

    {
      id: "oracion-nino-jesus",
      nav: "Oración al Niño Jesús",
      group: "Oraciones",
      layout: "flow",
      header: "prayer",
      accent: "Oración",
      title: "al Niño Jesús",
      blocks: [
        { t: "p", text: "Acordaos, ¡oh dulcísimo Niño Jesús!, que dijisteis a la venerable Margarita del santísimo Sacramento, y en persona suya a todos vuestros devotos, estas palabras tan consoladoras para nuestra pobre humanidad agobiada y doliente: “Todo lo que quieras pedir, pídelo por los méritos de mi infancia y nada te será negado”. Llenos de confianza en vos, ¡oh Jesús!, que sois la misma verdad, venimos a exponeros toda nuestra miseria. Ayúdanos a llevar una vida santa, para conseguir una eternidad bienaventurada. Concédenos por los méritos infinitos de vuestra infancia, la gracia de la cual necesitamos tanto. Nos entregamos a vos, ¡oh Niño omnipotente!, seguros de que no quedará frustrada nuestra esperanza, y de que en virtud de vuestra divina promesa, acogeréis y despacharéis favorablemente nuestra súplica. Amén." },
        { t: "next", label: "Villancicos", goto: "noche-de-paz" }
      ]
    },

    {
      id: "gozos",
      nav: "Gozos navideños",
      group: "Oraciones",
      layout: "flow",
      header: "prayer",
      accent: "Gozos",
      title: "navideños",
      blocks: [
        { t: "refrain", text: "Dulce Jesús mío, mi niño adorado ¡Ven a nuestras almas! ¡Ven no tardes tanto!" },
        { t: "stanza", lines: ["¡Oh, Sapiencia suma del Dios soberano,", "que a infantil alcance te rebajas sacro!", "¡Oh, Divino Niño, ven para enseñarnos", "la prudencia que hace verdaderos sabios!"], tail: "Ven a nuestras…" },
        { t: "stanza", lines: ["¡Oh, Adonai potente que Moisés hablando,", "de Israel al pueblo diste los mandatos!", "¡Ah, ven prontamente para rescatarnos,", "y que un niño débil muestre fuerte el brazo!"], tail: "Ven a nuestras…" },
        { t: "stanza", lines: ["¡Oh, raíz sagrada de José que en lo alto", "presenta al orbe tu fragante nardo!", "Dulcísimo Niño que has sido llamado", "Lirio de los valles, Bella flor del campo."], tail: "Ven a nuestras…" },
        { t: "stanza", lines: ["¡Llave de David que abre al desterrado", "las cerradas puertas de regio palacio!", "¡Sácanos, oh Niño, con tu blanca mano,", "de la cárcel triste que labró el pecado!"], tail: "Ven a nuestras…" },
        { t: "stanza", lines: ["¡Oh, lumbre de Oriente, sol de eternos rayos,", "que entre las tinieblas tu esplendor veamos!", "Niño tan precioso, dicha del cristiano,", "luzca la sonrisa de tus dulces labios."], tail: "Ven a nuestras…" },
        { t: "stanza", lines: ["¡Espejo sin mancha, santo de los santos,", "sin igual imagen del Dios soberano!", "¡Borra nuestras culpas, salva al desterrado", "y en forma de niño, da al mísero amparo!"], tail: "Ven a nuestras…" },
        { t: "stanza", lines: ["¡Rey de las naciones, Emmanuel preclaro,", "De Israel anhelo Pastor del rebaño!", "¡Niño que apacientas con suave cayado", "ya la oveja arisca, ya el cordero manso!"], tail: "Ven a nuestras…" },
        { t: "stanza", lines: ["¡Ábranse los cielos y llueva de lo alto", "bienhechor rocío como riego santo!", "¡Ven hermoso Niño, ven Dios humanado!", "¡Luce, Dios estrella! ¡Brota, flor del campo!"], tail: "Ven a nuestras…" },
        { t: "stanza", lines: ["¡Ven, que ya María previene sus brazos,", "do su niño vean, en tiempo cercanos!", "¡Ven, que ya José, con anhelo sacro,", "se dispone a hacerse de tu amor sagrario!"], tail: "Ven a nuestras…" },
        { t: "stanza", lines: ["¡Del débil auxilio, del doliente amparo,", "consuelo del triste, luz del desterrado!", "¡Vida de mi vida, mi dueño adorado,", "mi constante amigo, mi divino hermano!"], tail: "Ven a nuestras…" },
        { t: "stanza", lines: ["¡Ven ante mis ojos, de ti enamorados!", "¡Bese ya tus plantas! ¡Bese ya tus manos!", "¡Prosternado en tierra, te tiendo los brazos,", "y aún más que mis frases, te dice mi llanto!"], tail: "Ven a nuestras…" },
        { t: "stanza", lines: ["¡Ven Salvador nuestro por quien suspiramos", "Ven a nuestras almas, Ven, no tardes tanto!"] },
        { t: "next", label: "Oración al Niño Jesús", goto: "oracion-nino-jesus" }
      ]
    },

    /* ------------------------- CONSIDERACIONES ---------------------- */
    {
      id: "dia-1",
      nav: "Día 1",
      group: "Consideraciones",
      layout: "flow",
      header: "day",
      day: 1,
      blocks: [
        { t: "p", text: "En el principio de los tiempos el Verbo reposaba en el seno de su Padre en lo más alto de los cielos; allí era la causa, a la par que el modelo de toda la creación. En esas profundidades de una incalculable eternidad permanecía el Niño de Belén antes de que se dignara bajar a la Tierra y tomara visiblemente posesión de la gruta de Belén. Allí es donde debemos buscar sus principios que jamás han comenzado; de allí debemos datar la genealogía de lo eterno, que no tiene antepasados y contemplar la vida de complacencia infinita que allí llevaba." },
        { t: "p", text: "La vida del Verbo eterno en el seno de su Padre era una vida maravillosa y sin embargo, ¡misterio sublime!, busca otra morada, una mansión creada. No era porque en su mansión eterna faltase algo a su infinita felicidad, sino porque su misericordia infinita anhelaba la redención y la salvación del género humano, que sin Él no podría verificarse. El pecado de Adán había ofendido a Dios y esa ofensa infinita no podía ser condonada sino por los méritos del mismo Dios. La raza de Adán había desobedecido y merecido un castigo eterno; era pues necesario para salvarla y satisfacer su culpa, que Dios, sin dejar el cielo, tomase la forma del hombre sobre la Tierra y con la obediencia a los designios de su Padre expiase aquella desobediencia, ingratitud y rebeldía. Era necesario, en las miras de su amor, que tomase la forma, las debilidades e ignorancias sistemáticas del hombre; que creciese para darle crecimiento espiritual; que sufriese, para enseñarle a morir a sus pasiones y a su orgullo. Y por eso el Verbo eterno, ardiendo en deseos de salvar al hombre, resolvió hacerse hombre también y así redimir al culpable." },
        { t: "next", label: "Oración a la Virgen María", goto: "oracion-virgen" }
      ]
    },

    {
      id: "dia-2",
      nav: "Día 2",
      group: "Consideraciones",
      layout: "flow",
      header: "day",
      day: 2,
      blocks: [
        { t: "p", text: "El verbo eterno se halla a punto de tomar su naturaleza creada en la santa casa de Nazaret, en donde moraban María y José. Cuando la sombra del decreto divino vino a deslizarse sobre ella, María estaba sola y engolfada en la oración. Pasaba las silenciosas horas de la noche en la unión más estrecha con Dios; y mientras oraba, el Verbo tomó posesión de su morada creada. Sin embargo, no llegó inopinadamente: antes de presentarse envió a un mensajero, que fue Arcángel San Gabriel para pedir a María de parte de Dios su consentimiento para la encarnación. El creador no quiso efectuar ese gran misterio sin la aquiescencia de su criatura." },
        { t: "p", text: "Aquel momento fue muy solemne: era potestativo en María rehusar... Con qué adorables delicias, con qué inefable complacencia aguardaría la Santísima Trinidad a que María abriese los labios y pronunciase el \"sí\" que debió ser suave melodía para sus oídos, y con el cual se conformaba su profunda humildad a la omnipotente voluntad divina. La Virgen Inmaculada ha dado su asentimiento. El arcángel ha desaparecido. Dios se ha revestido de una naturaleza creada; la voluntad eterna está cumplida y la creación completa. En las regiones del mundo angélico estalla el júbilo inmenso, pero la Virgen María ni le oía ni le hubiese prestado atención a él. Tenía inclinada la cabeza y su alma estaba sumida en el silencio que se asemejaba al de Dios. El Verbo se había hecho carne, y aunque todavía invisible para el mundo, habitaba ya entre los hombres que su inmenso amor había venido a rescatar. No era ya sólo el Verbo eterno; era el Niño Jesús revestido de la apariencia humana, y justificando ya el elogio que de Él han hecho todas las generaciones en llamarle el más hermoso de los hijos de los hombres." },
        { t: "next", label: "Oración a la Virgen María", goto: "oracion-virgen" }
      ]
    },

    {
      id: "dia-3",
      nav: "Día 3",
      group: "Consideraciones",
      layout: "flow",
      header: "day",
      day: 3,
      blocks: [
        { t: "p", text: "Así había comenzado su vida encarnada el Niño Jesús. Consideremos el alma gloriosa y el santo cuerpo que había tomado, adorándolos profundamente. Admirado en el primer lugar en el alma de ese Divino Niño, consideremos en ella la plenitud de su gracia santificadora; la de su ciencia beatífica, por lo cual desde el primer momento de su vida vio la divina esencia más claramente que todos los ángeles y leyó lo pasado y lo por venir con todos sus arcanos conocimientos. No supo por adquisición nada que no supiese por infusión desde el primer momento de su ser; pero Él adoptó todas las enfermedades de nuestra naturaleza a que dignamente podía someterse, aun cuando no fuese necesario para la grande obra que debía cumplir. Pidámosle que sus divinas facultades suplan la debilidad de las nuestras y les den nueva energía; que su memoria nos enseñe a recordar sus beneficios, su entendimiento a pensar en Él, su voluntad a no hacer sino lo que Él quiere y en servicio suyo." },
        { t: "p", text: "Del alma del Niño Jesús pasemos ahora a su cuerpo, que era un mundo de maravillas, una obra maestra de la mano de Dios. No era, como el nuestro, una traba para el alma; era, por el contrario, un nuevo elemento de santidad. Quiso que fuese pequeño y débil como el de los niños, y sujeto a todas las incomodidades de la infancia, para asemejarse más a nosotros y participar de nuestras humillaciones. El Espíritu Santo formó ese cuerpecillo divino con tal delicadeza y tal capacidad de sentir, que pudiese sufrir el exceso para cumplir la grande obra de nuestra redención. La belleza de ese cuerpo divino fue superior a cuanto se ha imaginado jamás; la divina sangre que por sus venas empezó a circular desde el momento de la encarnación es la que lava todas las manchas del mundo culpable. Pidámosle que lave las nuestras en el sacramento de la penitencia, para que el día de su Navidad nos encuentre purificados, perdonados y dispuestos a recibirle con amor y provecho espiritual." },
        { t: "next", label: "Oración a la Virgen María", goto: "oracion-virgen" }
      ]
    },

    {
      id: "dia-4",
      nav: "Día 4",
      group: "Consideraciones",
      layout: "flow",
      header: "day",
      day: 4,
      blocks: [
        { t: "p", text: "Desde el seno de su madre comenzó el Niño Jesús a poner en práctica su entera sumisión a Dios, que continuó sin la menor interrupción durante toda su vida. Adoraba a su Eterno Padre, le amaba, se sometía a su voluntad, aceptaba con resignación el estado en que se hallaba conociendo toda su debilidad, toda su humillación, todas sus incomodidades. ¿Quién de nosotros quisiera retroceder a un estado semejante con el pleno goce de la razón y de la reflexión? ¿Quién pudiera sostener a sabiendas un martirio tan prolongado, tan penoso de todas maneras? Por ahí entró el Divino Niño en su dolorosa y humilde carrera; así empezó a anonadarse delante de su Padre, a enseñarnos lo que Dios merece por parte de su criatura, a expiar nuestro orgullo, origen de todos nuestros pecados, y hacernos sentir toda la criminalidad y desórdenes del orgullo." },
        { t: "p", text: "Deseamos hacer una verdadera oración; empecemos por formarnos de ella una exacta idea contemplando al Niño en el seno de su madre. El Divino Niño ora y ora del modo más excelente. No habla, no medita ni se deshace en tiernos afectos. Su mismo estado, aceptado con la intención de honrar a Dios, es su oración y ese estado expresa altamente todo lo que Dios merece y de qué modo quiere ser adorado por nosotros." },
        { t: "p", text: "Unámonos a las oraciones del Niño Dios en el seno de María; unámonos al profundo abatimiento y sea este el primer afecto de nuestro sacrificio a Dios. Démonos a Dios, no para ser algo como lo pretende continuamente nuestra vanidad, sino para ser nada, para quedar eternamente consumidos y anonadados, para renunciar a la estimulación de nosotros mismos, a todo cuidado de nuestra grandeza aunque sea espiritual, a todo movimiento de vanagloria. Desaparezcamos a nuestros propios ojos y que Dios sólo sea todo para nosotros." },
        { t: "next", label: "Oración a la Virgen María", goto: "oracion-virgen" }
      ]
    },

    {
      id: "dia-5",
      nav: "Día 5",
      group: "Consideraciones",
      layout: "flow",
      header: "day",
      day: 5,
      blocks: [
        { t: "p", text: "Ya hemos visto la vida que llevaba el Niño Jesús en el seno de su purísima Madre; veamos hoy toda la vida que llevaba también María durante el mismo espacio de tiempo. Necesidad hoy de que no tengamos en ella si queremos comprender, en cuanto es posible a nuestra limitada capacidad, los sublimes misterios de la encarnación y el modo como hemos de corresponder a ellos." },
        { t: "p", text: "María no cesaba de aspirar por el momento en que gozaría de esa visión beatífica terrestre; la faz de Dios encarnado. Estaba a punto de ver aquella faz humana que debía iluminar el cielo durante toda la eternidad. Iba a leer el amor filial en aquellos mismos ojos cuyos rayos deberían esparcir para siempre la felicidad en millones de elegidos. Iba a ver aquel rostro todos los días, a todas horas, cada instante, durante muchos años. Iba a verle en la ignorancia aparente de la infancia, en los encantos particulares de la juventud y en la serenidad reflexiva de la edad madura... Haría todo lo que quisiese de aquella faz divina; podría estrecharla contra la suya con toda la libertad del amor materno; cubrir de besos los labios que deberían pronunciar la sentencia a todos los hombres; contemplarla a su gusto durante su sueño o despierta, hasta que la hubiese aprendido de memoria...¡cuán ardientemente deseaba ese día!" },
        { t: "p", text: "Tal era la expectativa de María...era inaudita en sí misma, mas no por eso dejaba de ser el tipo magnífico de toda la vida cristiana. No nos contentemos con admirar a Jesús residiendo en María, sino por esencia, potencia y presencia." },
        { t: "p", text: "Sí, Jesús nace continuamente en nosotros y de nosotros, por las buenas obras que nos hace capaces de cumplir y por nuestra cooperación a la gracia; de manera que el alma del que se halla en gracia es un seno perpetuo de María, un Belén interior sin fin. Después de la comunión Jesús habita en nosotros, durante algunos instantes, real y sustancialmente como Dios y como hombre, porque el mismo Niño que estaba en María está también en el Santísimo Sacramento. ¿Qué es todo esto sino una participación de la vida de María durante esos maravillosos meses, y una expectativa llena de delicias como la suya." },
        { t: "next", label: "Oración a la Virgen María", goto: "oracion-virgen" }
      ]
    },

    {
      id: "dia-6",
      nav: "Día 6",
      group: "Consideraciones",
      layout: "flow",
      header: "day",
      day: 6,
      blocks: [
        { t: "p", text: "Jesús había sido concebido en Nazaret, domicilio de José y María, y allí era de creerse que había de nacer, según todas las probabilidades. Mas Dios lo tenía dispuesto de otra manera y los profetas habían anunciado que el mesías nacería en Belén de Judá, ciudad de David. Para que se cumpliese esa predicción, Dios se sirvió de un medio que no parecía tener ninguna relación con este objeto, a saber la orden dada por el emperador Augusto, que todos los súbditos del imperio romano se empadronasen en el lugar de donde eran originarios. María y José, como descendientes que eran de David, no estaban dispensados de ir a Belén. Ni la situación de la Virgen Santísima ni la necesidad en que estaba José del trabajo diario que les aseguraba la subsistencia, pudo eximirles de este largo y penoso viaje, en la estación más rigurosa e incómoda del año." },
        { t: "p", text: "No ignora Jesús en qué lugar debe nacer e inspira a sus padres que se entreguen a la Providencia, y que de esta manera concurran inconscientemente a la ejecución de los designios. Almas interiores, observad este manejo del Divino Niño, porque es el más importante de la vida espiritual; aprended que quien se haya entregado a Dios ya no ha de pertenecerse a sí mismo, ni ha de querer a cada instante sino lo que Dios quiera para él; siguiéndole ciegamente aun en las cosas exteriores, tales como el cambio de lugar donde quiera que le plazca conducirle. Ocasión tendréis de observar esta dependencia y fidelidad inviolable en toda la vida de Jesucristo, y este es el punto sobre el cual se han esmerado en imitarle los santos y las almas verdaderamente interiores, renunciando absolutamente a su propia voluntad." },
        { t: "next", label: "Oración a la Virgen María", goto: "oracion-virgen" }
      ]
    },

    {
      id: "dia-7",
      nav: "Día 7",
      group: "Consideraciones",
      layout: "flow",
      header: "day",
      day: 7,
      blocks: [
        { t: "p", text: "Representémonos el viaje de María y José hacia Belén, llevando consigo, aún no nacido, al Creador del universo hecho hombre. Contemplemos la humanidad y la obediencia de este Divino Niño que aunque de raza judía y habiendo amado durante siglos a su pueblo con una predilección inexplicable, obedece así a un príncipe extranjero que forma el censo de población de su provincia, como si hubiese para El en esa circunstancia algo que le halagase, y quisiese apresurarse a aprovechar la ocasión de hacerse empadronar oficial y auténticamente como súbdito en el momento en el que venía al mundo. ¿No es extraño que la humillación, que causa tan invencible repugnancia a la criatura, parezca ser la única cosa creada que tenga atractivos para el Creador? ¿No nos enseñará la humildad de Jesús a amar esa hermosa virtud?" },
        { t: "p", text: "¡Ah...! Que llegue el momento en que aparezca el deseado de las naciones, porque todo clama por este feliz acontecimiento. El mundo, sumido en la oscuridad y el malestar buscando y no encontrando el alivio de sus males, suspira por su Libertador. El anhelo de José, la expectativa de María, son cosa que no puede expresar el lenguaje humano. El Padre Eterno se halla, si es lícito emplear esta expresión adorablemente impaciente por dar a su Hijo único al mundo, y verle ocupar su puesto entre las criaturas visibles. El Espíritu Santo arde en deseos de presentar a la luz del día esta santa humanidad tan bella que El mismo ha formado con tan especial y divino esmero. En cuanto al Divino Niño, objeto de tantos anhelos, recordemos que hacia nosotros avanza lo mismo que hacia Belén. Apresuremos con nuestro deseo el momento de su llegada; purifiquemos nuestras almas para que sean su mística morada, y nuestros corazones para que sean su Manis terrenal; que nuestros actos de mortificación desprendimiento \"preparen los caminos del Señor y hagan rectos sus senderos\"." },
        { t: "next", label: "Oración a la Virgen María", goto: "oracion-virgen" }
      ]
    },

    {
      id: "dia-8",
      nav: "Día 8",
      group: "Consideraciones",
      layout: "flow",
      header: "day",
      day: 8,
      blocks: [
        { t: "p", text: "Llegan a Belén José y María, buscando hospedaje en los mesones; pero no lo encuentran ya por hallarse todo ocupado, ya porque se les desechase a causa de su pobreza. Empero, puede turbar la paz interior de los que están fijos en Dios. Si José experimentaba sorpresa cuando era rechazado de casa en casa, porque pensaba en María y en el Niño, sonreíase también con tanta tranquilidad cuando fijaba sus miradas en su casta esposa. El niño aún no nacido regocijábase de aquellas negativas que eran el preludio de sus humillaciones venideras. Cada voz áspera, el ruido de cada puerta que se cerraba ante ellos, era lo que había venido a buscar. El deseo de esas humillaciones era lo que había contribuido a hacerle tomar la forma humana." },
        { t: "p", text: "¡Oh divino niño de Belén! Estos días que tantos han pasado en fiestas y diversiones o descansando muellemente en cómodas y ricas mansiones, han sido para vuestros padres un día de fatiga y vejaciones de toda clase. ¡Ay! El espíritu de Belén es el de un mundo que ha olvidado a Dios. ¡Cuántas veces no ha sido también el nuestro! ¿No cerramos continuamente con ruda ignorancia la puerta a los llamamientos de Dios, que nos solicita convertirnos, o santificarnos o conformarnos con su voluntad? ¿No hacemos mal uso de nuestras penas, desconociendo su carácter celestial con que cada uno a su modo lo lleva grabado en si? Dios viene a nosotros muchas veces en la vida, pero no conocemos su faz, o le reconocemos hasta que nos vuelve la espalda y se aleja después de nuestra negativa." },
        { t: "p", text: "Se pone el sol de 24 de diciembre detrás de los tejados de Belén y sus últimos rayos doran las cimas de las rocas escarpadas que lo rodean. Hombres groseros codean rudamente al Señor en las calles de aquella aldea oriental, y cierran sus puertas al ver a su madre. La bóveda de los cielos aparece purpurina por encima de aquellas colinas frecuentadas por los pastores. Las estrellas van apareciendo una tras otra. Algunas horas más y aparecerá el Verbo eterno." },
        { t: "next", label: "Oración a la Virgen María", goto: "oracion-virgen" }
      ]
    },

    {
      id: "dia-9",
      nav: "Día 9",
      group: "Consideraciones",
      layout: "flow",
      header: "day",
      day: 9,
      blocks: [
        { t: "p", text: "La noche ha cerrado del todo en las campiñas de Belén. Desechados por los hombres, y viéndose sin abrigo, María y José han salido de la inhospitalaria población y se han refugiado en una gruta que se encontraba al pie de la colina. Seguía a la reina de los ángeles el jumento que le había servido de humilde cabalgadura durante el viaje, y en aquella cueva hallaron un manso buey, dejado allí probablemente por alguno de los caminantes que habían ido a buscar hospedaje en la ciudad." },
        { t: "p", text: "El Divino Niño, desconocido por sus criaturas racionales, va a tener que acudir a los irracionales para que calienten con su tibio aliento la atmósfera helada de esa noche de invierno, y le manifiesten con esto y con su humilde actitud el respeto y la adoración que le había negado Belén. La rojiza linterna que José tiene en la mano ilumina tenuemente ese pobrísimo recinto, ese pesebre lleno de paja que es figura profética de las maravillas del altar, y de la íntima y prodigiosa unión eucarística que Jesús ha de contraer con los hombres. María está en oración en medio de la gruta, y así van pasando silenciosamente las horas de esa noche llena de misterio." },
        { t: "p", text: "Pero ha llegado la medianoche, y de repente vemos dentro de ese pesebre, poco antes vacío, al divino Niño esperado, vaticinado, deseado durante cuatro mil años con inefable anhelo. A sus pies se postra su Santísima Madre, en los transportes de una adoración de la cual nada puede dar idea. José también se acerca y le rinde el homenaje con que inaugura su misterioso e imponderable oficio de padre adoptivo del Redentor de los hombres. La multitud de ángeles que desciende de los cielos a contemplar esa maravilla sin par, dejan estallar su alegría y hacen vibrar en los aires las armonías de ese Gloria in Excelsis que es el eco de la adoración que se produce en torno del Altísimo, hecha perceptible por un instante a los oídos de la pobre Tierra. Convocados por ellos, vienen en tropel los pastores de la comarca a adorar al recién nacido y presentarle sus humildes ofrendas. Ya brilla en oriente la misteriosa estrella de Jacob, y ya se pone en marcha hacia Belén la caravana espléndida de los Reyes Magos, que dentro de pocos días vendrán a depositar a los pies del Divino Niño el oro, el incienso, y la mirra, que son símbolos de la caridad, la adoración y la mortificación." },
        { t: "p", text: "¡Oh adorado Niño! Nosotros también, los que hemos hecho esta novena para prepararnos al día de vuestra Navidad, queremos ofreceros nuestra pobre adoración. ¡No la rechacéis! ¡Ven a nuestras almas, venid a nuestros corazones llenos de amor! Encended en ellos la devoción a vuestra santa infancia, no intermitente y sólo circunscrita al tiempo de vuestra Navidad, sino siempre y en todos los tiempos; devoción que fielmente practicada y celosamente propagada, nos conduzca a la vida eterna, librándonos del pecado y sembrando nosotros todas las virtudes cristianas." },
        { t: "next", label: "Oración a la Virgen María", goto: "oracion-virgen" }
      ]
    },

    /* ---------------------------- VILLANCICOS ----------------------- */
    {
      id: "noche-de-paz",
      nav: "Noche de paz",
      group: "Villancicos",
      layout: "flow",
      header: "carol",
      title: "Noche de paz",
      blocks: [
        { t: "stanza", lines: ["Noche de paz, noche de amor,", "todo duerme en derredor.", "Entre los astros que esparcen su luz,", "bella anunciando al niñito Jesús,", "brilla la estrella de paz,", "brilla la estrella de paz."] },
        { t: "stanza", lines: ["Noche de paz, noche de amor,", "oye humilde el fiel pastor.", "Coros celestes que anuncian salud,", "gracias y glorias en gran plenitud,", "por nuestro buen Redentor,", "por nuestro buen Redentor."] },
        { t: "stanza", lines: ["Noche de paz, noche de amor,", "ved qué bello resplandor,", "luce en el rostro del niño Jesús,", "en el pesebre del mundo la luz,", "astro de eterno fulgor,", "astro de eterno fulgor."] }
      ]
    },

    {
      id: "los-peces-en-el-rio",
      nav: "Los peces en el río",
      group: "Villancicos",
      layout: "flow",
      header: "carol",
      title: "Los peces en el río",
      blocks: [
        { t: "stanza", lines: ["La Virgen se está peinando", "entre cortina y cortina,", "los cabellos son de oro,", "el peine de plata fina."] },
        { t: "stanza", chorus: true, label: "Coro", lines: ["Pero mira cómo beben los peces en el río,", "pero mira cómo beben por ver a Dios nacido,", "beben y beben y vuelven a beber,", "los peces en el río por ver a Dios nacer."] },
        { t: "stanza", lines: ["La Virgen lava pañales", "y los tiende en el romero,", "los pajaritos cantando", "y el romero floreciendo."], tail: "(Coro)" },
        { t: "stanza", lines: ["La Virgen va caminando", "por entre el romero y el trigo,", "los angelitos cantando", "y el romero florecido."], tail: "(Coro)" }
      ]
    },

    {
      id: "tutaina",
      nav: "Tutaina turumaina",
      group: "Villancicos",
      layout: "flow",
      header: "carol",
      title: "Tutaina turumaina",
      blocks: [
        { t: "stanza", chorus: true, label: "Coro", lines: ["Tutaina tuturumaína,", "tutaina tuturumá,", "Tutaina tuturumaína,", "tutaina tuturumá."] },
        { t: "stanza", lines: ["Los ángeles cantando están", "y los cielos resplandeciendo,", "la gloria de Dios proclamando,", "al niño que ha nacido ya."], tail: "(Coro)" },
        { t: "stanza", lines: ["A los cielos se han levantado,", "pastorcitos de mi tierra,", "a adorar al Rey de Reyes,", "que ha nacido en la pradera."], tail: "(Coro)" }
      ]
    },

    {
      id: "campana-sobre-campana",
      nav: "Campana sobre campana",
      group: "Villancicos",
      layout: "flow",
      header: "carol",
      title: "Campana sobre campana",
      blocks: [
        { t: "stanza", lines: ["Campana sobre campana,", "y sobre campana una,", "asómate a la ventana,", "verás al niño en la cuna."] },
        { t: "stanza", chorus: true, label: "Coro", lines: ["Belén, campanas de Belén,", "que los ángeles tocan,", "¿qué nueva me traéis?"] },
        { t: "stanza", lines: ["Recogido tu rebaño", "a dónde vas pastorcillo,", "voy a llevar al portal", "requesón, manteca y vino."], tail: "(Coro)" }
      ]
    },

    {
      id: "burrito-sabanero",
      nav: "El burrito sabanero",
      group: "Villancicos",
      layout: "flow",
      header: "carol",
      title: "El burrito sabanero",
      blocks: [
        { t: "stanza", chorus: true, label: "Coro", lines: ["Con mi burrito sabanero", "voy camino de Belén,", "con mi burrito sabanero", "voy camino de Belén.", "Si me ven, si me ven,", "voy camino de Belén."] },
        { t: "stanza", lines: ["El lucerito mañanero", "ilumina mi sendero,", "el lucerito mañanero", "ilumina mi sendero."], tail: "(Coro)" },
        { t: "stanza", lines: ["Con mi cuatrico voy cantando,", "mi burrito va trotando.", "Con mi cuatrico voy cantando,", "mi burrito va trotando."], tail: "(Coro)" }
      ]
    },

    {
      id: "anton-tiruriruri",
      nav: "Antón tirurirurirurí",
      group: "Villancicos",
      layout: "flow",
      header: "carol",
      title: "Antón tirurirurirurí",
      blocks: [
        { t: "stanza", lines: ["Antón, tiruriruriru,", "antón, tirurirurá,", "si la Virgen fue lavandera,", "lavandera del portal."] },
        { t: "stanza", lines: ["Antón, tiruriruriru,", "antón, tirurirurá,", "si la Virgen fue lavandera,", "lavandera celestial."] },
        { t: "stanza", lines: ["Los angelitos cantaban,", "y el Niño Dios sonreía,", "y San José le decía:", "“Duérmete, niño del alma.”"] }
      ]
    },

    {
      id: "a-la-nanita-nana",
      nav: "A la nanita nana",
      group: "Villancicos",
      layout: "flow",
      header: "carol",
      title: "A la nanita nana",
      blocks: [
        { t: "stanza", chorus: true, label: "Coro", lines: ["A la nanita nana, nanita ea,", "mi Jesús tiene sueño, bendito sea.", "A la nanita nana, nanita ea,", "mi Jesús tiene sueño, bendito sea."] },
        { t: "stanza", lines: ["Fuentecilla que corres clara y sonora,", "ruiseñor que en la selva cantando lloras,", "callad mientras la cuna se balancea,", "a la nanita nana, nanita ea."] }
      ]
    },

    {
      id: "el-nino-del-tambor",
      nav: "El niño del tambor",
      group: "Villancicos",
      layout: "flow",
      header: "carol",
      title: "El niño del tambor",
      blocks: [
        { t: "stanza", lines: ["El camino que lleva a Belén", "baja hasta el valle que la nieve cubrió.", "Los pastorcillos quieren ver a su Rey,", "le traen regalos en su humilde zurrón,", "ropopompón, ropopompón.", "Ha nacido en un portal de Belén", "el Niño Dios."] },
        { t: "stanza", lines: ["Yo quisiera poner a tus pies", "algún presente que te agrade, Señor,", "mas tú ya sabes que soy pobre también,", "y no poseo más que un viejo tambor,", "ropopompón, ropopompón.", "En tu honor frente al portal tocaré", "con mi tambor."] },
        { t: "stanza", lines: ["El camino que lleva a Belén", "voy marcando con mi viejo tambor,", "nada mejor hay que te pueda ofrecer,", "su ronco acento es un canto de amor,", "ropopompón, ropopompón.", "Cuando Dios me vio tocando ante Él,", "me sonrió."] }
      ]
    },

    /* ------------------------ RECETAS Y TROPICANA ------------------- */
    {
      id: "bunuelos",
      nav: "Buñuelos dorados del alma",
      group: "Recetas",
      layout: "flow",
      header: "recipe",
      title: "Buñuelos dorados del alma",
      blocks: [
        {
          t: "recipe",
          ingredients: ["1 taza de almidón de yuca", "1 taza de queso costeño rallado", "½ taza de harina de maíz", "1 huevo", "½ taza de leche", "½ cucharadita de sal", "Aceite para freír"],
          steps: ["Mezcla el queso, el almidón, la harina y la sal.", "Agrega el huevo y la leche poco a poco hasta formar una masa suave.", "Haz bolitas y fríelas en aceite tibio (no caliente) para que crezcan sin reventar.", "Saca cuando estén doradas y crujientes."]
        },
        { t: "img", src: "assets/img/bunuelos.webp", alt: "Buñuelos dorados", h: 0.27, w: 551, hgt: 343 }
      ]
    },

    {
      id: "programacion",
      nav: "Conoce nuestra programación",
      group: "Tropicana",
      layout: "flow",
      header: "schedule",
      accent: "Conoce nuestra",
      title: "Programación",
      blocks: [
        {
          t: "schedule",
          groups: [
            {
              day: "Lunes a viernes",
              items: [
                { name: "Música Tropicana", time: "0:00 - 5:00" },
                { name: "Cómo amaneció Bogotá", time: "6:00 - 10:00", star: true },
                { name: "La combinación bacana", time: "10:00 - 11:00" },
                { name: "La jugada bacana", time: "12:00 - 13:00", star: true },
                { name: "Tardes bacanas", time: "14:00 - 16:00" },
                { name: "Cómo atardeció Bogotá", time: "17:00 - 19:00", star: true },
                { name: "Como si fuera diciembre", time: "20:00 - 21:00" },
                { name: "Música Tropicana", time: "22:00 - 23:00" }
              ]
            },
            {
              day: "Sábado",
              items: [
                { name: "Súbele el volumen", time: "0:00 - 4:00" },
                { name: "Música Tropicana", time: "4:00 - 8:00" },
                { name: "Los durísimos", time: "10:00 - 13:00", star: true },
                { name: "Tardes bacanas", time: "14:00 - 16:00" },
                { name: "Súbele el volumen", time: "17:00 - 23:00", star: true }
              ]
            },
            {
              day: "Domingo",
              items: [
                { name: "Súbele el volumen", time: "0:00 - 4:00" },
                { name: "Música Tropicana", time: "4:00 - 7:00" },
                { name: "Especiales Tropicana", time: "8:00 - 13:00" },
                { name: "La jugada bacana", time: "14:00 - 19:00", star: true },
                { name: "Música Tropicana", time: "20:00 - 23:00" }
              ]
            }
          ]
        }
      ]
    },

    {
      id: "tropicana-bogota",
      nav: "En Tropicana Bogotá",
      group: "Tropicana",
      layout: "image",
      src: "assets/img/pagina-bogota.webp",
      w: 692, hgt: 1087,
      alt: "En Tropicana Bogotá no decimos “Hola, buenos días.” Decimos “¡Quiubo, veci!” Tropicana, la de aquí. 102.9 FM · tropicanafm.com"
    },

    {
      id: "natillas",
      nav: "Natillas cremosas de la abuela",
      group: "Recetas",
      layout: "flow",
      header: "recipe",
      title: "Natillas cremosas de la abuela",
      blocks: [
        {
          t: "recipe",
          ingredients: ["1 litro de leche", "½ taza de fécula de maíz", "1 panela rallada", "1 cucharadita de canela", "2 clavos de olor", "1 cucharada de mantequilla"],
          steps: ["Disuelve la fécula en una taza de leche fría.", "Calienta el resto de la leche con la panela, canela y clavos hasta que hierva.", "Retira los clavos, agrega la fécula y revuelve sin parar hasta espesar.", "Añade mantequilla y deja enfriar."]
        },
        { t: "img", src: "assets/img/natilla.webp", alt: "Natilla", h: 0.27, w: 659, hgt: 356 }
      ]
    },

    {
      id: "redes",
      nav: "Síguenos en redes",
      group: "Tropicana",
      layout: "social",
      handle: "@tropicanacolombia",
      site: { label: "tropicanafm.com", url: "https://www.tropicanafm.com/" },
      // Enlaces oficiales publicados en tropicanafm.com
      links: [
        { net: "facebook", label: "Facebook", url: "https://www.facebook.com/TropicanaColombia/" },
        { net: "x", label: "X", url: "https://twitter.com/TropiBogota" },
        { net: "youtube", label: "YouTube", url: "https://www.youtube.com/user/TropicanaFM" },
        { net: "tiktok", label: "TikTok", url: "https://www.tiktok.com/@tropicanacolombia" },
        { net: "instagram", label: "Instagram", url: "https://www.instagram.com/tropicanacolombia/" }
      ]
    },

    {
      id: "aguinaldos",
      nav: "Aguinaldos pa' mi gente",
      group: "Tropicana",
      layout: "image",
      src: "assets/img/pagina-aguinaldos.webp",
      w: 856, hgt: 1124,
      alt: "Aguinaldos pa' mi gente, con Jorge Barón. Dará la patadita de la buena suerte junto en Tropicana, lunes a viernes de 4:00 pm a 7:00 pm."
    },

    {
      id: "en-vivo",
      nav: "Sigue la transmisión en vivo",
      group: "Tropicana",
      layout: "live",
      title: ["Sigue aquí", "la transmisión", "en vivo"],
      text: "Conéctese con Tropicana Bogotá EN VIVO y escuche la emisora en directo. Disfrute de una programación con música, humor, entretenimiento e información, y conozca los programas que lo acompañarán en el día."
    }
  ]
};
