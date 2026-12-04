const SALON_PRICE = 3500;

// Catálogo unificado: MATEO + ALQUILERES ORIÓN 2026
const FURNITURE_CATALOG = [
  // ================= MESAS =================
  {
    id: 'mesa_cuadrada_orion',
    category: 'Mesas',
    code: 'MS-CD02',
    name: 'Mesa cuadrada',
    prices: { mateo: null, orion: 75 },
    note: 'Disponible en Orión'
  },
  {
    id: 'mesa_redonda_rect_sin_mantel_mateo',
    category: 'Mesas',
    code: '',
    name: 'Mesa redonda o rectangular sin mantel',
    prices: { mateo: 60, orion: null },
    note: 'Tarifa Mateo'
  },
  {
    id: 'mesa_redonda_rect_con_mantel_mateo',
    category: 'Mesas',
    code: '',
    name: 'Mesa redonda o rectangular con mantel',
    prices: { mateo: 80, orion: null },
    note: 'Tarifa Mateo'
  },
  {
    id: 'mesa_rectangular_tablon_orion',
    category: 'Mesas',
    code: 'MS-RT02',
    name: 'Mesa rectangular tipo tablón, fibra de vidrio',
    prices: { mateo: null, orion: 60 },
    note: 'Disponible en Orión'
  },
  {
    id: 'mesa_redonda_fibra_orion',
    category: 'Mesas',
    code: 'MS-CR02',
    name: 'Mesa redonda, fibra de vidrio',
    prices: { mateo: null, orion: 60 },
    note: 'Disponible en Orión'
  },
  {
    id: 'mesa_infantil_sin_mantel_mateo',
    category: 'Mesas',
    code: '',
    name: 'Mesa infantil sin mantel',
    prices: { mateo: 55, orion: null },
    note: 'Tarifa Mateo'
  },
  {
    id: 'mesa_infantil_con_mantel_mateo',
    category: 'Mesas',
    code: '',
    name: 'Mesa infantil con mantel',
    prices: { mateo: 70, orion: null },
    note: 'Tarifa Mateo'
  },
  {
    id: 'mesa_tablon_infantil_orion',
    category: 'Mesas',
    code: 'MS-RT05',
    name: 'Mesa tipo tablón (infantil)',
    prices: { mateo: null, orion: 50 },
    note: 'Disponible en Orión'
  },

  
  {
    id: 'silla_acojinable_mateo',
    category: 'Sillas',
    code: '',
    name: 'Silla acojinable',
    prices: { mateo: 8, orion: null },
    note: 'Tarifa Mateo'
  },
  {
    id: 'silla_roja_mateo',
    category: 'Sillas',
    code: '',
    name: 'Silla roja',
    prices: { mateo: 7, orion: null },
    note: 'Tarifa Mateo'
  },
  {
    id: 'silla_infantil_mateo',
    category: 'Sillas',
    code: '',
    name: 'Silla infantil',
    prices: { mateo: 9, orion: null },
    note: 'Tarifa Mateo'
  },
  {
    id: 'silla_plastico_infantil_orion',
    category: 'Sillas',
    code: 'SL-NC06',
    name: 'Silla asiento plástico (infantil)',
    prices: { mateo: null, orion: 9 },
    note: 'Disponible en Orión'
  },
  {
    id: 'silla_plastico_plegable_orion',
    category: 'Sillas',
    code: 'SL-SC05',
    name: 'Silla asiento plástico plegable',
    prices: { mateo: null, orion: 10 },
    note: 'Disponible en Orión'
  },
  {
    id: 'silla_cromada_acojinada_orion',
    category: 'Sillas',
    code: 'SL-NC01',
    name: 'Silla cromada plegable, asiento acojinado negro',
    prices: { mateo: null, orion: 12 },
    note: 'Disponible en Orión'
  },
  {
    id: 'silla_metalica_plegable_orion',
    category: 'Sillas',
    code: 'SL-SC03',
    name: 'Silla metálica plegable',
    prices: { mateo: null, orion: 10 },
    note: 'Disponible en Orión'
  },
  {
    id: 'silla_versalles_orion',
    category: 'Sillas',
    code: 'SL-VS02',
    name: 'Silla versalles apilable, cojín ajustable',
    prices: { mateo: null, orion: 40 },
    note: 'Disponible en Orión'
  },

  {
    id: 'cubremantel_negro_mateo',
    category: 'Mantelería',
    code: '',
    name: 'Cubremantel color negro',
    prices: { mateo: 30, orion: null },
    note: 'Tarifa Mateo'
  },
  {
    id: 'cubremantel_rojo_mateo',
    category: 'Mantelería',
    code: '',
    name: 'Cubremantel color rojo',
    prices: { mateo: 30, orion: null },
    note: 'Tarifa Mateo'
  },
  {
    id: 'cubremantel_verde_limon_mateo',
    category: 'Mantelería',
    code: '',
    name: 'Cubremantel color verde limón',
    prices: { mateo: 30, orion: null },
    note: 'Tarifa Mateo'
  },
  {
    id: 'cubremantel_azul_rey_mateo',
    category: 'Mantelería',
    code: '',
    name: 'Cubremantel color azul rey',
    prices: { mateo: 30, orion: null },
    note: 'Tarifa Mateo'
  },
  {
    id: 'cubremantel_azul_cielo_mateo',
    category: 'Mantelería',
    code: '',
    name: 'Cubremantel color azul cielo',
    prices: { mateo: 30, orion: null },
    note: 'Tarifa Mateo'
  },
  {
    id: 'cubremantel_rosa_pastel_mateo',
    category: 'Mantelería',
    code: '',
    name: 'Cubremantel color rosa pastel',
    prices: { mateo: 30, orion: null },
    note: 'Tarifa Mateo'
  },
  {
    id: 'cubremantel_fucsia_mateo',
    category: 'Mantelería',
    code: '',
    name: 'Cubremantel color fucsia',
    prices: { mateo: 30, orion: null },
    note: 'Tarifa Mateo'
  },
  {
    id: 'cubremantel_naranja_mateo',
    category: 'Mantelería',
    code: '',
    name: 'Cubremantel color naranja',
    prices: { mateo: 30, orion: null },
    note: 'Tarifa Mateo'
  },
  {
    id: 'cubremantel_amarillo_mateo',
    category: 'Mantelería',
    code: '',
    name: 'Cubremantel color amarillo',
    prices: { mateo: 30, orion: null },
    note: 'Tarifa Mateo'
  },
  {
    id: 'cubremantel_dorado_mateo',
    category: 'Mantelería',
    code: '',
    name: 'Cubremantel color dorado',
    prices: { mateo: 30, orion: null },
    note: 'Tarifa Mateo'
  },
  {
    id: 'cubremantel_morado_mateo',
    category: 'Mantelería',
    code: '',
    name: 'Cubremantel color morado',
    prices: { mateo: 30, orion: null },
    note: 'Tarifa Mateo'
  },
  {
    id: 'cubremantel_lila_mateo',
    category: 'Mantelería',
    code: '',
    name: 'Cubremantel color lila',
    prices: { mateo: 30, orion: null },
    note: 'Tarifa Mateo'
  },
  {
    id: 'cubremantel_vino_mateo',
    category: 'Mantelería',
    code: '',
    name: 'Cubremantel color vino',
    prices: { mateo: 30, orion: null },
    note: 'Tarifa Mateo'
  },
  {
    id: 'mantel_solo_mateo',
    category: 'Mantelería',
    code: '',
    name: 'Mantel solo',
    prices: { mateo: 40, orion: null },
    note: 'Tarifa Mateo'
  },
  {
    id: 'cubremantel_coral_orion',
    category: 'Mantelería',
    code: 'MT-CBCL',
    name: 'Cubremantel color coral',
    prices: { mateo: null, orion: 45 },
    note: 'Disponible en Orión'
  },
  {
    id: 'cubremantel_dorado_orion',
    category: 'Mantelería',
    code: 'MT-CBDR',
    name: 'Cubremantel color dorado',
    prices: { mateo: null, orion: 45 },
    note: 'Disponible en Orión'
  },
  {
    id: 'cubremantel_morado_orion',
    category: 'Mantelería',
    code: 'MT-CBMR',
    name: 'Cubremantel color morado',
    prices: { mateo: null, orion: 45 },
    note: 'Disponible en Orión'
  },
  {
    id: 'cubremantel_rojo_orion',
    category: 'Mantelería',
    code: 'MT-CBRJ',
    name: 'Cubremantel color rojo',
    prices: { mateo: null, orion: 45 },
    note: 'Disponible en Orión'
  },
  {
    id: 'cubremantel_rosa_pastel_orion',
    category: 'Mantelería',
    code: 'MT-CBRS',
    name: 'Cubremantel color rosa pastel',
    prices: { mateo: null, orion: 45 },
    note: 'Disponible en Orión'
  },
  {
    id: 'cubremantel_turquesa_orion',
    category: 'Mantelería',
    code: 'MT-CBTQ',
    name: 'Cubremantel color turquesa',
    prices: { mateo: null, orion: 45 },
    note: 'Disponible en Orión'
  },
  {
    id: 'cubremantel_colores_varios_orion',
    category: 'Mantelería',
    code: 'MT-CBVR',
    name: 'Cubremantel colores varios',
    prices: { mateo: null, orion: 45 },
    note: 'Disponible en Orión'
  },
  {
    id: 'cubremantel_azul_rey_orion',
    category: 'Mantelería',
    code: 'MT-CBAR',
    name: 'Cubremantel color azul rey',
    prices: { mateo: null, orion: 45 },
    note: 'Disponible en Orión'
  },
  {
    id: 'cubremantel_amarillo_orion',
    category: 'Mantelería',
    code: 'MT-CBAM',
    name: 'Cubremantel color amarillo',
    prices: { mateo: null, orion: 45 },
    note: 'Disponible en Orión'
  },
  {
    id: 'cubremantel_verde_orion',
    category: 'Mantelería',
    code: 'MT-CBVR',
    name: 'Cubremantel color verde',
    prices: { mateo: null, orion: 45 },
    note: 'Disponible en Orión'
  },
  {
    id: 'cubremantel_fucsia_orion',
    category: 'Mantelería',
    code: 'MT-CBFC',
    name: 'Cubremantel color fucsia',
    prices: { mateo: null, orion: 40 },
    note: 'Disponible en Orión'
  },
  {
    id: 'funda_silla_blanca_orion',
    category: 'Mantelería',
    code: 'MT-FNBC',
    name: 'Funda para silla color blanco',
    prices: { mateo: null, orion: 18 },
    note: 'Disponible en Orión'
  },
  {
    id: 'liston_azul_rey_orion',
    category: 'Mantelería',
    code: 'MT-LSAR',
    name: 'Listón o moño color azul rey',
    prices: { mateo: null, orion: 7 },
    note: 'Disponible en Orión'
  },
  {
    id: 'liston_coral_orion',
    category: 'Mantelería',
    code: 'MT-LSCL',
    name: 'Listón o moño color coral',
    prices: { mateo: null, orion: 7 },
    note: 'Disponible en Orión'
  },
  {
    id: 'liston_dorado_orion',
    category: 'Mantelería',
    code: 'MT-LSDR',
    name: 'Listón o moño color dorado',
    prices: { mateo: null, orion: 7 },
    note: 'Disponible en Orión'
  },
  {
    id: 'liston_morado_orion',
    category: 'Mantelería',
    code: 'MT-LSMR',
    name: 'Listón o moño color morado',
    prices: { mateo: null, orion: 7 },
    note: 'Disponible en Orión'
  },
  {
    id: 'liston_rojo_orion',
    category: 'Mantelería',
    code: 'MT-LSRJ',
    name: 'Listón o moño color rojo',
    prices: { mateo: null, orion: 7 },
    note: 'Disponible en Orión'
  },
  {
    id: 'liston_rosa_pastel_orion',
    category: 'Mantelería',
    code: 'MT-LSRS',
    name: 'Listón o moño color rosa pastel',
    prices: { mateo: null, orion: 7 },
    note: 'Disponible en Orión'
  },
  {
    id: 'mantel_circular_blanco_orion',
    category: 'Mantelería',
    code: 'MT-CRBC',
    name: 'Mantel circular blanco',
    prices: { mateo: null, orion: 50 },
    note: 'Disponible en Orión'
  },
  {
    id: 'mantel_cuadrado_blanco_orion',
    category: 'Mantelería',
    code: 'MT-CDBC',
    name: 'Mantel cuadrado blanco',
    prices: { mateo: null, orion: 65 },
    note: 'Disponible en Orión'
  },
  {
    id: 'mantel_rectangular_blanco_orion',
    category: 'Mantelería',
    code: 'MT-RTBC',
    name: 'Mantel rectangular blanco',
    prices: { mateo: null, orion: 50 },
    note: 'Disponible en Orión'
  },
  {
    id: 'mantel_largo_bambalina_orion',
    category: 'Mantelería',
    code: 'MT-RTBM',
    name: 'Mantel largo (bambalina)',
    prices: { mateo: null, orion: 120 },
    note: 'Disponible en Orión'
  },
  {
    id: 'mantel_tablon_infantil_orion',
    category: 'Mantelería',
    code: 'MT-RT06',
    name: 'Mantel para tablón (infantil)',
    prices: { mateo: null, orion: 45 },
    note: 'Disponible en Orión'
  },
  {
    id: 'servilleta_tela_blanca_orion',
    category: 'Mantelería',
    code: 'MT-SVBC',
    name: 'Servilleta de tela color blanco',
    prices: { mateo: null, orion: 7 },
    note: 'Disponible en Orión'
  },
  {
    id: 'camino_de_mesa_orion',
    category: 'Mantelería',
    code: 'MT-CM03',
    name: 'Camino de mesa',
    prices: { mateo: null, orion: 45 },
    note: 'Disponible en Orión'
  },

  // ================= LOZA =================
  {
    id: 'plato_extendido_orion',
    category: 'Loza',
    code: 'LZ-PL01',
    name: 'Plato extendido (trinche 28 cm)',
    prices: { mateo: null, orion: 8 },
    note: 'Disponible en Orión'
  },
  {
    id: 'plato_hondo_orion',
    category: 'Loza',
    code: 'LZ-PL03',
    name: 'Plato hondo (sopero)',
    prices: { mateo: null, orion: 7 },
    note: 'Disponible en Orión'
  },
  {
    id: 'plato_pan_postre_orion',
    category: 'Loza',
    code: 'LZ-PL06',
    name: 'Plato para pan o postre (15 cm)',
    prices: { mateo: null, orion: 6 },
    note: 'Disponible en Orión'
  },
  {
    id: 'plato_taza_cafe_orion',
    category: 'Loza',
    code: 'LZ-PL05',
    name: 'Plato para taza de café',
    prices: { mateo: null, orion: 6 },
    note: 'Disponible en Orión'
  },
  {
    id: 'plato_pastelero_arrocero_orion',
    category: 'Loza',
    code: 'LZ-PL07',
    name: 'Plato pastelero o arrocero (20 cm)',
    prices: { mateo: null, orion: 7 },
    note: 'Disponible en Orión'
  },
  {
    id: 'taza_te_cafe_orion',
    category: 'Loza',
    code: 'LZ-TZ03',
    name: 'Taza para té o café',
    prices: { mateo: null, orion: 8 },
    note: 'Disponible en Orión'
  },
  {
    id: 'tazon_alto_orion',
    category: 'Loza',
    code: 'LZ-TN02',
    name: 'Tazón alto',
    prices: { mateo: null, orion: 6 },
    note: 'Disponible en Orión'
  },
  {
    id: 'tazon_sopero_orion',
    category: 'Loza',
    code: 'LZ-TN05',
    name: 'Tazón sopero',
    prices: { mateo: null, orion: 7 },
    note: 'Disponible en Orión'
  },
  {
    id: 'salsera_orion',
    category: 'Loza',
    code: 'LZ-TN06',
    name: 'Salsera',
    prices: { mateo: null, orion: 7 },
    note: 'Disponible en Orión'
  },

  // ================= PLAQUE =================
  {
    id: 'cuchara_acero_orion',
    category: 'Plaque',
    code: 'CB-CU01',
    name: 'Cuchara de acero inoxidable',
    prices: { mateo: null, orion: 3.5 },
    note: 'Disponible en Orión'
  },
  {
    id: 'cuchillo_mesa_acero_orion',
    category: 'Plaque',
    code: 'CB-CH02',
    name: 'Cuchillo de mesa de acero inoxidable',
    prices: { mateo: null, orion: 3.5 },
    note: 'Disponible en Orión'
  },
  {
    id: 'tenedor_acero_orion',
    category: 'Plaque',
    code: 'CB-TN02',
    name: 'Tenedor de acero inoxidable',
    prices: { mateo: null, orion: 3.5 },
    note: 'Disponible en Orión'
  },
  {
    id: 'cuchara_cafetera_acero_orion',
    category: 'Plaque',
    code: 'CB-CU03',
    name: 'Cuchara cafetera de acero inoxidable',
    prices: { mateo: null, orion: 3.5 },
    note: 'Disponible en Orión'
  },

  // ================= CRISTALERÍA =================
  {
    id: 'copa_cuadrada_mezcal_tequila_orion',
    category: 'Cristalería',
    code: 'CR-CP08',
    name: 'Copa cuadrada de cristal (mezcal o tequila)',
    prices: { mateo: null, orion: 6 },
    note: 'Disponible en Orión'
  },
  {
    id: 'copa_agua_orion',
    category: 'Cristalería',
    code: 'CR-CP12',
    name: 'Copa para agua',
    prices: { mateo: null, orion: 6 },
    note: 'Disponible en Orión'
  },
  {
    id: 'copa_flauta_orion',
    category: 'Cristalería',
    code: 'CR-CP10',
    name: 'Copa tipo flauta',
    prices: { mateo: null, orion: 8 },
    note: 'Disponible en Orión'
  },
  {
    id: 'hielera_cristal_orion',
    category: 'Cristalería',
    code: 'CR-HL08',
    name: 'Hielera de cristal',
    prices: { mateo: null, orion: 30 },
    note: 'Disponible en Orión'
  },
  {
    id: 'jarra_cristal_agua_orion',
    category: 'Cristalería',
    code: 'CR-JR02',
    name: 'Jarra de cristal para agua',
    prices: { mateo: null, orion: 30 },
    note: 'Disponible en Orión'
  },
  {
    id: 'vaso_cristal_agua_refresco_orion',
    category: 'Cristalería',
    code: 'CR-VS05',
    name: 'Vaso de cristal, agua o refresco',
    prices: { mateo: null, orion: 5 },
    note: 'Disponible en Orión'
  },
  {
    id: 'vaso_cristal_highball_orion',
    category: 'Cristalería',
    code: 'CR-VS09',
    name: 'Vaso de cristal, highball',
    prices: { mateo: null, orion: 5 },
    note: 'Disponible en Orión'
  },

  // ================= ACCESORIOS =================
  {
    id: 'pimentero_orion',
    category: 'Accesorios',
    code: 'CR-SP06',
    name: 'Pimentero',
    prices: { mateo: null, orion: 5 },
    note: 'Disponible en Orión'
  },
  {
    id: 'salero_orion',
    category: 'Accesorios',
    code: 'CR-SP03',
    name: 'Salero',
    prices: { mateo: null, orion: 5 },
    note: 'Disponible en Orión'
  },
  {
    id: 'tazon_chico_salsera_orion',
    category: 'Accesorios',
    code: 'LZ-SS02',
    name: 'Tazón chico - salsera',
    prices: { mateo: null, orion: 7 },
    note: 'Disponible en Orión'
  },
  {
    id: 'tortillero_orion',
    category: 'Accesorios',
    code: 'AD-PN05',
    name: 'Tortillero',
    prices: { mateo: null, orion: 6 },
    note: 'Disponible en Orión'
  },
  {
    id: 'azucarera_orion',
    category: 'Accesorios',
    code: 'LZ-SS08',
    name: 'Azucarera',
    prices: { mateo: null, orion: 7 },
    note: 'Disponible en Orión'
  },

  // ================= MÓDULOS Y LONAS =================
  {
    id: 'modulo_6x4_sencillo_orion',
    category: 'Módulos',
    code: 'MD-PS64',
    name: 'Módulo con lona de 6 x 4 mts (sencillo)',
    prices: { mateo: null, orion: 800 },
    note: 'Disponible en Orión'
  },
  {
    id: 'modulo_6x4_iluminado_orion',
    category: 'Módulos',
    code: 'MD-PIL64P',
    name: 'Módulo con lona de 6 x 4 mts plafón iluminado',
    prices: { mateo: null, orion: 1200 },
    note: 'Disponible en Orión'
  },
  {
    id: 'modulo_6x8_sencillo_orion',
    category: 'Módulos',
    code: 'MD-SC68',
    name: 'Módulo con lona de 6 x 8 mts (sencillo)',
    prices: { mateo: null, orion: 1400 },
    note: 'Disponible en Orión'
  },
  {
    id: 'modulo_6x8_iluminado_orion',
    category: 'Módulos',
    code: 'MD-PL68',
    name: 'Módulo con lona de 6 x 8 mts, plafón iluminado',
    prices: { mateo: null, orion: 1800 },
    note: 'Disponible en Orión'
  },
  {
    id: 'modulo_6x10_sencillo_orion',
    category: 'Módulos',
    code: 'MD-PSP610',
    name: 'Módulo con lona de 6 x 10 mts (sencillo)',
    prices: { mateo: null, orion: 2000 },
    note: 'Disponible en Orión'
  },
  {
    id: 'modulo_6x10_iluminado_orion',
    category: 'Módulos',
    code: 'MD-PIL610',
    name: 'Módulo con lona de 6 x 10 mts, plafón iluminado',
    prices: { mateo: null, orion: 2500 },
    note: 'Disponible en Orión'
  },
  {
    id: 'modulo_6x12_sencillo_orion',
    category: 'Módulos',
    code: 'MD-PSP612',
    name: 'Módulo con lona de 6 x 12 mts (sencillo)',
    prices: { mateo: null, orion: 2500 },
    note: 'Disponible en Orión'
  },
  {
    id: 'modulo_6x12_iluminado_orion',
    category: 'Módulos',
    code: 'MD-PIL612',
    name: 'Módulo con lona de 6 x 12 mts plafón iluminado',
    prices: { mateo: null, orion: 3000 },
    note: 'Disponible en Orión'
  },
  {
    id: 'modulo_6x15_sencillo_orion',
    category: 'Módulos',
    code: 'MD-PSP615',
    name: 'Módulo con lona de 6 x 15 mts (sencillo)',
    prices: { mateo: null, orion: 3000 },
    note: 'Disponible en Orión'
  },
  {
    id: 'modulo_6x15_iluminado_orion',
    category: 'Módulos',
    code: 'MD-PIL615',
    name: 'Módulo con lona de 6 x 15 mts plafón iluminado',
    prices: { mateo: null, orion: 3500 },
    note: 'Disponible en Orión'
  },
  {
    id: 'domo_6x20_iluminado_orion',
    category: 'Módulos',
    code: 'MD-PIL620',
    name: 'Domo con torres, 5 mts de altura, 6x20 mts plafón ilum.',
    prices: { mateo: null, orion: 8000 },
    note: 'Disponible en Orión'
  },
  {
    id: 'cortina_modulo_6x15_orion',
    category: 'Módulos',
    code: 'MD-CT06',
    name: 'Cortina p/módulo con lona de 6x15',
    prices: { mateo: null, orion: 450 },
    note: 'Disponible en Orión'
  },
  {
    id: 'cortinas_para_modulo_orion',
    category: 'Módulos',
    code: 'MD-CT05',
    name: 'Cortinas para módulo',
    prices: { mateo: null, orion: 350 },
    note: 'Disponible en Orión'
  },
  {
    id: 'lona_4x8_orion',
    category: 'Módulos',
    code: 'LN48M-05',
    name: 'Lona de 4x8 mts',
    prices: { mateo: null, orion: 400 },
    note: 'Disponible en Orión'
  },

  // ================= MAMPARAS Y TARIMAS =================
  {
    id: 'mampara_122x244_orion',
    category: 'Mamparas y Tarimas',
    code: 'MP-01244',
    name: 'Mampara de 1.22x2.44',
    prices: { mateo: null, orion: 35 },
    note: 'Disponible en Orión'
  },
  {
    id: 'tarima_elevada_orion',
    category: 'Mamparas y Tarimas',
    code: 'TMA-01CE',
    name: 'Tarima de 2.44x1.22 (con elevación 60 cm)',
    prices: { mateo: null, orion: 350 },
    note: 'Disponible en Orión'
  },
  {
    id: 'tarima_sin_elevacion_orion',
    category: 'Mamparas y Tarimas',
    code: 'TMA-01SE',
    name: 'Tarima de 2.44x1.22 (sin elevación)',
    prices: { mateo: null, orion: 300 },
    note: 'Disponible en Orión'
  }
];

