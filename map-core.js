window.initPuntoCeroMap = function () {
if (window.__puntoCeroMapInitialized) return;
window.__puntoCeroMapInitialized = true;
/* TOKEN */
/* MapLibre GL JS — sin token, tiles CARTO gratuitas */
var STYLES = {
  dark:    'https://basemaps.cartocdn.com/gl/dark-matter-gl-style/style.json',
  voyager: 'https://basemaps.cartocdn.com/gl/voyager-gl-style/style.json',
  terrain: 'https://tiles.stadiamaps.com/styles/stamen_terrain.json',
  positron:'https://basemaps.cartocdn.com/gl/positron-gl-style/style.json',
};

/* CATEGORIAS */
var CATEGORIES = {
  urbano:   { label: 'Urbano',   color: '#58a6ff', emoji: 'Ciudad' },
  natural:  { label: 'Natural',  color: '#3fb950', emoji: 'Natura' },
  cultural: { label: 'Cultural', color: '#d2a8ff', emoji: 'Arte'   },
  ritual:   { label: 'Ritual',   color: '#ff7b72', emoji: 'Ritual' },
  trabajo:  { label: 'Trabajo',  color: '#ffa657', emoji: 'Oficio' },
  mercado:  { label: 'Mercado',  color: '#f2cc60', emoji: 'Mercado'},
};

/* =================================================================
   PAISAJES SONOROS — Mexico
   spotify: URL de Spotify. null = sin audio asignado.
   El link se convierte automaticamente al formato embed.
================================================================= */
var SOUND_POINTS = [

  /* â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
     ACAPULCO, GUERRERO â€” zona cero del huracan
  â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
  {
    id: 1,
    title: 'Clavados al vacio: la Quebrada despues de Otis',
    location: 'La Quebrada, Acapulco, Guerrero',
    category: 'cultural',
    description: 'Podcast testimonial de Asi como suena sobre los clavadistas de La Quebrada y su lucha por mantener viva la tradicion despues de que el huracan destruyera el mirador y las instalaciones.',
    recorder: 'Asi como suena',
    date: 'Nov 2023',
    duration: '32:42',
    tags: ['La Quebrada', 'clavadistas', 'tradicion', 'reconstruccion simbolica'],
    coords: [-99.9047, 16.8447],
    spotify: 'https://open.spotify.com/episode/4k4Enz9OeGWukxB2Rrqqav',
    importance: 4,
  },
  {
    id: 2,
    title: 'Ciclon Otis Acapulco',
    location: 'Acapulco de Juarez, Guerrero',
    category: 'urbano',
    description: 'Testimonio descriptivo de los primeros momentos tras el impacto del huracan categoria 5. Audio documental desde el centro de Acapulco con voces de testigos directos.',
    recorder: 'Huracan Otis (podcast)',
    date: 'Oct 2023',
    duration: '6:23',
    tags: ['devastacion', 'categoria 5', 'Acapulco', 'testimonio'],
    coords: [-99.8945, 16.8531],
    spotify: 'https://open.spotify.com/episode/1asX0QjjOpAPsE5y2GwwtT',
    importance: 5,
  },
  {
    id: 5,
    title: 'Los efectos del huracan Otis a los empresarios de Acapulco',
    location: 'Zona Diamante, Acapulco, Guerrero',
    category: 'trabajo',
    description: 'Episodio del podcast EL CEO sobre el impacto economico en el sector empresarial y hotelero de la Zona Diamante, la zona turistica de mayor inversion en Acapulco.',
    recorder: 'EL CEO',
    date: 'Nov 2023',
    duration: '1:47',
    tags: ['economia', 'turismo', 'empresarios', 'Zona Diamante'],
    coords: [-99.8600, 16.7900],
    spotify: 'https://open.spotify.com/episode/1AB0zxMU6AFGLqQNI3mM7V',
    importance: 5,
  },
  {
    id: 9,
    title: 'Testimonio: Casa AFECTADA por el huracan Otis',
    location: "Metepec, Estado de México",
    category: 'trabajo',
    description: 'Recorrido testimonial por una vivienda popular en la Colonia Renacimiento, una de las zonas mas damnificadas. Producido por Delirio Arquitectonico, documenta el dano estructural y la perdida habitacional.',
    recorder: 'Delirio Arquitectonico',
    date: 'Nov 2023',
    duration: '12:38',
    tags: ['vivienda', 'perdida habitacional', 'dano estructural', 'Renacimiento'],
    coords: [-99.60548, 19.25227],
    content_place: "Acapulco, Guerrero",
    location_review: {"date": "2026-11-30", "basis": "producer_base", "precision": "locality", "note": "Ubicación aproximada de la localidad donde se establece el productor NM14; no identifica el estudio de este episodio.", "sources": [{"title": "NM14: contacto en Metepec", "url": "https://nm14.com/site/"}], "geocoding": {"provider": "OpenStreetMap / Nominatim", "query_url": "https://nominatim.openstreetmap.org/search?q=Metepec%2C+Estado+de+Mexico%2C+Mexico&format=jsonv2&limit=3&addressdetails=1", "osm_type": "node", "osm_id": 2141796682, "display_name": "Metepec, Estado de México, 52140, México"}},
    spotify: 'https://open.spotify.com/episode/1TmNoMq7S1Q3IN9loTn1Z7',
  },
  {
    id: 10,
    title: 'Ep. 32 | Vivimos un apocalipsis con el huracan Otis',
    location: 'Acapulco de Juarez, Guerrero',
    category: 'ritual',
    description: 'Testimonio vivencial extendido de Radical Podcast. Sobrevivientes narran la noche del impacto, el colapso de los servicios basicos y el trauma colectivo vivido en los dias sin luz, agua ni comunicacion.',
    recorder: 'Radical Podcast',
    date: 'Nov 2023',
    duration: '1:21:24',
    tags: ['trauma colectivo', 'sobrevivientes', 'colapso', 'Acapulco'],
    coords: [-99.9100, 16.8200],
    spotify: 'https://open.spotify.com/episode/6WBlF4TE7iKMCNA2OWtOdV',
    importance: 5,
  },
  {
    id: 14,
    title: 'Acceso 95.7 EP128: El poder de la radio tras el huracan Otis',
    location: 'Acapulco, Guerrero',
    category: 'cultural',
    description: 'La estacion Acceso 95.7 FM documenta como la radio local se convirtio en el unico medio de comunicacion cuando internet y la telefonia colapsaron. La fractura comunicacional y el papel de la radio de emergencia.',
    recorder: 'Acceso 95.7',
    date: 'Nov 2023',
    duration: '27:22',
    tags: ['radio', 'emergencia', 'comunicacion', 'fractura comunicacional'],
    coords: [-99.8800, 16.8350],
    spotify: 'https://open.spotify.com/episode/7z4ut2sgaCVrixu9NWE9XJ',
    importance: 5,
  },
  {
    id: 16,
    title: 'Huracan Otis: Como se vio y se sintio la ayuda',
    location: 'Acapulco de Juarez, Guerrero',
    category: 'cultural',
    description: 'Podcast vivencial de Rapidamente y a la moda sobre como llego la ayuda humanitaria a las colonias populares de Acapulco: quienes la distribuyeron, quienes quedaron fuera y como se organizaron los vecinos.',
    recorder: 'Rapidamente y a la moda',
    date: 'Nov 2023',
    duration: '15:53',
    tags: ['ayuda humanitaria', 'solidaridad', 'colonias', 'organizacion'],
    coords: [-99.8750, 16.8650],
    spotify: 'https://open.spotify.com/episode/3cSt2tR26HH1lk1hUf2cbK',
  },
  {
    id: 17,
    title: 'Acapulco en el ojo del huracan Otis. Como reconstruirlo?',
    location: 'Acapulco de Juarez, Guerrero',
    category: 'urbano',
    description: 'Podcast testimonial de Palabras en Movimiento con voces de arquitectos, vecinos y funcionarios sobre el proceso de reconstruccion urbana: para quien, como y con que recursos se reconstruye Acapulco.',
    recorder: 'Palabras en Movimiento',
    date: 'Nov 2023',
    duration: '49:12',
    tags: ['reconstruccion', 'urbanismo', 'Acapulco', 'experiencia territorial'],
    coords: [-99.9000, 16.8600],
    spotify: 'https://open.spotify.com/episode/1D9gm3qRLrtcroicGKXyGJ',
    importance: 4,
  },

  /* â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
     COYUCA DE BENITEZ, GUERRERO â€” zona costera afectada
  â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
  {
    id: 20,
    title: 'Del huracan a la reconstruccion participativa: reflexiones a un ano de Otis',
    location: 'Coyuca de Benitez, Guerrero',
    category: 'trabajo',
    description: 'Podcast comunitario de Cooperacion Comunitaria sobre el proceso de reconstruccion participativa en municipios costeros de Guerrero: asambleas vecinales, toma de decisiones colectiva y organizacion social desde abajo.',
    recorder: 'Cooperacion Comunitaria',
    date: 'Oct 2024',
    duration: '8:47',
    tags: ['reconstruccion participativa', 'comunidad', 'Costa Grande', 'Guerrero'],
    coords: [-100.0833, 16.9833],
    spotify: 'https://open.spotify.com/episode/5CDFXH4A6XNTXHjPjLRyHc',
  },

  /* â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
     CHILPANCINGO, GUERRERO â€” capital del estado
  â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
  {
    id: 8,
    title: 'Huracan Otis â€” Derecho en Contexto',
    location: "Chihuahua, Chihuahua",
    category: 'urbano',
    description: 'Episodio del podcast juridico Derecho en Contexto que analiza el marco legal de la respuesta al desastre, los derechos de los afectados y las obligaciones del Estado mexicano ante la catastrofe.',
    recorder: 'Derecho en Contexto',
    date: 'Nov 2023',
    duration: '49:23',
    tags: ['derecho', 'institucional', 'Guerrero', 'afectados'],
    coords: [-106.07675, 28.63687],
    content_place: "Acapulco y Guerrero",
    location_review: {"date": "2026-11-30", "basis": "program_origin", "precision": "locality", "note": "Ubicación aproximada de la ciudad de origen del programa o emisora; no identifica el lugar de los testimonios ni un estudio exacto.", "sources": [{"title": "Derecho en Contexto: Anulación del Plan B", "url": "https://www.ivoox.com/anulacion-del-plan-b-audios-mp3_rf_111438064_1.html"}], "geocoding": {"provider": "OpenStreetMap / Nominatim", "query_url": "https://nominatim.openstreetmap.org/search?q=Chihuahua%2C+Chihuahua%2C+Mexico&format=jsonv2&limit=3&addressdetails=1", "osm_type": "node", "osm_id": 273587922, "display_name": "Chihuahua, Municipio de Chihuahua, Chihuahua, 31000, México"}},
    spotify: 'https://open.spotify.com/episode/5RFjW6Hk0cDqVgFVGx87k4',
  },
  {
    id: 12,
    title: 'Huracan Otis - Resiliencia del estado de Guerrero',
    location: 'Chilpancingo, Guerrero',
    category: 'cultural',
    description: 'Reflexion sobre la capacidad de recuperacion del estado de Guerrero: narrativa de resiliencia comunitaria, memoria del desastre y esperanza en la reconstruccion desde la capital guerrerense.',
    recorder: 'Huracan Otis â€“ Resiliencia Guerrero',
    date: 'Nov 2023',
    duration: '3:18',
    tags: ['resiliencia', 'Guerrero', 'recuperacion', 'memoria'],
    coords: [-99.5100, 17.5400],
    spotify: 'https://open.spotify.com/episode/3V25DWHV9kwdJscC5iAleH',
  },

  /* â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
     TAXCO, GUERRERO â€” polo cultural
  â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
  {
    id: 24,
    title: 'Huracan Otis la ultima leccion',
    location: 'Taxco, Guerrero',
    category: 'cultural',
    description: 'Ensayo sonoro del podcast Escalona Poetas en extincion. Reflexiona sobre la memoria, el aprendizaje y lo que el huracan Otis revela sobre la fragilidad de lo construido y la permanencia de lo humano en Guerrero.',
    recorder: 'Escalona Poetas en extincion',
    date: 'Nov 2023',
    duration: '18:04',
    tags: ['ensayo', 'memoria', 'poesia', 'Guerrero'],
    coords: [-99.6011, 18.5571],
    spotify: 'https://open.spotify.com/episode/3eoS94a4IlUKUSq03iJFlz',
    importance: 5,
  },

  /* â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
     IGUALA, GUERRERO â€” musica popular
  â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
  {
    id: 26,
    title: 'El Corrido del Huracan Otis',
    location: "Piedra Ancha, Ometepec, Guerrero",
    category: 'cultural',
    description: 'Corrido popular de Los Donnys de Guerrero que narra la noche del huracan, el miedo de la gente y la destruccion de Acapulco al ritmo de la musica de banda guerrerense. Narrativa popular del desastre.',
    recorder: 'Los Donnys de Guerrero',
    date: 'Nov 2023',
    duration: '4:15',
    tags: ['corrido', 'musica popular', 'Guerrero', 'narrativa popular'],
    coords: [-98.36167, 16.58778],
    content_place: "Acapulco y Guerrero",
    location_review: {"date": "2026-11-30", "basis": "artist_origin", "precision": "locality", "note": "Ubicación aproximada de la localidad de origen del artista; no identifica el estudio de grabación.", "sources": [{"title": "AMS Records: biografía de Los Donnys de Guerrero", "url": "https://amsrecords.com.mx/losdonysdeguerrero/"}], "geocoding": {"provider": "OpenStreetMap / Nominatim", "query_url": "https://nominatim.openstreetmap.org/search?q=Piedra+Ancha%2C+Ometepec%2C+Guerrero%2C+Mexico&format=jsonv2&limit=3&addressdetails=1", "osm_type": "node", "osm_id": 849908994, "display_name": "Piedra Ancha, Ometepec, Guerrero, México"}},
    spotify: 'https://open.spotify.com/track/6orJCgkvZJbTcShb7So29C',
  },

  /* â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
     ZIHUATANEJO, GUERRERO â€” Costa Grande
  â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
  {
    id: 27,
    title: 'Huracan Otis â€” Pavel Salinas y su Fugitivo Show',
    location: 'Zihuatanejo, Guerrero',
    category: 'cultural',
    description: 'Cancion popular de Pavel Salinas y su Fugitivo Show sobre el huracan Otis desde la Costa Grande de Guerrero. Memoria musical que transforma la tragedia en narrativa sonora colectiva.',
    recorder: 'Pavel Salinas y su Fugitivo Show',
    date: 'Nov 2023',
    duration: '5:51',
    tags: ['cancion', 'musica popular', 'Costa Grande', 'memorias musicales'],
    coords: [-101.5547, 17.6404],
    spotify: 'https://open.spotify.com/track/2ivZgv0GPmNcZ0LcfGqUik',
  },

  /* â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
     CIUDAD DE MEXICO â€” cobertura mediatica nacional
  â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
  {
    id: 3,
    title: '59. El del huracan Otis',
    location: 'Ciudad de Mexico',
    category: 'cultural',
    description: 'Episodio reflexivo del podcast Banal sobre el significado social del huracan Otis, la cobertura mediatica y lo que el desastre revela sobre las prioridades politicas y la indiferencia desde la capital.',
    recorder: 'Banal',
    date: 'Nov 2023',
    duration: '39:28',
    tags: ['reflexion social', 'medios', 'CDMX', 'cobertura'],
    coords: [-99.1332, 19.4326],
    spotify: 'https://open.spotify.com/episode/2NtovO38IHmedxwZA9Gyjq',
    importance: 5,
  },
  {
    id: 4,
    title: '112. Contradebate | Huracan Otis, "fenomeno meteorologico unico"',
    location: 'Ciudad de Mexico',
    category: 'urbano',
    description: 'Debate politico-periodistico de Contralinea Audio que cuestiona la clasificacion oficial del huracan como "fenomeno unico" y analiza la responsabilidad institucional del gobierno federal y estatal.',
    recorder: 'Contralinea Audio',
    date: 'Nov 2023',
    duration: '1:01:22',
    tags: ['debate', 'institucional', 'critica', 'Contralinea'],
    coords: [-99.1664, 19.4284],
    spotify: 'https://open.spotify.com/episode/7zGBSlzmAz58hq5QNFKlJD',
    importance: 4,
  },
  {
    id: 6,
    title: 'Huracan Otis arraso con todo en Acapulco, incluso con la droga',
    location: 'Ciudad de Mexico',
    category: 'urbano',
    description: 'Cronica periodistica de Territorio Rojo / Nacion Criminal sobre la destruccion del narcotrafico y sus estructuras en Acapulco. El huracan como elemento disruptor del crimen organizado en la ciudad.',
    recorder: 'Territorio Rojo / Nacion Criminal',
    date: 'Nov 2023',
    duration: '4:26',
    tags: ['cronica', 'crimen organizado', 'destruccion urbana', 'periodismo'],
    coords: [-99.1500, 19.3600],
    spotify: 'https://open.spotify.com/episode/4KvosPoBud1J4Vp0PWUvbe',
  },
  {
    id: 7,
    title: 'Huracan Otis: Acapulco, la destruccion de un paraiso',
    location: 'Ciudad de Mexico',
    category: 'urbano',
    description: 'Podcast analitico de Complot Politica Ficcion sobre el colapso de Acapulco como destino turistico y simbolo nacional, las implicaciones politicas y quien pagara la reconstruccion.',
    recorder: 'Complot Politica Ficcion',
    date: 'Nov 2023',
    duration: '22:22',
    tags: ['analisis', 'politica', 'colapso territorial', 'turismo'],
    coords: [-99.2000, 19.4500],
    spotify: 'https://open.spotify.com/episode/4NaqiorS7mAoD95rVB9zYN',
  },
  {
    id: 11,
    title: 'Beneficios Fiscales para afectados por el huracan Otis â€” Educarte Fiscal',
    location: 'Ciudad de Mexico',
    category: 'trabajo',
    description: 'Podcast tecnico del IMEFI TV sobre los decretos fiscales, deducciones especiales y beneficios tributarios para empresas y personas fisicas afectadas por el huracan Otis en el estado de Guerrero.',
    recorder: 'IMEFI TV',
    date: 'Nov 2023',
    duration: '41:17',
    tags: ['fiscal', 'beneficios', 'IMEFI', 'reconstruccion economica'],
    coords: [-99.2800, 19.3700],
    spotify: 'https://open.spotify.com/episode/7yDRJJmvzDnVOVpUeQxpIZ',
  },
  {
    id: 13,
    title: '71.- Huracan Otis, las victimas de siempre',
    location: 'Ciudad de Mexico',
    category: 'urbano',
    description: 'Episodio critico de Utopia50 sobre como el huracan Otis expuso las desigualdades estructurales de Mexico: la vulnerabilidad de los mas pobres, la lentitud del auxilio y la desproteccion historica.',
    recorder: 'Utopia50',
    date: 'Nov 2023',
    duration: '6:58',
    tags: ['desigualdad', 'vulnerabilidad', 'critica social', 'victimas'],
    coords: [-99.1250, 19.4600],
    spotify: 'https://open.spotify.com/episode/5AMI1ZbvPaUZQ4zWxRBa3F',
    importance: 4,
  },
  {
    id: 15,
    title: 'Las lecciones que nos dejo el huracan Otis en materia de riesgos asegurados',
    location: "Puebla, Puebla",
    category: 'trabajo',
    description: 'Analisis de Parmenas Radio sobre el mercado de seguros y las lecciones del huracan Otis: cobertura insuficiente en zonas costeras, riesgos no asegurados y el futuro de la proteccion financiera ante desastres.',
    recorder: 'Parmenas Radio',
    date: 'Dic 2023',
    duration: '27:48',
    tags: ['seguros', 'riesgo', 'aprendizajes', 'finanzas'],
    coords: [-98.19815, 19.0438],
    content_place: "Acapulco y Guerrero",
    location_review: {"date": "2026-11-30", "basis": "station_origin", "precision": "locality", "note": "Ubicación aproximada de la ciudad de origen del programa o emisora; no identifica el lugar de los testimonios ni un estudio exacto.", "sources": [{"title": "Pármenas Radio: presentación y contacto", "url": "https://parmenasradio.org/"}], "geocoding": {"provider": "OpenStreetMap / Nominatim", "query_url": "https://nominatim.openstreetmap.org/search?q=Puebla%2C+Puebla%2C+Mexico&format=jsonv2&limit=3&addressdetails=1", "osm_type": "node", "osm_id": 245792117, "display_name": "Puebla, Municipio de Puebla, Puebla, 72000, México"}},
    spotify: 'https://open.spotify.com/episode/3N7vTNXpQ94uJGBj897qRn',
  },
  {
    id: 18,
    title: 'Debemos centrar la discusion del Huracan Otis en el actuar de AMLO?',
    location: 'Ciudad de Mexico',
    category: 'urbano',
    description: 'Debate social del podcast Fuera de Tono sobre si la discusion publica debia centrarse en la respuesta presidencial o en las necesidades urgentes de los sobrevivientes. Debate pÃºblico sobre el rol del Estado.',
    recorder: 'Fuera de Tono',
    date: 'Nov 2023',
    duration: '32:12',
    tags: ['debate', 'AMLO', 'respuesta gubernamental', 'politica'],
    coords: [-99.1550, 19.4200],
    spotify: 'https://open.spotify.com/episode/1lpmcMY33wN6Ka13SMY5Wn',
  },
  {
    id: 19,
    title: 'Reflexiones despues del Huracan Otis â€” la desigualdad en Mexico es asesina',
    location: 'Ciudad de Mexico',
    category: 'ritual',
    description: 'Podcast reflexivo de Calabozos y Dragones sobre la elaboracion emocional colectiva del desastre: como procesar el dolor, la culpa y la rabia, y por que la desigualdad estructural convierte fenomenos naturales en tragedias sociales.',
    recorder: 'Calabozos y Dragones',
    date: 'Nov 2023',
    duration: '44:59',
    tags: ['elaboracion emocional', 'desigualdad', 'duelo colectivo', 'reflexion'],
    coords: [-99.1350, 19.4350],
    spotify: 'https://open.spotify.com/episode/2QU9y1emPbRbMkGRPB772X',
  },
  {
    id: 21,
    title: 'Huracan Otis: las claves para evitar la tragedia',
    location: 'Ciudad de Mexico',
    category: 'natural',
    description: 'Podcast periodistico de La Silla Rota sobre las fallas del sistema de alerta temprana, el debate cientifico sobre la intensificacion rapida del huracan y las reformas necesarias para prevenir tragedias similares.',
    recorder: 'La Silla Rota',
    date: 'Nov 2023',
    duration: '50:02',
    tags: ['prevencion', 'alerta temprana', 'periodismo', 'SMN'],
    coords: [-99.1450, 19.4200],
    spotify: 'https://open.spotify.com/episode/22chFTmgGuu97XJJq3K3BD',
  },
  {
    id: 23,
    title: 'La condicion humana ante tragedias como el huracan Otis',
    location: 'Ciudad de Mexico',
    category: 'ritual',
    description: 'Reflexion de Fernanda Familiar y Emilio Vallesvidrio sobre la condicion humana ante las catastrofes: como emerge la solidaridad, como se procesa el trauma y el papel de los medios en la cobertura del dolor ajeno.',
    recorder: 'Fernanda Familiar / Emilio Vallesvidrio',
    date: 'Nov 2023',
    duration: '8:34',
    tags: ['condicion humana', 'solidaridad', 'medios', 'reflexion'],
    coords: [-99.2100, 19.4100],
    spotify: 'https://open.spotify.com/episode/1LUZPckPHIfLgRwICIgCMr',
  },
  {
    id: 25,
    title: 'Hubo suficiente tiempo para alertar sobre la amenaza del huracan Otis?',
    location: 'Ciudad de Mexico',
    category: 'natural',
    description: 'Periodismo critico de Aristegui Noticias que cuestiona al Servicio Meteorologico Nacional sobre los tiempos de alerta, los protocolos fallidos y la responsabilidad del Estado ante la intensificacion extraordinaria del huracan.',
    recorder: 'Aristegui',
    date: 'Nov 2023',
    duration: '21:07',
    tags: ['alerta temprana', 'responsabilidad estatal', 'SMN', 'Aristegui'],
    coords: [-99.1800, 19.4150],
    spotify: 'https://open.spotify.com/episode/2gwpxrA0Lmrysy9KV8GUMb',
  },

  /* â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
     MONTERREY, NUEVO LEON â€” sector construccion
  â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
  {
    id: 22,
    title: '165 [Radio] Infraestructura y construccion: danos del huracan Otis',
    location: 'Monterrey, Nuevo Leon',
    category: 'trabajo',
    description: 'Radio tecnica de Viverent desde el sector inmobiliario y de construccion de Monterrey: inventario de danos, retos tecnicos de la reconstruccion y el mercado de vivienda en Acapulco post-desastre.',
    recorder: 'Viverent',
    date: 'Nov 2023',
    duration: '25:02',
    tags: ['infraestructura', 'construccion', 'inmobiliario', 'Monterrey'],
    coords: [-100.3161, 25.6866],
    spotify: 'https://open.spotify.com/episode/19dFpR67zQd7m6PQfVw2VN',
  },

  /* --------------------------------------------------
     PUNTO DE IMPACTO A TIERRA -- Autoetnografia Sonora
  -------------------------------------------------- */
  {
    id: 28,
    title: 'Prueba de Audio - Autoetnografia Sonora (Impacto Otis)',
    location: 'Costa de Guerrero - Punto de Impacto, Huracan Otis',
    category: 'ritual',
    description: 'Autoetnografia sonora propia. Registro desde el punto geografico donde el Huracan Otis toco tierra en la costa de Guerrero el 25 de octubre de 2023. Diario reflexivo de campo.',
    recorder: 'Gilberto (autoetnografia)',
    date: 'Oct 2023',
    duration: '--:--',
    tags: ['autoetnografia', 'impacto', 'Otis', 'costa', 'Guerrero'],
    coords: [-99.9, 16.8],
    spotify: null,
    audio: 'puntocero-otis-mezcla1.mp3',
    audio_mobile: 'puntocero-otis-mezcla1.mp3',
    audio_kind: 'file',
    importance: 5,
  },

  /* --------------------------------------------------
     NUEVOS PUNTOS SONOROS (Bloque 2)
  -------------------------------------------------- */
  {
    id: 29,
    title: 'Huracán Otis: Los desastres naturales ponen en jaque a los gobiernos',
    location: 'Ciudad de México',
    category: 'cultural',
    description: 'Análisis político sobre cómo el huracán Otis y otros desastres naturales evidencian las fallas de los gobiernos en materia de prevención y respuesta.',
    recorder: 'Política Déjà Vu',
    date: 'Nov 2, 2023',
    duration: '26 min',
    tags: ['gobierno', 'desastre', 'CDMX', 'SMN', 'Otis'],
    coords: [-99.14, 19.43],
    spotify: 'https://open.spotify.com/episode/73HpjLXeanFg4TLjSP4lNM',
  },
  {
    id: 30,
    title: '26.Oct.23 - El huracán Otis dejó devastado a Acapulco',
    location: 'Acapulco, Guerrero',
    category: 'urbano',
    description: 'Crónica inmediata del día después del impacto: hoteles destrozados, incomunicación total y la magnitud de la devastación en Acapulco.',
    recorder: 'Tu Shot',
    date: 'Oct 26, 2023',
    duration: '10 min',
    tags: ['Acapulco', 'impacto', 'hoteles', 'devastación', 'Otis'],
    coords: [-99.8945, 16.8531],
    spotify: 'https://open.spotify.com/episode/6ewRgtE2rf5HMp7V1R2sqx',
  },
  {
    id: 31,
    title: 'Huracán Otis en cifras: esto costará la reconstrucción de Acapulco',
    location: 'Ciudad de México',
    category: 'urbano',
    description: 'Análisis económico sobre el costo de la reconstrucción de Acapulco y Guerrero tras el paso del huracán Otis categoría 5.',
    recorder: 'MVS Noticias - Luis Cárdenas',
    date: 'Oct 31, 2023',
    duration: '18 min',
    tags: ['economía', 'reconstrucción', 'Guerrero', 'Acapulco', 'Otis'],
    coords: [-99.17, 19.43],
    spotify: 'https://open.spotify.com/episode/3TwyZetbadhkqXc7fdpcOZ',
  },
  {
    id: 32,
    title: 'N+Diario | Acapulco lucha por levantarse a más de dos meses del impacto del huracán Otis',
    location: 'Acapulco, Guerrero',
    category: 'urbano',
    description: 'Crónica de recuperación: Acapulco dos meses después de Otis, con el turismo comenzando a regresar y los retos que aún enfrentan los habitantes.',
    recorder: 'N+ Diario',
    date: 'Ene 2, 2024',
    duration: '6 min',
    tags: ['recuperación', 'Acapulco', 'turismo', 'dos meses', 'Otis'],
    coords: [-99.88, 16.86],
    spotify: 'https://open.spotify.com/episode/6dIWThG5JfgWLOgHuSjLEc',
  },
  {
    id: 33,
    title: 'La noche que Acapulco murió',
    location: "Ciudad de México",
    category: 'ritual',
    description: 'Testimonio del marinero Ulises, quien naufragó durante el huracán Otis. Relato de supervivencia en el mar durante la noche del impacto del ciclón categoría 5.',
    recorder: 'Delirios Crónicos',
    date: 'Abr 21, 2024',
    duration: '49 min',
    tags: ['testimonio', 'marinero', 'náufrago', 'bahía', 'Otis'],
    coords: [-99.13318, 19.43263],
    content_place: "Bahía de Acapulco, Guerrero",
    location_review: {"date": "2026-11-30", "basis": "station_origin", "precision": "locality", "note": "Ubicación aproximada de la ciudad de origen del programa o emisora; no identifica el lugar de los testimonios ni un estudio exacto.", "sources": [{"title": "Ibero 90.9: Delirios Crónicos", "url": "https://ibero909.fm/la-redaccion-dice/delirios-cronicos-busca-historias-para-su-tercera-temporada-podcast-ibero-909/"}, {"title": "Ibero 90.9: domicilio institucional", "url": "https://ibero909.fm/legales/aviso-legal-y-de-privacidad/"}], "geocoding": {"provider": "OpenStreetMap / Nominatim", "query_url": "https://nominatim.openstreetmap.org/search?q=Ciudad+de+Mexico%2C+Mexico&format=jsonv2&limit=3&addressdetails=1", "osm_type": "relation", "osm_id": 17483459, "display_name": "Ciudad de México, Cuauhtémoc, Ciudad de México, México"}},
    spotify: 'https://open.spotify.com/episode/4p0XBCS9vUS1hsmdtDXp47',
  },
  {
    id: 34,
    title: 'Huracán Otis en Acapulco: Aspirantes a coordinar la 4T hacen pausa a sus giras para apoyar a los afectados',
    location: 'Acapulco, Guerrero',
    category: 'urbano',
    description: 'Nota informativa sobre la respuesta política al huracán Otis: aspirantes de Morena suspenden actividades en solidaridad con los damnificados de Guerrero.',
    recorder: 'Primera Plana: Noticias',
    date: 'Oct 27, 2023',
    duration: '5 min',
    tags: ['política', '4T', 'Acapulco', 'Morena', 'Otis'],
    coords: [-99.90, 16.85],
    spotify: 'https://open.spotify.com/episode/4QQxNJJdyR3LkI6uY4i4DL',
  },
  {
    id: 35,
    title: 'Almas que Penan en Catástrofes, tras el Huracán Otis en Acapulco',
    location: 'Acapulco, Guerrero',
    category: 'ritual',
    description: 'La vidente Irma Latham comparte su testimonio sobre las almas que penan tras las catástrofes, incluyendo las víctimas del huracán Otis en Acapulco.',
    recorder: 'Podcast Sobrenatural',
    date: 'Nov 2, 2023',
    duration: '40 min',
    tags: ['espiritual', 'almas', 'catástrofe', 'Acapulco', 'Otis'],
    coords: [-99.87, 16.84],
    spotify: 'https://open.spotify.com/episode/7xhsBUTeJSpIA83HIPG7CQ',
  },
  {
    id: 36,
    title: 'Huracán Otis deja daños devastadores en Acapulco',
    location: 'Acapulco, Guerrero',
    category: 'urbano',
    description: 'Reporte de la primera plana: el huracán Otis categoría 5 dejó incomunicada la costa de Guerrero causando daños devastadores.',
    recorder: 'Primera Plana: Noticias',
    date: 'Oct 26, 2023',
    duration: '4 min',
    tags: ['noticias', 'Acapulco', 'devastación', 'incomunicación', 'Otis'],
    coords: [-99.86, 16.85],
    spotify: 'https://open.spotify.com/episode/6rbvzWSX35hhWCwJdCIlgS',
  },
  {
    id: 37,
    title: '¡Va que va! - Así vivió nuestro CEO el huracán "Otis" en Acapulco',
    location: 'Acapulco, Guerrero',
    category: 'trabajo',
    description: 'Entrevista con Arturo Tronco, director general de Peña Colorada, sobre cómo vivió el embate del huracán Otis en Acapulco y su periplo para salir de la devastación.',
    recorder: 'Peña Colorada - Va que va',
    date: 'Nov 23, 2023',
    duration: '34 min',
    tags: ['testimonio', 'empresa', 'CEO', 'Acapulco', 'Otis'],
    coords: [-99.89, 16.83],
    spotify: 'https://open.spotify.com/episode/6HUv6smnp2S1TlCel1Jisx',
  },
  {
    id: 38,
    title: 'Solidaridad: Aeroméxico ofrece transporte gratuito a afectados por el huracán Otis',
    location: 'Ciudad de México',
    category: 'urbano',
    description: 'Aeroméxico anuncia puente aéreo gratuito para afectados de Acapulco, dando prioridad a mujeres, niños y personas vulnerables tras el paso de Otis. Producción externa; contenido sobre Acapulco/Otis.',
    recorder: 'Cafeína x Sopitas.com',
    date: 'Oct 27, 2023',
    duration: '5 min',
    tags: ['aeropuerto', 'ayuda', 'Aeroméxico', 'Acapulco', 'Otis'],
    coords: [-99.1332, 19.4326],
    spotify: 'https://open.spotify.com/episode/2cdLeOlXskRhdsomPOX4KU',
  },
  {
    id: 39,
    title: 'Huracán Otis devasta Acapulco, entrevista con Lía Limón y cambios en Metrobús',
    location: 'Ciudad de México',
    category: 'urbano',
    description: 'Noticiero con entrevista a meteorólogos de Conagua sobre el comportamiento de Otis al pasar de tormenta tropical a huracán categoría 5 en pocas horas.',
    recorder: 'Noticiero de Nacho Lozano en Chilango',
    date: 'Oct 25, 2023',
    duration: '49 min',
    tags: ['Conagua', 'meteorología', 'CDMX', 'Acapulco', 'Otis'],
    coords: [-99.16, 19.42],
    spotify: 'https://open.spotify.com/episode/5OtA9dMbt1rbo6qydHfhNa',
  },
  {
    id: 40,
    title: 'Huracán Otis suma muertos, desaparecidos y daños en Acapulco y varios municipios de Guerrero',
    location: 'Guerrero',
    category: 'urbano',
    description: 'Edición de Expansión Daily con balance de víctimas, desaparecidos y daños en Acapulco y municipios de Guerrero tras el paso del huracán Otis.',
    recorder: 'Expansión Daily',
    date: 'Oct 27, 2023',
    duration: '20 min',
    tags: ['víctimas', 'desaparecidos', 'Guerrero', 'Acapulco', 'Otis'],
    coords: [-99.50, 17.55],
    spotify: 'https://open.spotify.com/episode/501YOBtl3RCHYDn9LE1bM2',
  },
  {
    id: 41,
    title: 'GUERRERO "REPORTE IMPACTO HURACAN OTIS CATEGORIA 5 EN ACAPULCO"',
    location: 'Acapulco, Guerrero',
    category: 'urbano',
    description: 'Reporte especial de La Fórmula es el Turismo sobre el impacto del huracán Otis categoría 5 en Acapulco y sus consecuencias para el sector turístico de Guerrero.',
    recorder: 'La Fórmula es el Turismo',
    date: 'Oct 31, 2023',
    duration: '18 min',
    tags: ['turismo', 'reporte', 'Acapulco', 'Guerrero', 'Otis'],
    coords: [-99.89, 16.86],
    spotify: 'https://open.spotify.com/episode/3XOjqeGfqUUCyZbdZTNXe9',
  },
  {
    id: 42,
    title: 'EL HURACÁN OTIS (podcast estudiantil)',
    location: 'Acapulco, Guerrero',
    category: 'natural',
    description: 'Podcast estudiantil que analiza cómo el huracán Otis pasó de ciclón a categoría 5 en menos de 24 horas, los daños ocasionados y la respuesta del gobierno.',
    recorder: 'Juan Manuel (podcast)',
    date: '2024',
    duration: '--',
    tags: ['educativo', 'categoría 5', 'Acapulco', 'gobierno', 'Otis'],
    coords: [-99.92, 16.85],
    spotify: 'https://open.spotify.com/show/4a8vLdxDNLbxcLRjYh0rlQ',
  },
  {
    id: 43,
    title: '¿Cómo se formó "Otis"? - Martes 31 de octubre del 2023',
    location: 'Ciudad de México',
    category: 'natural',
    description: 'Explicación científica sobre la formación y rápida intensificación del huracán Otis, considerado un evento anormal que tomó por sorpresa a meteorólogos de todo el mundo.',
    recorder: 'Martha Debayle',
    date: 'Oct 31, 2023',
    duration: '40 min',
    tags: ['meteorología', 'ciencia', 'CDMX', 'cambio climático', 'Otis'],
    coords: [-99.15, 19.44],
    spotify: 'https://open.spotify.com/episode/3KPcPhOwiXdpmVWce9GxVP',
  },
  {
    id: 44,
    title: 'Otis, el huracán que llegó y nunca se fue',
    location: 'Acapulco, Guerrero',
    category: 'cultural',
    description: 'A dos años del huracán Otis, la 4T sigue vendiendo discursos entre ruinas. Sin FONDEN, sin prevención y con miles de damnificados olvidados, la tragedia sigue viva.',
    recorder: 'La Otra Verdad',
    date: 'Oct 20, 2025',
    duration: '1 hr 12 min',
    tags: ['damnificados', 'olvido', 'política', 'dos años', 'Otis'],
    coords: [-99.88, 16.87],
    spotify: 'https://open.spotify.com/episode/6TWv4vbeOHWpATKSoGduMa',
  },
  {
    id: 45,
    title: 'El Huracán Otis (corrido)',
    location: 'Guerrero',
    category: 'cultural',
    description: 'Corrido de Los Valente sobre el huracán Otis, publicado en 2023 como single conmemorativo del fenómeno meteorológico que devastó Acapulco.',
    recorder: 'Los Valente',
    date: '2023',
    duration: '4:03',
    tags: ['corrido', 'música', 'Guerrero', 'Acapulco', 'Otis'],
    coords: [-99.93, 16.83],
    spotify: 'https://open.spotify.com/track/7zpjSvDgviQF1GFxHoM7d6',
  },
  {
    id: 46,
    title: 'Acapulco devastado e incomunicado por huracán \'Otis\' | Miércoles 25 de Octubre de 2023',
    location: "Ciudad de México",
    category: 'urbano',
    description: 'Edición especial de López-Dóriga: el huracán Otis tocó tierra con vientos de más de 220 km/h. La costa quedó sin comunicación e internet. Récord de intensificación en menos de 10 horas.',
    recorder: 'López-Dóriga',
    date: 'Oct 25, 2023',
    duration: '1 hr 28 min',
    tags: ['noticias', 'impacto', 'Acapulco', 'SMN', 'Otis'],
    coords: [-99.13318, 19.43263],
    content_place: "Acapulco, Guerrero",
    location_review: {"date": "2026-11-30", "basis": "station_origin", "precision": "locality", "note": "Ubicación aproximada de la ciudad de origen del programa o emisora; no identifica el lugar de los testimonios ni un estudio exacto.", "sources": [{"title": "IEEM: noticiarios transmitidos desde Ciudad de México", "url": "https://www.ieem.org.mx/consejo_general/cg/2023/AC_23/a115_23.pdf"}], "geocoding": {"provider": "OpenStreetMap / Nominatim", "query_url": "https://nominatim.openstreetmap.org/search?q=Ciudad+de+Mexico%2C+Mexico&format=jsonv2&limit=3&addressdetails=1", "osm_type": "relation", "osm_id": 17483459, "display_name": "Ciudad de México, Cuauhtémoc, Ciudad de México, México"}},
    spotify: 'https://open.spotify.com/episode/46UlLVd0GgZRD1Nn9TV2OW',
  },
  {
    id: 47,
    title: 'Huracán \'Otis\': esta es la razón por la que sorprendió a meteorólogos como categoría 5',
    location: 'Ciudad de México',
    category: 'natural',
    description: 'Entrevista con el capitán Leonardo Sánchez para MVS Noticias: por qué el huracán Otis tomó por sorpresa a los meteorólogos que esperaban categoría 1, no 5. Producción externa; contenido sobre Acapulco/Otis.',
    recorder: 'MVS Noticias - Luis Cárdenas',
    date: 'Oct 25, 2023',
    duration: '7 min',
    tags: ['meteorología', 'intensificación', 'SMN', 'categoría 5', 'Otis'],
    coords: [-99.1332, 19.4326],
    spotify: 'https://open.spotify.com/episode/1rWgrlE0OWREs583oJcsNJ',
  },
  {
    id: 48,
    title: 'Impacto de Otis deja incomunicado a Acapulco | Miércoles 25 de Octubre de 2023',
    location: 'Ciudad de México',
    category: 'urbano',
    description: 'Ciro Gómez Leyva cubre el impacto del huracán Otis en Guerrero: turista del hotel Princess relata cómo vivió la llegada del huracán; zonas del estado quedan incomunicadas. Producción externa; contenido sobre Acapulco/Otis.',
    recorder: 'Ciro Gómez Leyva por la Mañana',
    date: 'Oct 25, 2023',
    duration: '1 hr 55 min',
    tags: ['radio', 'noticias', 'Acapulco', 'testimonios', 'Otis'],
    coords: [-99.1332, 19.4326],
    spotify: 'https://open.spotify.com/episode/3vy11M0vNjwRVOdq8VDlDg',
  },
  {
    id: 49,
    title: 'Después de Otis, Guerrero y el tráfico de medicamentos',
    location: 'Coyuca de Benítez, Guerrero',
    category: 'trabajo',
    description: 'A dos semanas de la tragedia en Coyuca Benítez, Guerrero, se vive una contradicción criminal por el tráfico de medicamentos en medio de la crisis humanitaria postOtis.',
    recorder: 'Territorio Rojo / Nación Criminal',
    date: 'Nov 8, 2023',
    duration: '4 min',
    tags: ['salud', 'medicamentos', 'crimen', 'Guerrero', 'Coyuca'],
    coords: [-100.09, 17.02],
    spotify: 'https://open.spotify.com/episode/61m1Jz2yBZTMUxXl7tkpVV',
  },
  {
    id: 50,
    title: 'Entrevista con Abelina López. El antes, durante y después del huracán Otis',
    location: 'Acapulco, Guerrero',
    category: 'ritual',
    description: 'Entrevista a fondo con Abelina López sobre su experiencia del antes, durante y después del huracán Otis en Acapulco. Testimonio personal de la catástrofe.',
    recorder: 'Anews Radio',
    date: 'Dic 1, 2023',
    duration: '55 min',
    tags: ['testimonio', 'Abelina López', 'Acapulco', 'experiencia', 'Otis'],
    coords: [-99.86, 16.84],
    spotify: 'https://open.spotify.com/episode/0v2UjwXA9OBkwiGHJabhKo',
  },
  {
    id: 51,
    title: 'OTIS (cumbia)',
    location: 'Guerrero',
    category: 'cultural',
    description: 'Pieza musical tropical del artista Canciones Sanjuanico titulada OTIS, publicada en 2025 en homenaje/memoria del huracán que marcó a Guerrero.',
    recorder: 'Canciones Sanjuanico',
    date: '2025',
    duration: '4:43',
    tags: ['cumbia', 'música', 'Guerrero', 'tropical', 'Otis'],
    coords: [-99.91, 16.83],
    spotify: 'https://open.spotify.com/track/7d2duiq16GGAxz8RMEcj5N',
  },
  {
    id: 52,
    title: 'El huracán Otis en voz del Zorro Zorreño',
    location: 'Acapulco, Guerrero',
    category: 'natural',
    description: 'El personaje Zorro Zorreño comparte su memoria del huracán Otis en Acapulco y explica el cambio climático y por qué ocurren estos huracanes. Podcast infantil educativo.',
    recorder: 'MICRODOSIS EDUCATIVA KIDS',
    date: 'Dic 19, 2024',
    duration: '3 min',
    tags: ['educativo', 'infantil', 'cambio climático', 'Acapulco', 'Otis'],
    coords: [-99.93, 16.86],
    spotify: 'https://open.spotify.com/episode/5Ecoabympz0zyUXweOOyxr',
  },
  {
    id: 53,
    title: 'Huracan Otis 1',
    location: 'Acapulco, Guerrero',
    category: 'cultural',
    description: 'Producción musical de Edgar MH & Popoyosky titulada "Huracan Otis 1", publicada en 2025. Pieza electrónica en memoria del fenómeno que devastó Acapulco.',
    recorder: 'Edgar MH & Popoyosky',
    date: '2025',
    duration: '4:32',
    tags: ['electrónica', 'música', 'Acapulco', 'producción', 'Otis'],
    coords: [-99.88, 16.83],
    spotify: 'https://open.spotify.com/track/18K7gK15nDBDb8LcR8G0BW',
  },
  {
    id: 54,
    title: 'Huracan Otis 2',
    location: 'Acapulco, Guerrero',
    category: 'cultural',
    description: 'Producción musical de Edgar MH & Popoyosky titulada "Huracan Otis 2", publicada en 2025. Segunda parte de la pieza electrónica en memoria del desastre en Acapulco.',
    recorder: 'Edgar MH & Popoyosky',
    date: '2025',
    duration: '5:08',
    tags: ['electrónica', 'música', 'Acapulco', 'producción', 'Otis'],
    coords: [-99.89, 16.84],
    spotify: 'https://open.spotify.com/track/0ofJAxuSaJjxmMyLLh2pXh',
  },
  {
    id: 55,
    title: 'El Huracán Otis (Chuy Diaz)',
    location: "Huehuetán, Azoyú, Guerrero",
    category: 'cultural',
    description: 'Corrido interpretado por Chuy Diaz Y Su Estilo Huehueteco sobre el huracán Otis, publicado en 2023 desde la perspectiva de la música tradicional de Guerrero.',
    recorder: 'Chuy Diaz Y Su Estilo Huehueteco',
    date: '2023',
    duration: '4:08',
    tags: ['corrido', 'música', 'Guerrero', 'huapango', 'Otis'],
    coords: [-98.56139, 16.63472],
    content_place: "Acapulco y Guerrero",
    location_review: {"date": "2026-11-30", "basis": "artist_origin", "precision": "locality", "note": "Ubicación aproximada de la localidad de origen del artista; no identifica el estudio de grabación.", "sources": [{"title": "El Faro de la Costa Chica: identificación territorial de Chuy Díaz", "url": "https://www.elfarodelacostachica.com.mx/2021/10/liberan-al-musico-chuy-diaz-detenido-por-la-upoeg/"}], "geocoding": {"provider": "OpenStreetMap / Nominatim", "query_url": "https://nominatim.openstreetmap.org/search?q=Huehuetan%2C+Guerrero%2C+Mexico&format=jsonv2&limit=3&addressdetails=1", "osm_type": "node", "osm_id": 849911996, "display_name": "Huehuetán, Azoyú, Guerrero, México"}},
    spotify: 'https://open.spotify.com/track/0eB5yOiVoW2Up9qWcbgaxe',
  },
  {
    id: 56,
    title: 'el huracan otis (podcast estudiantil)',
    location: 'Acapulco, Guerrero',
    category: 'urbano',
    description: 'Podcast breve que se centra en cómo afectó el huracán Otis a la población, más que en su formación como fenómeno meteorológico.',
    recorder: 'Huracan otis (podcast)',
    date: 'Oct 5, 2024',
    duration: '5 min',
    tags: ['educativo', 'afectados', 'Acapulco', 'comunidad', 'Otis'],
    coords: [-99.84, 16.85],
    spotify: 'https://open.spotify.com/episode/53lRLZ14Z4dbMP2YziW6Bw',
  },
  {
    id: 57,
    title: 'Corrido del Huracan Otis / Laurita Garza / Aquilino Petatan',
    location: "Huehuetán, Azoyú, Guerrero",
    category: 'cultural',
    description: 'Corrido en vivo de Chuy Diaz Y Su Estilo Huehueteco con los temas "Corrido del Huracan Otis", "Laurita Garza" y "Aquilino Petatan". Música regional guerrerense.',
    recorder: 'Chuy Diaz Y Su Estilo Huehueteco',
    date: '2025',
    duration: '7:58',
    tags: ['corrido', 'música en vivo', 'Guerrero', 'regional', 'Otis'],
    coords: [-98.56139, 16.63472],
    content_place: "Acapulco y Guerrero",
    location_review: {"date": "2026-11-30", "basis": "artist_origin", "precision": "locality", "note": "Ubicación aproximada de la localidad de origen del artista; no identifica el estudio de grabación.", "sources": [{"title": "El Faro de la Costa Chica: identificación territorial de Chuy Díaz", "url": "https://www.elfarodelacostachica.com.mx/2021/10/liberan-al-musico-chuy-diaz-detenido-por-la-upoeg/"}], "geocoding": {"provider": "OpenStreetMap / Nominatim", "query_url": "https://nominatim.openstreetmap.org/search?q=Huehuetan%2C+Guerrero%2C+Mexico&format=jsonv2&limit=3&addressdetails=1", "osm_type": "node", "osm_id": 849911996, "display_name": "Huehuetán, Azoyú, Guerrero, México"}},
    spotify: 'https://open.spotify.com/track/49uzfO7GknFf7AcO80xjiK',
  },
  {
    id: 58,
    title: 'El Huracán Otis (podcast ambiental)',
    location: 'Acapulco, Guerrero',
    category: 'natural',
    description: 'Podcast sobre el huracán Otis y algunas instituciones que protegen el medio ambiente, producido por Santiago Guzmán Márquez.',
    recorder: 'Santiago Guzmán Márquez',
    date: 'Dic 1, 2023',
    duration: '6 min',
    tags: ['medio ambiente', 'educativo', 'Acapulco', 'instituciones', 'Otis'],
    coords: [-99.85, 16.83],
    spotify: 'https://open.spotify.com/show/6Qp5sDapr4WO9VeBnymilM',
  },
  {
    id: 59,
    title: 'Episodio 1, Especial Desde el Ojo del Huracán Otis',
    location: 'Acapulco, Guerrero',
    category: 'ritual',
    description: 'Primer episodio especial del podcast "Fuera de tu ZONA de confort": testimonio de lo vivido durante el huracán Otis que azotó Acapulco.',
    recorder: 'Fuera de tu ZONA de confort',
    date: 'Nov 30, 2024',
    duration: '39 min',
    tags: ['testimonio', 'experiencia', 'Acapulco', 'desde adentro', 'Otis'],
    coords: [-99.87, 16.87],
    spotify: 'https://open.spotify.com/episode/4OlkIm91HcVRLgC8sfEOn9',
  },
  {
    id: 60,
    title: 'Huracán Otis (ambient / electrónico)',
    location: 'Acapulco, Guerrero',
    category: 'cultural',
    description: 'Pieza electrónica / ambient del productor Mogo titulada "Huracán Otis", publicada en 2024 en el álbum "Un Sistema de Predicciones".',
    recorder: 'Mogo',
    date: '2024',
    duration: '6:36',
    tags: ['electrónica', 'ambient', 'producción', 'Acapulco', 'Otis'],
    coords: [-99.86, 16.82],
    spotify: 'https://open.spotify.com/track/2EiYpUwYaUsMuF5vmKCBfV',
  },
  {
    id: 61,
    title: 'Impacto del huracán OTIS en Acapulco',
    location: 'Acapulco, Guerrero',
    category: 'natural',
    description: 'Podcast de Lia Alfaro que informa sobre el gran impacto del huracán Otis categoría 5, de manera inesperada, y las muchas pérdidas que provocó en Acapulco.',
    recorder: 'Lia Alfaro',
    date: '2024',
    duration: '21 min',
    tags: ['educativo', 'impacto', 'pérdidas', 'Acapulco', 'Otis'],
    coords: [-99.93, 16.87],
    spotify: 'https://open.spotify.com/show/7F63z7fFH8838ary6zMzn5',
  },
];

SOUND_POINTS.forEach(function(point) {
  if (!point.source_type) point.source_type = 'archive';
  if (!point.origin) point.origin = 'archivo_sonoro';
});

/* =================================================================
   TESTIMONIOS APROBADOS — Supabase
   Carga solo registros status=approved desde la vista publica segura.
   Si Supabase falla, el mapa conserva SOUND_POINTS como respaldo.
================================================================= */
var SUPABASE_URL = 'https://zopzhhqzuslyafznwhnc.supabase.co';
var SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InpvcHpoaHF6dXNseWFmem53aG5jIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODEwMzA2NTQsImV4cCI6MjA5NjYwNjY1NH0.KW9A72h4QI7sdkiUqz_jYqElmD_npt5PGctLczHM2D0';
var SUPABASE_BUCKET = 'testimonios-audio';
var ANALYTICS_SESSION_KEY = 'punto_cero_analytics_session';
var analyticsMapVisitTracked = false;
var approvedTestimoniesRequest = null;
var approvedTestimoniesLastLoadedAt = 0;
var BASE_SOUND_POINT_COUNT = 0;

function normalizeSoundKey(value) {
  return String(value || '')
    .trim()
    .replace(/[?#].*$/, '')
    .replace(/^https?:\/\/open\.spotify\.com\/embed\//, 'https://open.spotify.com/')
    .replace(/\/$/, '');
}

function getSoundPieceKey(point) {
  if (!point) return '';
  if (point.audio_sha256) return 'sha256:' + point.audio_sha256;
  if (point.audio_path) return 'storage:' + String(point.audio_bucket || SUPABASE_BUCKET) + '/' + normalizeAudioPath(point.audio_path);
  if (point.spotify) return 'spotify:' + normalizeSoundKey(point.spotify);
  if (point.audio) return 'audio:' + normalizeSoundKey(point.audio);
  return 'id:' + String(point.id);
}

function dedupeSoundPoints(points, context) {
  var seen = Object.create(null);
  var duplicates = [];
  var unique = [];
  (points || []).forEach(function(point) {
    var key = getSoundPieceKey(point);
    if (key && seen[key]) {
      duplicates.push({
        kept: seen[key].id,
        omitted: point.id,
        title: point.title,
        key: key
      });
      return;
    }
    if (key) seen[key] = point;
    unique.push(point);
  });
  if (duplicates.length && window.console) {
    console.warn('Punto Cero: audios repetidos omitidos en ' + (context || 'mapa'), duplicates);
  }
  window.PUNTO_CERO_AUDIO_DUPLICATES_BY_CONTEXT = window.PUNTO_CERO_AUDIO_DUPLICATES_BY_CONTEXT || {};
  window.PUNTO_CERO_AUDIO_DUPLICATES_BY_CONTEXT[context || 'mapa'] = duplicates;
  window.PUNTO_CERO_AUDIO_DUPLICATES = Object.keys(window.PUNTO_CERO_AUDIO_DUPLICATES_BY_CONTEXT).reduce(function(all, name) {
    return all.concat(window.PUNTO_CERO_AUDIO_DUPLICATES_BY_CONTEXT[name]);
  }, []);
  return unique;
}

function countUniqueSoundPieces(points) {
  var seen = {};
  return points.reduce(function(total, point) {
    var key = getSoundPieceKey(point);
    if (seen[key]) return total;
    seen[key] = true;
    return total + 1;
  }, 0);
}

function updateHeroSoundCount(total) {
  var count = typeof total === 'number' ? total : countUniqueSoundPieces(SOUND_POINTS);
  var el = document.getElementById('cover-sound-count');
  if (el) el.textContent = count + ' piezas sonoras';
}

SOUND_POINTS = dedupeSoundPoints(SOUND_POINTS, 'corpus estatico');
BASE_SOUND_POINT_COUNT = countUniqueSoundPieces(SOUND_POINTS);
updateHeroSoundCount(BASE_SOUND_POINT_COUNT);

function supabaseHeaders(extra) {
  var headers = {
    apikey: SUPABASE_ANON_KEY,
    Authorization: 'Bearer ' + SUPABASE_ANON_KEY
  };
  Object.keys(extra || {}).forEach(function(k) { headers[k] = extra[k]; });
  return headers;
}

function supabaseFetch(path, options) {
  return fetch(SUPABASE_URL + path, Object.assign({
    headers: supabaseHeaders()
  }, options || {}));
}

function encodedStoragePath(path) {
  return encodeURIComponent(path).replace(/%2F/g, '/');
}

function normalizeAudioPath(path) {
  return String(path || '').replace(/^\/+/, '');
}

function normalizeSignedStorageUrl(signedUrl) {
  if (!signedUrl) return null;
  if (/^https?:\/\//i.test(signedUrl)) return signedUrl;
  if (signedUrl.indexOf('/storage/v1/') === 0) return SUPABASE_URL + signedUrl;
  if (signedUrl.indexOf('/object/') === 0) return SUPABASE_URL + '/storage/v1' + signedUrl;
  return SUPABASE_URL + '/storage/v1/' + signedUrl.replace(/^\/+/, '');
}

function audioDiagnosticsEnabled() {
  try {
    return new URLSearchParams(window.location.search).has('audio_debug');
  } catch (error) {
    return false;
  }
}

function logSignedAudioDiagnostic(context, signedUrl) {
  if (!audioDiagnosticsEnabled() || !signedUrl || !window.console) return;
  console.info('Punto Cero audio signed URL', Object.assign({}, context, {
    signed_url_prefix: signedUrl.slice(0, 96),
    signed_url_length: signedUrl.length
  }));
}

async function reportAudioFetchFailure(context, signedUrl) {
  if (!signedUrl || !window.fetch || !window.console) return;
  try {
    var response = await fetch(signedUrl, { method: 'HEAD' });
    console.warn('Punto Cero audio fetch diagnostic', Object.assign({}, context, {
      status: response.status,
      content_type: response.headers.get('content-type'),
      signed_url_prefix: signedUrl.slice(0, 96)
    }));
  } catch (error) {
    console.warn('Punto Cero audio fetch diagnostic failed', Object.assign({}, context, {
      message: error.message,
      signed_url_prefix: signedUrl.slice(0, 96)
    }));
  }
}

function analyticsSessionId() {
  try {
    var existing = sessionStorage.getItem(ANALYTICS_SESSION_KEY);
    if (existing) return existing;
    var id = window.crypto && crypto.randomUUID ? crypto.randomUUID() : String(Date.now()) + '-' + Math.random().toString(16).slice(2);
    sessionStorage.setItem(ANALYTICS_SESSION_KEY, id);
    return id;
  } catch (error) {
    return 'session-' + Date.now() + '-' + Math.random().toString(16).slice(2);
  }
}

function trackAnalyticsEvent(eventType, pointId) {
  if (!eventType || !SUPABASE_URL || !SUPABASE_ANON_KEY) return;
  var payload = {
    event_type: eventType,
    point_id: pointId == null ? null : String(pointId),
    session_id: analyticsSessionId(),
    user_agent: navigator.userAgent ? navigator.userAgent.slice(0, 500) : null
  };
  fetch(SUPABASE_URL + '/rest/v1/analytics_events', {
    method: 'POST',
    headers: supabaseHeaders({
      'Content-Type': 'application/json',
      Prefer: 'return=minimal'
    }),
    body: JSON.stringify(payload),
    keepalive: true
  }).catch(function() {});
}

trackAnalyticsEvent('visit_home', null);

function trackMapVisitOnce() {
  if (analyticsMapVisitTracked) return;
  analyticsMapVisitTracked = true;
  trackAnalyticsEvent('visit_map', null);
}
window.trackMapVisitOnce = trackMapVisitOnce;

function publicLocation(row) {
  return [row.community, row.locality, row.municipality].filter(Boolean).join(', ') ||
    row.place_label ||
    'Lugar pendiente de curaduria';
}

// Verified content hashes avoid downloading the existing corpus on mobile.
// Unknown uploads are hashed once per session before they enter the map.
var approvedAudioFingerprintCache = Object.create(null);

function approvedAudioStorageKey(row) {
  return String(row.audio_bucket || SUPABASE_BUCKET) + '/' + normalizeAudioPath(row.audio_path);
}

async function loadApprovedAudioFingerprintManifest() {
  try {
    var response = await fetch('data/audio-fingerprints.json?v=20261014', { cache: 'no-cache' });
    if (!response.ok) throw new Error('No se pudo leer el indice de audios');
    return await response.json();
  } catch (error) {
    console.warn('Se verificaran las huellas directamente desde los archivos', error);
    return { files: {}, preferred_submission_ids: {} };
  }
}

async function fingerprintApprovedAudio(row, manifest) {
  if (!row.audio_path) return null;
  var key = approvedAudioStorageKey(row);
  var verified = manifest.files && manifest.files[key];
  if (verified && verified.size_bytes === Number(row.audio_size_bytes) && /^[a-f0-9]{64}$/.test(verified.sha256)) {
    return verified.sha256;
  }
  var cacheKey = key + ':' + String(row.audio_size_bytes) + ':' + String(row.curated_at || '');
  if (!approvedAudioFingerprintCache[cacheKey]) {
    approvedAudioFingerprintCache[cacheKey] = (async function() {
      if (!window.crypto || !window.crypto.subtle) throw new Error('Verificacion SHA-256 no disponible');
      var signedUrl = await createSignedAudioUrl(row.audio_bucket || SUPABASE_BUCKET, row.audio_path);
      if (!signedUrl) throw new Error('Audio sin acceso de lectura');
      var response = await fetch(signedUrl, { signal: AbortSignal.timeout(45000) });
      if (!response.ok) throw new Error('No se pudo leer el audio para verificarlo');
      var bytes = await response.arrayBuffer();
      var digest = await window.crypto.subtle.digest('SHA-256', bytes);
      return Array.from(new Uint8Array(digest)).map(function(value) {
        return value.toString(16).padStart(2, '0');
      }).join('');
    })().catch(function(error) {
      delete approvedAudioFingerprintCache[cacheKey];
      throw error;
    });
  }
  return approvedAudioFingerprintCache[cacheKey];
}

async function fingerprintApprovedRows(rows, manifest) {
  var next = 0;
  var unverified = [];
  async function worker() {
    while (next < rows.length) {
      var row = rows[next++];
      try {
        row._verified_audio_sha256 = await fingerprintApprovedAudio(row, manifest);
        if (!row._verified_audio_sha256) throw new Error('Audio sin archivo asociado');
      } catch (error) {
        row._verified_audio_sha256 = null;
        unverified.push(row.id);
        console.warn('No se pudo comprobar si el audio esta duplicado', row.id, error);
      }
    }
  }
  await Promise.all([worker(), worker()]);
  window.PUNTO_CERO_UNVERIFIED_AUDIO_IDS = unverified;
  return rows;
}

function sortApprovedRowsForPublication(rows, manifest) {
  var preferred = manifest.preferred_submission_ids || {};
  return rows.slice().sort(function(a, b) {
    var aPreferred = preferred[a._verified_audio_sha256] === a.id;
    var bPreferred = preferred[b._verified_audio_sha256] === b.id;
    if (aPreferred !== bPreferred) return aPreferred ? -1 : 1;
    // Stable ordering keeps the same representative on every refresh.
    return String(a.curated_at || '').localeCompare(String(b.curated_at || '')) || String(a.id).localeCompare(String(b.id));
  });
}

function publicCoordinateOrNull(value) {
  if (value == null || String(value).trim() === '') return null;
  var number = Number(String(value).trim().replace(',', '.'));
  return Number.isFinite(number) ? number : null;
}

function approvedRowToPoint(row) {
  var lat = publicCoordinateOrNull(row.latitude);
  var lng = publicCoordinateOrNull(row.longitude);
  if (lat === null || lng === null || lat < -90 || lat > 90 || lng < -180 || lng > 180) return null;
  if (!row._verified_audio_sha256) return null;
  var label = publicLocation(row);
  var participantProfile = row.perfil_participante || row.participant_profile || row.profile || null;
  var testimonyType = row.tipo_relato || row.testimony_type || null;
  return {
    id: 'supabase-' + row.id,
    title: row.public_name_or_alias ? 'Historia de ' + row.public_name_or_alias : 'Historia comunitaria',
    location: label,
    category: 'cultural',
    description: row.description || 'Testimonio comunitario aprobado por el equipo de Punto Cero.',
    recorder: row.public_name_or_alias || 'Testimonio comunitario',
    date: row.interview_date || 'Fecha no registrada',
    duration: row.audio_duration_seconds ? Math.round(row.audio_duration_seconds / 60) + ' min' : '--',
    tags: ['testimonio comunitario', 'aporte ciudadano', testimonyType || 'comunitario', participantProfile].filter(Boolean),
    coords: [lng, lat],
    audio: null,
    audio_bucket: row.audio_bucket || SUPABASE_BUCKET,
    audio_path: row.audio_path || null,
    audio_sha256: row._verified_audio_sha256 || null,
    audio_mime_type: row.audio_mime_type || null,
    audio_original_filename: row.audio_original_filename || null,
    signed_audio_url: null,
    signed_audio_promise: null,
    audio_kind: 'file',
    source: 'supabase',
    source_type: 'citizen_submission',
    origin: 'participacion_ciudadana',
    participant_profile: participantProfile,
    testimony_type_detail: testimonyType,
    approved_submission_id: row.id
  };
}

async function createSignedAudioUrl(audioBucket, audioPath) {
  if (arguments.length === 1) {
    audioPath = audioBucket;
    audioBucket = SUPABASE_BUCKET;
  }
  if (!audioPath) return null;
  var bucket = audioBucket || SUPABASE_BUCKET;
  var response = await supabaseFetch('/storage/v1/object/sign/' + encodeURIComponent(bucket) + '/' + encodedStoragePath(normalizeAudioPath(audioPath)), {
    method: 'POST',
    headers: supabaseHeaders({ 'Content-Type': 'application/json' }),
    body: JSON.stringify({ expiresIn: 3600 })
  });
  if (!response.ok) throw new Error('No se pudo firmar audio aprobado');
  var data = await response.json();
  if (!data.signedURL) return null;
  return normalizeSignedStorageUrl(data.signedURL);
}

async function loadApprovedTestimonies() {
  try {
    var response = await supabaseFetch('/rest/v1/approved_testimonies_public?select=*');
    if (!response.ok) throw new Error('No se pudo leer approved_testimonies_public');
    var rows = (await response.json()).filter(function(row) {
      return row.status === 'approved';
    });
    var manifest = await loadApprovedAudioFingerprintManifest();
    await fingerprintApprovedRows(rows, manifest);
    rows = sortApprovedRowsForPublication(rows, manifest);
    var points = [];
    for (var i = 0; i < rows.length; i++) {
      var point = approvedRowToPoint(rows[i]);
      if (point) {
        points.push(point);
      } else {
        console.warn('Testimonio aprobado pendiente de coordenadas validas o verificacion de audio', rows[i].id);
      }
    }
    points = dedupeSoundPoints(points, 'testimonios aprobados');
    SOUND_POINTS = dedupeSoundPoints(SOUND_POINTS.filter(function(p) { return p.source !== 'supabase'; }).concat(points), 'mapa completo');
    window.PUNTO_CERO_APPROVED_TESTIMONIES_ROWS = rows;
    window.PUNTO_CERO_APPROVED_TESTIMONIES = points;
    updateHeroSoundCount();
    return points;
  } catch (error) {
    console.warn('No se cargaron testimonios aprobados desde Supabase. Se conserva corpus estatico.', error);
    SOUND_POINTS = SOUND_POINTS.filter(function(p) { return p.source !== 'supabase'; });
    updateHeroSoundCount(BASE_SOUND_POINT_COUNT);
    window.PUNTO_CERO_APPROVED_TESTIMONIES = [];
    return [];
  }
}

function refreshApprovedTestimonies(options) {
  var opts = options || {};
  var now = Date.now();
  if (approvedTestimoniesRequest) return approvedTestimoniesRequest;
  if (!opts.force && approvedTestimoniesLastLoadedAt && now - approvedTestimoniesLastLoadedAt < 30000) {
    return Promise.resolve(window.PUNTO_CERO_APPROVED_TESTIMONIES || []);
  }
  approvedTestimoniesRequest = loadApprovedTestimonies().then(function(points) {
    approvedTestimoniesLastLoadedAt = Date.now();
    if (map && map.getSource && map.getSource('sounds')) {
      applyFilter();
    }
    return points;
  }).catch(function(error) {
    console.error('Error al refrescar testimonios aprobados desde Supabase', error);
    return [];
  }).finally(function() {
    approvedTestimoniesRequest = null;
  });
  return approvedTestimoniesRequest;
}

/* =================================================================
   RUTA NARRATIVA — secuencia de escucha
================================================================= */
var NARRATIVE_ROUTE = [
  28, // Punto Cero — autoetnografía
  2,  // Primeras voces — impacto urbano
  3,  // Voces desde afuera — CDMX
  14, // Radio y comunidad — Acceso 95.7
  5,  // Trabajo, pérdida y reconstrucción — empresarios
  10, // Memoria cultural y ritual — sobrevivientes
  24  // Cierre reflexivo — Taxco, memoria
];

/* =================================================================
   SPOTIFY UTILS
================================================================= */
function convertToSpotifyEmbed(url) {
  if (!url) return null;
  try {
    var u = new URL(url.trim());
    if (!u.hostname.includes('spotify.com')) return null;
    var path = u.pathname.replace('/embed', '').replace(/^\/intl-[a-z]+/, '');
    return 'https://open.spotify.com/embed' + path + '?utm_source=generator&theme=0';
  } catch (e) { return null; }
}

/* =================================================================
   ESTADÍSTICAS DEL CORPUS
================================================================= */
function fmtMinutes(m) {
  if (m === null || isNaN(m)) return '—';
  var h = Math.floor(m / 60), min = Math.round(m % 60);
  return h > 0 ? h + 'h ' + min + 'min' : min + ' min';
}

function updateStats(pts) {
  var total = pts.length;
  document.getElementById('sp-count').textContent = total;

  /* Duración */
  var mins = pts.map(function(p) { return parseDurationMinutes(p.duration); }).filter(function(m) { return m !== null; });
  var totalMin = mins.reduce(function(a, b) { return a + b; }, 0);
  document.getElementById('sp-duration').textContent = mins.length ? fmtMinutes(totalMin) : '—';
  document.getElementById('sp-avg').textContent = mins.length ? fmtMinutes(totalMin / mins.length) : '—';
  document.getElementById('sp-spotify').textContent = pts.filter(function(p) { return !!p.spotify; }).length;

  /* Por categoría */
  var catCounts = {};
  pts.forEach(function(p) { catCounts[p.category] = (catCounts[p.category] || 0) + 1; });
  var maxCat = Math.max.apply(null, Object.values(catCounts).concat([1]));
  var catsEl = document.getElementById('sp-cats');
  catsEl.innerHTML = Object.keys(catCounts).sort(function(a, b) { return catCounts[b] - catCounts[a]; }).map(function(cat) {
    var c = CATEGORIES[cat] || { color: '#8b949e', label: cat };
    var pct = Math.round((catCounts[cat] / maxCat) * 100);
    return '<div class="stat-bar-wrap">' +
      '<div class="stat-bar-label"><span>' + c.label + '</span><span>' + catCounts[cat] + '</span></div>' +
      '<div class="stat-bar-bg"><div class="stat-bar-fill" style="width:' + pct + '%;background:' + c.color + '"></div></div>' +
    '</div>';
  }).join('');

  /* Por zona geográfica */
  var zones = { 'Acapulco / Guerrero': 0, 'Ciudad de México': 0, 'Otro': 0 };
  pts.forEach(function(p) {
    var loc = (p.location || '').toLowerCase();
    if (loc.includes('acapulco') || loc.includes('guerrero') || loc.includes('coyuca') || loc.includes('chilpancingo') || loc.includes('taxco') || loc.includes('iguala') || loc.includes('zihuatanejo')) {
      zones['Acapulco / Guerrero']++;
    } else if (loc.includes('ciudad de mexico') || loc.includes('cdmx') || loc.includes('mexico')) {
      zones['Ciudad de México']++;
    } else {
      zones['Otro']++;
    }
  });
  var maxZone = Math.max.apply(null, Object.values(zones).concat([1]));
  var zoneColors = { 'Acapulco / Guerrero': '#ff7b72', 'Ciudad de México': '#58a6ff', 'Otro': '#8b949e' };
  var zonesEl = document.getElementById('sp-zones');
  zonesEl.innerHTML = Object.keys(zones).filter(function(z) { return zones[z] > 0; }).map(function(z) {
    var pct = Math.round((zones[z] / maxZone) * 100);
    return '<div class="stat-bar-wrap">' +
      '<div class="stat-bar-label"><span>' + z + '</span><span>' + zones[z] + '</span></div>' +
      '<div class="stat-bar-bg"><div class="stat-bar-fill" style="width:' + pct + '%;background:' + zoneColors[z] + '"></div></div>' +
    '</div>';
  }).join('');
}

/* =================================================================
   TIMELINE TEMPORAL
================================================================= */
var PERIODS = [
  { key: 'oct23', label: 'Oct 2023', color: '#ff7b72' },
  { key: 'nov23', label: 'Nov 2023', color: '#ffa657' },
  { key: 'dic23', label: 'Dic 2023', color: '#f0c000' },
  { key: '2024',  label: '2024',     color: '#3fb950' },
  { key: '2025',  label: '2025',     color: '#58a6ff' }
];

function buildTimeline() {
  var track = document.getElementById('timeline-track');
  var fill  = document.getElementById('timeline-fill');

  /* Contar puntos por período */
  var counts = {};
  PERIODS.forEach(function(p) { counts[p.key] = 0; });
  SOUND_POINTS.forEach(function(p) { var k = getPeriod(p); if (counts[k] !== undefined) counts[k]++; });

  /* Crear dots */
  PERIODS.forEach(function(period, i) {
    var pct = (i / (PERIODS.length - 1)) * 100;
    var dot = document.createElement('div');
    dot.className = 'tl-dot';
    dot.dataset.period = period.key;
    dot.style.left = pct + '%';
    dot.style.setProperty('--dot-color', period.color);
    dot.title = period.label + ' (' + counts[period.key] + ' piezas)';

    var lbl = document.createElement('span');
    lbl.className = 'tl-dot-label';
    lbl.textContent = period.label;
    dot.appendChild(lbl);

    var cnt = document.createElement('span');
    cnt.className = 'tl-dot-count';
    cnt.textContent = counts[period.key];
    dot.appendChild(cnt);

    dot.addEventListener('click', function() {
      var isActive = dot.classList.contains('active');
      /* desactivar todos */
      track.querySelectorAll('.tl-dot').forEach(function(d) { d.classList.remove('active'); });
      document.getElementById('timeline-all').classList.remove('active');
      if (isActive) {
        /* segundo clic = deseleccionar → todos */
        activePeriod = 'all';
        var taBtn = document.getElementById('timeline-all');
        taBtn.classList.add('active');
        taBtn.classList.remove('period-active');
        taBtn.textContent = '↺ Todos los períodos';
        fill.style.left = '0%'; fill.style.right = '0%';
      } else {
        dot.classList.add('active');
        activePeriod = period.key;
        fill.style.left = '0%';
        fill.style.right = (100 - pct) + '%';
        var taBtn = document.getElementById('timeline-all');
        taBtn.classList.remove('active');
        taBtn.classList.add('period-active');
        taBtn.textContent = '× Ver todos los períodos';
      }
      applyFilter();
    });

    track.appendChild(dot);
  });

  /* Botón "todos" */
  document.getElementById('timeline-all').addEventListener('click', function() {
    activePeriod = 'all';
    track.querySelectorAll('.tl-dot').forEach(function(d) { d.classList.remove('active'); });
    this.classList.add('active');
    this.classList.remove('period-active');
    this.textContent = '↺ Todos los períodos';
    fill.style.left = '0%'; fill.style.right = '0%';
    applyFilter();
  });
}

buildTimeline();

/* Toggle del panel de estadísticas */
document.getElementById('stats-toggle').addEventListener('click', function() {
  var panel = document.getElementById('stats-panel');
  panel.classList.toggle('open');
  this.classList.toggle('open');
  var arrow = this.querySelector('.st-arrow');
  if (arrow) arrow.style.transform = panel.classList.contains('open') ? 'rotate(180deg)' : '';
});

/* =================================================================
   ESTADO GLOBAL
================================================================= */
var activeCategory = 'all';
var activeImportance = 'all';  /* Filtro de importancia: 'all' o 'clave' */
var activePeriod = 'all';      /* Filtro de período temporal */
var routeMode = false;
var routeIndex = 0;
var activePointId  = null;
var currentPopup   = null;
var mobileContentType = 'all';

function isMobileViewport() {
  return window.matchMedia('(max-width: 768px)').matches;
}

function setMobileSheetState(state, options) {
  var sidebar = document.getElementById('sidebar');
  if (!sidebar) return;
  var opts = options || {};
  sidebar.classList.remove('sheet-collapsed', 'sheet-mid', 'sheet-expanded', 'filters-open', 'point-card-open');
  sidebar.classList.add('sheet-' + state);
  if (opts.filters) sidebar.classList.add('filters-open');
  if (opts.pointCard) sidebar.classList.add('point-card-open');
  window.setTimeout(function() {
    if (map && map.resize) map.resize();
  }, 320);
}

function syncMobileControls() {
  document.querySelectorAll('#mobile-type-filters .mobile-chip').forEach(function(btn) {
    btn.classList.toggle('active', btn.dataset.type === mobileContentType);
  });
  document.querySelectorAll('#mobile-category-filters .mobile-chip').forEach(function(btn) {
    btn.classList.toggle('active', btn.dataset.cat === activeCategory);
  });
  document.querySelectorAll('#mobile-period-filters .mobile-chip').forEach(function(btn) {
    btn.classList.toggle('active', btn.dataset.period === activePeriod);
  });
  document.querySelectorAll('#mobile-explore-filters .mobile-chip').forEach(function(btn) {
    if (btn.dataset.explore === 'route') btn.classList.toggle('active', routeMode);
    if (btn.dataset.explore === 'key') btn.classList.toggle('active', activeImportance === 'clave');
    if (btn.dataset.explore === 'all') btn.classList.toggle('active', !routeMode && activeImportance === 'all');
  });
}

function getSourceTypeKey(p) {
  if (!p) return 'archive';
  if (p.source_type) return p.source_type;
  if (p.origin === 'participacion_ciudadana' || p.source === 'supabase') return 'citizen_submission';
  return 'archive';
}

function getOriginInfo(p) {
  if (getSourceTypeKey(p) === 'citizen_submission') {
    return {
      key: 'citizen_submission',
      label: 'Participación ciudadana',
      shortLabel: 'Ciudadano',
      color: '#f0883e',
      dotClass: 'citizen'
    };
  }
  return {
    key: 'archive',
    label: 'Archivo sonoro',
    shortLabel: 'Archivo',
    color: '#58a6ff',
    dotClass: 'archive'
  };
}

var PARTICIPANT_PROFILE_LABELS = {
  habitante_comunidad: 'Habitante',
  trabajador_salud: 'Salud',
  docente_estudiante: 'Docente/estudiante',
  comerciante_trabajador: 'Comercio/trabajo',
  pescador_productor: 'Pesca/campo',
  rescatista_voluntario: 'Rescatista/voluntario',
  servidor_publico: 'Servicio público',
  turista_visitante: 'Visitante',
  estudiante: 'Estudiante',
  docente: 'Docente',
  medico: 'Salud',
  otra: 'Otro perfil',
  otro: 'Otro perfil'
};

var TESTIMONY_TYPE_LABELS = {
  personal: 'Experiencia personal',
  familiar: 'Familia',
  comunitario: 'Comunidad',
  colonia_comunidad: 'Comunidad',
  institucional: 'Trabajo/escuela',
  estudiante: 'Estudiante',
  trabajo_escuela: 'Trabajo/escuela',
  otro: 'Otro relato'
};

function readableParticipantLabel(value, dictionary) {
  if (!value) return '';
  var key = String(value).trim().toLowerCase();
  if (dictionary[key]) return dictionary[key];
  return key
    .replace(/_/g, ' ')
    .replace(/\s+/g, ' ')
    .replace(/^\w/, function(ch) { return ch.toUpperCase(); });
}

function getParticipantInfo(p) {
  if (!isCitizenSubmission(p)) return null;
  var profile = readableParticipantLabel(p.participant_profile || p.perfil_participante, PARTICIPANT_PROFILE_LABELS);
  var type = readableParticipantLabel(p.testimony_type_detail || p.tipo_relato || p.testimony_type, TESTIMONY_TYPE_LABELS);
  if (!profile && !type) type = 'Comunidad';
  return {
    profile: profile,
    type: type,
    primary: profile || type,
    secondary: profile && type ? type : ''
  };
}

function participantBadgeHTML(p) {
  var info = getParticipantInfo(p);
  if (!info) return '';
  var html = '';
  if (info.profile) html += '<span class="participant-pill" title="Tipo de participante">Participación: ' + info.profile + '</span>';
  if (info.type) html += '<span class="participant-pill type" title="Tipo de relato">Relato: ' + info.type + '</span>';
  return html;
}

function isCitizenSubmission(p) {
  return getSourceTypeKey(p) === 'citizen_submission';
}

function protectedAudioNoteHTML(p) {
  if (!isCitizenSubmission(p)) return '';
  return '<div class="protected-audio-note">Audio protegido para escucha dentro del archivo. No se ofrece descarga directa.</div>';
}

function hasDeferredCitizenAudio(p) {
  return isCitizenSubmission(p) && !!p.audio_path;
}

function pointHasAudio(p) {
  return !!(p && (p.audio || hasDeferredCitizenAudio(p)));
}

function getAudioSource(p) {
  if (hasDeferredCitizenAudio(p)) return p.signed_audio_url || '';
  return isMobileViewport() && p.audio_mobile ? p.audio_mobile : p.audio;
}

function protectedAudioPlayerHTML(p) {
  if (!hasDeferredCitizenAudio(p) && !p.audio) return '';
  return '<div class="protected-audio-player" data-protected-player>' +
      '<button class="protected-audio-button" type="button" data-protected-audio-toggle>Reproducir</button>' +
      '<div class="protected-audio-progress" aria-hidden="true"><span data-protected-audio-progress></span></div>' +
      '<div class="protected-audio-status" data-protected-audio-status>Listo para escuchar</div>' +
      '<audio data-protected-audio preload="none" oncontextmenu="return false"></audio>' +
    '</div>' +
    protectedAudioNoteHTML(p);
}

function ensureSignedAudioUrl(point) {
  if (!point) return Promise.reject(new Error('Punto no disponible'));
  if (point.signed_audio_url) return Promise.resolve(point.signed_audio_url);
  if (!hasDeferredCitizenAudio(point)) return Promise.resolve(getAudioSource(point));
  if (point.signed_audio_promise) return point.signed_audio_promise;
  point.signed_audio_promise = createSignedAudioUrl(point.audio_bucket, point.audio_path)
    .then(function(signedUrl) {
      point.signed_audio_url = signedUrl;
      point.audio = signedUrl;
      logSignedAudioDiagnostic({
        surface: 'reproductor_bajo_demanda',
        id: point.approved_submission_id,
        audio_bucket: point.audio_bucket,
        audio_path: point.audio_path,
        audio_mime_type: point.audio_mime_type,
        audio_original_filename: point.audio_original_filename
      }, signedUrl);
      return signedUrl;
    })
    .catch(function(error) {
      point.signed_audio_promise = null;
      throw error;
    });
  return point.signed_audio_promise;
}

function mobileSourceLabel(p) {
  if (getSourceTypeKey(p) === 'citizen_submission') return 'Participación ciudadana';
  var text = [p.title, p.recorder, p.description, (p.tags || []).join(' ')].join(' ').toLowerCase();
  if (text.indexOf('corrido') !== -1 || text.indexOf('cumbia') !== -1 || text.indexOf('musica') !== -1 || text.indexOf('música') !== -1 || text.indexOf('cancion') !== -1 || text.indexOf('canción') !== -1) return 'Música';
  if (text.indexOf('radio') !== -1 || text.indexOf('mvs') !== -1 || text.indexOf('ciro') !== -1 || text.indexOf('formula') !== -1 || text.indexOf('fórmula') !== -1) return 'Radio';
  if (text.indexOf('podcast') !== -1 || p.spotify) return 'Podcast';
  return 'Archivo sonoro';
}

function matchesMobileContentType(p) {
  if (mobileContentType === 'all') return true;
  var label = mobileSourceLabel(p).toLowerCase();
  if (mobileContentType === 'testimonio') return label.indexOf('testimonio') !== -1 || (p.tags || []).join(' ').toLowerCase().indexOf('testimonio') !== -1;
  if (mobileContentType === 'radio') return label === 'radio';
  if (mobileContentType === 'podcast') return label === 'podcast';
  if (mobileContentType === 'musica') return label === 'música' || label === 'musica';
  return true;
}

/* Convierte array de puntos a GeoJSON para el source de Mapbox */
function pointsToGeoJSON(pts) {
  return {
    type: 'FeatureCollection',
    features: pts.map(function(p) {
      var cat = CATEGORIES[p.category] || { color: '#8b949e' };
      var sourceType = getSourceTypeKey(p);
      var audioType = sourceType === 'citizen_submission' ? 'community' : (p.spotify ? 'spotify' : (p.audio ? 'file' : 'none'));
      return {
        type: 'Feature',
        geometry: { type: 'Point', coordinates: p.coords },
        properties: {
          id: p.id,
          color: cat.color,
          category: p.category,
          source: p.source || 'static',
          source_type: sourceType,
          origin: p.origin || (sourceType === 'citizen_submission' ? 'participacion_ciudadana' : 'archivo_sonoro'),
          audio_type: audioType,
          participant_profile: p.participant_profile || p.perfil_participante || '',
          testimony_type_detail: p.testimony_type_detail || p.tipo_relato || p.testimony_type || '',
          spotify: p.spotify ? 1 : 0,
          importance: p.importance || 0
        }
      };
    })
  };
}

/* =================================================================
   MAPA
================================================================= */
var map = new maplibregl.Map({
  container: 'map',
  style: STYLES.dark,
  center: [-99.5, 18.5],
  zoom: 7,
  minZoom: 3,
  maxZoom: 18,
  maxBounds: [[-122.0, 12.0], [-83.0, 34.0]],
});
window.puntoCeroMap = map;

map.addControl(new maplibregl.NavigationControl(), 'top-left');
map.addControl(new maplibregl.ScaleControl({ unit: 'metric' }), 'bottom-left');
map.addControl(new maplibregl.FullscreenControl(), 'top-left');

/* =================================================================
   FILTROS
================================================================= */
var filtersEl = document.getElementById('filters');
var usedCats = [];
SOUND_POINTS.forEach(function(p) {
  if (usedCats.indexOf(p.category) === -1) usedCats.push(p.category);
});
usedCats.forEach(function(cat) {
  if (!CATEGORIES[cat]) return;
  var c = CATEGORIES[cat];
  var btn = document.createElement('button');
  btn.className = 'filter-btn';
  btn.dataset.cat = cat;
  btn.textContent = c.label;
  btn.style.cssText = 'background:' + c.color + '22;color:' + c.color + ';border-color:' + c.color + '44';
  filtersEl.appendChild(btn);
});
filtersEl.addEventListener('click', function(e) {
  var btn = e.target.closest('.filter-btn');
  if (!btn) return;

  if (btn.id === 'route-toggle') {
    routeMode = !routeMode;
    btn.classList.toggle('active', routeMode);
    toggleRouteMode();
    return;
  }

  if (btn.id === 'importance-toggle') {
    activeImportance = activeImportance === 'all' ? 'clave' : 'all';
    btn.classList.toggle('active', activeImportance === 'clave');
    applyFilter();
    return;
  }

  activeCategory = btn.dataset.cat;
  document.querySelectorAll('.filter-btn[data-cat]').forEach(function(b) { b.classList.remove('active'); });
  btn.classList.add('active');
  /* Al volver a "Todos", resetear también importancia y período */
  if (activeCategory === 'all') {
    activeImportance = 'all';
    activePeriod = 'all';
    document.getElementById('importance-toggle').classList.remove('active');
    var taBtn = document.getElementById('timeline-all');
    taBtn.classList.add('active');
    taBtn.classList.remove('period-active');
    taBtn.textContent = '↺ Todos los períodos';
    document.getElementById('timeline-fill').style.left = '0%';
    document.getElementById('timeline-fill').style.right = '0%';
    document.getElementById('timeline-track').querySelectorAll('.tl-dot').forEach(function(d) { d.classList.remove('active'); });
  }
  applyFilter();
  if (activeCategory === 'all') {
    var pts = getFilteredPoints();
    if (pts.length) {
      var bounds = new maplibregl.LngLatBounds(pts[0].coords, pts[0].coords);
      pts.forEach(function(p) { bounds.extend(p.coords); });
      map.fitBounds(bounds, { padding: 60, maxZoom: 10, duration: 1200 });
    }
  }
});

/* =================================================================
   LEYENDA
================================================================= */
var legendEl = document.getElementById('legend-items');
usedCats.forEach(function(cat) {
  var c = CATEGORIES[cat];
  legendEl.innerHTML += '<div class="legend-item"><div class="legend-dot" style="background:' + c.color + ';box-shadow:0 0 5px ' + c.color + '"></div>' + c.label + '</div>';
});

/* =================================================================
   BUSQUEDA
================================================================= */
var searchInput = document.getElementById('search-input');
var searchClear = document.getElementById('search-clear');
var noResults   = document.getElementById('no-results');
var searchQuery = '';

searchInput.addEventListener('input', function(e) {
  searchQuery = e.target.value.trim();
  searchClear.style.display = searchQuery ? 'block' : 'none';
  applyFilter();
});
searchClear.addEventListener('click', function() {
  searchInput.value = ''; searchQuery = '';
  searchClear.style.display = 'none';
  applyFilter();
});

/* =================================================================
   MOBILE NAV — bottom sheet, filtros táctiles y búsqueda
================================================================= */
(function () {
  var mobSel = document.getElementById('mob-cat-sel');
  var mobInp = document.getElementById('mob-search-inp');
  var filterBtn = document.getElementById('mobile-filters-btn');
  var listBtn = document.getElementById('mobile-list-btn');
  var catWrap = document.getElementById('mobile-category-filters');
  var periodWrap = document.getElementById('mobile-period-filters');
  var typeWrap = document.getElementById('mobile-type-filters');
  var exploreWrap = document.getElementById('mobile-explore-filters');

  setMobileSheetState('collapsed');

  function fitFilteredMobile() {
    var pts = getFilteredPoints();
    if (!pts.length) return;
    var bounds = new maplibregl.LngLatBounds(pts[0].coords, pts[0].coords);
    pts.forEach(function (p) { bounds.extend(p.coords); });
    map.fitBounds(bounds, { padding: 60, maxZoom: 10, duration: 900 });
  }

  Object.keys(CATEGORIES).forEach(function (key) {
    var opt = document.createElement('option');
    opt.value = key;
    opt.textContent = CATEGORIES[key].label;
    mobSel.appendChild(opt);
  });

  var allCat = document.createElement('button');
  allCat.type = 'button';
  allCat.className = 'mobile-chip active';
  allCat.dataset.cat = 'all';
  allCat.textContent = 'Todas';
  catWrap.appendChild(allCat);

  usedCats.forEach(function(cat) {
    var c = CATEGORIES[cat];
    if (!c) return;
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'mobile-chip';
    btn.dataset.cat = cat;
    btn.textContent = c.label;
    catWrap.appendChild(btn);
  });

  var allPeriod = document.createElement('button');
  allPeriod.type = 'button';
  allPeriod.className = 'mobile-chip active';
  allPeriod.dataset.period = 'all';
  allPeriod.textContent = 'Todos';
  periodWrap.appendChild(allPeriod);
  PERIODS.forEach(function(period) {
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'mobile-chip';
    btn.dataset.period = period.key;
    btn.textContent = period.label;
    periodWrap.appendChild(btn);
  });

  filterBtn.addEventListener('click', function() {
    setMobileSheetState('expanded', { filters: true });
    syncMobileControls();
  });

  listBtn.addEventListener('click', function() {
    setMobileSheetState('mid');
    syncMobileControls();
  });

  mobSel.addEventListener('change', function () {
    activeCategory = this.value;
    applyFilter();
    syncMobileControls();
    if (activeCategory === 'all') fitFilteredMobile();
  });

  mobInp.addEventListener('focus', function() {
    setMobileSheetState('mid');
  });

  mobInp.addEventListener('input', function () {
    searchQuery = this.value.trim();
    applyFilter();
  });

  typeWrap.addEventListener('click', function(e) {
    var btn = e.target.closest('.mobile-chip');
    if (!btn) return;
    mobileContentType = btn.dataset.type || 'all';
    applyFilter();
    syncMobileControls();
  });

  catWrap.addEventListener('click', function(e) {
    var btn = e.target.closest('.mobile-chip');
    if (!btn) return;
    activeCategory = btn.dataset.cat || 'all';
    mobSel.value = activeCategory;
    applyFilter();
    syncMobileControls();
    if (activeCategory === 'all') fitFilteredMobile();
  });

  periodWrap.addEventListener('click', function(e) {
    var btn = e.target.closest('.mobile-chip');
    if (!btn) return;
    activePeriod = btn.dataset.period || 'all';
    applyFilter();
    syncMobileControls();
  });

  exploreWrap.addEventListener('click', function(e) {
    var btn = e.target.closest('.mobile-chip');
    if (!btn) return;
    var action = btn.dataset.explore;
    if (action === 'route') {
      routeMode = !routeMode;
      toggleRouteMode();
    } else if (action === 'key') {
      activeImportance = activeImportance === 'clave' ? 'all' : 'clave';
      applyFilter();
    } else {
      routeMode = false;
      activeImportance = 'all';
      activeCategory = 'all';
      activePeriod = 'all';
      mobileContentType = 'all';
      mobSel.value = 'all';
      hideRoutePath();
      applyFilter();
      fitFilteredMobile();
    }
    syncMobileControls();
  });
})();

/* =================================================================
   LISTA EN SIDEBAR
================================================================= */
var listEl = document.getElementById('point-list');

function renderList(points) {
  listEl.innerHTML = '';
  listEl.appendChild(noResults);
  points.forEach(function(p) {
    var cat = CATEGORIES[p.category] || { color: '#8b949e', label: 'Otro', emoji: '' };
    var item = document.createElement('div');
    item.className = 'point-item' + (String(p.id) === String(activePointId) ? ' active' : '');
    item.dataset.id = p.id;
    item.setAttribute('role', 'button');
    item.setAttribute('tabindex', '0');
    item.setAttribute('aria-label', 'Escuchar ' + p.title);
    item.style.setProperty('--cat-color', cat.color);
    var origin = getOriginInfo(p);
    var participantInfo = getParticipantInfo(p);
    var badge = origin.key === 'citizen_submission'
      ? ' <span style="color:#f0883e;font-size:.65rem">[' + (participantInfo && participantInfo.primary ? participantInfo.primary : 'Participación ciudadana') + ']</span>'
      : (p.spotify ? ' <span style="color:#1db954;font-size:.65rem">[Spotify]</span>' : '');
    item.innerHTML =
      '<div class="point-dot"></div>' +
      '<div class="point-body"><h3>' + p.title + badge + '</h3>' +
      '<span class="point-meta">' + origin.label + ' &middot; ' + cat.label + ' &middot; ' + p.location + '</span>' +
      '<span class="point-source-mobile">' + mobileSourceLabel(p) + ' &middot; ' + p.recorder + '</span>' +
      '<span class="point-tap">Tocar para escuchar</span></div>' +
      '<span class="point-action" aria-hidden="true">&#9654; Escuchar</span>';
    item.addEventListener('click', function() { flyToPoint(p); });
    item.addEventListener('keydown', function(e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        flyToPoint(p);
      }
    });
    listEl.appendChild(item);
  });
}

/* =================================================================
   FILTRO + BUSQUEDA
================================================================= */
/* Parsea la fecha de un punto y devuelve el período clave: 'oct23','nov23','dic23','2024','2025','other' */
function getPeriod(p) {
  var d = (p.date || '').toLowerCase();
  if (d.includes('2025')) return '2025';
  if (d.includes('2024')) return '2024';
  if (d.includes('dic') || d.includes('dec')) return 'dic23';
  if (d.includes('nov')) return 'nov23';
  if (d.includes('oct')) return 'oct23';
  return 'other';
}

function getFilteredPoints() {
  var pts = activeCategory === 'all' ? SOUND_POINTS : SOUND_POINTS.filter(function(p) { return p.category === activeCategory; });
  if (activeImportance === 'clave') {
    pts = pts.filter(function(p) { return p.importance && p.importance >= 4; });
  }
  if (activePeriod !== 'all') {
    pts = pts.filter(function(p) { return getPeriod(p) === activePeriod; });
  }
  if (isMobileViewport() && mobileContentType !== 'all') {
    pts = pts.filter(matchesMobileContentType);
  }
  if (searchQuery) {
    var q = searchQuery.toLowerCase();
    pts = pts.filter(function(p) {
      return p.title.toLowerCase().indexOf(q) !== -1 ||
             p.location.toLowerCase().indexOf(q) !== -1 ||
             p.description.toLowerCase().indexOf(q) !== -1 ||
             p.tags.some(function(t) { return t.toLowerCase().indexOf(q) !== -1; });
    });
  }
  return pts;
}

function applyFilter() {
  var filtered = getFilteredPoints();
  /* Con clustering activo, actualizamos los datos de la fuente en lugar de setFilter */
  if (map.getSource('sounds')) {
    map.getSource('sounds').setData(
      pointsToGeoJSON(filtered.filter(function(p) { return p.id !== 28; }))
    );
  }
  /* Punto cero: visible si pasa todos los filtros activos (categoría, importancia, período, búsqueda) */
  var show28 = filtered.some(function(p) { return p.id === 28; });
  if (window._pcMarker) {
    window._pcMarker.getElement().style.display = show28 ? 'flex' : 'none';
  }
  renderList(filtered);
  document.getElementById('visible-count').textContent = filtered.length;
  updateStats(filtered);
  syncMobileControls();
  noResults.style.display = filtered.length === 0 ? 'block' : 'none';
  if (currentPopup && !filtered.some(function(p) { return String(p.id) === String(activePointId); })) {
    currentPopup.remove(); currentPopup = null;
  }
}

/* =================================================================
   MODO RUTA SONORA — navegación narrativa
================================================================= */
function toggleRouteMode() {
  if (routeMode) {
    // Activar modo ruta: mostrar línea, resetear índice, ir al primer punto
    routeIndex = 0;
    showRoutePath();
    navigateToRoutePoint(routeIndex);
  } else {
    // Desactivar: ocultar línea, volver a modo libre
    hideRoutePath();
    routeIndex = 0;
  }
}

function showRoutePath() {
  // Crear GeoJSON con línea conectando puntos de la ruta
  var routePoints = NARRATIVE_ROUTE.map(function(id) {
    return SOUND_POINTS.find(function(p) { return String(p.id) === String(id); });
  }).filter(Boolean);

  var routeGeoJSON = {
    type: 'Feature',
    geometry: {
      type: 'LineString',
      coordinates: routePoints.map(function(p) { return p.coords; })
    }
  };

  // Agregar fuente y capa para la ruta
  if (!map.getSource('route-path')) {
    map.addSource('route-path', {
      type: 'geojson',
      data: routeGeoJSON
    });
  } else {
    map.getSource('route-path').setData(routeGeoJSON);
  }

  if (!map.getLayer('route-line')) {
    map.addLayer({
      id: 'route-line',
      type: 'line',
      source: 'route-path',
      layout: { 'line-join': 'round', 'line-cap': 'round' },
      paint: {
        'line-color': '#ff7b72',
        'line-width': 3,
        'line-opacity': 0.8
      }
    });
  }

  // Hacer zoom para mostrar toda la ruta
  if (routePoints.length > 1) {
    var bounds = new maplibregl.LngLatBounds(routePoints[0].coords, routePoints[0].coords);
    routePoints.forEach(function(p) { bounds.extend(p.coords); });
    map.fitBounds(bounds, { padding: 80, maxZoom: 8, duration: 1500 });
  }

}

function hideRoutePath() {
  // Remover capa y fuente de la ruta
  if (map.getLayer('route-line')) {
    map.removeLayer('route-line');
  }
  if (map.getSource('route-path')) {
    map.removeSource('route-path');
  }
}

function navigateToRoutePoint(index) {
  if (index < 0 || index >= NARRATIVE_ROUTE.length) return;
  var pointId = NARRATIVE_ROUTE[index];
  var point = SOUND_POINTS.find(function(p) { return String(p.id) === String(pointId); });
  if (point) {
    flyToPoint(point);
  }
}

function navigateRoute(direction) {
  routeIndex += direction;
  if (routeIndex < 0) routeIndex = 0;
  if (routeIndex >= NARRATIVE_ROUTE.length) routeIndex = NARRATIVE_ROUTE.length - 1;
  navigateToRoutePoint(routeIndex);
}
window.navigateRoute = navigateRoute;

/* =================================================================
   LAYERS — clustering nativo Mapbox GL JS
================================================================= */
function addMapLayers() {
  /* Limpiar capas y fuentes previas */
  ['clusters', 'cluster-count', 'spotify-ring', 'community-testimony-ring', 'unclustered-point', 'citizen-submission-icon'].forEach(function(id) {
    if (map.getLayer(id)) map.removeLayer(id);
  });
  if (map.getSource('sounds')) map.removeSource('sounds');

  /* Fuente principal con clustering habilitado (Punto Cero id=28 excluido: es marcador HTML) */
  map.addSource('sounds', {
    type: 'geojson',
    data: pointsToGeoJSON(SOUND_POINTS.filter(function(p) { return p.id !== 28; })),
    cluster: true,
    clusterMaxZoom: 10,
    clusterRadius: 28
  });

  /* Capa CLUSTERS — círculos que agrupan puntos cercanos */
  map.addLayer({
    id: 'clusters',
    type: 'circle',
    source: 'sounds',
    filter: ['has', 'point_count'],
    paint: {
      'circle-color': [
        'step', ['get', 'point_count'],
        '#58a6ff',   /* azul: < 10 puntos */
        10, '#3fb950', /* verde: 10–29 */
        30, '#ffa657'  /* naranja: >= 30 */
      ],
      'circle-radius': [
        'step', ['get', 'point_count'],
        18,
        10, 24,
        30, 30
      ],
      'circle-stroke-width': 3,
      'circle-stroke-color': 'rgba(255,255,255,0.85)'
    }
  });

  /* Capa CONTADOR dentro de cada cluster */
  map.addLayer({
    id: 'cluster-count',
    type: 'symbol',
    source: 'sounds',
    filter: ['has', 'point_count'],
    layout: {
      'text-field': '{point_count_abbreviated}',
      'text-size': 13,
      'text-font': ['Open Sans Bold', 'Arial Unicode MS Bold']
    },
    paint: { 'text-color': '#ffffff' }
  });

  /* Anillo de resplandor para puntos con alta importancia */
  map.addLayer({
    id: 'importance-halo',
    type: 'circle',
    source: 'sounds',
    filter: ['all', ['!has', 'point_count'], ['>=', 'importance', 4]],
    paint: {
      'circle-color': ['get', 'color'],
      'circle-radius': 18,
      'circle-opacity': 0.15
    }
  });

  /* Anillo verde para puntos individuales con Spotify */
  map.addLayer({
    id: 'spotify-ring',
    type: 'circle',
    source: 'sounds',
    filter: ['all', ['!has', 'point_count'], ['==', 'audio_type', 'spotify']],
    paint: {
      'circle-color': 'rgba(0,0,0,0)',
      'circle-radius': 15,
      'circle-stroke-width': 2.5,
      'circle-stroke-color': '#1db954'
    }
  });

  /* Anillo ambar para testimonios ciudadanos aprobados desde Supabase */
  map.addLayer({
    id: 'community-testimony-ring',
    type: 'circle',
    source: 'sounds',
    filter: ['all', ['!has', 'point_count'], ['==', 'source_type', 'citizen_submission']],
    paint: {
      'circle-color': 'rgba(0,0,0,0)',
      'circle-radius': 18,
      'circle-stroke-width': 4,
      'circle-stroke-color': '#f0883e'
    }
  });

  /* Capa PUNTOS INDIVIDUALES (no agrupados) con jerarquía visual */
  map.addLayer({
    id: 'unclustered-point',
    type: 'circle',
    source: 'sounds',
    filter: ['!has', 'point_count'],
    paint: {
      'circle-color': [
        'case',
        ['==', ['get', 'source_type'], 'citizen_submission'],
        '#f0883e',
        ['get', 'color']
      ],
      'circle-radius': [
        'case',
        ['==', ['get', 'source_type'], 'citizen_submission'],
        13,
        ['>=', ['get', 'importance'], 4],
        14,  /* Puntos clave de la ruta: más grandes */
        10   /* Puntos normales */
      ],
      'circle-stroke-width': [
        'case',
        ['==', ['get', 'source_type'], 'citizen_submission'],
        3.5,
        ['>=', ['get', 'importance'], 4],
        3.5,
        2.5
      ],
      'circle-stroke-color': [
        'case',
        ['==', ['get', 'source_type'], 'citizen_submission'],
        '#0d1117',
        '#fff'
      ],
      'circle-opacity': [
        'case',
        ['>=', ['get', 'importance'], 4],
        1,
        0.9
      ]
    }
  });

  /* Simbolo interior para participaciones ciudadanas */
  map.addLayer({
    id: 'citizen-submission-icon',
    type: 'symbol',
    source: 'sounds',
    filter: ['all', ['!has', 'point_count'], ['==', 'source_type', 'citizen_submission']],
    layout: {
      'text-field': '+',
      'text-size': 15,
      'text-font': ['Open Sans Bold', 'Arial Unicode MS Bold'],
      'text-allow-overlap': true,
      'text-ignore-placement': true
    },
    paint: {
      'text-color': '#0d1117',
      'text-halo-color': '#f0f6fc',
      'text-halo-width': .8
    }
  });

  /* Punto Cero (id=28) se renderiza como marcador HTML — no entra en clustering */
} /* fin addMapLayers */

/* Marcador HTML Punto Cero — se inicializa una sola vez */
function initPcMarker() {
  var pcEl = document.createElement('div');
  pcEl.className = 'pc-marker';
  pcEl.innerHTML =
    '<div class="pc-ring"></div>' +
    '<div class="pc-ring"></div>' +
    '<div class="pc-ring"></div>' +
    '<div class="pc-core">&#127897;</div>' +
    '<span class="pc-label">PUNTO CERO</span>';
  pcEl.title = 'Punto Cero — Autoetnografía Sonora';
  var p28 = SOUND_POINTS.find(function(p) { return p.id === 28; });
  window._pcMarker = new maplibregl.Marker({ element: pcEl, anchor: 'center' })
    .setLngLat(p28.coords)
    .addTo(map);
  pcEl.addEventListener('pointerdown', function(e) { e.stopPropagation(); });
  pcEl.addEventListener('pointerup',   function(e) { e.stopPropagation(); });
  pcEl.addEventListener('click',       function(e) { e.stopPropagation(); flyToPoint(p28); });
  pcEl.addEventListener('touchend',    function(e) { e.preventDefault(); e.stopPropagation(); flyToPoint(p28); });
}

map.on('load', function() {
  addMapLayers();
  initPcMarker();

  /* Clic en CLUSTER — hacer zoom para expandir */
  map.on('click', 'clusters', function(e) {
    var features = map.queryRenderedFeatures(e.point, { layers: ['clusters'] });
    var clusterId = features[0].properties.cluster_id;
    map.getSource('sounds').getClusterExpansionZoom(clusterId, function(err, zoom) {
      if (err) return;
      map.easeTo({ center: features[0].geometry.coordinates, zoom: zoom + 0.5 });
    });
  });

  /* Clic/tap en PUNTO INDIVIDUAL — abrir popup.
     En móvil el primer toque dispara mouseenter (tooltip) y el segundo dispara click.
     Con touchend respondemos al primer toque; el flag evita doble apertura. */
  var _ptTouchTs = 0;
  map.on('touchend', 'unclustered-point', function(e) {
    _ptTouchTs = Date.now();
    var props = e.features[0].properties;
    var p = SOUND_POINTS.find(function(sp) { return String(sp.id) === String(props.id); });
    if (p) flyToPoint(p);
  });
  map.on('click', 'unclustered-point', function(e) {
    if (Date.now() - _ptTouchTs < 600) return; // ya manejado por touchend
    var props = e.features[0].properties;
    var p = SOUND_POINTS.find(function(sp) { return String(sp.id) === String(props.id); });
    if (p) flyToPoint(p);
  });

  map.on('mouseenter', 'clusters', function() { map.getCanvas().style.cursor = 'pointer'; });
  map.on('mouseleave', 'clusters', function() { map.getCanvas().style.cursor = ''; });

  /* Tooltip en hover sobre puntos individuales */
  var tooltip = document.getElementById('map-tooltip');
  map.on('mouseenter', 'unclustered-point', function(e) {
    map.getCanvas().style.cursor = 'pointer';
    var props = e.features[0].properties;
    var p = SOUND_POINTS.find(function(sp) { return String(sp.id) === String(props.id); });
    if (!p) return;
    var cat = CATEGORIES[p.category] || { color: '#8b949e', label: 'Otro' };
    var mins = parseDurationMinutes(p.duration);
    tooltip.innerHTML =
      '<div class="tt-cat" style="color:' + cat.color + '">' + cat.label + '</div>' +
      '<div class="tt-title">' + p.title + '</div>' +
      '<div class="tt-meta">' + p.recorder + (mins ? ' &middot; ' + Math.round(mins) + ' min' : '') + '</div>';
    tooltip.classList.add('visible');
  });
  map.on('mousemove', 'unclustered-point', function(e) {
    var rect = map.getCanvas().getBoundingClientRect();
    var x = e.originalEvent.clientX - rect.left + 14;
    var y = e.originalEvent.clientY - rect.top - 14;
    /* evitar que se salga por la derecha */
    if (x + 230 > rect.width) x = e.originalEvent.clientX - rect.left - 234;
    tooltip.style.left = x + 'px';
    tooltip.style.top = y + 'px';
  });
  map.on('mouseleave', 'unclustered-point', function() {
    map.getCanvas().style.cursor = '';
    tooltip.classList.remove('visible');
  });

  applyFilter();
  var initialApprovedLoad = refreshApprovedTestimonies();

  /* URL deeplink: abrir punto directamente si hay ?id=N en la URL */
  (function() {
    var params = new URLSearchParams(window.location.search);
    var rawId = params.get('id');
    var idParam = rawId && /^\d+$/.test(rawId) ? parseInt(rawId, 10) : rawId;
    if (idParam) {
      initialApprovedLoad.then(function() {
        var p = SOUND_POINTS.find(function(sp) { return String(sp.id) === String(idParam); });
        if (p) setTimeout(function() { flyToPoint(p); }, 900);
      });
    }
  })();
});

window.addEventListener('focus', function() {
  refreshApprovedTestimonies();
});

document.addEventListener('visibilitychange', function() {
  if (!document.hidden) refreshApprovedTestimonies();
});

setInterval(function() {
  if (!document.hidden) refreshApprovedTestimonies();
}, 60000);

/* =================================================================
   BIENVENIDA AL MAPA — primera visita
   La portada conserva su comportamiento. Esta invitacion aparece solo
   al entrar al mapa y puede reabrirse con el boton de ayuda.
================================================================= */
var ONBOARDING_STORAGE_KEY = 'puntoCeroOnboardingSeen';
var onboardingShouldSpotlight = false;
var onboardingSpotlightTimer = null;
var onboardingLastFocus = null;

function canUseOnboardingStorage() {
  try {
    localStorage.setItem('__pc_storage_test__', '1');
    localStorage.removeItem('__pc_storage_test__');
    return true;
  } catch (error) {
    return false;
  }
}

function hasSeenOnboarding() {
  if (!canUseOnboardingStorage()) return false;
  return localStorage.getItem(ONBOARDING_STORAGE_KEY) === 'true';
}

function markOnboardingSeen() {
  if (!canUseOnboardingStorage()) return;
  localStorage.setItem(ONBOARDING_STORAGE_KEY, 'true');
}

function openOnboarding(options) {
  var overlay = document.getElementById('onboarding-overlay');
  var start = document.getElementById('onboarding-start');
  if (!overlay) return;
  onboardingShouldSpotlight = !!(options && options.spotlightOnClose);
  onboardingLastFocus = document.activeElement;
  overlay.classList.add('open');
  overlay.setAttribute('aria-hidden', 'false');
  setTimeout(function() { if (start) start.focus(); }, 40);
}

function closeOnboarding() {
  var overlay = document.getElementById('onboarding-overlay');
  if (!overlay || !overlay.classList.contains('open')) return;
  overlay.classList.remove('open');
  overlay.setAttribute('aria-hidden', 'true');
  markOnboardingSeen();
  if (onboardingLastFocus && onboardingLastFocus.focus && onboardingLastFocus.offsetParent !== null) {
    onboardingLastFocus.focus();
  }
  if (onboardingShouldSpotlight) {
    onboardingShouldSpotlight = false;
    setTimeout(spotlightFirstVisiblePoint, 360);
  }
}

function scheduleFirstVisitOnboarding() {
  if (hasSeenOnboarding()) return;
  setTimeout(function() {
    var splash = document.getElementById('cover-splash');
    if (splash && splash.style.display !== 'none') return;
    openOnboarding({ spotlightOnClose: true });
  }, 780);
}

function chooseSpotlightPoint() {
  var points = typeof getFilteredPoints === 'function' ? getFilteredPoints() : SOUND_POINTS;
  points = points.filter(function(point) {
    return point && point.id !== 28 && Array.isArray(point.coords);
  });
  if (!points.length) return null;
  if (map && map.getBounds) {
    var bounds = map.getBounds();
    var inView = points.filter(function(point) {
      return bounds.contains(point.coords);
    });
    if (inView.length) return inView[0];
  }
  return points[0];
}

function showSpotlightLabel(point) {
  var label = document.getElementById('onboarding-spotlight');
  if (!label || !point || !map || !map.project) return;
  var pos = map.project(point.coords);
  var mapRect = document.getElementById('map').getBoundingClientRect();
  var maxLeft = Math.max(18, mapRect.width - 210);
  var left = Math.min(Math.max(pos.x, 18), maxLeft);
  var top = Math.min(Math.max(pos.y, 42), mapRect.height - 58);
  label.style.left = left + 'px';
  label.style.top = top + 'px';
  label.classList.add('visible');
  clearTimeout(onboardingSpotlightTimer);
  onboardingSpotlightTimer = setTimeout(function() {
    label.classList.remove('visible');
  }, 5200);
}

function spotlightFirstVisiblePoint() {
  if (!map || !map.loaded) return;
  if (!map.loaded()) {
    map.once('load', spotlightFirstVisiblePoint);
    return;
  }
  var point = chooseSpotlightPoint();
  if (!point) return;
  activePointId = point.id;
  document.querySelectorAll('.point-item').forEach(function(el) {
    el.classList.toggle('active', String(el.dataset.id) === String(point.id));
  });
  map.easeTo({ center: point.coords, zoom: Math.max(map.getZoom(), 8.5), duration: 900 });
  setTimeout(function() { showSpotlightLabel(point); }, 940);
}

(function initMapOnboarding() {
  var helpButton = document.getElementById('map-help-button');
  var overlay = document.getElementById('onboarding-overlay');
  var closeButton = document.getElementById('onboarding-close');
  var startButton = document.getElementById('onboarding-start');
  var coverEnter = document.getElementById('cover-enter');

  if (helpButton) {
    helpButton.addEventListener('click', function() {
      openOnboarding({ spotlightOnClose: false });
    });
  }
  if (closeButton) closeButton.addEventListener('click', closeOnboarding);
  if (startButton) startButton.addEventListener('click', closeOnboarding);
  if (overlay) {
    overlay.addEventListener('click', function(event) {
      if (event.target === overlay) closeOnboarding();
    });
  }
  document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') closeOnboarding();
  });
  if (coverEnter) {
    coverEnter.addEventListener('click', scheduleFirstVisitOnboarding);
  }
  if (document.getElementById('cover-splash') && document.getElementById('cover-splash').style.display === 'none') {
    scheduleFirstVisitOnboarding();
  }
})();

/* Copiar link al punto actual al portapapeles */
function sharePoint(id) {
  var url = window.location.origin + window.location.pathname + '?id=' + id;
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(url).then(function() { showShareToast(); });
  } else {
    var ta = document.createElement('textarea');
    ta.value = url; ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
    showShareToast();
  }
}
window.sharePoint = sharePoint;

function showShareToast() {
  var t = document.getElementById('share-toast');
  if (!t) {
    t = document.createElement('div');
    t.id = 'share-toast';
    t.style.cssText = 'position:fixed;bottom:24px;left:50%;transform:translateX(-50%);background:#1f6feb;color:#fff;padding:9px 20px;border-radius:20px;font-size:.78rem;font-weight:600;z-index:999;pointer-events:none;transition:opacity .4s';
    document.body.appendChild(t);
  }
  t.textContent = '✓ Enlace copiado al portapapeles';
  t.style.opacity = '1';
  clearTimeout(t._to);
  t._to = setTimeout(function() { t.style.opacity = '0'; }, 2400);
}

/* =================================================================
   POPUP
================================================================= */
var bottomSheet = {
  sheet: null,
  body: null,
  close: null,
  state: 'closed'
};

function clearMobilePointCard() {
  var sidebar = document.getElementById('sidebar');
  var card = document.getElementById('mobile-point-card');
  if (card) card.innerHTML = '';
  if (sidebar && isMobileViewport()) {
    setMobileSheetState('collapsed');
  }
}

function focusMobileSheetPlayer(container) {
  if (!container) return;
  var player = container.querySelector('.mobile-sheet-player');
  if (!player) return;
  window.requestAnimationFrame(function() {
    player.scrollIntoView({ block: 'start', behavior: 'smooth' });
    var focusTarget = player.querySelector('audio, iframe, button') || player;
    if (focusTarget && focusTarget.focus) {
      try { focusTarget.focus({ preventScroll: true }); } catch (err) { focusTarget.focus(); }
    }
  });
}

function closeMobilePointDetails(options) {
  var sheet = bottomSheet.sheet || document.getElementById('audio-sheet');
  var sheetBody = bottomSheet.body || document.getElementById('audio-sheet-body');
  if (sheet) {
    sheet.classList.remove('open');
    sheet.setAttribute('aria-hidden', 'true');
  }
  if (sheetBody) {
    sheetBody.innerHTML = '';
    sheetBody.scrollTop = 0;
  }
  bottomSheet.state = 'closed';
  clearMobilePointCard();
  if (!(options && options.keepActive)) activePointId = null;
}

function closeSheet() {
  closeMobilePointDetails();
}

window.closeCurrentPopup = function() {
  if (currentPopup) { currentPopup.remove(); currentPopup = null; }
  closeMobilePointDetails();
};

function openMobilePointDetails(p) {
  bottomSheet.sheet = bottomSheet.sheet || document.getElementById('audio-sheet');
  bottomSheet.body = bottomSheet.body || document.getElementById('audio-sheet-body');
  var sheetBody = bottomSheet.body || document.getElementById('audio-sheet-body');
  if (!bottomSheet.sheet || !sheetBody) return;
  sheetBody.innerHTML = buildMobileSheetHTML(p);
  bindAudioAnalytics(sheetBody, p);
  bindMobileSheetControls(sheetBody);
  bottomSheet.sheet.classList.add('open');
  bottomSheet.sheet.setAttribute('aria-hidden', 'false');
  bottomSheet.state = 'open';
  sheetBody.scrollTop = 0;
  clearMobilePointCard();
  if (isMobileViewport()) setMobileSheetState('collapsed');
  focusMobileSheetPlayer(sheetBody);
}

function renderMobilePointCard(p) {
  var card = document.getElementById('mobile-point-card');
  if (!card) return;
  var cat = CATEGORIES[p.category] || { color: '#8b949e', label: 'Otro', emoji: '' };
  var srcType = getSourceType(p);
  var origin = getOriginInfo(p);
  var participantBadges = participantBadgeHTML(p);
  var listenControl = '<button class="listen" type="button" data-mobile-action="details">Escuchar</button>';

  card.innerHTML =
    '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:6px">' +
      '<span class="origin-pill ' + origin.dotClass + '"><span class="origin-dot ' + origin.dotClass + '"></span>' + origin.label + '</span>' +
      participantBadges +
    '</div>' +
    '<div class="mobile-point-kicker" style="color:' + cat.color + '">' + cat.emoji + ' ' + cat.label + '</div>' +
    '<div class="mobile-point-title">' + p.title + '</div>' +
    '<div class="mobile-point-meta">' + srcType.label + ' &middot; ' + origin.label + ' &middot; ' + p.location + '<br>' + p.recorder + '</div>' +
    '<div class="mobile-point-actions">' +
      listenControl +
      '<button type="button" data-mobile-action="details">Detalles</button>' +
    '</div>' +
    protectedAudioNoteHTML(p);

  card.querySelectorAll('[data-mobile-action="details"]').forEach(function(btn) {
    btn.addEventListener('click', function() {
      openMobilePointDetails(p);
    });
  });
  bindAudioAnalytics(card, p);
  setMobileSheetState('collapsed', { pointCard: true });
}

function bindMobileSheetControls(container) {
  if (!container) return;
  container.querySelectorAll('[data-mobile-action="focus-player"], [data-mobile-action="play-inline"]').forEach(function(btn) {
    btn.addEventListener('click', function() {
      var player = container.querySelector('.mobile-sheet-player');
      if (player && player.scrollIntoView) {
        player.scrollIntoView({ block: 'start', behavior: 'smooth' });
      }
      if (btn.dataset.mobileAction === 'play-inline') {
        var audio = container.querySelector('.mobile-sheet-player audio');
        var status = container.querySelector('[data-mobile-audio-status]');
        if (audio) {
          if (audio.dataset.mobileAudioBound !== 'true') {
            audio.dataset.mobileAudioBound = 'true';
            audio.addEventListener('waiting', function() {
              if (status) {
                status.textContent = 'Cargando audio...';
                status.classList.remove('error');
              }
            });
            audio.addEventListener('canplay', function() {
              if (status && audio.paused) {
                status.textContent = 'Audio listo. Toca reproducir si no inicia.';
                status.classList.remove('error');
              }
            });
            audio.addEventListener('play', function() {
              btn.disabled = false;
              btn.innerHTML = '&#9208; Pausar';
              if (status) {
                status.textContent = 'Reproduciendo...';
                status.classList.remove('error');
              }
            });
            audio.addEventListener('playing', function() {
              btn.disabled = false;
              btn.innerHTML = '&#9208; Pausar';
              if (status) {
                status.textContent = 'Reproduciendo...';
                status.classList.remove('error');
              }
            });
            audio.addEventListener('pause', function() {
              btn.disabled = false;
              if (!audio.ended) btn.innerHTML = '&#9654; Reanudar';
              if (status && !audio.ended) {
                status.textContent = 'Pausado.';
                status.classList.remove('error');
              }
            });
            audio.addEventListener('ended', function() {
              btn.disabled = false;
              btn.innerHTML = '&#8635; Reproducir de nuevo';
              if (status) {
                status.textContent = 'Reproduccion finalizada.';
                status.classList.remove('error');
              }
            });
            audio.addEventListener('error', function() {
              btn.disabled = false;
              btn.innerHTML = '&#8635; Reintentar';
              if (status) {
                status.textContent = 'No se pudo cargar el audio. Revisa tu conexion e intenta de nuevo.';
                status.classList.add('error');
              }
            });
          }

          if (!audio.paused) {
            audio.pause();
            return;
          }

          btn.disabled = true;
          btn.textContent = 'Cargando audio...';
          if (status) {
            status.textContent = 'Cargando audio...';
            status.classList.remove('error');
          }
          var pendingSrc = audio.getAttribute('data-audio-src');
          if (!audio.getAttribute('src') && pendingSrc) {
            audio.setAttribute('src', pendingSrc);
          }
          audio.preload = 'auto';
          audio.dataset.playAttempt = String(Date.now());
          var playAttempt = audio.dataset.playAttempt;
          if (audio.readyState === 0) audio.load();
          window.setTimeout(function() {
            if (audio.dataset.playAttempt === playAttempt && audio.paused && !audio.error) {
              btn.disabled = false;
              btn.innerHTML = '&#8635; Reintentar';
              if (status) {
                status.textContent = 'La red esta tardando en cargar el audio. Puedes reintentar o abrir el audio en otra pestana.';
                status.classList.add('error');
              }
            }
          }, 12000);
          audio.play().catch(function() {
            btn.disabled = false;
            btn.innerHTML = '&#8635; Reintentar';
            if (status) {
              status.textContent = 'El navegador no pudo iniciar el audio. Toca reintentar o usa el control nativo.';
              status.classList.add('error');
            }
          });
        }
      }
    });
  });
}

function initMobileAudioSheet() {
  bottomSheet.sheet = document.getElementById('audio-sheet');
  bottomSheet.body = document.getElementById('audio-sheet-body');
  bottomSheet.close = document.getElementById('audio-sheet-close');
  if (!bottomSheet.sheet || !bottomSheet.body || !bottomSheet.close) return;

  bottomSheet.close.addEventListener('click', function(e) {
    e.preventDefault();
    e.stopPropagation();
    closeMobilePointDetails();
  });
}

window.openMobilePointDetails = openMobilePointDetails;
window.closeMobilePointDetails = closeMobilePointDetails;

function flyToPoint(p) {
  activePointId = p.id;
  trackAnalyticsEvent('open_point', p.id);
  map.flyTo({ center: p.coords, zoom: Math.max(map.getZoom(), 11), speed: 1.2, curve: 1.4 });
  document.querySelectorAll('.point-item').forEach(function(el) {
    el.classList.toggle('active', String(el.dataset.id) === String(p.id));
  });
  if (currentPopup) { currentPopup.remove(); currentPopup = null; }

  var isMobile = window.matchMedia('(max-width: 768px)').matches;

  if (isMobile) {
    openMobilePointDetails(p);
  } else {
    /* Escritorio: popup flotante normal */
    currentPopup = new maplibregl.Popup({ closeButton: true, closeOnClick: false, maxWidth: '340px', offset: 20 })
      .setLngLat(p.coords)
      .setHTML(buildPopupHTML(p))
      .addTo(map);
    bindAudioAnalytics(currentPopup.getElement(), p);
    currentPopup.on('close', function() { activePointId = null; currentPopup = null; });
  }
}

function bindAudioAnalytics(container, point) {
  if (!container || !point) return;
  bindProtectedAudioPlayers(container, point);
  container.querySelectorAll('audio').forEach(function(audioEl) {
    audioEl.addEventListener('play', function() {
      trackAnalyticsEvent('play_audio', point.id);
    }, { once: true });
    audioEl.addEventListener('error', function() {
      reportAudioFetchFailure({
        surface: 'mapa_publico',
        point_id: point.id,
        approved_submission_id: point.approved_submission_id || null
      }, audioEl.currentSrc || audioEl.src);
    }, { once: true });
  });
  container.querySelectorAll('[data-analytics-audio]').forEach(function(link) {
    link.addEventListener('click', function() {
      trackAnalyticsEvent('play_audio', point.id);
    }, { once: true });
  });
}

function formatAudioClock(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  var mins = Math.floor(seconds / 60);
  var secs = Math.floor(seconds % 60);
  return mins + ':' + String(secs).padStart(2, '0');
}

function bindProtectedAudioPlayers(container, point) {
  if (!container || !point) return;
  container.querySelectorAll('[data-protected-player]').forEach(function(player) {
    if (player.dataset.boundProtectedAudio === 'true') return;
    player.dataset.boundProtectedAudio = 'true';
    var audio = player.querySelector('audio[data-protected-audio]');
    var button = player.querySelector('[data-protected-audio-toggle]');
    var status = player.querySelector('[data-protected-audio-status]');
    var progress = player.querySelector('[data-protected-audio-progress]');
    if (!audio || !button) return;

    function setStatus(text) {
      if (status) status.textContent = text;
    }

    function updateProgress() {
      var duration = Number.isFinite(audio.duration) ? audio.duration : 0;
      var current = Number.isFinite(audio.currentTime) ? audio.currentTime : 0;
      if (progress) progress.style.width = duration ? Math.min(100, (current / duration) * 100) + '%' : '0%';
      if (duration) setStatus(formatAudioClock(current) + ' / ' + formatAudioClock(duration));
    }

    button.addEventListener('click', function() {
      if (audio.paused) {
        button.disabled = true;
        button.textContent = audio.src ? 'Cargando...' : 'Preparando...';
        setStatus(audio.src ? 'Cargando audio...' : 'Solicitando acceso al audio...');
        ensureSignedAudioUrl(point)
          .then(function(src) {
            if (!src) throw new Error('Audio no disponible');
            if (!audio.src) {
              audio.src = src;
              audio.load();
            }
            button.disabled = false;
            return audio.play();
          })
          .catch(function() {
            button.disabled = false;
            button.textContent = 'Reintentar';
            setStatus('No se pudo iniciar la reproduccion.');
          });
      } else {
        audio.pause();
      }
    });

    audio.addEventListener('play', function() {
      button.disabled = false;
      button.textContent = 'Pausar';
      setStatus('Reproduciendo...');
    });
    audio.addEventListener('pause', function() {
      button.disabled = false;
      if (!audio.ended) button.textContent = 'Reproducir';
    });
    audio.addEventListener('loadedmetadata', updateProgress);
    audio.addEventListener('timeupdate', updateProgress);
    audio.addEventListener('ended', function() {
      button.textContent = 'Reproducir';
      if (progress) progress.style.width = '100%';
      setStatus('Reproduccion finalizada');
    });
    audio.addEventListener('error', function() {
      button.disabled = false;
      button.textContent = 'Reintentar';
      setStatus('Audio no disponible en este momento.');
    });
  });
}

/* Convierte "HH:MM:SS" o "MM:SS" a minutos totales */
function parseDurationMinutes(dur) {
  if (!dur || dur === '--:--' || dur === '--') return null;
  var parts = dur.replace(' min', '').replace(' hr', 'h').trim().split(':').map(Number);
  if (parts.length === 3) return parts[0] * 60 + parts[1] + parts[2] / 60;
  if (parts.length === 2) return parts[0] + parts[1] / 60;
  return null;
}

/* Clasifica el tipo de fuente por categoría y tags */
function getSourceType(p) {
  if (p.id === 28) return { label: 'Autoetnografía', color: '#d2a8ff', icon: '✍️' };
  if (getSourceTypeKey(p) === 'citizen_submission') return { label: 'Testimonio ciudadano', color: '#f0883e', icon: '🎙️' };
  var tags = p.tags.join(' ').toLowerCase();
  var title = p.title.toLowerCase();
  if (tags.includes('corrido') || tags.includes('cancion') || tags.includes('musica')) return { label: 'Música Popular', color: '#1db954', icon: '🎵' };
  if (tags.includes('poesia') || tags.includes('ensayo')) return { label: 'Ensayo Sonoro', color: '#d2a8ff', icon: '📝' };
  if (tags.includes('debate') || title.includes('debate') || title.includes('contradebate')) return { label: 'Debate Analítico', color: '#58a6ff', icon: '⚖️' };
  if (tags.includes('testimonio') || tags.includes('sobrevivientes') || tags.includes('vivencial')) return { label: 'Testimonio', color: '#ffa657', icon: '🎙️' };
  if (tags.includes('periodismo') || tags.includes('cronica') || tags.includes('noticias')) return { label: 'Periodismo', color: '#ff7b72', icon: '📰' };
  if (tags.includes('radio')) return { label: 'Radio', color: '#3fb950', icon: '📻' };
  if (tags.includes('reflexion') || tags.includes('elaboracion')) return { label: 'Reflexión', color: '#d2a8ff', icon: '🔍' };
  if (p.category === 'natural') return { label: 'Divulgación', color: '#3fb950', icon: '🌿' };
  return { label: 'Documental', color: '#8b949e', icon: '🎧' };
}

function soundLocationDetailsHTML(p) {
  if (!p.location_review) return '';
  function escapeText(value) {
    return String(value || '').replace(/[&<>"']/g, function(c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  var review = p.location_review;
  var label = review.basis === 'artist_origin' ? 'Origen del artista' :
    (review.basis === 'producer_base' ? 'Sede del productor' : 'Origen del programa o emisora');
  var links = (review.sources || []).filter(function(s) {
    return /^https:\/\//i.test(s.url || '');
  }).map(function(s) {
    return '<a href="' + escapeText(s.url) + '" target="_blank" rel="noopener noreferrer" style="color:#79b8ff">' + escapeText(s.title) + '</a>';
  }).join(' · ');
  return '<div class="sound-location-details" style="font-size:.875rem;line-height:1.5;color:#b5c0ce;margin:8px 0">' +
    '<div><strong>' + label + ':</strong> ' + escapeText(p.location) + '</div>' +
    '<div><strong>Lugar narrado:</strong> ' + escapeText(p.content_place) + '</div>' +
    '<div>' + escapeText(review.note) + '</div>' +
    (links ? '<div>Fuentes: ' + links + '</div>' : '') + '</div>';
}

function buildPopupHTML(p) {
  var cat = CATEGORIES[p.category] || { color: '#8b949e', label: 'Otro', emoji: '' };
  var srcType = getSourceType(p);
  var origin = getOriginInfo(p);
  var participantBadges = participantBadgeHTML(p);

  /* Barra de control accesible (siempre visible, especialmente en móvil) */
  var closebar =
    '<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px">' +
      '<button onclick="closeCurrentPopup()" ' +
        'style="background:#21262d;border:1px solid #30363d;border-radius:6px;color:#c9d1d9;' +
               'font-size:.8rem;padding:6px 12px;cursor:pointer;display:flex;align-items:center;gap:5px;' +
               'min-height:36px;touch-action:manipulation">' +
        '&#8592; Lista</button>' +
      '<button onclick="closeCurrentPopup()" ' +
        'style="background:#21262d;border:1px solid #30363d;border-radius:6px;color:#c9d1d9;' +
               'font-size:.9rem;padding:6px 12px;cursor:pointer;min-height:36px;touch-action:manipulation">' +
        '&#10005;</button>' +
    '</div>';

  /* Portada especial para punto cero (id 28) */
  var coverImg = '';
  if (p.id === 28) {
    var coverSrc = window.matchMedia('(max-width: 768px)').matches ? 'portada-punto-cero-mobile.jpg' : 'portada punto cero.png';
    coverImg = '<img class="popup-cover-img" src="' + coverSrc + '" loading="lazy" decoding="async" alt="Portada Punto Cero" />' +
               '<div class="popup-cover-badge">&#9679; Punto Cero — Autoetnografía</div>';
  }

  /* Barra de duración */
  var durBar = '';
  var mins = parseDurationMinutes(p.duration);
  if (mins !== null) {
    var pct = Math.min(100, Math.round((mins / 90) * 100));
    var durLabel = mins < 1 ? 'menos de 1 min' : Math.round(mins) + ' min';
    durBar =
      '<div style="margin:8px 0 4px">' +
        '<div style="display:flex;justify-content:space-between;font-size:.65rem;color:#8b949e;margin-bottom:3px">' +
          '<span>⏱ Duración</span><span>' + durLabel + '</span>' +
        '</div>' +
        '<div style="background:#21262d;border-radius:4px;height:4px;overflow:hidden">' +
          '<div style="width:' + pct + '%;height:100%;background:' + cat.color + ';opacity:.7"></div>' +
        '</div>' +
      '</div>';
  }

  var tags = p.tags.map(function(t) {
    return '<span style="background:#21262d;padding:2px 7px;border-radius:10px;font-size:.65rem;color:#8b949e">#' + t + '</span>';
  }).join(' ');

  var audioBlock = '';
  if (p.spotify) {
    var embedUrl = convertToSpotifyEmbed(p.spotify);
    var isLong = p.spotify.indexOf('/playlist/') !== -1 || p.spotify.indexOf('/show/') !== -1;
    var h = isLong ? 232 : 152;
    var openUrl = p.spotify.split('?')[0];
    audioBlock =
      '<div class="spotify-wrap">' +
        '<iframe src="' + embedUrl + '" height="' + h + '" ' +
          'allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" ' +
          'loading="lazy"></iframe>' +
      '</div>' +
      '<a class="spotify-link" data-analytics-audio="1" href="' + openUrl + '" target="_blank" rel="noopener noreferrer">' +
        '<svg width="13" height="13" viewBox="0 0 24 24" fill="#1db954"><path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"/></svg>' +
        ' Abrir en Spotify' +
      '</a>';
  } else if (pointHasAudio(p)) {
    if (p.audio_kind === 'file') {
      var audioSrc = getAudioSource(p);
      var directAudioLink = isCitizenSubmission(p)
        ? ''
        : '<a class="spotify-link" data-analytics-audio="1" href="' + audioSrc + '" target="_blank" rel="noopener noreferrer">Abrir audio</a>';
      audioBlock =
        '<div class="audio-wrap">' +
          (isCitizenSubmission(p)
            ? protectedAudioPlayerHTML(p)
            : '<audio controls preload="none" src="' + audioSrc + '"></audio>') +
          directAudioLink +
        '</div>';
    } else {
      audioBlock =
        '<div class="audio-wrap">' +
          '<iframe src="' + p.audio + '" width="100%" height="180" frameborder="0" scrolling="no" allowfullscreen ' +
            'title="Audio etnografia sonora" style="border-radius:8px;display:block;"></iframe>' +
        '</div>';
    }
  } else {
    audioBlock = '<div class="spotify-no-audio">Sin audio asignado — agrega el link de Spotify en SOUND_POINTS[].spotify</div>';
  }

  /* Posición en ruta narrativa + período */
  var routePos = NARRATIVE_ROUTE.indexOf(p.id);
  var routeBadge = routePos !== -1 ?
    '<span style="background:#1f6feb22;border:1px solid #1f6feb66;color:#58a6ff;padding:2px 7px;border-radius:10px;font-size:.65rem;font-weight:700">Ruta #' + (routePos + 1) + '</span>' : '';
  var period = PERIODS.find(function(pr) { return pr.key === getPeriod(p); });
  var periodBadge = period ?
    '<span style="background:' + period.color + '18;border:1px solid ' + period.color + '44;color:' + period.color + ';padding:2px 7px;border-radius:10px;font-size:.65rem">' + period.label + '</span>' : '';

  return closebar + coverImg +
    '<div style="display:flex;justify-content:flex-start;gap:6px;flex-wrap:wrap;margin-bottom:8px">' +
      '<span class="origin-pill ' + origin.dotClass + '"><span class="origin-dot ' + origin.dotClass + '"></span>' + origin.label + '</span>' +
      participantBadges +
    '</div>' +
    /* Cabecera con categoría y tipo de fuente */
    '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px">' +
      '<div class="popup-category" style="color:' + cat.color + ';margin:0">' + cat.emoji + ' ' + cat.label + '</div>' +
      '<span style="font-size:.68rem;color:' + srcType.color + ';font-weight:600">' + srcType.icon + ' ' + srcType.label + '</span>' +
    '</div>' +
    /* Badge de importancia, período y ruta */
    (p.importance && p.importance >= 4 ? '<div style="display:flex;gap:5px;flex-wrap:wrap;margin-bottom:5px">' +
      '<span style="background:#ffa65722;border:1px solid #ffa65766;color:#ffa657;padding:2px 7px;border-radius:10px;font-size:.65rem;font-weight:700">★ Punto Clave</span>' +
      routeBadge + periodBadge +
    '</div>' : '<div style="display:flex;gap:5px;flex-wrap:wrap;margin-bottom:5px">' + routeBadge + periodBadge + '</div>') +
    '<div class="popup-title">' + p.title + '</div>' +
    /* Metadatos con iconos */
    '<div style="margin:6px 0 8px;display:grid;grid-template-columns:1fr 1fr;gap:3px 10px;font-size:.72rem;color:#8b949e">' +
      '<span>📍 ' + p.location.split(',')[0] + '</span>' +
      '<span>📅 ' + p.date + '</span>' +
      '<span>🎙 ' + p.recorder + '</span>' +
      (mins !== null ? '<span>⏱ ' + (Math.round(mins)) + ' min</span>' : '') +
    '</div>' +
    '<div style="border-top:1px solid #21262d;padding-top:8px;margin-bottom:8px">' +
      soundLocationDetailsHTML(p) +
      '<div class="popup-desc">' + p.description + '</div>' +
    '</div>' +
    durBar +
    audioBlock +
    '<div style="margin-top:10px;display:flex;flex-wrap:wrap;gap:4px">' + tags + '</div>' +
    '<div style="margin-top:10px;display:flex;justify-content:flex-end">' +
      '<button onclick="sharePoint(' + JSON.stringify(p.id) + ')" style="background:none;border:none;color:#8b949e;font-size:.7rem;cursor:pointer;display:flex;align-items:center;gap:4px;padding:0" title="Copiar enlace a este punto">' +
        '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>' +
        ' Compartir punto' +
      '</button>' +
    '</div>' +
    (routeMode ? '<div style="margin-top:12px;border-top:1px solid #21262d;padding-top:10px;display:flex;gap:8px;justify-content:center">' +
      '<button onclick="navigateRoute(-1)" style="padding:6px 12px;background:#30363d;color:#c9d1d9;border:none;border-radius:4px;cursor:pointer;font-size:.75rem"' + (routeIndex <= 0 ? ' disabled' : '') + '>← Anterior</button>' +
      '<span style="align-self:center;font-size:.75rem;color:#8b949e">' + (routeIndex + 1) + ' de ' + NARRATIVE_ROUTE.length + '</span>' +
      '<button onclick="navigateRoute(1)" style="padding:6px 12px;background:#30363d;color:#c9d1d9;border:none;border-radius:4px;cursor:pointer;font-size:.75rem"' + (routeIndex >= NARRATIVE_ROUTE.length - 1 ? ' disabled' : '') + '>Siguiente →</button>' +
    '</div>' : '');
}

function buildMobileSheetHTML(p) {
  var cat = CATEGORIES[p.category] || { color: '#8b949e', label: 'Otro', emoji: '' };
  var srcType = getSourceType(p);
  var origin = getOriginInfo(p);
  var participantBadges = participantBadgeHTML(p);
  var mins = parseDurationMinutes(p.duration);
  var durationLabel = mins !== null ? Math.round(mins) + ' min' : 'Duración no registrada';
  var tags = (p.tags || []).map(function(t) {
    return '<span>#' + t + '</span>';
  }).join('');

  var listenButton = '<div class="mobile-listen-primary disabled">Sin audio disponible</div>';
  var player = '';

  if (p.spotify) {
    var embedUrl = convertToSpotifyEmbed(p.spotify);
    var isLong = p.spotify.indexOf('/playlist/') !== -1 || p.spotify.indexOf('/show/') !== -1;
    var h = isLong ? 232 : 152;
    listenButton =
      '<button class="mobile-listen-primary" type="button" data-mobile-action="focus-player">' +
        '&#9654; Escuchar aqui' +
      '</button>';
    player =
        '<div class="mobile-sheet-player spotify-wrap" tabindex="-1">' +
        '<iframe src="' + embedUrl + '" height="' + h + '" ' +
          'allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" ' +
          'loading="lazy"></iframe>' +
      '</div>';
  } else if (pointHasAudio(p)) {
    if (p.audio_kind === 'file') {
      var mobileAudioSrc = getAudioSource(p);
      listenButton =
        '<button class="mobile-listen-primary" type="button" data-mobile-action="' + (isCitizenSubmission(p) ? 'focus-player' : 'play-inline') + '">' +
          '&#9654; Escuchar' +
        '</button>';
      player =
        '<div class="mobile-sheet-player audio-wrap" tabindex="-1">' +
          (isCitizenSubmission(p)
            ? protectedAudioPlayerHTML(p)
            : '<audio controls preload="none" playsinline data-audio-src="' + mobileAudioSrc + '"></audio>' +
              '<div class="mobile-audio-status" data-mobile-audio-status>Listo para cargar al reproducir.</div>' +
              '<a class="audio-link" data-analytics-audio="1" href="' + mobileAudioSrc + '" target="_blank" rel="noopener noreferrer">Abrir audio</a>') +
        '</div>';
    } else {
      listenButton =
        '<button class="mobile-listen-primary" type="button" data-mobile-action="focus-player">' +
          '&#9654; Escuchar aqui' +
        '</button>';
      player =
        '<div class="mobile-sheet-player audio-wrap" tabindex="-1">' +
          '<iframe src="' + p.audio + '" width="100%" height="180" frameborder="0" scrolling="no" allowfullscreen ' +
            'title="Audio etnografia sonora" style="border-radius:8px;display:block;"></iframe>' +
        '</div>';
    }
  }

  return (
    '<div style="margin-bottom:8px;display:flex;gap:6px;flex-wrap:wrap">' +
      '<span class="origin-pill ' + origin.dotClass + '"><span class="origin-dot ' + origin.dotClass + '"></span>' + origin.label + '</span>' +
      participantBadges +
    '</div>' +
    '<div class="mobile-sheet-kicker">' +
      '<span style="color:' + cat.color + '">' + cat.emoji + ' ' + cat.label + '</span>' +
      '<span style="color:' + srcType.color + '">' + srcType.icon + ' ' + srcType.label + '</span>' +
    '</div>' +
    '<h2 class="mobile-sheet-title">' + p.title + '</h2>' +
    '<div class="mobile-sheet-location">' + p.location + '</div>' +
    soundLocationDetailsHTML(p) +
    player +
    listenButton +
    '<p class="mobile-sheet-desc">' + p.description + '</p>' +
    '<div class="mobile-sheet-meta">' +
      '<span>Fecha: ' + p.date + '</span>' +
      '<span>Duración: ' + durationLabel + '</span>' +
      '<span>Voz/fuente: ' + p.recorder + '</span>' +
      '<span>Origen: ' + origin.label + '</span>' +
      '<span>Tipo: ' + srcType.label + '</span>' +
      (getParticipantInfo(p) ? '<span>Participante: ' + getParticipantInfo(p).primary + '</span>' : '') +
    '</div>' +
    (tags ? '<div class="mobile-sheet-tags">' + tags + '</div>' : '') +
    '<div style="margin-top:12px;display:flex;justify-content:flex-end">' +
      '<button onclick="sharePoint(' + JSON.stringify(p.id) + ')" style="background:none;border:none;color:#8b949e;font-size:.76rem;cursor:pointer;padding:0">Compartir punto</button>' +
    '</div>'
  );
}

/* =================================================================
   VER TODOS
================================================================= */
document.getElementById('btn-fit').addEventListener('click', function() {
  var pts = getFilteredPoints();
  if (!pts.length) return;
  var bounds = new maplibregl.LngLatBounds(pts[0].coords, pts[0].coords);
  pts.forEach(function(p) { bounds.extend(p.coords); });
  map.fitBounds(bounds, { padding: 60, maxZoom: 10, duration: 1200 });
});

/* =================================================================
   EXPORTAR GeoJSON
================================================================= */
document.getElementById('btn-export').addEventListener('click', function() {
  var geojson = {
    type: 'FeatureCollection',
    features: getFilteredPoints().map(function(p) {
      return {
        type: 'Feature',
        geometry: { type: 'Point', coordinates: p.coords },
        properties: {
          id: p.id, title: p.title, location: p.location,
          category: p.category, recorder: p.recorder,
          date: p.date, duration: p.duration,
          description: p.description, tags: p.tags.join(', '),
          spotify: p.spotify || '',
          content_place: p.content_place || '',
          location_review: p.location_review || null
        }
      };
    })
  };
  var a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([JSON.stringify(geojson, null, 2)], { type: 'application/json' }));
  a.download = 'etnografia-sonora.geojson';
  a.click();
  URL.revokeObjectURL(a.href);
});

/* estilo fijo: dark-matter */

/* =================================================================
   FAB — AGREGAR PUNTO
================================================================= */
var fabBtn       = document.getElementById('fab-add');
var modalOverlay = document.getElementById('modal-overlay');
var pendingCoords = null;
var tempMarker    = null;
var nextId        = SOUND_POINTS.length + 1;

/* Poblar categorias en modal */
var catSelect = document.getElementById('f-category');
Object.keys(CATEGORIES).forEach(function(key) {
  var opt = document.createElement('option');
  opt.value = key;
  opt.textContent = CATEGORIES[key].label;
  catSelect.appendChild(opt);
});

fabBtn.addEventListener('click', function() {
  if (window.matchMedia('(max-width: 768px)').matches) {
    window.location.href = 'captura.html';
    return;
  }
  var isActive = document.body.classList.toggle('adding-mode');
  fabBtn.classList.toggle('active', isActive);
  if (!isActive && tempMarker) { tempMarker.remove(); tempMarker = null; }
});

map.on('click', function(e) {
  if (!document.body.classList.contains('adding-mode')) return;
  e.preventDefault();
  pendingCoords = [+e.lngLat.lng.toFixed(6), +e.lngLat.lat.toFixed(6)];
  if (tempMarker) tempMarker.remove();
  var el2 = document.createElement('div');
  el2.style.cssText = 'width:18px;height:18px;background:#1f6feb;border:3px solid #fff;border-radius:50%;box-shadow:0 0 10px #1f6feb;';
  tempMarker = new maplibregl.Marker({ element: el2 }).setLngLat(pendingCoords).addTo(map);
  document.getElementById('f-coords').textContent = pendingCoords[1] + ' N,  ' + pendingCoords[0] + ' O';
  modalOverlay.classList.add('open');
});

function closeModal() {
  modalOverlay.classList.remove('open');
  document.body.classList.remove('adding-mode');
  fabBtn.classList.remove('active');
  if (tempMarker) { tempMarker.remove(); tempMarker = null; }
  ['f-title','f-location','f-recorder','f-desc','f-tags','f-duration','f-spotify'].forEach(function(id) {
    var el3 = document.getElementById(id);
    if (el3) el3.value = '';
  });
  document.getElementById('f-coords').textContent = 'Haz clic en el mapa primero';
  pendingCoords = null;
}

document.getElementById('modal-close').addEventListener('click', closeModal);
document.getElementById('modal-cancel').addEventListener('click', closeModal);
modalOverlay.addEventListener('click', function(e) { if (e.target === modalOverlay) closeModal(); });

document.getElementById('modal-save').addEventListener('click', function() {
  var title    = document.getElementById('f-title').value.trim();
  var location = document.getElementById('f-location').value.trim();
  var category = document.getElementById('f-category').value;
  if (!title || !location || !pendingCoords) {
    alert('Completa los campos obligatorios (*) y coloca el punto en el mapa.');
    return;
  }
  var rawTags    = document.getElementById('f-tags').value;
  var spotifyRaw = document.getElementById('f-spotify').value.trim();
  var embedUrl   = convertToSpotifyEmbed(spotifyRaw);

  var newPoint = {
    id:          nextId++,
    title:       title,
    location:    location,
    category:    category,
    description: document.getElementById('f-desc').value.trim() || 'Sin descripcion.',
    recorder:    document.getElementById('f-recorder').value.trim() || 'Anonimo',
    date:        new Date().toLocaleDateString('es-MX', { month: 'long', year: 'numeric' }),
    duration:    document.getElementById('f-duration').value.trim() || '0:00',
    tags:        rawTags ? rawTags.split(',').map(function(t) { return t.trim(); }).filter(Boolean) : [],
    coords:      pendingCoords,
    spotify:     embedUrl || (spotifyRaw || null),
  };

  SOUND_POINTS.push(newPoint);

  /* Actualizar fuente con el nuevo punto */
  if (map.getSource('sounds')) {
    map.getSource('sounds').setData(pointsToGeoJSON(SOUND_POINTS.filter(function(p) { return p.id !== 28; })));
  }

  if (tempMarker) { tempMarker.remove(); tempMarker = null; }
  closeModal();
  applyFilter();
  flyToPoint(newPoint);
});

/* =================================================================
   INICIALIZADORES QUE DEPENDEN DEL MAPA
================================================================= */
(function () {
  document.getElementById('info-close').addEventListener('click', function () {
    document.getElementById('info-panel').classList.add('hidden');
  });

  initMobileAudioSheet();
})();
/* Otis: tramo del best track NHC, 24–25 octubre 2023. Independiente del corpus sonoro. */
(function initOtisTrack() {
  var positions = [
    {utc:'2023-10-24T18:00:00Z',coordinates:[-99.4,14.9],windKt:100,stage:'Huracán en aproximación'},
    {utc:'2023-10-25T00:00:00Z',coordinates:[-99.6,15.7],windKt:130,stage:'Huracán en aproximación'},
    {utc:'2023-10-25T03:00:00Z',coordinates:[-99.7,16.1],windKt:145,stage:'Máxima intensidad'},
    {utc:'2023-10-25T06:00:00Z',coordinates:[-99.8,16.7],windKt:145,stage:'Antes de tocar tierra'},
    {utc:'2023-10-25T06:45:00Z',coordinates:[-99.9,16.8],windKt:140,pressureHpa:929,stage:'Entrada a tierra · categoría 5',landfall:true},
    {utc:'2023-10-25T12:00:00Z',coordinates:[-100.3,17.7],windKt:85,stage:'Huracán tierra adentro'},
    {utc:'2023-10-25T18:00:00Z',coordinates:[-100.7,18.6],windKt:40,stage:'Tormenta tropical'}
  ];
  var enabled = false, markers = [], popup = null;
  var sourceId = 'pc-otis-track-source', lineId = 'pc-otis-track-line';
  var panel = document.createElement('section');
  panel.className = 'otis-track-control';
  panel.setAttribute('aria-label', 'Trayectoria meteorológica de Otis');
  panel.innerHTML = '<button type="button" class="otis-toggle" aria-expanded="false" aria-controls="otis-track-details">Ver trayectoria de Otis</button>' +
    '<div id="otis-track-details" hidden><div class="otis-heading"><span>OTIS / 2023</span><strong>Del Pacífico a tierra</strong><small>24–25 octubre · 7 posiciones NHC</small></div><div class="otis-actions"><button type="button" class="otis-overview">Ver recorrido completo</button><button type="button" class="otis-landfall">Ubicar entrada a tierra</button></div>' +
    '<fieldset class="otis-basemaps"><legend>Mapa base</legend><button type="button" data-otis-base="dark" aria-pressed="true">Oscuro</button><button type="button" data-otis-base="voyager" aria-pressed="false">Calles</button><button type="button" data-otis-base="positron" aria-pressed="false">Claro</button></fieldset>' +
    '<details open><summary>Posiciones y fuente · 24–25 oct. 2023</summary><ol class="otis-position-list"></ol>' +
    '<p>Trayectoria reconstruida a partir de posiciones estimadas del NHC. La línea une registros disponibles y no delimita el área afectada.</p>' +
    '<a href="https://www.nhc.noaa.gov/data/tcr/EP182023_Otis.pdf" target="_blank" rel="noopener">Fuente: NHC · informe de Otis · tabla 1, p. 11</a></details></div>';
  document.getElementById('map').appendChild(panel);
  var toggle = panel.querySelector('.otis-toggle');
  var content = panel.querySelector('#otis-track-details');
  function localDate(p) {
    var d = new Date(p.utc);
    return new Intl.DateTimeFormat('es-MX', {timeZone:'America/Mexico_City',day:'numeric',month:'long',year:'numeric'}).format(d) + ' · ' +
      new Intl.DateTimeFormat('es-MX', {timeZone:'America/Mexico_City',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(d) + ' h de Acapulco';
  }
  function reduced() { return window.matchMedia('(prefers-reduced-motion: reduce)').matches; }
  function closePopup() { if (popup) { popup.remove(); popup = null; } }
  function selectPosition(p, trigger) {
    closePopup();
    var selectedIndex = positions.indexOf(p);
    panel.querySelectorAll('.otis-position-list button').forEach(function(button,i){ button.setAttribute('aria-pressed',String(i===selectedIndex)); });
    markers.forEach(function(marker,i){marker.getElement().classList.toggle('otis-selected',i===selectedIndex);});
    var card = document.createElement('article');
    card.className = 'otis-track-card';
    card.innerHTML = '<span class="otis-card-eyebrow">POSICIÓN ' + (positions.indexOf(p)+1) + ' / 7</span><h3>' + (p.landfall ? 'Centro estimado al tocar tierra' : p.stage) + '</h3><p>' + localDate(p) +
      '<br>' + p.utc.slice(11,16) + ' UTC</p><p>Longitud: ' + p.coordinates[0] + ' · Latitud: ' + p.coordinates[1] +
      '</p><p class="otis-wind">Vientos máximos sostenidos<br><strong>' + Math.round(p.windKt * 1.852) + ' <span>km/h</span></strong></p><p>Etapa: ' + p.stage +
      (p.pressureHpa ? '<br>Presión: ' + p.pressureHpa + ' hPa' : '') + '</p>' +
      '<a href="https://www.nhc.noaa.gov/data/tcr/EP182023_Otis.pdf" target="_blank" rel="noopener">Fuente: NHC · informe de Otis · tabla 1, p. 11</a>';
    var ownPopup = new maplibregl.Popup({className:'otis-popup',maxWidth:'290px',offset:22,closeOnClick:false})
      .setLngLat(p.coordinates).setDOMContent(card).addTo(map);
    popup = ownPopup;
    var close = ownPopup.getElement().querySelector('.maplibregl-popup-close-button');
    close.setAttribute('aria-label','Cerrar ficha meteorológica');
    close.focus({preventScroll:true});
    ownPopup.getElement().addEventListener('keydown',function(e) { if(e.key === 'Escape') ownPopup.remove(); });
    ownPopup.on('close', function() { if(popup === ownPopup) popup = null; if(trigger && trigger.isConnected) trigger.focus({preventScroll:true}); });
  }
  function layers() {
    if (!enabled) return;
    if (!map.getSource(sourceId)) map.addSource(sourceId, {type:'geojson',data:{type:'Feature',properties:{},geometry:{type:'LineString',coordinates:positions.map(function(p){return p.coordinates;})}}});
    if (!map.getLayer(lineId)) map.addLayer({id:lineId,type:'line',source:sourceId,paint:{'line-color':'#ffd166','line-width':3,'line-dasharray':[2,2]}});
    map.setLayoutProperty(lineId,'visibility','visible');
  }
  function activate() {
    enabled = true;
    content.hidden = false;
    toggle.textContent = 'Ocultar trayectoria de Otis';
    toggle.setAttribute('aria-expanded','true');
    layers();
    if (!markers.length) positions.forEach(function(p,i) {
      var el = document.createElement('button');
      el.type = 'button'; el.className = 'otis-position' + (p.landfall ? ' otis-impact' : '');
      el.textContent = String(i+1);
      el.setAttribute('aria-label', (i+1) + '. ' + p.stage + ' · ' + localDate(p));
      el.addEventListener('click',function(e){ e.stopPropagation(); selectPosition(p,el); });
      // Arrow points from each observed position toward the next; no extra positions.
      if(i < positions.length-1) {
        var next = positions[i+1].coordinates;
        var angle = Math.atan2((next[0]-p.coordinates[0])*Math.cos(p.coordinates[1]*Math.PI/180), next[1]-p.coordinates[1])*180/Math.PI;
        var arrow = document.createElement('span'); arrow.className='otis-direction'; arrow.textContent='↑';
        arrow.setAttribute('aria-hidden','true'); arrow.style.transform='rotate('+angle+'deg)'; el.appendChild(arrow);
      }
      markers.push(new maplibregl.Marker({element:el,anchor:'center'}).setLngLat(p.coordinates).addTo(map));
    });
  }
  toggle.addEventListener('click',function(){
    if(enabled) {
      enabled=false; closePopup(); markers.forEach(function(m){m.remove();}); markers=[];
      if(map.getLayer(lineId)) map.setLayoutProperty(lineId,'visibility','none');
      content.hidden=true; toggle.textContent='Ver trayectoria de Otis'; toggle.setAttribute('aria-expanded','false');
    } else {
      activate();
      map.fitBounds([[-100.7,14.9],[-99.4,18.6]],{padding:{top:130,bottom:70,left:55,right:55},duration:reduced()?0:800});
    }
  });
  panel.querySelector('.otis-landfall').addEventListener('click',function(){
    activate(); map.flyTo({center:positions[4].coordinates,zoom:11,duration:reduced()?0:800});
    selectPosition(positions[4],this);
  });
  positions.forEach(function(p,i){
    var li=document.createElement('li'), button=document.createElement('button'); button.type='button';
    button.innerHTML='<span class="otis-step-number">'+(i+1)+'</span><span><strong>'+p.stage+'</strong><small>'+localDate(p)+'</small></span><span class="otis-step-wind">'+Math.round(p.windKt*1.852)+'<small>km/h</small></span>';
    button.setAttribute('aria-pressed','false');
    button.addEventListener('click',function(){map.easeTo({center:p.coordinates,duration:reduced()?0:400});selectPosition(p,button);});
    li.appendChild(button); panel.querySelector('ol').appendChild(li);
  });
  panel.querySelector('.otis-overview').addEventListener('click', function(){ map.fitBounds([[-100.7,14.9],[-99.4,18.6]],{padding:{top:130,bottom:70,left:55,right:55},duration:reduced()?0:800}); });
  panel.querySelectorAll('[data-otis-base]').forEach(function(button){
    button.addEventListener('click',function(){
      panel.querySelectorAll('[data-otis-base]').forEach(function(other){other.setAttribute('aria-pressed',String(other===button));});
      map.once('style.load',function(){ if(!map.getSource('sounds')) {addMapLayers(); applyFilter();} layers(); });
      map.setStyle(STYLES[button.dataset.otisBase], {diff:false});
    });
  });
  // Rebuild only this overlay after a style change; bind handlers just once.
  map.on('style.load',layers);
  map.on('load',layers);
})();

/* Optimized satellite video loads only when playback is requested. */
(function initOtisSatelliteVideo() {
  var link = document.createElement('button');
  link.type = 'button';
  link.className = 'otis-satellite-button';
  link.textContent = 'Ver Otis desde el satélite';
  link.setAttribute('aria-haspopup', 'dialog');
  link.setAttribute('aria-controls', 'otis-satellite-dialog');
  link.title = 'Imágenes satelitales GOES-18 · CSU/CIRA & NOAA';
  var controls = document.querySelector('.otis-track-control');
  controls.insertBefore(link, controls.querySelector('#otis-track-details'));
  var dialog = document.createElement('dialog');
  dialog.id = 'otis-satellite-dialog';
  dialog.setAttribute('aria-labelledby', 'otis-satellite-title');
  dialog.innerHTML = '<header><h2 id="otis-satellite-title">Otis desde el satélite</h2>' +
    '<button type="button" class="otis-satellite-close">Cerrar ×</button></header>' +
    '<video controls playsinline preload="none" aria-label="Imágenes satelitales de Otis, GOES-18 · CSU/CIRA &amp; NOAA"></video>' +
    '<p class="otis-satellite-error" role="status" hidden>No se pudo cargar el video. Puedes consultar la fuente original.</p>' +
    '<p>Imágenes satelitales GOES-18 · CSU/CIRA &amp; NOAA. Los colores representan temperaturas de los topes nubosos.</p>' +
    '<a href="https://satlib.cira.colostate.edu/weather_media/otis-strengthening-and-making-landfall-in-infrared/" target="_blank" rel="noopener noreferrer">Ver fuente</a>';
  document.body.appendChild(dialog);
  var video = dialog.querySelector('video');
  var close = dialog.querySelector('button');
  link.addEventListener('click', function() {
    if (dialog.open) return;
    if (!video.getAttribute('src')) video.src = 'assets/video/otis-goes18-720p.mp4';
    dialog.showModal();
    close.focus({preventScroll:true});
  });
  close.addEventListener('click', function() { dialog.close(); });
  dialog.addEventListener('cancel', function(event) { event.preventDefault(); dialog.close(); });
  dialog.addEventListener('close', function() { video.pause(); link.focus({preventScroll:true}); });
  video.addEventListener('error', function() { dialog.querySelector('.otis-satellite-error').hidden = false; });
})();

};