const CATEGORIES = [
  'Todos',
  'Mesas',
  'Sillas',
  'Mantelería',
  'Loza',
  'Plaque',
  'Cristalería',
  'Accesorios',
  'Módulos',
  'Mamparas y Tarimas'
];
let currentProvider = 'mateo';
let currentCategory = 'Todos';
let quantitiesByProvider = {
  mateo: {},
  orion: {}
};

FURNITURE_CATALOG.forEach(item => {
  quantitiesByProvider.mateo[item.id] = 0;
  quantitiesByProvider.orion[item.id] = 0;
});

function formatMoney(amount) {
  return '$' + amount.toLocaleString('es-MX', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
}

const PROVIDER_COLORS = {
  mateo: ['Negro', 'Blanco', 'Dorado', 'Morado', 'Vino', 'Rojo', 'Verde limón', 'Azul Rey', 'Azul cielo', 'Rosa pastel', 'Fucsia', 'Naranja', 'Amarillo', 'Lila'], 
  orion: ['Rojo', 'Coral', 'Verde', 'Azul rey', 'Turquesa', 'Rosa pastel', 'Fucsia', 'Amarillo', 'Dorado', 'Morado'] 
};

function renderColorOptions(provider) {
  const colorSelect = document.getElementById('color-select');
  if (!colorSelect) return;

  const previousColor = colorSelect.value;
  const colors = PROVIDER_COLORS[provider] || [];

  colorSelect.innerHTML = '<option value="Sin especificar">Elegir color...</option>';

  colors.forEach(color => {
    const option = document.createElement('option');
    option.value = color;
    option.textContent = color;
    colorSelect.appendChild(option);
  });

  colorSelect.value = colors.includes(previousColor) ? previousColor : 'Sin especificar';
}
function renderColorOptions(provider) {
  const colorSelect = document.getElementById('color-select');
  if (!colorSelect) return;

  const previousColor = colorSelect.value;
  const colors = PROVIDER_COLORS[provider] || [];

  colorSelect.innerHTML = '<option value="Sin especificar">Elegir color...</option>';

  colors.forEach(color => {
    const option = document.createElement('option');
    option.value = color;
    option.textContent = color;
    colorSelect.appendChild(option);
  });

  colorSelect.value = colors.includes(previousColor) ? previousColor : 'Sin especificar';

  const hintEl = document.getElementById('color-provider-hint');
  if (hintEl) {
    hintEl.textContent = provider === 'mateo'
      ? ' — Catálogo MATEO'
      : ' — Catálogo ALQUILERES ORIÓN';
  }
}
function selectProvider(provider) {
  currentProvider = provider;

  document.querySelectorAll('.provider-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.provider === provider);
  });

  document.getElementById('selected-provider-label').textContent =
    provider === 'mateo' ? 'MATEO' : 'ALQUILERES ORIÓN';

  renderColorOptions(provider);
  renderItems();
  updateSummary();
}
function selectCategory(category) {
  currentCategory = category;
  renderCategoryPills();
  renderItems();
}
function renderCategoryPills() {
  const pillsContainer = document.getElementById('category-pills');
  pillsContainer.innerHTML = '';

  CATEGORIES.forEach(cat => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'cat-pill' + (currentCategory === cat ? ' active' : '');
    btn.textContent = cat;
    btn.onclick = () => selectCategory(cat);
    pillsContainer.appendChild(btn);
  });
}

function renderItems() {
  const container = document.getElementById('items-container');
  const searchTerm = (document.getElementById('search-input')?.value || '').trim().toLowerCase();
  container.innerHTML = '';

  const filtered = FURNITURE_CATALOG.filter(item => {
    const unitPrice = item.prices[currentProvider];
    if (unitPrice === null || unitPrice === undefined) return false;

    const matchesCategory = currentCategory === 'Todos' || item.category === currentCategory;
    const matchesSearch =
      !searchTerm ||
      item.name.toLowerCase().includes(searchTerm) ||
      item.code.toLowerCase().includes(searchTerm) ||
      item.category.toLowerCase().includes(searchTerm);

    return matchesCategory && matchesSearch;
  });

  if (filtered.length === 0) {
    container.innerHTML = '<div class="empty-state">No hay artículos que coincidan con ese filtro en este proveedor.</div>';
    return;
  }

  filtered.forEach(item => {
    const unitPrice = item.prices[currentProvider];
    const qty = quantitiesByProvider[currentProvider][item.id] || 0;
   
    const row = document.createElement('div');
    row.className = 'item-row';
    row.innerHTML = `
      <div class="item-info">
        <span class="item-cat-tag">${item.category}${item.code ? ` · ${item.code}` : ''}</span>
        <h4>${item.name}</h4>
        <span class="item-price">${formatMoney(unitPrice)} c/u</span>${item.note ? `<span class="item-note">${item.note}</span>` : ''}
      </div>
      <div class="qty-controls">
        <button type="button" class="qty-btn" onclick="changeQty('${item.id}', -1)">−</button>
        <input
          type="number"
          min="0"
          class="qty-input"
          value="${qty}"
          onchange="setQty('${item.id}', this.value)"
        />
        <button type="button" class="qty-btn" onclick="changeQty('${item.id}', 1)">+</button>
        </div>
    `;
    container.appendChild(row);
  });
}

function changeQty(id, delta) {
  const current = quantitiesByProvider[currentProvider][id] || 0;
  quantitiesByProvider[currentProvider][id] = Math.max(0, current + delta);
  renderItems();
  updateSummary();
}

function setQty(id, value) {
  const parsed = parseInt(value, 10);
  quantitiesByProvider[currentProvider][id] = isNaN(parsed) || parsed < 0 ? 0 : parsed;
  renderItems();
  updateSummary();
}

function resetQuantities() {
  FURNITURE_CATALOG.forEach(item => {
    quantitiesByProvider.mateo[item.id] = 0;
    quantitiesByProvider.orion[item.id] = 0;
  });
  renderItems();
  updateSummary();
}

function updateSummary() {
  let furnitureSubtotal = 0;
  let totalItems = 0;
  const selectedRows = [];

  ['mateo', 'orion'].forEach(providerKey => {
    const providerTag = providerKey === 'mateo' ? 'MATEO' : 'ORIÓN';

    FURNITURE_CATALOG.forEach(item => {
      const price = item.prices[providerKey];
      const qty = quantitiesByProvider[providerKey][item.id] || 0;

      if (qty > 0 && price !== null && price !== undefined) {
        const lineTotal = qty * price;
        furnitureSubtotal += lineTotal;
        totalItems += qty;

        selectedRows.push(`
          <div class="selected-item-line">
            <span><strong>${qty}x</strong> ${item.name} <small class="provider-pill-tag">${providerTag}</small></span>
            <span>${formatMoney(lineTotal)}</span>
          </div>
        `);
      }
    });
  });

  const listContainer = document.getElementById('selected-items-list');
  if (listContainer) {
    listContainer.innerHTML = selectedRows.join('');
  }

  // Actualizar indicador de proveedor(es) activos en la cotización
  const hasMateo = FURNITURE_CATALOG.some(i => (quantitiesByProvider.mateo[i.id] || 0) > 0);
  const hasOrion = FURNITURE_CATALOG.some(i => (quantitiesByProvider.orion[i.id] || 0) > 0);
  const labelEl = document.getElementById('selected-provider-label');
  if (labelEl) {
    if (hasMateo && hasOrion) {
      labelEl.textContent = 'MATEO + ALQUILERES ORIÓN';
    } else if (hasOrion) {
      labelEl.textContent = 'ALQUILERES ORIÓN';
    } else if (hasMateo) {
      labelEl.textContent = 'MATEO';
    } else {
      labelEl.textContent = currentProvider === 'mateo' ? 'MATEO' : 'ALQUILERES ORIÓN';
    }
  }
  const needsInvoice = document.getElementById('needs-invoice')?.checked || false;
  const baseTotal = SALON_PRICE + furnitureSubtotal;
  const finalTotal = needsInvoice ? baseTotal * 1.16 : baseTotal;
  const deposit = finalTotal * 0.5;

  const countEl = document.getElementById('total-items-count');
  const subtotalEl = document.getElementById('furniture-subtotal');
  const grandTotalEl = document.getElementById('grand-total');
  const depositEl = document.getElementById('deposit-total');

  if (countEl) countEl.textContent = totalItems;
  if (subtotalEl) subtotalEl.textContent = formatMoney(furnitureSubtotal);
  if (grandTotalEl) grandTotalEl.textContent = formatMoney(finalTotal);
  if (depositEl) depositEl.textContent = formatMoney(deposit);
}  

renderCategoryPills();
renderItems();
updateSummary();

const PAPA_WHATSAPP_NUMBER = '9515470937';

function sendQuoteToWhatsApp() {
  let furnitureSubtotal = 0;
  let totalItems = 0;
  const lines = [];

  ['mateo', 'orion'].forEach(providerKey => {
    const providerTag = providerKey === 'mateo' ? 'MATEO' : 'ORIÓN';

    FURNITURE_CATALOG.forEach(item => {
      const price = item.prices[providerKey];
      const qty = quantitiesByProvider[providerKey][item.id] || 0;

      if (qty > 0 && price !== null && price !== undefined) {
        const lineTotal = qty * price;
        furnitureSubtotal += lineTotal;
        totalItems += qty;
        lines.push(`• ${qty}x ${item.name} [${providerTag}] — ${formatMoney(lineTotal)}`);
      }
    });
  });

  const color = document.getElementById('color-select')?.value || 'Sin especificar';
  const needsInvoice = document.getElementById('needs-invoice')?.checked || false;
  const baseTotal = SALON_PRICE + furnitureSubtotal;
  const finalTotal = needsInvoice ? baseTotal * 1.16 : baseTotal;
  const deposit = finalTotal * 0.5;

  const message = [
    '*Cotización — Salón de Eventos Los Ríos*',
    '',
    `• Renta del Salón: ${formatMoney(SALON_PRICE)}`,
    `• Mobiliario (${totalItems} pzas): ${formatMoney(furnitureSubtotal)}`,
    ...(lines.length > 0 ? ['', '*Detalle de mobiliario:*', ...lines] : ['', 'Sin mobiliario seleccionado.']),
    '',
    `• Color de preferencia: ${color}`,
    `• Factura (+16%): ${needsInvoice ? 'Sí' : 'No'}`,
    `*Total Estimado: ${formatMoney(finalTotal)}*`,
    `*Apartado (50%): ${formatMoney(deposit)}*`
  ].join('\n');

  const url = `https://wa.me/${PAPA_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(url, '_blank', 'noopener,noreferrer');
}