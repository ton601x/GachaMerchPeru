const products = [
    {
        name: 'Teclado Mecánico Temático Bangboo Tidal Noise Zenless Zone Zero',
        game: 'Zenless Zone Zero',
        price: 820.00,
        variants: [
            { name: 'Teclado Mecánico Solo', price: 820.00 },
            { name: 'Teclado + Alfombrilla + Reposamuñecas', price: 950.00 }
        ],
        gallery: [
            'img/ZZZ/Serie Table/combotecladomecani.png',
            'img/ZZZ/Serie Table/tecladomecanico.png'
        ],
        desc: 'Teclado mecánico de colección con diseño temático de Bangboo oficial de Zenless Zone Zero, producido por miHoYo / HoYoverse. Cuenta con estructura personalizada de alta resistencia, keycaps con arte conceptual impreso, iluminación temática y acabados de edición especial. Disponible en opción individual o en combo bundle que incluye alfombrilla para escritorio y reposamuñecas a juego. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Accesorios Personalizados para Teclado Tidal Noise Zenless Zone Zero',
        game: 'Zenless Zone Zero',
        price: 32.00,
        variants: [
            { name: 'Juego de Piezas', price: 32.00 },
            { name: 'Alfombrilla para Escritorio', price: 100.00 },
            { name: 'Reposamuñecas', price: 138.00 }
        ],
        gallery: [
            'img/ZZZ/Serie Table/alfombrillatidal.png',
            'img/ZZZ/Serie Table/reposamuñecatidal.png',
            'img/ZZZ/Serie Table/juwgoswpiwzas1.png',
            'img/ZZZ/Serie Table/juegopiezas3.png',
            'img/ZZZ/Serie Table/juegopiezas2.png',
            'img/ZZZ/Serie Table/juegopiezas4.png',
            'img/ZZZ/Serie Table/juegopiezas5.png',
            'img/ZZZ/Serie Table/juegopiezas6.png'
        ],
        desc: 'Línea oficial de accesorios personalizados para teclado de la colección "Tidal Noise" de Zenless Zone Zero, producida por miHoYo / HoYoverse. Disponible en opciones individuales que incluyen juego de piezas de repuesto/decorativas (keycaps) de alta durabilidad, alfombrilla antideslizante para escritorio con impresión de alta definición, y reposamuñecas ergonómico con acabados temáticos de la serie. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Caja Sorpresa Figuras Miniatura de agentes de VALORANT',
        game: 'Riot Games',
        price: 76.00,
        variants: [
            { name: 'Unidad (Aleatorio)', price: 76.00 },
            { name: 'Pack Completo (x12)', price: 820.00 }
        ],
        gallery: [
            'img/Riotgames/Blind Box/valorant_figuras_miniaturas_chibi_agentes_grupo.png',
            'img/Riotgames/Blind Box/pop_mart_valorant_agents_caja_exhibidora_completa.png',
            'img/Riotgames/Blind Box/pop_mart_valorant_agents_caja_sorpresa_individual.png'
        ],
        desc: 'Colección de figuras miniatura en caja ciega (Blind Box) de los agentes de VALORANT. Diseños estilo chibi detallados con bases individuales, ideales para exhibición y colección. Disponible en unidad aleatoria o en pack completo de 12 unidades sin repetir. Producto oficial de Riot Games con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Stand Acrílico Colaboración Lawson',
        game: 'Neverness to Everness',
        price: 48.00,
        gallery: [
            'img/NTE/lAWSON/neverness_everness_lawson_standees_acrilicos_personajes.png'
        ],
        desc: 'Stand de acrílico conmemorativo de la colaboración oficial entre Neverness to Everness y Lawson. Disponible en versiones de los personajes Lacrimosa, Mint y Blackbird vistiendo atuendos temáticos de la tienda. Fabricado en acrílico de alta densidad con base decorada e impresión de alta resolución. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Peluche Colaboración Lawson',
        game: 'Neverness to Everness',
        price: 92.00,
        gallery: [
            'img/NTE/lAWSON/neverness_everness_lawson_peluches_muñecos_personajes.png'
        ],
        desc: 'Peluche coleccionable conmemorativo de la colaboración oficial entre Neverness to Everness y Lawson. Disponible en versiones de los personajes Lacrimosa, Mint y Blackbird con trajes temáticos removibles de la tienda mediante cierre de velcro. Confeccionado en tela ultrasuave con acabados y costuras de alta calidad. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Figuras Chibi Serie Cuties x APEX-TOYS',
        game: 'Arknights Endfield',
        price: 170.00,
        variants: [
            { name: 'Perlica', price: 170.00 },
            { name: 'Administradora (Femenina)', price: 170.00 }
        ],
        gallery: [
            'img/ArkEnd/Figuras/arknights_endfield_cuties_figuras_chibi_perlica_administradora.png',
            'img/ArkEnd/Figuras/arknights_endfield_cuties_figura_chibi_administradora_femenina.png',
            'img/ArkEnd/Figuras/arknights_endfield_cuties_figura_chibi_perlica.png'
        ],
        desc: 'Figuras coleccionables versión Q (chibi) de la serie Cuties oficiales de Arknights: Endfield, desarrolladas por APEX-TOYS en colaboración con Hypergryph. Incluye a los personajes Perlica y la Edministradora acompañadas de pequeños accesorios y criaturitas. Esculpidas en PVC/ABS con acabados y pintado de alta calidad. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Figuras Chibi Serie ChatChat',
        game: 'Arknights Endfield',
        price: 148.00,
        variants: [
            { name: 'Zhuang Fangyi', price: 148.00 },
            { name: 'Tangtang', price: 148.00 },
            { name: 'Set Completo (x2)', price: 266.00 }
        ],
        gallery: [
            'img/ArkEnd/Figuras/arknights_endfield_chatchat_figuras_chibi_zhuang_fangyi_tangtang.png',
            'img/ArkEnd/Figuras/arknights_endfield_chatchat_figura_chibi_tangtang.png',
            'img/ArkEnd/Figuras/arknights_endfield_chatchat_figura_chibi_zhuang_fangyi.png'
        ],
        desc: 'Figuras coleccionables versión Q (chibi) de la serie ChatChat oficiales de Arknights: Endfield, producidas por Hypergryph. Incluye a los personajes Zhuang Fangyi y Tangtang con accesorios de mesa de té y detalles expresivos finamente moldeados en PVC/ABS. Disponibles individualmente o en set completo de 2 unidades. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Control Inalámbrico Edición Especial Angels Box Set',
        game: 'Zenless Zone Zero',
        price: 900.00,
        gallery: [
            'img/ZZZ/Serie Rapid Power/MandoOctopus6Pto.png'
        ],
        desc: 'Set de mando inalámbrico de edición especial temática Angels oficial de Zenless Zone Zero. Incluye control personalizado con diseño de alta precisión, estuche rígido de transporte con logotipo bordado, accesorios intercambiables para joysticks y grips, base de carga decorativa y empaque de colección exclusivo. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Peluche Chibi - Serie Festín de los Dioses',
        game: 'Genshin Impact',
        price: 260.00,
        gallery: [
            'img/Genshin/Peluche/PelucheSerieFestin.png'
        ],
        desc: 'Peluche coleccionable de felpa suave de la serie de personajes y Arcontes oficial de Genshin Impact, producido por miHoYo / Hoyoverse. Confeccionado con telas de alta calidad, bordados detallados y accesorios en miniatura característicos de cada personaje. Disponible en varios modelos. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Reloj Táctico Temático Klukai',
        game: 'Girls Frontline',
        price: 230.00,
        variants: [
            { name: 'Versión Normal', price: 230.00 },
            { name: 'Versión Deluxe', price: 380.00 }
        ],
        gallery: [
            'img/GFL/Producto general/reloj.png',
            'img/GFL/Producto general/reloj2.png',
            'img/GFL/Producto general/Deluxereloj.png'
        ],
        desc: 'Reloj táctico de pulsera con diseño temático de Klukai (HK416) oficial de Girls Frontline, producido por SUNBORN. Cuenta con correa de tela táctica reforzada, pantalla personalizada con interfaz del personaje e ilustración en alta resolución, y caja de alta resistencia. La versión deluxe incluye empaque coleccionable de edición especial con accesorios y regalos conmemorativos adicionales. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    /* ------------------------------------------------------------------- ZZZ1000 ------------------------------------------------------------------------------------------------ */
    /* ------------------------------------------------------------------- ZZZ1000 ------------------------------------------------------------------------------------------------ */
    /* ------------------------------------------------------------------- ZZZ1000 ------------------------------------------------------------------------------------------------ */
    /* ------------------------------------------------------------------- ZZZ1000 ------------------------------------------------------------------------------------------------ */
    /* ------------------------------------------------------------------- ZZZ1000 ------------------------------------------------------------------------------------------------ */
    /* ------------------------------------------------------------------- ZZZ1000 ------------------------------------------------------------------------------------------------ */
    {
        name: 'Zero x Flash Soul Serie de Cartas Coleccionables 2',
        game: 'Zenless Zone Zero',
        price: 15.00,
        variants: [
            { name: 'Unidad (1 Sobre)', price: 15.00 },
            { name: 'Pack Completo (16 Sobres)', price: 175.00 }
        ],
        gallery: [
            'img/ZZZ/Productos general/Cartes Flash vol2.png',
            'img/ZZZ/Productos general/cartasflash.png',
            'img/ZZZ/Productos general/cartascard2.png'
        ],
        desc: 'Coleccion de Cartas de colaboracion de Zenless Zone Zero x Flash Soul Vol2. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Serie Shadow - Insignia - Claret y Roxy (Flint Works)',
        game: 'Zenless Zone Zero',
        price: 22.00,
        gallery: [
            'img/ZZZ/Insignia reflectante Shadow Serie/serieshafdowpingclaretroxy.png'
        ],
        desc: 'Serie Shadow: Insignia metálica coleccionable oficial de Zenless Zone Zero. Incluye acabado de alta calidad y empaque protector original de miHoYo. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Serie Shadow - Insignia - External Strategy',
        game: 'Zenless Zone Zero',
        price: 22.00,
        gallery: [
            'img/ZZZ/Insignia reflectante Shadow Serie/zzz_insignia_external_strategy.png'
        ],
        desc: 'Serie Shadow: Insignia metálica coleccionable oficial de Zenless Zone Zero. Incluye acabado de alta calidad y empaque protector original de miHoYo. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Serie Shadow - Insignia - Yunkui Summit',
        game: 'Zenless Zone Zero',
        price: 22.00,
        gallery: [
            'img/ZZZ/Insignia reflectante Shadow Serie/zzz_insignia_yunkui_summit.png'
        ],
        desc: 'Serie Shadow: Insignia metálica coleccionable oficial de Zenless Zone Zero. Incluye acabado de alta calidad y empaque protector original de miHoYo. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Serie Shadow - Insignia - Zhu Yuan, Qingyi y Seth (N.E.P.S.)',
        game: 'Zenless Zone Zero',
        price: 22.00,
        gallery: [
            'img/ZZZ/Insignia reflectante Shadow Serie/SSpolicia.png'
        ],
        desc: 'Serie Shadow: Insignia metálica coleccionable oficial de Zenless Zone Zero. Incluye acabado de alta calidad y empaque protector original de miHoYo. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Serie Shadow - Insignia - Anby (Alt)',
        game: 'Zenless Zone Zero',
        price: 22.00,
        gallery: [
            'img/ZZZ/Insignia reflectante Shadow Serie/zzz_insignia_anby_alt.png'
        ],
        desc: 'Serie Shadow: Insignia metálica coleccionable oficial de Zenless Zone Zero. Incluye acabado de alta calidad y empaque protector original de miHoYo. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Serie Shadow - Insignia - Angels of Delusion',
        game: 'Zenless Zone Zero',
        price: 22.00,
        gallery: [
            'img/ZZZ/Insignia reflectante Shadow Serie/zzz_insignia_angels_of_delusion.png'
        ],
        desc: 'Serie Shadow: Insignia metálica coleccionable oficial de Zenless Zone Zero. Incluye acabado de alta calidad y empaque protector original de miHoYo. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Serie Shadow - Insignia - Belobog',
        game: 'Zenless Zone Zero',
        price: 22.00,
        gallery: [
            'img/ZZZ/Insignia reflectante Shadow Serie/zzz_insignia_belobog.png'
        ],
        desc: 'Serie Shadow: Insignia metálica coleccionable oficial de Zenless Zone Zero. Incluye acabado de alta calidad y empaque protector original de miHoYo. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Serie Shadow - Insignia - Cissia',
        game: 'Zenless Zone Zero',
        price: 22.00,
        gallery: [
            'img/ZZZ/Insignia reflectante Shadow Serie/zzz_insignia_cissia.png'
        ],
        desc: 'Serie Shadow: Insignia metálica coleccionable oficial de Zenless Zone Zero. Incluye acabado de alta calidad y empaque protector original de miHoYo. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Serie Shadow - Insignia - Covenant of Dayat',
        game: 'Zenless Zone Zero',
        price: 22.00,
        gallery: [
            'img/ZZZ/Insignia reflectante Shadow Serie/zzz_insignia_covenant_of_dayat.png'
        ],
        desc: 'Serie Shadow: Insignia metálica coleccionable oficial de Zenless Zone Zero. Incluye acabado de alta calidad y empaque protector original de miHoYo. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Serie Shadow - Insignia - Cunning Hares',
        game: 'Zenless Zone Zero',
        price: 22.00,
        gallery: [
            'img/ZZZ/Insignia reflectante Shadow Serie/zzz_insignia_cunning_hares.png'
        ],
        desc: 'Serie Shadow: Insignia metálica coleccionable oficial de Zenless Zone Zero. Incluye acabado de alta calidad y empaque protector original de miHoYo. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Serie Shadow - Insignia - HSOS6',
        game: 'Zenless Zone Zero',
        price: 22.00,
        gallery: [
            'img/ZZZ/Insignia reflectante Shadow Serie/zzz_insignia_hsos6.png'
        ],
        desc: 'Serie Shadow: Insignia metálica coleccionable oficial de Zenless Zone Zero. Incluye acabado de alta calidad y empaque protector original de miHoYo. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Serie Shadow - Insignia - Jane Doe',
        game: 'Zenless Zone Zero',
        price: 22.00,
        gallery: [
            'img/ZZZ/Insignia reflectante Shadow Serie/zzz_insignia_jane_doe.png'
        ],
        desc: 'Serie Shadow: Insignia metálica coleccionable oficial de Zenless Zone Zero. Incluye acabado de alta calidad y empaque protector original de miHoYo. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Serie Shadow - Insignia - Krampus Authority',
        game: 'Zenless Zone Zero',
        price: 22.00,
        gallery: [
            'img/ZZZ/Insignia reflectante Shadow Serie/zzz_insignia_krampus_authority.png'
        ],
        desc: 'Serie Shadow: Insignia metálica coleccionable oficial de Zenless Zone Zero. Incluye acabado de alta calidad y empaque protector original de miHoYo. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Serie Shadow - Insignia - N.E.P.S.',
        game: 'Zenless Zone Zero',
        price: 22.00,
        gallery: [
            'img/ZZZ/Insignia reflectante Shadow Serie/zzz_insignia_neps.png'
        ],
        desc: 'Serie Shadow: Insignia metálica coleccionable oficial de Zenless Zone Zero. Incluye acabado de alta calidad y empaque protector original de miHoYo. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Serie Shadow - Insignia - Obol (Orphie y Magus)',
        game: 'Zenless Zone Zero',
        price: 22.00,
        gallery: [
            'img/ZZZ/Insignia reflectante Shadow Serie/zzz_insignia_obol_orphis_magus.png'
        ],
        desc: 'Serie Shadow: Insignia metálica coleccionable oficial de Zenless Zone Zero. Incluye acabado de alta calidad y empaque protector original de miHoYo. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Serie Shadow - Insignia - Phaethon',
        game: 'Zenless Zone Zero',
        price: 22.00,
        gallery: [
            'img/ZZZ/Insignia reflectante Shadow Serie/zzz_insignia_phaethon.png'
        ],
        desc: 'Serie Shadow: Insignia metálica coleccionable oficial de Zenless Zone Zero. Incluye acabado de alta calidad y empaque protector original de miHoYo. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Serie Shadow - Insignia - Seed',
        game: 'Zenless Zone Zero',
        price: 22.00,
        gallery: [
            'img/ZZZ/Insignia reflectante Shadow Serie/zzz_insignia_seed.png'
        ],
        desc: 'Serie Shadow: Insignia metálica coleccionable oficial de Zenless Zone Zero. Incluye acabado de alta calidad y empaque protector original de miHoYo. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Serie Shadow - Insignia - Sigrid',
        game: 'Zenless Zone Zero',
        price: 22.00,
        gallery: [
            'img/ZZZ/Insignia reflectante Shadow Serie/zzz_insignia_sigrid.png'
        ],
        desc: 'Serie Shadow: Insignia metálica coleccionable oficial de Zenless Zone Zero. Incluye acabado de alta calidad y empaque protector original de miHoYo. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Serie Shadow - Insignia - Soldier 11',
        game: 'Zenless Zone Zero',
        price: 22.00,
        gallery: [
            'img/ZZZ/Insignia reflectante Shadow Serie/zzz_insignia_soldier11.png'
        ],
        desc: 'Serie Shadow: Insignia metálica coleccionable oficial de Zenless Zone Zero. Incluye acabado de alta calidad y empaque protector original de miHoYo. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Serie Shadow - Insignia - Sons of Calydon',
        game: 'Zenless Zone Zero',
        price: 22.00,
        gallery: [
            'img/ZZZ/Insignia reflectante Shadow Serie/zzz_insignia_sons_of_calydon.png'
        ],
        desc: 'Serie Shadow: Insignia metálica coleccionable oficial de Zenless Zone Zero. Incluye acabado de alta calidad y empaque protector original de miHoYo. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Serie Shadow - Insignia - Spook Shack',
        game: 'Zenless Zone Zero',
        price: 22.00,
        gallery: [
            'img/ZZZ/Insignia reflectante Shadow Serie/zzz_insignia_spook_shack.png'
        ],
        desc: 'Serie Shadow: Insignia metálica coleccionable oficial de Zenless Zone Zero. Incluye acabado de alta calidad y empaque protector original de miHoYo. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Serie Shadow - Insignia - Trigger',
        game: 'Zenless Zone Zero',
        price: 22.00,
        gallery: [
            'img/ZZZ/Insignia reflectante Shadow Serie/zzz_insignia_trigger.png'
        ],
        desc: 'Serie Shadow: Insignia metálica coleccionable oficial de Zenless Zone Zero. Incluye acabado de alta calidad y empaque protector original de miHoYo. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Serie Shadow - Insignia - Victoria Housekeeping',
        game: 'Zenless Zone Zero',
        price: 22.00,
        gallery: [
            'img/ZZZ/Insignia reflectante Shadow Serie/zzz_insignia_victoria_housekeeping.png'
        ],
        desc: 'Serie Shadow: Insignia metálica coleccionable oficial de Zenless Zone Zero. Incluye acabado de alta calidad y empaque protector original de miHoYo. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Serie Shadow - Insignia - Vivian y Hugo',
        game: 'Zenless Zone Zero',
        price: 22.00,
        gallery: [
            'img/ZZZ/Insignia reflectante Shadow Serie/zzz_insignia_vivian_hugo.png'
        ],
        desc: 'Serie Shadow: Insignia metálica coleccionable oficial de Zenless Zone Zero. Incluye acabado de alta calidad y empaque protector original de miHoYo. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Serie Shadow - Porta Tarjeta / Llavero - Claret y Roxy (Flint Works)',
        game: 'Zenless Zone Zero',
        price: 34.00,
        gallery: [
            'img/ZZZ/Colgante doble de acrílico Shadow Serie/shadowcolganteclaretroxy.png'
        ],
        desc: 'Serie Shadow: Porta tarjeta con llavero coleccionable oficial de Zenless Zone Zero. Incluye enganche metálico, marco rígido y empaque protector original de miHoYo. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Serie Shadow - Porta Tarjeta / Llavero - Cissia',
        game: 'Zenless Zone Zero',
        price: 34.00,
        gallery: [
            'img/ZZZ/Colgante doble de acrílico Shadow Serie/Shadow_Colgante_15.png'
        ],
        desc: 'Serie Shadow: Porta tarjeta con llavero coleccionable oficial de Zenless Zone Zero. Incluye enganche metálico, marco rígido y empaque protector original de miHoYo. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Serie Shadow - Porta Tarjeta / Llavero - HSOS6',
        game: 'Zenless Zone Zero',
        price: 34.00,
        gallery: [
            'img/ZZZ/Colgante doble de acrílico Shadow Serie/Shadow_Colgante_16.png'
        ],
        desc: 'Serie Shadow: Porta tarjeta con llavero coleccionable oficial de Zenless Zone Zero. Incluye enganche metálico, marco rígido y empaque protector original de miHoYo. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Serie Shadow - Porta Tarjeta / Llavero - Belobog',
        game: 'Zenless Zone Zero',
        price: 34.00,
        gallery: [
            'img/ZZZ/Colgante doble de acrílico Shadow Serie/Shadow_Colgante_17.png'
        ],
        desc: 'Serie Shadow: Porta tarjeta con llavero coleccionable oficial de Zenless Zone Zero. Incluye enganche metálico, marco rígido y empaque protector original de miHoYo. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Serie Shadow - Porta Tarjeta / Llavero - Sons of Calydon',
        game: 'Zenless Zone Zero',
        price: 34.00,
        gallery: [
            'img/ZZZ/Colgante doble de acrílico Shadow Serie/Shadow_Colgante_18.png'
        ],
        desc: 'Serie Shadow: Porta tarjeta con llavero coleccionable oficial de Zenless Zone Zero. Incluye enganche metálico, marco rígido y empaque protector original de miHoYo. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Serie Shadow - Porta Tarjeta / Llavero - Krampus Authority',
        game: 'Zenless Zone Zero',
        price: 34.00,
        gallery: [
            'img/ZZZ/Colgante doble de acrílico Shadow Serie/Shadow_Colgante_01.png'
        ],
        desc: 'Serie Shadow: Porta tarjeta con llavero coleccionable oficial de Zenless Zone Zero. Incluye enganche metálico, marco rígido y empaque protector original de miHoYo. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Serie Shadow - Porta Tarjeta / Llavero - Victoria Housekeeping',
        game: 'Zenless Zone Zero',
        price: 34.00,
        gallery: [
            'img/ZZZ/Colgante doble de acrílico Shadow Serie/Shadow_Colgante_02.png'
        ],
        desc: 'Serie Shadow: Porta tarjeta con llavero coleccionable oficial de Zenless Zone Zero. Incluye enganche metálico, marco rígido y empaque protector original de miHoYo. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Serie Shadow - Porta Tarjeta / Llavero - Spook Shack',
        game: 'Zenless Zone Zero',
        price: 34.00,
        gallery: [
            'img/ZZZ/Colgante doble de acrílico Shadow Serie/Shadow_Colgante_03.png'
        ],
        desc: 'Serie Shadow: Porta tarjeta con llavero coleccionable oficial de Zenless Zone Zero. Incluye enganche metálico, marco rígido y empaque protector original de miHoYo. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Serie Shadow - Porta Tarjeta / Llavero - Anby (Soldier 0)',
        game: 'Zenless Zone Zero',
        price: 34.00,
        gallery: [
            'img/ZZZ/Colgante doble de acrílico Shadow Serie/Shadow_Colgante_04.png'
        ],
        desc: 'Serie Shadow: Porta tarjeta con llavero coleccionable oficial de Zenless Zone Zero. Incluye enganche metálico, marco rígido y empaque protector original de miHoYo. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Serie Shadow - Porta Tarjeta / Llavero - Edición 05',
        game: 'Zenless Zone Zero',
        price: 34.00,
        gallery: [
            'img/ZZZ/Colgante doble de acrílico Shadow Serie/Shadow_Colgante_05.png'
        ],
        desc: 'Serie Shadow: Porta tarjeta con llavero coleccionable oficial de Zenless Zone Zero. Incluye enganche metálico, marco rígido y empaque protector original de miHoYo. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Serie Shadow - Porta Tarjeta / Llavero - Escuadrón Obol',
        game: 'Zenless Zone Zero',
        price: 34.00,
        gallery: [
            'img/ZZZ/Colgante doble de acrílico Shadow Serie/Shadow_Colgante_07.png'
        ],
        desc: 'Serie Shadow: Porta tarjeta con llavero coleccionable oficial de Zenless Zone Zero. Incluye enganche metálico, marco rígido y empaque protector original de miHoYo. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Serie Shadow - Porta Tarjeta / Llavero - Yunkui Summit',
        game: 'Zenless Zone Zero',
        price: 34.00,
        gallery: [
            'img/ZZZ/Colgante doble de acrílico Shadow Serie/Shadow_Colgante_08.png'
        ],
        desc: 'Serie Shadow: Porta tarjeta con llavero coleccionable oficial de Zenless Zone Zero. Incluye enganche metálico, marco rígido y empaque protector original de miHoYo. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Serie Shadow - Porta Tarjeta / Llavero - Cunning Hares',
        game: 'Zenless Zone Zero',
        price: 34.00,
        gallery: [
            'img/ZZZ/Colgante doble de acrílico Shadow Serie/Shadow_Colgante_09.png'
        ],
        desc: 'Serie Shadow: Porta tarjeta con llavero coleccionable oficial de Zenless Zone Zero. Incluye enganche metálico, marco rígido y empaque protector original de miHoYo. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Serie Shadow - Porta Tarjeta / Llavero - N.E.P.S.',
        game: 'Zenless Zone Zero',
        price: 34.00,
        gallery: [
            'img/ZZZ/Colgante doble de acrílico Shadow Serie/Shadow_Colgante_10.png'
        ],
        desc: 'Serie Shadow: Porta tarjeta con llavero coleccionable oficial de Zenless Zone Zero. Incluye enganche metálico, marco rígido y empaque protector original de miHoYo. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Serie Shadow - Porta Tarjeta / Llavero - Phaethon (Belle y Wise)',
        game: 'Zenless Zone Zero',
        price: 34.00,
        gallery: [
            'img/ZZZ/Colgante doble de acrílico Shadow Serie/Shadow_Colgante_11.png'
        ],
        desc: 'Serie Shadow: Porta tarjeta con llavero coleccionable oficial de Zenless Zone Zero. Incluye enganche metálico, marco rígido y empaque protector original de miHoYo. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Serie Shadow - Porta Tarjeta / Llavero - Vivian y Hugo',
        game: 'Zenless Zone Zero',
        price: 34.00,
        gallery: [
            'img/ZZZ/Colgante doble de acrílico Shadow Serie/Shadow_Colgante_12.png'
        ],
        desc: 'Serie Shadow: Porta tarjeta con llavero coleccionable oficial de Zenless Zone Zero. Incluye enganche metálico, marco rígido y empaque protector original de miHoYo. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Serie Shadow - Porta Tarjeta / Llavero - Angels of Delusion',
        game: 'Zenless Zone Zero',
        price: 34.00,
        gallery: [
            'img/ZZZ/Colgante doble de acrílico Shadow Serie/Shadow_Colgante_13.png'
        ],
        desc: 'Serie Shadow: Porta tarjeta con llavero coleccionable oficial de Zenless Zone Zero. Incluye enganche metálico, marco rígido y empaque protector original de miHoYo. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Serie Shadow - Porta Tarjeta / Llavero - Stars of Lyra (Astra Yao y Evelyn)',
        game: 'Zenless Zone Zero',
        price: 34.00,
        gallery: [
            'img/ZZZ/Colgante doble de acrílico Shadow Serie/Shadow_Colgante_14.png'
        ],
        desc: 'Serie Shadow: Porta tarjeta con llavero coleccionable oficial de Zenless Zone Zero. Incluye enganche metálico, marco rígido y empaque protector original de miHoYo. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Serie Cinema - Tarjeta / Card Coleccionable',
        game: 'Zenless Zone Zero',
        price: 32.00,
        gallery: [
            'img/ZZZ/Serie Cinema cartas coleccionables/cinemacardroxyclarete.png',
            'img/ZZZ/Serie Cinema cartas coleccionables/Cinema_Card_ZZZ_02_Phaethon_Wise_Belle.png',
            'img/ZZZ/Serie Cinema cartas coleccionables/Cinema_Card_ZZZ_03_Angels_of_Delusion.png',
            'img/ZZZ/Serie Cinema cartas coleccionables/Cinema_Card_ZZZ_04_HSOS6_Miyabi_Yanagi_Harumasa_Soukaku.png',
            'img/ZZZ/Serie Cinema cartas coleccionables/Cinema_Card_ZZZ_05_Cunning_Hares_Nicole_Anby_Billy_Nekomata.png',
            'img/ZZZ/Serie Cinema cartas coleccionables/Cinema_Card_ZZZ_06_Membresia_Especial.png',
            'img/ZZZ/Serie Cinema cartas coleccionables/Cinema_Card_ZZZ_07_Issia.png',
            'img/ZZZ/Serie Cinema cartas coleccionables/Cinema_Card_ZZZ_08_Victoria_Housekeeping_Lycaon_Ellen_Rina_Corin.png',
            'img/ZZZ/Serie Cinema cartas coleccionables/Cinema_Card_ZZZ_09_Belobog_Koleda_Anton_Ben_Grace.png',
            'img/ZZZ/Serie Cinema cartas coleccionables/Cinema_Card_ZZZ_10_Soportes_Exhibidores.png',
            'img/ZZZ/Serie Cinema cartas coleccionables/Cinema_Card_ZZZ_11_Sons_of_Calydon_Caesar_Burnice_Piper_Lighter_Lucy_Pulchra.png',
            'img/ZZZ/Serie Cinema cartas coleccionables/Cinema_Card_ZZZ_12_Stars_of_Lyra_Astra_Evelyn.png',
            'img/ZZZ/Serie Cinema cartas coleccionables/Cinema_Card_ZZZ_13_Yunkui_Summit.png',
            'img/ZZZ/Serie Cinema cartas coleccionables/Cinema_Card_ZZZ_14_NEPS_Zhu_Yuan_Qingyi_Seth.png',
            'img/ZZZ/Serie Cinema cartas coleccionables/Cinema_Card_ZZZ_15_Vivian_Hugo.png',
            'img/ZZZ/Serie Cinema cartas coleccionables/Cinema_Card_ZZZ_16_Obol_Squad_Trigger_Seed.png',
            'img/ZZZ/Serie Cinema cartas coleccionables/Cinema_Card_ZZZ_17_Sigrid.png',
            'img/ZZZ/Serie Cinema cartas coleccionables/Cinema_Card_ZZZ_18_Dan.png',
            'img/ZZZ/Serie Cinema cartas coleccionables/Cinema_Card_ZZZ_01_Spook_Shack.png'
        ],
        desc: 'Serie Cinema: Tarjeta / Card coleccionable oficial de Zenless Zone Zero. Incluye acabados especiales de alta calidad y empaque protector original de miHoYo. Disponible en variados personajes de la colección. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Serie Cinema - Placa de Acrílico',
        game: 'Zenless Zone Zero',
        price: 48.00,
        variants: [
            { name: 'Solo Acrílico (Sin Stand)', price: 48.00 },
            { name: 'Acrílico + Stand Base', price: 100.00 }
        ],
        gallery: [
            'img/ZZZ/Serie Cinema acrílico (sin marco)/claretacrilic.png',
            'img/ZZZ/Serie Cinema acrílico (sin marco)/roxyacrilic.png',
            'img/ZZZ/Serie Cinema acrílico (sin marco)/Cinema_Acrilico_01_Promocional_General.png',
            'img/ZZZ/Serie Cinema acrílico (sin marco)/Cinema_Acrilico_02_Soportes_Exhibidores.png',
            'img/ZZZ/Serie Cinema acrílico (sin marco)/Cinema_Acrilico_03_Dimensiones_y_Detalles.png',
            'img/ZZZ/Serie Cinema acrílico (sin marco)/Cinema_Acrilico_04_Sons_of_Calydon_y_Victoria_Housekeeping.png',
            'img/ZZZ/Serie Cinema acrílico (sin marco)/Cinema_Acrilico_05_Otros_Personajes.png',
            'img/ZZZ/Serie Cinema acrílico (sin marco)/Cinema_Acrilico_06_Lighter.png',
            'img/ZZZ/Serie Cinema acrílico (sin marco)/Cinema_Acrilico_07_Caesar_King.png',
            'img/ZZZ/Serie Cinema acrílico (sin marco)/Cinema_Acrilico_08_Burnice_White.png',
            'img/ZZZ/Serie Cinema acrílico (sin marco)/Cinema_Acrilico_09_Piper_Wheel.png',
            'img/ZZZ/Serie Cinema acrílico (sin marco)/Cinema_Acrilico_10_Lucy_Montague.png',
            'img/ZZZ/Serie Cinema acrílico (sin marco)/Cinema_Acrilico_11_Pulchra_Felis.png',
            'img/ZZZ/Serie Cinema acrílico (sin marco)/Cinema_Acrilico_12_Ellen_Joe.png',
            'img/ZZZ/Serie Cinema acrílico (sin marco)/Cinema_Acrilico_13_Alexandrina_Rina.png',
            'img/ZZZ/Serie Cinema acrílico (sin marco)/Cinema_Acrilico_14_Von_Lycaon.png',
            'img/ZZZ/Serie Cinema acrílico (sin marco)/Cinema_Acrilico_15_Corin_Wickes.png',
            'img/ZZZ/Serie Cinema acrílico (sin marco)/Cinema_Acrilico_16_Nangong_Yu.png',
            'img/ZZZ/Serie Cinema acrílico (sin marco)/Cinema_Acrilico_17_Aria.png',
            'img/ZZZ/Serie Cinema acrílico (sin marco)/Cinema_Acrilico_18_Sunna.png'
        ],
        desc: 'Serie Cinema: Placa de acrílico coleccionable oficial de Zenless Zone Zero. Incluye impresión de alta resolución y empaque protector original de miHoYo. Disponible en opción solo acrílico o con base/stand exhibidor, y para variados personajes de la colección. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Serie Cinema - Stand Exhibidor de Acrílico',
        game: 'Zenless Zone Zero',
        price: 78.00,
        gallery: [
            'img/ZZZ/Serie Cinema acrílico con marco fijo acrílico/zenless_zone_zero_acrylic_display.png'
        ],
        desc: 'Serie Cinema: Stand exhibidor de acrílico oficial de Zenless Zone Zero. Incluye marco protector con detalles temáticos de New Eridu, soporte de sobremesa y empaque original de miHoYo. Diseñado para colocar y exhibir las placas de acrílico de la colección. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Serie Art - Figura / Stand Acrílico',
        game: 'Zenless Zone Zero',
        price: 55.00,
        gallery: [
            'img/ZZZ/Serie Art de figuras acrílicas/acrilicclaretroxy.png',
            'img/ZZZ/Serie Art de figuras acrílicas/image 16.png',
            'img/ZZZ/Serie Art de figuras acrílicas/image 1.png',
            'img/ZZZ/Serie Art de figuras acrílicas/image 2.png',
            'img/ZZZ/Serie Art de figuras acrílicas/image 3.png',
            'img/ZZZ/Serie Art de figuras acrílicas/image 4.png',
            'img/ZZZ/Serie Art de figuras acrílicas/image 5.png',
            'img/ZZZ/Serie Art de figuras acrílicas/image 6.png',
            'img/ZZZ/Serie Art de figuras acrílicas/image 7.png',
            'img/ZZZ/Serie Art de figuras acrílicas/image 8.png',
            'img/ZZZ/Serie Art de figuras acrílicas/image 9.png',
            'img/ZZZ/Serie Art de figuras acrílicas/image 10.png',
            'img/ZZZ/Serie Art de figuras acrílicas/image 11.png',
            'img/ZZZ/Serie Art de figuras acrílicas/image 12.png',
            'img/ZZZ/Serie Art de figuras acrílicas/image 13.png',
            'img/ZZZ/Serie Art de figuras acrílicas/image 14.png',
            'img/ZZZ/Serie Art de figuras acrílicas/image 15.png',
            'img/ZZZ/Serie Art de figuras acrílicas/image 17.png',
            'img/ZZZ/Serie Art de figuras acrílicas/image 18.png',
            'img/ZZZ/Serie Art de figuras acrílicas/image 19.png',
            'img/ZZZ/Serie Art de figuras acrílicas/image 20.png',
            'img/ZZZ/Serie Art de figuras acrílicas/image 21.png',
            'img/ZZZ/Serie Art de figuras acrílicas/image 22.png',
            'img/ZZZ/Serie Art de figuras acrílicas/image.png'
        ],
        desc: 'Serie Art: Figura / Stand acrílico oficial de Zenless Zone Zero. Incluye base encajable con el logo de la serie, impresión a todo color y empaque protector original de miHoYo. Disponible en variados personajes de la colección. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Serie Art - Insignia / Pin Metálico',
        game: 'Zenless Zone Zero',
        price: 24.00,
        gallery: [
            'img/ZZZ/Serie Art insignia/roxycaletpinart.png',
            'img/ZZZ/Serie Art insignia/image.png',
            'img/ZZZ/Serie Art insignia/image 2.png',
            'img/ZZZ/Serie Art insignia/image 3.png',
            'img/ZZZ/Serie Art insignia/image 4.png',
            'img/ZZZ/Serie Art insignia/image 5.png',
            'img/ZZZ/Serie Art insignia/image 6.png',
            'img/ZZZ/Serie Art insignia/image 7.png',
            'img/ZZZ/Serie Art insignia/image 8.png',
            'img/ZZZ/Serie Art insignia/image 9.png',
            'img/ZZZ/Serie Art insignia/image 10.png',
            'img/ZZZ/Serie Art insignia/image 11.png',
            'img/ZZZ/Serie Art insignia/image 12.png',
            'img/ZZZ/Serie Art insignia/image 13.png',
            'img/ZZZ/Serie Art insignia/image 14.png',
            'img/ZZZ/Serie Art insignia/image 15.png',
            'img/ZZZ/Serie Art insignia/image 16.png',
            'img/ZZZ/Serie Art insignia/image 17.png',
            'img/ZZZ/Serie Art insignia/image 18.png',
            'img/ZZZ/Serie Art insignia/image 19.png',
            'img/ZZZ/Serie Art insignia/image 1.png'
        ],
        desc: 'Serie Art: Insignia metálica coleccionable oficial de Zenless Zone Zero. Incluye acabado brillante de alta calidad y empaque protector original de miHoYo. Disponible en variados personajes de la colección. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Serie Chibi - Colgante / Llavero Acrílico',
        game: 'Zenless Zone Zero',
        price: 38.00,
        gallery: [
            'img/ZZZ/Serie chibi colgante/colgantechibiroxyclaret.png',
            'img/ZZZ/Serie chibi colgante/image 1.png',
            'img/ZZZ/Serie chibi colgante/image 2.png',
            'img/ZZZ/Serie chibi colgante/image 3.png',
            'img/ZZZ/Serie chibi colgante/image 4.png',
            'img/ZZZ/Serie chibi colgante/image 5.png',
            'img/ZZZ/Serie chibi colgante/image 6.png',
            'img/ZZZ/Serie chibi colgante/image 7.png',
            'img/ZZZ/Serie chibi colgante/image 8.png',
            'img/ZZZ/Serie chibi colgante/image 9.png',
            'img/ZZZ/Serie chibi colgante/image 10.png',
            'img/ZZZ/Serie chibi colgante/image 11.png',
            'img/ZZZ/Serie chibi colgante/image 12.png',
            'img/ZZZ/Serie chibi colgante/image 13.png',
            'img/ZZZ/Serie chibi colgante/image 14.png',
            'img/ZZZ/Serie chibi colgante/image 15.png',
            'img/ZZZ/Serie chibi colgante/image.png'
        ],
        desc: 'Serie Chibi: Colgante / Llavero de acrílico oficial de Zenless Zone Zero. Incluye argolla metálica resistente, dije complementario y empaque protector original de miHoYo. Disponible en variados personajes de la colección. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Serie Chibi - Insignia / Pin Metálico',
        game: 'Zenless Zone Zero',
        price: 20.00,
        gallery: [
            'img/ZZZ/Serie chibi insignia/chibipingclaeteroxy.png',
            'img/ZZZ/Serie chibi insignia/image 1.png',
            'img/ZZZ/Serie chibi insignia/image 2.png',
            'img/ZZZ/Serie chibi insignia/image 3.png',
            'img/ZZZ/Serie chibi insignia/image 4.png',
            'img/ZZZ/Serie chibi insignia/image 5.png',
            'img/ZZZ/Serie chibi insignia/image 6.png',
            'img/ZZZ/Serie chibi insignia/image 7.png',
            'img/ZZZ/Serie chibi insignia/image 8.png',
            'img/ZZZ/Serie chibi insignia/image 9.png',
            'img/ZZZ/Serie chibi insignia/image 10.png',
            'img/ZZZ/Serie chibi insignia/image 11.png',
            'img/ZZZ/Serie chibi insignia/image 12.png',
            'img/ZZZ/Serie chibi insignia/image 13.png',
            'img/ZZZ/Serie chibi insignia/image 14.png',
            'img/ZZZ/Serie chibi insignia/image 15.png',
            'img/ZZZ/Serie chibi insignia/image 16.png',
            'img/ZZZ/Serie chibi insignia/image 17.png',
            'img/ZZZ/Serie chibi insignia/image 18.png',
            'img/ZZZ/Serie chibi insignia/image.png'
        ],
        desc: 'Serie Chibi: Insignia metálica coleccionable oficial de Zenless Zone Zero. Incluye acabado de alta calidad y empaque protector original de miHoYo. Disponible en variados personajes de la colección. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Serie HB2U - Tarjeta / Card Cumpleaños',
        game: 'Zenless Zone Zero',
        price: 35.00,
        gallery: [
            'img/ZZZ/HB2/image 1.png',
            'img/ZZZ/HB2/image 2.png',
            'img/ZZZ/HB2/image 3.png',
            'img/ZZZ/HB2/image 4.png',
            'img/ZZZ/HB2/image 5.png',
            'img/ZZZ/HB2/image 6.png',
            'img/ZZZ/HB2/image 7.png',
            'img/ZZZ/HB2/image.png'
        ],
        desc: 'Serie HB2U: Tarjeta / Card conmemorativa de cumpleaños oficial de Zenless Zone Zero. Incluye diseño estilo polaroid con acabados especiales y empaque protector original de miHoYo. Disponible en variados personajes de la colección. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Serie Facciones - Insignia Metálica',
        game: 'Zenless Zone Zero',
        price: 52.00,
        gallery: [
            'img/ZZZ/Insignias de faccion/insgniafaccol6.png',
            'img/ZZZ/Insignias de faccion/insgniafaccvol5.png',
            'img/ZZZ/Insignias de faccion/image 1.png',
            'img/ZZZ/Insignias de faccion/image 2.png',
            'img/ZZZ/Insignias de faccion/image 3.png',
            'img/ZZZ/Insignias de faccion/image.png'
        ],
        desc: 'Serie Facciones: Insignia metálica coleccionable oficial de Zenless Zone Zero. Incluye acabados en relieve de alta calidad y empaque protector original de miHoYo. Disponible en variados modelos de facciones de la colección. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Serie Radio Time - Colección Oficial',
        game: 'Zenless Zone Zero',
        price: 24.00,
        variants: [
            { name: 'Pin / Insignia Metálica', price: 24.00 },
            { name: 'Llavero Acrílico', price: 44.00 }
        ],
        gallery: [
            'img/ZZZ/Serie Radio Time/zzz_radio_time_insiginia.png',
            'img/ZZZ/Serie Radio Time/zzz_radio_time_colgante.png'
        ],
        desc: 'Serie Radio Time: Colección oficial de Zenless Zone Zero. Incluye acabados de alta calidad y empaque protector original de miHoYo. Disponible en variados personajes de la colección. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Serie de Videos FM - Colección Oficial',
        game: 'Zenless Zone Zero',
        price: 20.00,
        variants: [
            { name: 'Insignia / Pin Metálico', price: 20.00 },
            { name: 'Juego de Boleto', price: 32.00 },
            { name: 'Stand / Figura de Acrílico', price: 48.00 },
            { name: 'Pack Completo (Insignia + Boleto + Acrílico)', price: 95.00 }
        ],
        gallery: [
            'img/ZZZ/Serie Videos FM/image 1.png',
            'img/ZZZ/Serie Videos FM/image 2.png',
            'img/ZZZ/Serie Videos FM/image 3.png',
            'img/ZZZ/Serie Videos FM/image.png'
        ],
        desc: 'Serie de Videos FM: Colección oficial de Zenless Zone Zero. Disponibles por pieza individual o en pack promocional completo. Incluye acabados de alta calidad y empaque protector original de miHoYo. Disponible en variados personajes de la colección. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Series FES Animation CM - Colección Oficial',
        game: 'Zenless Zone Zero',
        price: 20.00,
        variants: [
            { name: 'Caja Sorpresa', price: 20.00 },
            { name: 'Insignia Cuadrada', price: 22.00 },
            { name: 'Set de Boletos', price: 32.00 },
            { name: 'Tarjeta Acrílica', price: 36.00 },
            { name: 'Carpeta', price: 40.00 },
            { name: 'Llavero Acrílico', price: 45.00 },
            { name: 'Stand Acrílico (Mediano)', price: 66.00 },
            { name: 'Conjunto de Insignias', price: 78.00 },
            { name: 'Stand Acrílico (Grande)', price: 87.00 },
            { name: 'Toalla Temática', price: 100.00 }
        ],
        gallery: [
            'img/ZZZ/Serie Fes animation/image.png',
            'img/ZZZ/Serie Fes animation/image 1.png',
            'img/ZZZ/Serie Fes animation/image 2.png',
            'img/ZZZ/Serie Fes animation/image 3.png',
            'img/ZZZ/Serie Fes animation/image 4.png',
            'img/ZZZ/Serie Fes animation/image 5.png',
            'img/ZZZ/Serie Fes animation/image 6.png',
            'img/ZZZ/Serie Fes animation/image 7.png',
            'img/ZZZ/Serie Fes animation/image 8.png',
            'img/ZZZ/Serie Fes animation/image 9.png'
        ],
        desc: 'Series FES Animation CM: Colección oficial de Zenless Zone Zero. Puedes elegir el modelo o personaje de tu preferencia (no es aleatorio). Incluye acabados de alta calidad y empaque protector original de miHoYo. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Serie Metal',
        game: 'Zenless Zone Zero',
        price: 20.00,
        variants: [
            { name: 'Unidad (Aleatorio)', price: 20.00 },
            { name: 'Pack Completo (10 unidades)', price: 180.00 }
        ],
        gallery: [
            'img/ZZZ/Serie Metal/zzz_serie_metal_insignias.png',
            'img/ZZZ/Serie Metal/zzz_serie_metal_caja.png'
        ],
        desc: 'Serie Metal: Colección metálica coleccionable oficial de Zenless Zone Zero. El contenido es aleatorio al azar (blind pack). Incluye acabados metálicos de alta calidad y empaque sellado original de miHoYo. Disponible por unidad o en caja/pack de 10 unidades. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Caja Sorpresa de Mini Insignias de Avatar de Agente',
        game: 'Zenless Zone Zero',
        price: 16.00,
        variants: [
            { name: 'Unidad (Aleatorio)', price: 16.00 },
            { name: 'Pack (8 unidades)', price: 100.00 }
        ],
        gallery: [
            'img/ZZZ/Caja sorpresa miniagente/image 1.png',
            'img/ZZZ/Caja sorpresa miniagente/image 2.png',
            'img/ZZZ/Caja sorpresa miniagente/image 3.png',
            'img/ZZZ/Caja sorpresa miniagente/image 4.png',
            'img/ZZZ/Caja sorpresa miniagente/image 5.png',
            'img/ZZZ/Caja sorpresa miniagente/image.png'
        ],
        desc: 'Caja sorpresa de mini insignias de avatar de agente oficial de Zenless Zone Zero. El producto dentro de la caja es aleatorio al azar, disponible en 6 versiones distintas. Incluye acabados de alta calidad y empaque sellado original de miHoYo. Disponible por unidad o en pack de 8 unidades. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Caja Sorpresa de Figuras en Miniatura Bangbu - Serie Hundred Flavors Kingdom',
        game: 'Zenless Zone Zero',
        price: 72.00,
        variants: [
            { name: 'Unidad (Aleatorio)', price: 72.00 },
            { name: 'Pack (12 unidades)', price: 820.00 }
        ],
        gallery: [
            'img/ZZZ/Productos general/bangboo_comida_coleccion_completa.png',
            'img/ZZZ/Productos general/bangboo_comida_caja_exhibidora.png',
            'img/ZZZ/Productos general/bangboo_comida_empaque_individual.png'
        ],
        desc: 'Serie Hundred Flavors Kingdom: Caja sorpresa de figuras en miniatura de Bangbu oficial de Zenless Zone Zero. El producto dentro de la caja es aleatorio al azar. Incluye acabados de alta calidad, detalles pintados a mano y empaque sellado original de miHoYo. Disponible por unidad o en pack de 12 unidades. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Caja Sorpresa de Figuras TinyAgents',
        game: 'Zenless Zone Zero',
        price: 75.00,
        variants: [
            { name: 'Unidad (Aleatorio)', price: 75.00 },
            { name: 'Pack (12 unidades)', price: 830.00 }
        ],
        gallery: [
            'img/ZZZ/Productos general/figuras_coleccion_zenless_zone_zero.png',
            'img/ZZZ/Productos general/caja_exhibidora_tiny_agents.png',
            'img/ZZZ/Productos general/caja_individual_tiny_agents.png'
        ],
        desc: 'Caja sorpresa de figuras TinyAgents oficial de Zenless Zone Zero. El producto dentro de la caja es aleatorio al azar. Incluye acabado detallado de alta calidad y empaque sellado original de miHoYo. Disponible por unidad o en pack de 12 unidades. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Caja Sorpresa de Peluche del Reino Vegetal de Bangbu',
        game: 'Zenless Zone Zero',
        price: 85.00,
        variants: [
            { name: 'Unidad (Aleatorio)', price: 85.00 },
            { name: 'Pack (6 unidades)', price: 480.00 }
        ],
        gallery: [
            'img/ZZZ/Productos general/peluches_bangboo_jardin_coleccion_completa.png',
            'img/ZZZ/Productos general/peluches_bangboo_jardin_caja_exhibidora.png',
            'img/ZZZ/Productos general/peluches_bangboo_jardin_lata_individual.png'
        ],
        desc: 'Serie Reino Vegetal de Bangbu: Caja sorpresa de peluche oficial de Zenless Zone Zero. El producto dentro de la caja es aleatorio al azar. Incluye acabados suaves de alta calidad, detalles bordados y empaque sellado original de miHoYo. Disponible por unidad o en pack de 6 unidades. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Caja Sorpresa Mini Tarjeta Colgante - Serie Diario de Trabajos',
        game: 'Zenless Zone Zero',
        price: 30.00,
        variants: [
            { name: 'Unidad (Aleatorio)', price: 30.00 },
            { name: 'Pack (9 unidades)', price: 255.00 }
        ],
        gallery: [
            'img/ZZZ/Productos general/bangboo_oficina_coleccion_figuras.png',
            'img/ZZZ/Productos general/bangboo_oficina_caja_exhibidora.png',
            'img/ZZZ/Productos general/bangboo_oficina_llavero_individual.png'
        ],
        desc: 'Serie Diario de Trabajos: Caja sorpresa de mini tarjeta colgante oficial de Zenless Zone Zero. El producto dentro de la caja es aleatorio al azar. Incluye acabados de alta calidad, enganche para colgar y empaque sellado original de miHoYo. Disponible por unidad o en pack de 9 unidades. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Caja Sorpresa de Figuras - Serie Bomb Party',
        game: 'Zenless Zone Zero',
        price: 75.00,
        variants: [
            { name: 'Unidad (Aleatorio)', price: 75.00 },
            { name: 'Pack (12 unidades)', price: 830.00 }
        ],
        gallery: [
            'img/ZZZ/Productos general/bangboo_party_series_coleccion_completa.png',
            'img/ZZZ/Productos general/bangboo_party_series_caja_exhibidora.png',
            'img/ZZZ/Productos general/bangboo_party_series_caja_individual.png'
        ],
        desc: 'Serie Bomb Party: Caja sorpresa de figuras coleccionables oficial de Zenless Zone Zero. El producto dentro de la caja es aleatorio al azar. Incluye acabados de alta calidad, detalles esculpidos y empaque sellado original de miHoYo. Disponible por unidad o en pack de 12 unidades. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Caja Sorpresa de Bangboo Garden Kingdoms',
        game: 'Zenless Zone Zero',
        price: 95.00,
        variants: [
            { name: 'Paquete (5 unidades)', price: 95.00 },
            { name: 'Pack (12 paquetes)', price: 1080.00 }
        ],
        gallery: [
            'img/ZZZ/Productos general/bangboo_huerto_coleccion_completa.png',
            'img/ZZZ/Productos general/bangboo_huerto_caja_exhibidora_abierta.png',
            'img/ZZZ/Productos general/bangboo_huerto_caja_exhibidora_cerrada.png',
            'img/ZZZ/Productos general/bangboo_huerto_estante_exhibidor_madera.png'
        ],
        desc: 'Serie Bangboo Garden Kingdoms: Caja sorpresa coleccionable oficial de Zenless Zone Zero. El producto dentro de la caja es aleatorio al azar. Incluye acabados de alta calidad y empaque sellado original de miHoYo. Disponible por paquete de 5 unidades o en pack completo de 12 paquetes. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Caja Sorpresa de Llavero de Peluche Meowy Light',
        game: 'Zenless Zone Zero',
        price: 72.00,
        variants: [
            { name: 'Unidad (Aleatorio)', price: 72.00 },
            { name: 'Pack (9 unidades)', price: 615.00 }
        ],
        gallery: [
            'img/ZZZ/Productos general/sheepboo_coleccion_completa_peluches.png',
            'img/ZZZ/Productos general/sheepboo_caja_exhibidora.png'
        ],
        desc: 'Serie Meowy Light: Caja sorpresa de llavero de peluche oficial de Zenless Zone Zero. El producto dentro de la caja es aleatorio al azar. Incluye acabados suaves de alta calidad, enganche metálico y empaque sellado original de miHoYo. Disponible por unidad o en pack de 9 unidades. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Caja Sorpresa - Serie Llavero de Peluche',
        game: 'Zenless Zone Zero',
        price: 51.00,
        gallery: [
            'img/ZZZ/Productos general/fluffy_bangboo_series_coleccion_completa.png',
            'img/ZZZ/Productos general/fluffy_bangboo_series_caja_exhibidora.png'
        ],
        desc: 'Serie Llavero de Peluche: Caja sorpresa oficial de Zenless Zone Zero. El producto dentro de la caja es aleatorio al azar. Incluye acabados suaves de alta calidad, enganche metálico y empaque sellado original de miHoYo. Disponible en variados modelos de la colección. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Bangboo Standee Series Cool Bangboo',
        game: 'Zenless Zone Zero',
        price: 58.00,
        variants: [
            { name: 'Unidad (Aleatorio)', price: 58.00 },
            { name: 'Pack (6 unidades)', price: 330.00 }
        ],
        gallery: [
            'img/ZZZ/Productos general/bangboo_coleccion_vol1.png',
            'img/ZZZ/Productos general/bangboo_coleccion_vol2.png',
            'img/ZZZ/Productos general/bangboo_caja_exhibidora.png'
        ],
        desc: 'Serie Cool Bangboo Standee: Caja sorpresa de figura / stand de acrílico oficial de Zenless Zone Zero. El producto dentro de la caja es aleatorio al azar (cuenta con 2 versiones distintas de caja). Incluye base encajable, impresión de alta calidad y empaque sellado original de miHoYo. Disponible por unidad o en pack de 6 unidades. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Serie Pascal - Almohada Larga de Felpa',
        game: 'Zenless Zone Zero',
        price: 180.00,
        gallery: [
            'img/ZZZ/Peluches/bangboo_cojin_vaca.png',
            'img/ZZZ/Peluches/bangboo_cojin_cerdo.png',
            'img/ZZZ/Peluches/bangboo_cojin_sandia.png'
        ],
        desc: 'Serie Pascal: Almohada larga de felpa oficial de Zenless Zone Zero. Disponible en 3 versiones al mismo precio, puedes elegir la de tu preferencia (no es aleatorio). Incluye textura suave al tacto, bordados de alta calidad y empaque protector original de miHoYo. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Acrílico con Escenario Gacha y Chibi',
        game: 'Zenless Zone Zero',
        price: 32.00,
        variants: [
            { name: 'Personaje Adicional', price: 32.00 },
            { name: 'Escenario Completo con Personaje', price: 48.00 }
        ],
        gallery: [
            'img/ZZZ/Productos general/escenarioacrilic.png',
            'img/ZZZ/Productos general/personajeacrilic.png'
        ],
        desc: 'Soporte acrílico / diorama coleccionable estilo chibi con fondo de escenario urbano y altavoces oficial de Zenless Zone Zero, producido por miHoYo / HoYoverse. Fabricado en acrílico rígido transparente con impresión HD de gran calidad. Permite adquirir el escenario completo con personaje o sumar figuras de personajes adicionales para personalizar la escena. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Póster de Coleccionista de la Serie de Cintas de Vídeo Random',
        game: 'Zenless Zone Zero',
        price: 36.00,
        gallery: [
            'img/ZZZ/Serie Poster/image.png',
            'img/ZZZ/Serie Poster/image 1.png',
            'img/ZZZ/Serie Poster/image 2.png',
            'img/ZZZ/Serie Poster/image 3.png'
        ],
        desc: 'Pósteres coleccionables oficiales de la serie de cintas de vídeo de Zenless Zone Zero. Todos los modelos de esta serie tienen el mismo precio. Incluye impresión de alta calidad e ilustración oficial de miHoYo. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Serie de Temporada Vol.12 - Colección Completa',
        game: 'Zenless Zone Zero',
        price: 15.00,
        variants: [
            { name: 'Juego de Boleto', price: 15.00 },
            { name: 'Insignia / Pin Metálico', price: 20.00 },
            { name: 'Póster Conmemorativo', price: 36.00 },
        ],
        gallery: [
            'img/ZZZ/Vol12/postervol12.png',
            'img/ZZZ/Vol12/boletovol12.png',
            'img/ZZZ/Vol12/insginiavol12.png'
        ],
        desc: 'Serie de Temporada Vol.12: Colección oficial de Zenless Zone Zero. Todos los personajes de esta misma serie tienen el mismo precio por tipo de artículo. Puedes elegir el personaje de tu preferencia (no es aleatorio). Incluye empaque protector original de miHoYo. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Serie de Temporada Vol.11 - Colección Completa',
        game: 'Zenless Zone Zero',
        price: 15.00,
        variants: [
            { name: 'Juego de Boleto', price: 15.00 },
            { name: 'Insignia / Pin Metálico', price: 20.00 },
            { name: 'Póster Conmemorativo', price: 36.00 },
        ],
        gallery: [
            'img/ZZZ/Vol11/postervol11.png',
            'img/ZZZ/Vol11/boletovol11.png',
            'img/ZZZ/Vol11/insinigavol11.png'
        ],
        desc: 'Serie de Temporada Vol.11: Colección oficial de Zenless Zone Zero. Todos los personajes de esta misma serie tienen el mismo precio por tipo de artículo. Puedes elegir el personaje de tu preferencia (no es aleatorio). Incluye empaque protector original de miHoYo. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Serie de Temporada Vol.10 - Colección Completa',
        game: 'Zenless Zone Zero',
        price: 15.00,
        variants: [
            { name: 'Juego de Boleto', price: 15.00 },
            { name: 'Insignia / Pin Metálico', price: 20.00 },
            { name: 'Póster Conmemorativo', price: 36.00 },
            { name: 'Stand / Figura de Acrílico', price: 48.00 },
            { name: 'Alfombrilla para Ratón / Mousepad', price: 95.00 }
        ],
        gallery: [
            'img/ZZZ/Vol10/image.png',
            'img/ZZZ/Vol10/image 1.png',
            'img/ZZZ/Vol10/image 2.png',
            'img/ZZZ/Vol10/image 3.png',
            'img/ZZZ/Vol10/image 4.png'
        ],
        desc: 'Serie de Temporada Vol.10: Colección oficial de Zenless Zone Zero. Todos los personajes de esta misma serie tienen el mismo precio por tipo de artículo. Puedes elegir el personaje de tu preferencia (no es aleatorio). Incluye empaque protector original de miHoYo. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Serie de Temporada Vol.9 - Colección Completa',
        game: 'Zenless Zone Zero',
        price: 15.00,
        variants: [
            { name: 'Juego de Boleto', price: 15.00 },
            { name: 'Insignia / Pin Metálico', price: 20.00 },
            { name: 'Póster Conmemorativo', price: 36.00 }
        ],
        gallery: [
            'img/ZZZ/Vol9/image.png',
            'img/ZZZ/Vol9/image 1.png',
            'img/ZZZ/Vol9/image 2.png'
        ],
        desc: 'Serie de Temporada Vol.9: Colección oficial de Zenless Zone Zero. Todos los personajes de esta misma serie tienen el mismo precio por tipo de artículo. Puedes elegir el personaje de tu preferencia (no es aleatorio). Incluye empaque protector original de miHoYo. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Serie de Temporada Vol.8 - Colección Completa',
        game: 'Zenless Zone Zero',
        price: 15.00,
        variants: [
            { name: 'Juego de Boleto', price: 15.00 },
            { name: 'Insignia / Pin Metálico', price: 20.00 },
            { name: 'Póster Conmemorativo', price: 36.00 }
        ],
        gallery: [
            'img/ZZZ/Vol8/image.png',
            'img/ZZZ/Vol8/image 1.png',
            'img/ZZZ/Vol8/image 2.png'
        ],
        desc: 'Serie de Temporada Vol.8: Colección oficial de Zenless Zone Zero. Todos los personajes de esta misma serie tienen el mismo precio por tipo de artículo. Puedes elegir el personaje de tu preferencia (no es aleatorio). Incluye empaque protector original de miHoYo. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Serie de Temporada Vol.7 - Colección Completa',
        game: 'Zenless Zone Zero',
        price: 15.00,
        variants: [
            { name: 'Juego de Boleto', price: 15.00 },
            { name: 'Insignia / Pin Metálico', price: 20.00 },
            { name: 'Póster Conmemorativo', price: 36.00 }
        ],
        gallery: [
            'img/ZZZ/Vol7/image.png',
            'img/ZZZ/Vol7/image 1.png',
            'img/ZZZ/Vol7/image 2.png'
        ],
        desc: 'Serie de Temporada Vol.7: Colección oficial de Zenless Zone Zero. Todos los personajes de esta misma serie tienen el mismo precio por tipo de artículo. Puedes elegir el personaje de tu preferencia (no es aleatorio). Incluye empaque protector original de miHoYo. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Serie de Temporada Vol.6 - Colección Completa',
        game: 'Zenless Zone Zero',
        price: 15.00,
        variants: [
            { name: 'Juego de Boleto', price: 15.00 },
            { name: 'Insignia / Pin Metálico', price: 20.00 },
            { name: 'Set de Mini-Insignia', price: 28.00 },
            { name: 'Póster Conmemorativo', price: 36.00 },
            { name: 'Stand / Figura de Acrílico', price: 48.00 },
            { name: 'Alfombrilla para Ratón / Mousepad', price: 95.00 }
        ],
        gallery: [
            'img/ZZZ/Vol6/image.png',
            'img/ZZZ/Vol6/image 1.png',
            'img/ZZZ/Vol6/image 2.png',
            'img/ZZZ/Vol6/image 3.png',
            'img/ZZZ/Vol6/image 4.png'
        ],
        desc: 'Serie de Temporada Vol.6: Colección oficial de Zenless Zone Zero. Todos los personajes de esta misma serie tienen el mismo precio por tipo de artículo. Puedes elegir el personaje de tu preferencia (no es aleatorio). Incluye empaque protector original de miHoYo. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Serie de Temporada Vol.5 - Colección Completa',
        game: 'Zenless Zone Zero',
        price: 15.00,
        variants: [
            { name: 'Juego de Boleto', price: 15.00 },
            { name: 'Insignia / Pin Metálico', price: 20.00 },
            { name: 'Póster Conmemorativo', price: 36.00 },
            { name: 'Stand / Figura de Acrílico', price: 48.00 },
            { name: 'Alfombrilla para Ratón / Mousepad', price: 95.00 }
        ],
        gallery: [
            'img/ZZZ/Vol5/image.png',
            'img/ZZZ/Vol5/image 1.png',
            'img/ZZZ/Vol5/image 2.png',
            'img/ZZZ/Vol5/image 3.png'
        ],
        desc: 'Serie de Temporada Vol.5: Colección oficial de Zenless Zone Zero. Todos los personajes de esta misma serie tienen el mismo precio por tipo de artículo. Puedes elegir el personaje de tu preferencia (no es aleatorio). Incluye empaque protector original de miHoYo. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Serie de Temporada Vol.4 - Colección Completa',
        game: 'Zenless Zone Zero',
        price: 15.00,
        variants: [
            { name: 'Juego de Boleto', price: 15.00 },
            { name: 'Insignia / Pin Metálico', price: 20.00 },
            { name: 'Póster Conmemorativo', price: 36.00 },
            { name: 'Alfombrilla para Ratón / Mousepad', price: 95.00 }
        ],
        gallery: [
            'img/ZZZ/Vol4/image.png',
            'img/ZZZ/Vol4/image 1.png',
            'img/ZZZ/Vol4/image 2.png'
        ],
        desc: 'Serie de Temporada Vol.4: Colección oficial de Zenless Zone Zero. Todos los personajes de esta misma serie tienen el mismo precio por tipo de artículo. Puedes elegir el personaje de tu preferencia (no es aleatorio). Incluye empaque protector original de miHoYo. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Serie de Temporada Vol.3 - Colección Completa',
        game: 'Zenless Zone Zero',
        price: 15.00,
        variants: [
            { name: 'Juego de Boleto', price: 15.00 },
            { name: 'Insignia / Pin Metálico', price: 20.00 },
            { name: 'Póster Conmemorativo', price: 36.00 },
            { name: 'Alfombrilla para Ratón / Mousepad', price: 95.00 }
        ],
        gallery: [
            'img/ZZZ/Vol3/image.png',
            'img/ZZZ/Vol3/image 1.png',
            'img/ZZZ/Vol3/image 2.png',
            'img/ZZZ/Vol3/image 3.png'
        ],
        desc: 'Serie de Temporada Vol.3: Colección oficial de Zenless Zone Zero. Todos los personajes de esta misma serie tienen el mismo precio por tipo de artículo. Puedes elegir el personaje de tu preferencia (no es aleatorio). Incluye empaque protector original de miHoYo. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Serie de Temporada Vol.2 - Colección Completa',
        game: 'Zenless Zone Zero',
        price: 15.00,
        variants: [
            { name: 'Juego de Boleto', price: 15.00 },
            { name: 'Insignia / Pin Metálico', price: 20.00 },
            { name: 'Set de Mini-Insignia', price: 28.00 },
            { name: 'Póster Conmemorativo', price: 36.00 },
            { name: 'Alfombrilla para Ratón / Mousepad', price: 95.00 }
        ],
        gallery: [
            'img/ZZZ/Vol2/image.png',
            'img/ZZZ/Vol2/image 1.png',
            'img/ZZZ/Vol2/image 2.png',
            'img/ZZZ/Vol2/image 3.png'
        ],
        desc: 'Serie de Temporada Vol.2: Colección oficial de Zenless Zone Zero. Todos los personajes de esta misma serie tienen el mismo precio por tipo de artículo. Puedes elegir el personaje de tu preferencia (no es aleatorio). Incluye empaque protector original de miHoYo. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Serie de Temporada Vol.1 - Colección Completa',
        game: 'Zenless Zone Zero',
        price: 15.00,
        variants: [
            { name: 'Juego de Boleto', price: 15.00 },
            { name: 'Insignia / Pin Metálico', price: 20.00 },
            { name: 'Póster Conmemorativo', price: 36.00 },
            { name: 'Alfombrilla para Ratón / Mousepad', price: 95.00 }
        ],
        gallery: [
            'img/ZZZ/Vol1/image.png',
            'img/ZZZ/Vol1/image 1.png',
            'img/ZZZ/Vol1/image 2.png',
            'img/ZZZ/Vol1/image 3.png'
        ],
        desc: 'Serie de Temporada Vol.1: Colección oficial de Zenless Zone Zero. Todos los personajes de esta misma serie tienen el mismo precio por tipo de artículo. Puedes elegir el personaje de tu preferencia (no es aleatorio). Incluye empaque protector original de miHoYo. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Reproductor de Cintas de Casete Temático New Eridu',
        game: 'Zenless Zone Zero',
        price: 40.00,
        variants: [
            { name: 'Cinta de Casete Individual', price: 40.00 },
            { name: 'Reproductor Temático', price: 140.00 }
        ],
        gallery: [
            'img/ZZZ/Serie Urban Kit/img_1793548348.png',
            'img/ZZZ/Serie Urban Kit/img_1793548350.png'
        ],
        desc: 'Dispositivo coleccionable oficial inspirado en el reproductor de cintas y cintas de audio retrofuturistas de Zenless Zone Zero. Diseñado con una estética industrial y urbana representativa de New Eridu, cuenta con ranura funcional para insertar cartuchos temáticos, botones de control texturizados, visor acrílico translúcido y acabados metálicos y mate de alta fidelidad estética. Disponible por separado como cinta de casete conmemorativa individual o la unidad completa del reproductor. Producto oficial producido bajo licencia de HoYoverse. Una pieza decorativa y funcional indispensable para los fanáticos de la estética de ZZZ. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Enchufe Multifuncional de Nitruro de Galio - Serie Rapid Power',
        game: 'Zenless Zone Zero',
        price: 265.00,
        gallery: [
            'img/ZZZ/Serie Rapid Power/zzz_adaptador_pantallas_retro.png',
            'img/ZZZ/Serie Rapid Power/zzz_regleta_multipuerto_estudio.png'
        ],
        desc: 'Serie Rapid Power: Enchufe/cargador multifuncional de nitruro de galio (GaN) oficial de Zenless Zone Zero. Modelo único (no cuenta con otras versiones de entrada). Diseño temático de alta tecnología, carga rápida eficiente y empaque protector original de miHoYo. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Cargador Rápido GaN Bangbu 35W / Funda de Silicona de Bangbu',
        game: 'Zenless Zone Zero',
        price: 45.00,
        variants: [
            { name: 'Funda de Silicona de Bangbu', price: 45.00 },
            { name: 'Cargador Rápido GaN 35W', price: 112.00 }
        ],
        gallery: [
            'img/ZZZ/Serie Rapid Power/bangboo_cubos_organizadores_coleccion.png',
            'img/ZZZ/Serie Rapid Power/zzz_cargador_cubo_bangboo_naranja.png'
        ],
        desc: 'Cargador rápido GaN Bangbu de 35W o funda de silicona de Bangbu oficial de Zenless Zone Zero. El cargador y la funda se venden por separado, con opción de elegir el diseño de la funda. Incluye empaque protector original de miHoYo. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Adaptador de Carga Rápida de Tres Puertos GaN 140W - Serie Rapid Power Pro',
        game: 'Zenless Zone Zero',
        price: 315.00,
        gallery: [
            'img/ZZZ/Serie Rapid Power/zzz_cargador_cubo_gris_retro.png',
            'img/ZZZ/Serie Rapid Power/zzz_cargador_triple_puerto_140w.png'
        ],
        desc: 'Serie Rapid Power Pro: Adaptador de carga rápida de tres puertos GaN de 140W oficial de Zenless Zone Zero. Modelo único (no hay más diseños diferentes). Cuenta con alta potencia, diseño temático exclusivo y empaque protector original de miHoYo. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Batería Externa Portátil de Carga Rápida con Ensamblaje Ampliable - Serie Rapid Power Pro',
        game: 'Zenless Zone Zero',
        price: 165.00,
        variants: [
            { name: 'Módulo de Expansión / HUB USB-C de 5000 mAh', price: 165.00 },
            { name: 'Módulo de Carga / Power Bank de 10000 mAh con cable incorporado', price: 295.00 },
            { name: 'Set Completo (Módulo de Carga + Módulo de Expansión + Estuche Organizado)', price: 420.00 }
        ],
        gallery: [
            'img/ZZZ/Serie Rapid Power/zzz_powerbank_10000mah_vista_3d.png',
            'img/ZZZ/Serie Rapid Power/zzz_conector_directo_usbc_naranja.png',
            'img/ZZZ/Serie Rapid Power/zzz_powerbank_10000mah_pantalla_led.png',
            'img/ZZZ/Serie Rapid Power/zzz_powerbank_10000mah_con_estuche.png'
        ],
        desc: 'Serie Rapid Power Pro: Batería externa portátil de carga rápida con ensamblaje ampliable oficial de Zenless Zone Zero. Permite seleccionar color y categoría según la preferencia. Incluye diseño modular de alta precisión, acabados de calidad superior y empaque protector original de miHoYo. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Cable de Datos de Carga Rápida con Resorte - Serie Rapid Power',
        game: 'Zenless Zone Zero',
        price: 65.00,
        variants: [
            { name: 'Tipo-C a Tipo-C', price: 65.00 },
            { name: 'Tipo-C a Lightning', price: 65.00 }
        ],
        gallery: [
            'img/ZZZ/Serie Rapid Power/zzz_cable_coiled_usbc_a_usbc_naranja.png',
            'img/ZZZ/Serie Rapid Power/zzz_cable_coiled_usbc_a_lightning_naranja.png'
        ],
        desc: 'Serie Rapid Power: Cable de datos de carga rápida con resorte oficial de Zenless Zone Zero. Disponible en 2 versiones a elección (Tipo-C a Tipo-C o Tipo-C a Lightning). Diseño en espiral retráctil de alta durabilidad y empaque protector original de miHoYo. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Cable de Datos de Carga Rápida Extendida 240W - Serie Rapid Power Pro',
        game: 'Zenless Zone Zero',
        price: 90.00,
        variants: [
            { name: 'Colgante de Cable de Carga Rápida (18 cm)', price: 90.00 },
            { name: 'Cable de Extensión (1 m)', price: 130.00 },
            { name: 'Combo (Colgante + Extensión)', price: 180.00 }
        ],
        gallery: [
            'img/ZZZ/Serie Rapid Power/zzz_cable_llavero_portatil_duo.png',
            'img/ZZZ/Serie Rapid Power/zzz_cable_plano_carga_rapida_naranja.png'
        ],
        desc: 'Serie Rapid Power Pro: Cable de datos de carga rápida extendida de 240W oficial de Zenless Zone Zero. Permite elegir color y categoría. Soporta ultra carga rápida de hasta 240W con materiales reforzados y empaque protector original de miHoYo. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Funda para iPhone - Serie Lucky Arrival (13/14/15/16/17)',
        game: 'Zenless Zone Zero',
        price: 115.00,
        gallery: [
            'img/ZZZ/Serie Urban Kit/zzz_funda_celular_vintage_texturizada_v2.png'
        ],
        desc: 'Serie Lucky Arrival: Funda protectora para iPhone (compatible con modelos 13/14/15/16/17) oficial de Zenless Zone Zero. Se puede elegir cualquiera de los 2 diseños disponibles. Acabados de alta resistencia, textura de excelente agarre y empaque sellado original de miHoYo. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Cinta de Embalaje - Urban Kit Series',
        game: 'Zenless Zone Zero',
        price: 28.00,
        gallery: [
            'img/ZZZ/Serie Urban Kit/zzz_funda_celular_vintage_texturizada.png'
        ],
        desc: 'Urban Kit Series: Cinta de embalaje decorativa oficial de Zenless Zone Zero. Disponible en 2 versiones al mismo precio (solo cambia el diseño). Ideal para personalizar empaques, cuadernos o proyectos creativos. Producto original de miHoYo. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Bolsa de Almacenamiento - Urban Kit Series',
        game: 'Zenless Zone Zero',
        price: 135.00,
        gallery: [
            'img/ZZZ/Serie Urban Kit/zzz_cinta_adhesiva_decorativa.png'
        ],
        desc: 'Urban Kit Series: Bolsa de peluches oficial de Zenless Zone Zero. Modelo único estilo walkie-talkie / teléfono retro en felpa suave (no hay más diseños diferentes). Ideal para transportar o exhibir pequeños peluches y accesorios con estilo. Producto original de miHoYo. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Cordón Multifuncional para Teléfono - Urban Kit Series',
        game: 'Zenless Zone Zero',
        price: 50.00,
        variants: [
            { name: 'Cordón Corto', price: 50.00 },
            { name: 'Cordón Largo', price: 90.00 }
        ],
        gallery: [
            'img/ZZZ/Serie Urban Kit/zzz_correas_sujetadoras_telefono_duo.png',
            'img/ZZZ/Serie Urban Kit/bangboo_bolso_mini_telefono_retro.png'
        ],
        desc: 'Urban Kit Series: Cordón multifuncional para teléfono oficial de Zenless Zone Zero. Cuenta con 2 versiones disponibles en colores distintos. Fabricado con materiales de alta resistencia, enganche seguro y empaque protector original de miHoYo. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Linterna Lido Premium Series Skull & Gangster Bangbu',
        game: 'Zenless Zone Zero',
        price: 145.00,
        gallery: [
            'img/ZZZ/Serie Urban Kit/bangboo_lampara_noche_silicona_calavera.png'
        ],
        desc: 'Lido Premium Series: Linterna / lámpara temática de Skull & Gangster Bangbu oficial de Zenless Zone Zero. Modelo único (no existe otro color). Ofrece iluminación ambiental cálida, diseño detallado en relieve y empaque protector original de miHoYo. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Soporte para Teléfono Inalámbrico Tipo Walkie-Talkie Bangbu - Serie Table',
        game: 'Zenless Zone Zero',
        price: 250.00,
        gallery: [
            'img/ZZZ/Serie Table/bangboo_soporte_celular_walkie_talkie_detalle.png',
            'img/ZZZ/Serie Table/bangboo_soporte_celular_walkie_talkie_par.png'
        ],
        desc: 'Serie Table: Soporte para teléfono inalámbrico con diseño de walkie-talkie Bangbu oficial de Zenless Zone Zero. Disponible en 2 versiones que varían únicamente en el color al mismo precio. Incluye acabado de excelente calidad, estructura estable y empaque protector original de miHoYo. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Reloj Despertador Electrónico con Calendario - Serie Table',
        game: 'Zenless Zone Zero',
        price: 315.00,
        variants: [
            { name: 'Gris', price: 315.00 },
            { name: 'Naranja', price: 315.00 }
        ],
        gallery: [
            'img/ZZZ/Serie Table/bangboo_reloj_despertador_escritorio_duo.png'
        ],
        desc: 'Serie Table: Reloj despertador electrónico con calendario oficial de Zenless Zone Zero. Disponible en 2 colores (Gris y Naranja) al mismo precio. Cuenta con pantalla digital, funciones de alarma y calendario, acabado de alta calidad y empaque protector original de miHoYo. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Almohada de Peluche Meow - Serie Wild Light',
        game: 'Zenless Zone Zero',
        price: 110.00,
        gallery: [
            'img/ZZZ/Peluches/bangboo_cojin_peluche_fluffy_blanco.png'
        ],
        desc: 'Serie Wild Light: Almohada de peluche de Meow oficial de Zenless Zone Zero. Modelo único (no hay más diseños diferentes). Confeccionada con textura suave y acolchada de alta calidad, acabados detallados y empaque protector original de miHoYo. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Banda Sonora Original OST "HYPER COMMISSION" Vinilo',
        game: 'Zenless Zone Zero',
        price: 360.00,
        variants: [
            { name: 'Edición Estándar 2PL', price: 360.00 },
            { name: 'Edición Estándar 4PL', price: 720.00 },
            { name: 'Edición Limitada 4PL', price: 800.00 }
        ],
        gallery: [
            'img/ZZZ/Serie Table/discosvinillo.png',
            'img/ZZZ/Serie Table/discvinillo2.png'
        ],
        desc: 'Set coleccionable de la banda sonora original OST "HYPER COMMISSION" oficial de Zenless Zone Zero, producido por miHoYo / HoYoverse. Incluye discos de vinilo/CD con la música del juego, chaquetas ilustradas con arte exclusivo, caja contenedora de lujo, slipmat para tocadiscos y coleccionables conmemorativos. Producto oficial de edición especial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Peluche BiggieAgents',
        game: 'Zenless Zone Zero',
        price: 280.00,
        gallery: [
            'img/ZZZ/Peluches/zzz_peluches_chimi_y_lycaon_o_personajes.png'
        ],
        desc: 'Peluche oficial de la línea BiggieAgents de Zenless Zone Zero. Todos los personajes de esta misma categoría y serie tienen el mismo precio. Puedes elegir el personaje de tu preferencia (no es aleatorio). Confeccionado con materiales suaves de alta calidad, excelentes detalles y empaque protector original de miHoYo. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Figura Nendoroid Von Lycaon',
        game: 'Zenless Zone Zero',
        price: 360.00,
        gallery: [
            'img/ZZZ/Nendroid/LyconNen.png'
        ],
        desc: 'Figura coleccionable oficial del personaje Von Lycaon de Zenless Zone Zero. Esculpida en detalle con su atuendo de Victoria Housekeeping Co. y sosteniendo un pequeño Bangboo. Fabricada en PVC/ABS de alta calidad con acabados finos en pintura y textura. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Figura Nendoroid Miyabi',
        game: 'Zenless Zone Zero',
        price: 360.00,
        gallery: [
            'img/ZZZ/Nendroid/MiyabiNen.png'
        ],
        desc: 'Figura coleccionable oficial del personaje Hoshimi Miyabi de Zenless Zone Zero Esculpida en detalle con su atuendo característico de la Sección 6, katana desenvainada y acompañada de su espíritu llama. Fabricada en PVC/ABS de alta calidad con acabados finos en pintura. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Figura Nendoroid Lighter',
        game: 'Zenless Zone Zero',
        price: 360.00,
        gallery: [
            'img/ZZZ/Nendroid/ligthernen.png'
        ],
        desc: 'Figura coleccionable oficial del personaje Lighter de Zenless Zone Zero Esculpida minuciosamente con su atuendo característico de Sons of Calydon, incluyendo su chaqueta de cuero, parche y accesorios metálicos. Fabricada en PVC/ABS de alta calidad con acabados finos en pintura. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Figura Nendoroid Sunna',
        game: 'Zenless Zone Zero',
        price: 360.00,
        gallery: [
            'img/ZZZ/Nendroid/sunnanen.png'
        ],
        desc: 'Figura coleccionable oficial del personaje Sunna en su versión idol de Zenless Zone Zero. Esculpida en detalle con su atuendo temático de estilo mágico/idol, varita en forma de corazón y accesorios característicos. Fabricada en PVC/ABS de alta calidad con acabados vibrantes en pintura. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Figura Nendoroid Aria',
        game: 'Zenless Zone Zero',
        price: 360.00,
        gallery: [
            'img/ZZZ/Nendroid/arianen.png'
        ],
        desc: 'Figura coleccionable oficial del personaje Aria de Zenless Zone Zero. Esculpida en detalle con su atuendo de idol con tonos rosa y verde menta, peinado de coletas y pose dinámica. Fabricada en PVC/ABS de alta calidad con acabados finos en pintura. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Figura Nendoroid Wise',
        game: 'Zenless Zone Zero',
        price: 340.00,
        gallery: [
            'img/ZZZ/Nendroid/wisenen.png'
        ],
        desc: 'Figura coleccionable oficial del protagonista Wise (Phaethon) de Zenless Zone Zero. Esculpida minuciosamente con su atuendo urbano característico, chaqueta azul con detalles naranjas y zapatillas. Fabricada en PVC/ABS de alta calidad con acabados finos en pintura. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Figura Nendoroid Belle',
        game: 'Zenless Zone Zero',
        price: 340.00,
        gallery: [
            'img/ZZZ/Nendroid/bellenen.png'
        ],
        desc: 'Figura coleccionable oficial de la protagonista Belle (Phaethon) de Zenless Zone Zero. Esculpida minuciosamente con su atuendo urbano característico, chaqueta de tonos naranja y negro, guiñando un ojo en una pose dinámica y alegre. Fabricada en PVC/ABS de alta calidad con acabados finos en pintura. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Figura Nendoroid Seth Lowell',
        game: 'Zenless Zone Zero',
        price: 360.00,
        gallery: [
            'img/ZZZ/Nendroid/sethnen.png'
        ],
        desc: 'Figura coleccionable oficial del personaje Seth Lowell de Zenless Zone Zero. Esculpida en detalle con su uniforme táctico de Criminal Investigation Special Response Team (PUBSEC) y su característico escudo. Fabricada en PVC/ABS de alta calidad con acabados finos en pintura y detalles precisos en vestimenta. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Figura de Colección Rina 1/7',
        game: 'Zenless Zone Zero',
        price: 935.00,
        gallery: [
            'img/ZZZ/Escala/rina1.7escala.png'
        ],
        desc: 'Figura a escala de alta gama e increíble nivel de detalle oficial de Zenless Zone Zero, producida por miHoYo / HoYoverse en colaboración con Apex Innovation. Fabricada en PVC y ABS de máxima calidad, destaca por su dinámico vestido de maid con múltiples pliegues, cabello ondeante, acompañante Bangboo en la falda y acabado de pintura prémium sobre una base de exhibición personalizada. Producto oficial con empaque protector y caja de colección. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Figura de Colección Yanagi 1/8 LIMEPIE',
        game: 'Zenless Zone Zero',
        price: 275.00,
        gallery: [
            'img/ZZZ/Escala/yanagi1.8escallimepie.png'
        ],
        desc: 'Figura coleccionable altamente detallada oficial de Zenless Zone Zero, producida por miHoYo / HoYoverse. Fabricada en PVC y ABS de alta calidad con acabados de pintura precisos, recreando fielmente la vestimenta formal, accesorios como cartera, lentes y pase de identificación, sobre una base temática de parquet. Producto oficial con empaque protector y caja de colección. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Figura de Colección Ellen 1/7',
        game: 'Zenless Zone Zero',
        price: 850.00,
        gallery: [
            'img/ZZZ/Escala/Ellen1.7ecala.png'
        ],
        desc: 'Figura a escala de alta gama e increíble nivel de detalle oficial de Zenless Zone Zero, producida por miHoYo / HoYoverse en colaboración con Apex Innovation. Fabricada en PVC y ABS de máxima calidad, recrea con precisión el diseño característico de la maid con detalles en punta, accesorios metálicos, cadenas, traje dinámico y acabados de pintura prémium. Incluye base temática y empaque protector de colección. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Caja de Regalo Conmemorativa Astra Yao Stars of Lyra',
        game: 'Zenless Zone Zero',
        price: 145.00,
        gallery: [
            'img/ZZZ/Caja de regalo/Caja_astrayao.png'
        ],
        desc: 'Caja de regalo conmemorativa de la idol Astra Yao "Stars of Lyra" oficial de Zenless Zone Zero. Incluye un set variado de coleccionables temáticos: soporte de acrílico impreso, badge metálico esmaltado, tarjeta conmemorativa holográfica, set de postales ilustradas y pin conmemorativo. Presentado en un empaque especial de colección. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Set de Stickers Chibi "Angels of Delusion"',
        game: 'Zenless Zone Zero',
        price: 22.00,
        gallery: [
            'img/ZZZ/Angelofdelusion/stickeraod.png'
        ],
        desc: 'Set de planchas de pegatinas / stickers troquelados con arte chibi de la unidad idol "Sugar Rush / Angels of Delusion" oficial de Zenless Zone Zero, producido por miHoYo / HoYoverse. Impresos en vinilo PVC resistente al agua con acabado brillante e ilustración de alta definición. Incluye logotipos de la facción y expresiones variadas de los miembros, ideales para decorar laptops, cuadernos o dispositivos móviles. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Abanico de Mano Uchiwa "Angels of Delusion"',
        game: 'Zenless Zone Zero',
        price: 26.00,
        gallery: [
            'img/ZZZ/Angelofdelusion/avanicoaod.png'
        ],
        desc: 'Abanico de mano tradicional estilo uchiwa con ilustración en arte chibi de la unidad idol "Sugar Rush / Angels of Delusion" oficial de Zenless Zone Zero, producido por miHoYo / HoYoverse. Fabricado en polímero flexible de alta durabilidad con mango ergonómico rígido impreso en tonos rosas y diseño temático. Ideal para eventos, cosplay o uso diario en época de verano. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Llavero de Acrílico Chibi "Sugar Rush"',
        game: 'Zenless Zone Zero',
        price: 34.00,
        gallery: [
            'img/ZZZ/Angelofdelusion/llaveroacrilicaod.png'
        ],
        desc: 'Llavero colgante de acrílico con ilustración en estilo chibi de la unidad idol "Sugar Rush" oficial de Zenless Zone Zero, producido por miHoYo / HoYoverse. Fabricado en acrílico transparente rígido con bordes suavizados e impresión HD de alta fidelidad por ambas caras. Incluye cadena metálica de esferas para sujetar fácilmente en mochilas, bolsos o llaves. Selección directa de modelo (no sorpresa). Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Soporte Acrílico Chibi en Forma de Corazón "Sugar Rush"',
        game: 'Zenless Zone Zero',
        price: 48.00,
        gallery: [
            'img/ZZZ/Angelofdelusion/acrilicchibiaod.png'
        ],
        desc: 'Soporte acrílico (standee) coleccionable con ilustración estilo chibi sobre fondo en forma de corazón de la unidad idol "Sugar Rush" oficial de Zenless Zone Zero, producido por miHoYo / HoYoverse. Fabricado en acrílico transparente de alto grosor con impresión HD de gran definición y base personalizada en tonos rosa y menta. Selección directa de modelo (no sorpresa). Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Soporte Acrílico de Personaje "Angels of Delusion"',
        game: 'Zenless Zone Zero',
        price: 75.00,
        gallery: [
            'img/ZZZ/Angelofdelusion/acrilicaod.png'
        ],
        desc: 'Soporte acrílico (standee) coleccionable de personaje con arte oficial de la unidad idol "Sugar Rush" oficial de Zenless Zone Zero, producido por miHoYo / HoYoverse. Fabricado en acrílico transparente de alto grosor con impresión HD de gran resolución, incluye base temática en forma de corazón y placa con el nombre del personaje. Selección directa de modelo (no sorpresa). Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Insignia de Hojalata Chibi "Sugar Rush"',
        game: 'Zenless Zone Zero',
        price: 24.00,
        gallery: [
            'img/ZZZ/Angelofdelusion/pinaod.png'
        ],
        desc: 'Insignia / pin metálico coleccionable de hojalata con ilustración chibi oficial de la unidad idol "Sugar Rush" oficial de Zenless Zone Zero, producido por miHoYo / HoYoverse. Fabricado en hojalata de alta resistencia con acabado protector brillante e impresión HD de colores vivos. Incluye broche de seguridad en la parte posterior. Selección directa de modelo (no sorpresa). Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Colgante de Felpa "Angels of Delusion"',
        game: 'Zenless Zone Zero',
        price: 43.00,
        gallery: [
            'img/ZZZ/Angelofdelusion/colgantepelaod.png'
        ],
        desc: 'Colgante de felpa / llavero suave con el emblema de la unidad idol "Sugar Rush / Angels of Delusion" oficial de Zenless Zone Zero, producido por miHoYo / HoYoverse. Fabricado en tejido de felpa ultrasuave con bordados de alta precisión, detalles en relieve y cinta rosada con mosquetón circular. Ideal para colgar en mochilas, bolsos o llaves. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Barra Luminosa LED Concert Lightstick "Sugar Rush"',
        game: 'Zenless Zone Zero',
        price: 94.00,
        gallery: [
            'img/ZZZ/Angelofdelusion/barraluminosaaod.png'
        ],
        desc: 'Barra luminosa LED oficial para conciertos de la unidad idol "Sugar Rush" oficial de Zenless Zone Zero, producida por miHoYo / HoYoverse. Diseñada en acrílico translúcido con estampados en estilo chibi de los miembros del grupo, mango ergonómico blanco y correa rosa decorativa. Incluye modos de iluminación LED intercambiables e integrados. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Poster Conmemorativo de Arte "Sugar Rush"',
        game: 'Zenless Zone Zero',
        price: 30.00,
        gallery: [
            'img/ZZZ/Angelofdelusion/posteraod.png'
        ],
        desc: 'Lámina artística coleccionable (shikishi) con ilustración oficial de la unidad idol "Sugar Rush" en colores pastel y fondo temático oficial de Zenless Zone Zero, producida por miHoYo / HoYoverse. Confeccionada en cartón rígido de gran grosor con bordes dorados/metalizados e impresión HD de alta fidelidad. Ideal para exhibir en escritorio o estantería. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Camiseta "Angels of Delusion"',
        game: 'Zenless Zone Zero',
        price: 170.00,
        gallery: [
            'img/ZZZ/Angelofdelusion/camisetaaod.png'
        ],
        desc: 'Camiseta de corte oversize con estampado frontal de la unidad idol "Sugar Rush" e insertos de paneles laterales en contraste oficial de Zenless Zone Zero, producida por miHoYo / HoYoverse. Confeccionada en algodón de alto gramaje, suave, fresco y de excelente durabilidad. Incluye detalles estampados en mangas y dobladillo con la estética característica del juego. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Toalla "Sugar Rush"',
        game: 'Zenless Zone Zero',
        price: 100.00,
        gallery: [
            'img/ZZZ/Angelofdelusion/toallaagd.png'
        ],
        desc: 'Toalla deportiva / alfombrilla ligera multifuncional con ilustración oficial estilo chibi de la unidad idol "Sugar Rush" en tonos rosados vibrantes oficial de Zenless Zone Zero, producida por miHoYo / HoYoverse. Confeccionada en microfibra de alta absorción y secado rápido, ultra suave al tacto y resistente al lavado. Ideal para uso diario, eventos o exhibición. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Pantalón Deportivo Cargo Zenless Zone Zero',
        game: 'Zenless Zone Zero',
        price: 270.00,
        gallery: [
            'img/ZZZ/Ropa/pantalonzzz.png'
        ],
        desc: 'Pantalón deportivo de corte holgado estilo urbano / techwear con detalles oficiales de Zenless Zone Zero, producido por miHoYo / HoYoverse. Confeccionado en tela técnica de poliéster resistente y ligera, cuenta con cintura elástica ajustable, bolsillos laterales con cremallera y líneas de costura estructurales características. Ideal para uso diario y combinar con prendas de la colección. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Sudadera Zenless Zone Zero',
        game: 'Zenless Zone Zero',
        price: 300.00,
        gallery: [
            'img/ZZZ/Ropa/sudaderazzz.png'
        ],
        desc: 'Polerón / sudadera de manga larga de corte oversize estilo streetwear con detalles en contraste naranja y blanco oficial de Zenless Zone Zero, producido por miHoYo / HoYoverse. Diseñado en algodón técnico de alta densidad, cómodo y abrigador, con estampados tipográficos "ZERO IN ALL OUT" y logotipos de la franquicia en el pecho. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Casaca Zenless Zone Zero',
        game: 'Zenless Zone Zero',
        price: 430.00,
        gallery: [
            'img/ZZZ/Ropa/casacazzz.png'
        ],
        desc: 'Chaqueta cortavientos con cuello alto estilo techwear y cierre frontal completo oficial de Zenless Zone Zero, producida por miHoYo / HoYoverse. Confeccionada en fibra de poliéster de alta densidad resistente al viento y a la lluvia ligera, cuenta con logotipo bordado en el pecho, etiqueta táctica decorativa inferior y puños ajustables con elástico. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Gorra Urbana Estilo Béisbol Zenless Zone Zero',
        game: 'Zenless Zone Zero',
        price: 150.00,
        gallery: [
            'img/ZZZ/Ropa/gorrazzz.png'
        ],
        desc: 'Gorra estilo béisbol / streetwear de diseño bicolor oficial de Zenless Zone Zero, producida por miHoYo / HoYoverse. Confeccionada en algodón y poliéster de alta calidad, cuenta con bordados frontales de alta densidad, visera desgastada con detalles de costura y correa ajustable en la parte posterior. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Camiseta Manga Corta Zenless Zone Zero',
        game: 'Zenless Zone Zero',
        price: 200.00,
        gallery: [
            'img/ZZZ/Ropa/camisetazzz.png'
        ],
        desc: 'Camiseta de manga corta de corte oversize estilo streetwear oficial de Zenless Zone Zero, producida por miHoYo / HoYoverse. Confeccionada en algodón de alta densidad, cómodo y transpirable, disponible en variantes de color con estampado gráfico en la espalda e insignia minimalista en el pecho y manga. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    /* ------------------------------------------------------------------- ArkEnd2000 ------------------------------------------------------------------------------------------------ */
    /* ------------------------------------------------------------------- ArkEnd2000 ------------------------------------------------------------------------------------------------ */
    /* ------------------------------------------------------------------- ArkEnd2000 ------------------------------------------------------------------------------------------------ */
    /* ------------------------------------------------------------------- ArkEnd2000 ------------------------------------------------------------------------------------------------ */
    /* ------------------------------------------------------------------- ArkEnd2000 ------------------------------------------------------------------------------------------------ */
    /* ------------------------------------------------------------------- ArkEnd2000 ------------------------------------------------------------------------------------------------ */
    {
        name: 'Artbook Conmemorativo / Art Collection Vol.1',
        game: 'Arknights Endfield',
        price: 160.00,
        gallery: [
            'img/ArkEnd/Version 1.0/arknights_endfield_libro_arte_libro_ilustraciones_conmemorativo_vol1.png'
        ],
        desc: 'Libro de arte / artbook conmemorativo "Vol. 1" oficial de Arknights: Endfield, desarrollado en colaboración por Hypergryph y Tianwen Kadokawa. Incluye una extensa colección de ilustraciones oficiales, conceptos visuales de personajes y escenarios en papel couché de alta calidad con acabado de lujo. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Figura Nendoroid Gilberta',
        game: 'Arknights Endfield',
        price: 360.00,
        gallery: [
            'img/ArkEnd/Figuras/img_1794534036.png'
        ],
        desc: 'Figura articulada oficial estilo Nendoroid de Gilberta de Arknights Endfield, fabricada por Good Smile Arts Shanghai en colaboración oficial con Hypergryph. Esculpida en PVC y ABS pintados con acabados de alta precisión, representa fielmente a la operadora en una adorable proporción chibi con su característico peinado de dos coletas onduladas, orejas puntiagudas y su atuendo táctico en tonos negros y carmesí. Incluye placas faciales intercambiables para variar su expresión, piezas opcionales articuladas y una base acrílica transparente con brazo articulado que permite recrear diversas poses dinámicas de exhibición en Talos-II. Producto oficial con licencia de Hypergryph. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Figuras Chibi Serie ChatChat Gilberta y Laevatain',
        game: 'Arknights Endfield',
        price: 148.00,
        variants: [
            { name: 'Gilberta', price: 148.00 },
            { name: 'Laevatain', price: 148.00 },
            { name: 'Combo Completo (Gilberta + Laevatain)', price: 266.00 }
        ],
        gallery: [
            'img/ArkEnd/Figuras/img_1793567018.png'
        ],
        desc: 'Figuras coleccionables oficiales en formato chibi de la serie ChatChat de Arknights: Endfield, producidas en colaboración oficial con Hypergryph. Fabricadas en PVC y ABS de alta calidad con acabados prémium, presentan a las operadoras Gilberta y Levatián en posturas dinámicas y expresivas compartiendo un refrigerio, incluyendo accesorios a escala como mesa de centro, sándwich, bandeja y bebidas. Disponibles de manera individual por personaje o en un conveniente combo completo con ambas figuras. Producto oficial con licencia de Hypergryph. Una pieza decorativa encantadora y llena de personalidad para cualquier vitrina o escritorio. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Figuras Chibi Serie ChatChat Arcane y Liino',
        game: 'Arknights Endfield',
        price: 157.00,
        variants: [
            { name: 'Arcane', price: 157.00 },
            { name: 'Liino', price: 157.00 },
            { name: 'Combo Completo (Arcane + Liino)', price: 296.00 }
        ],
        gallery: [
            'img/ArkEnd/Figuras/arknights_endfield_chatchat_figuras_chibi_arcane_liino.jpg'
        ],
        desc: 'Encantadoras figuras chibi oficiales de la serie ChatChat producidas por Hypergryph y OrbiPom para Arknights: Endfield. Disponibles de forma individual (Arcane o Liino) o en set completo de dos figuras con adorables accesorios de merienda y mesita para armar una escena de escritorio única. Acabados detallados en PVC y ABS, ideales para coleccionistas. Producto 100% oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Figura a Escala 1/7 "Zhuang Fangyi"',
        game: 'Arknights Endfield',
        price: 1400.00,
        gallery: [
            'img/ArkEnd/Figuras/Zhuangfangyi.png'
        ],
        desc: 'Figura a escala 1/7 altamente detallada de Zhuang Fangyi oficial de Arknights Endfield, producida por HYPERGRYPH en colaboración con Myethos. Fabricada en PVC y ABS de máxima calidad, incluye base diorama dinámica con efectos de dragón translúcidos, armas y estructura temática. Incluye lámina/shikishi conmemorativa exclusiva como bonus de preventa. Producto oficial con caja de colección y empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Figura a Escala 1/7 "Chen Qianyu"',
        game: 'Arknights Endfield',
        price: 827.00,
        gallery: [
            'img/ArkEnd/Figuras/arknights_endfield_figura_escala_1_7_chen_qianyu.jpg'
        ],
        desc: 'Imponente figura coleccionable a escala 1/7 de Chen Qianyu, de Arknights: Endfield, fabricada por APEX TOYS bajo licencia oficial de Hypergryph. Destaca por su pose dinámica con espadas dobles, detallado esculpido en su atuendo táctico, cola y cabello en movimiento, además de una base temática de exhibición. Producto 100% oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Figura a Escala 1/7 "Yvonne" (Edición Diorama)',
        game: 'Arknights Endfield',
        price: 1138.00,
        gallery: [
            'img/ArkEnd/Figuras/arknights_endfield_figura_escala_1_7_yvonne_diorama.jpg'
        ],
        desc: 'Espectacular figura coleccionable a escala 1/7 de Yvonne, de Arknights: Endfield, producida por Myethos bajo licencia oficial de Hypergryph. Esta edición tipo diorama la presenta sentada en su estación de trabajo, rodeada de pantallas, teclado, brazo mecánico y acabados de altísimo detalle en textura, iluminación visual y esculpido. Una pieza central premium para cualquier colección. Producto 100% oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Figura Coleccionable Serie Gift+ Perlica Cita Soleada Ver.',
        game: 'Arknights Endfield',
        price: 300.00,
        gallery: [
            'img/ArkEnd/Figuras/perlicasunny.png'
        ],
        desc: 'Figura coleccionable oficial de la línea Gift+ conmemorativa del Hypergryph Festival para Arknights: Endfield, fabricada por Myethos bajo supervisión directa de Hypergryph. Presenta a la supervisora Perlica en su edición especial «Cita Soleada» (Sunny Day Invitation Ver.), vistiendo un conjunto veraniego y moderno compuesto por chaqueta translúcida amarilla, falda plisada blanca con cinturón táctico de Endfield Industries y accesorios detallados. Elaborada en PVC y ABS de alta calidad con acabados prémium, suave dinamismo en su cabellera ceniza y orejas felinas, y pintura de alta definición. Producto oficial con licencia de Hypergryph. Imprescindible para seguidores del universo de Talos-II y coleccionistas exigentes. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Peluche Coleccionable Chibi Banpresto Serie Endfield Vol 2',
        game: 'Arknights Endfield',
        price: 78.00,
        gallery: [
            'img/ArkEnd/Figuras/LittleGunumipart2.png'
        ],
        desc: 'Peluche de felpa coleccionable en estilo chibi oficial de Arknights Endfield, producido por HYPERGRYPH en colaboración con BANPRESTO. Confeccionado con tela suave al tacto de alta calidad, detalles bordados de precisión y relleno antialérgico esponjoso. Selección directa de modelo (no sorpresa). Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Peluche Coleccionable Chibi Banpresto Serie Endfield Vol 1',
        game: 'Arknights Endfield',
        price: 78.00,
        gallery: [
            'img/ArkEnd/Figuras/img_1793566712.png'
        ],
        desc: 'Peluche coleccionable oficial en formato chibi de Arknights: Endfield, desarrollado en colaboración oficial entre Hypergryph y Banpresto. Elaborado en tela de felpa extrasuave con relleno de algodón de alta resiliencia, finos bordados faciales y confección minuciosa de los trajes tácticos característicos de Talos-II, incluyendo personajes y operadores emblemáticos como el Administrador (Endministrator) y Perlica. Producto oficial con licencia de Hypergryph. Una pieza tierna y compacta ideal para decorar escritorios, repisas o llevar en mochilas. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Biombo Acrílico Plegable Colaboración Gran Muralla',
        game: 'Arknights Endfield',
        price: 82.00,
        gallery: [
            'img/ArkEnd/Gran Muralla/img_1793853023.png'
        ],
        desc: 'Biombo acrílico plegable conmemorativo oficial de Arknights Endfield perteneciente a la colaboración especial con la Gran Muralla (Badaling), producido oficialmente por Hypergryph. Fabricado en paneles de acrílico rígido de alta transparencia y resistencia, articulados con un diseño plegable inspirado en los biombos tradicionales de estilo oriental y elementos arquitectónicos de fortalezas históricas. Cuenta con una cuidada impresión en alta resolución con detalles translúcidos y acabados dorados que destacan las hermosas ilustraciones de operadores en vestimentas tradicionales. Su estructura autosostenible es perfecta para desplegar como pieza de exhibición panorámica en escritorios, repisas o vitrinas de colección. Producto oficial de Hypergryph. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Imán para Refrigerador Estilo Pergamino Colaboración Gran Muralla',
        game: 'Arknights Endfield',
        price: 40.00,
        gallery: [
            'img/ArkEnd/Gran Muralla/img_1793853032.png'
        ],
        desc: 'Imán decorativo coleccionable oficial de Arknights Endfield perteneciente a la serie conmemorativa de la colaboración con la Gran Muralla, producido oficialmente por Hypergryph. Diseñado con una refinada estética de pergamino colgante tradicional oriental, cuenta con terminaciones ornamentales en los extremos y una superficie con impresión de alta definición que resalta los vibrantes colores y detalles de los atuendos tradicionales de los operadores. En su reverso incorpora una lámina magnética de gran adherencia, ideal para colocar sobre refrigeradores, pizarras metálicas o superficies imantadas. Una pieza decorativa distinguida y práctica para coleccionistas y seguidores de Talos-II. Producto oficial con licencia de Hypergryph. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Acrílico Chibi Operadores Colaboración Gran Muralla',
        game: 'Arknights Endfield',
        price: 45.00,
        gallery: [
            'img/ArkEnd/Gran Muralla/img_1793853035.png'
        ],
        desc: 'Figura decorativa en acrílico coleccionable oficial de Arknights Endfield en versión chibi (estilo Q), perteneciente a la colaboración conmemorativa con la Gran Muralla (Badaling), producida oficialmente por Hypergryph. Fabricada en panel acrílico transparente de alta densidad con corte láser de precisión y bordes pulidos, reproduce con colores vivos y gran nitidez a operadores como Perlica y Zhuang Fangyi ataviados con elegantes trajes de inspiración tradicional oriental. El conjunto incluye la figura del personaje en pose carismática, una base escénica decorada con motivos arquitectónicos de fortalezas y una placa conmemorativa vertical estilizada. Una pieza encantadora e indispensable para personalizar escritorios, estantes o vitrinas. Producto oficial de Hypergryph. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Colgante de Madera Coleccionable Colaboración Gran Muralla',
        game: 'Arknights Endfield',
        price: 42.00,
        gallery: [
            'img/ArkEnd/Gran Muralla/img_1793853040.png'
        ],
        desc: 'Colgante de madera coleccionable oficial de Arknights Endfield perteneciente a la serie conmemorativa de la colaboración con la Gran Muralla (Badaling), producido oficialmente por Hypergryph. Elaborado sobre una placa de madera natural pulida de alta calidad con bordes suaves, presenta una impresión nítida a todo color en estilo chibi de los operadores ataviados con vestimentas tradicionales orientales. Cada colgante se complementa con un cordón de sujeción superior en tonos a juego, cuentas ornamentales intermedias y una elegante borla textil en la parte inferior de inspiración artesanal clásica. Un accesorio distintivo y lleno de detalles, ideal para decorar mochilas, bolsos, llaves o incorporar a paneles y vitrinas de exhibición. Producto oficial con licencia de Hypergryph. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Set de Pegatinas Emoticonos Colaboración Gran Muralla',
        game: 'Arknights Endfield',
        price: 28.00,
        gallery: [
            'img/ArkEnd/Gran Muralla/img_1793853044.png'
        ],
        desc: 'Set de pegatinas adhesivas coleccionables oficiales de Arknights Endfield perteneciente a la serie temática conmemorativa de la colaboración con la Gran Muralla, producido oficialmente por Hypergryph. Impresas sobre material vinílico adhesivo de alta densidad con laminado protector resistente al desgaste y acabado mate suave, presentan una divertida variedad de ilustraciones en estilo chibi y emoticonos expresivos de operadores en situaciones de viaje y recorrido turístico. Cada diseño cuenta con troquelado de alta precisión en formato de marcos cuadrados con esquinas redondeadas, ideales para personalizar cuadernos, diarios, fundas de teléfonos, ordenadores portátiles o termos. Un conjunto simpático, funcional y lleno de carisma para los seguidores de Talos-II. Producto oficial de Hypergryph. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Insignia Metálica con Soporte Colaboración Gran Muralla',
        game: 'Arknights Endfield',
        price: 50.00,
        gallery: [
            'img/ArkEnd/Gran Muralla/img_1793853050.png'
        ],
        desc: 'Insignia metálica coleccionable oficial de Arknights Endfield perteneciente a la serie conmemorativa de la colaboración con la Gran Muralla (Badaling), producida oficialmente por Hypergryph. Fabricada sobre una sólida base de aleación metálica con acabado esmaltado de alta definición y finos bordes en relieve dorado, presenta retratos detallados de operadores como Perlica y Zhuang Fangyi ataviados con elegantes trajes tradicionales de estilo oriental. Cada pieza incluye una elegante tarjeta de exhibición decorada con marcos arquitectónicos conmemorativos, perfecta para colocar sobre escritorios o estantes, además de contar con sujeción posterior para lucir en mochilas, bolsos o tableros de pines. Producto oficial con licencia de Hypergryph. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Mousepad de Escritorio Colaboración Gran Muralla',
        game: 'Arknights Endfield',
        price: 82.00,
        gallery: [
            'img/ArkEnd/Gran Muralla/img_1793853053.png'
        ],
        desc: 'Mousepad de escritorio extragrande coleccionable oficial de Arknights Endfield perteneciente a la serie conmemorativa de la colaboración con la Gran Muralla (Badaling), producido oficialmente por Hypergryph. Confeccionado con una superficie textil microtexturizada de alta densidad que proporciona un deslizamiento suave, rápido y preciso para cualquier tipo de sensor de ratón, complementada con una base de caucho natural antideslizante y bordes reforzados con costura perimetral antideshilache de alta durabilidad. Exhibe una hermosa y amplia ilustración panorámica en alta definición con los operadores luciendo atuendos de inspiración tradicional oriental frente al majestuoso paisaje de la Gran Muralla. Ideal para renovar y dar comodidad a escritorios de trabajo, estudio o estaciones de juego con un toque distinguido de Talos-II. Producto oficial con licencia de Hypergryph. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Manta con Capucha Colaboración Gran Muralla',
        game: 'Arknights Endfield',
        price: 168.00,
        gallery: [
            'img/ArkEnd/Gran Muralla/img_1793853057.png'
        ],
        desc: 'Manta tipo capa con capucha coleccionable oficial de Arknights Endfield perteneciente a la serie conmemorativa de la colaboración con la Gran Muralla (Badaling), producida oficialmente por Hypergryph. Confeccionada en tejido de felpa ultrasuave y cálida de alto gramaje, ofrece una textura sumamente confortable y envolvente, ideal para momentos de descanso, estudio o juego. Su diseño presenta un elegante esquema de color crema y dorado con bordes ornamentados de estilo tradicional, incorporando una amplia capucha protectora, broches de ajuste frontal y un simpático gráfico conmemorativo del Administrador en la parte posterior junto a elementos paisajísticos de la Gran Muralla. Una prenda acogedora, práctica y llena de personalidad para los seguidores de Talos-II. Producto oficial con licencia de Hypergryph. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Peluche con Bolsa Castillo Colaboración Gran Muralla',
        game: 'Arknights Endfield',
        price: 85.00,
        gallery: [
            'img/ArkEnd/Gran Muralla/img_1793853061.png'
        ],
        desc: 'Peluche coleccionable oficial de Arknights Endfield tipo dango pertenecientes a la colaboración con la Gran Muralla (Badaling), producido por Hypergryph. Confeccionado en felpa suave al tacto con bordados de alta precisión en expresiones y detalles faciales, incluye un soporte textil con diseño de torre almenada de la muralla y parches intercambiables de tela para personalizar la base. Una pieza tierna y decorativa ideal para escritorios, repisas o colecciones personales. Producto oficial de Hypergryph. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Caja de Regalo Conmemorativa Colaboración Gran Muralla',
        game: 'Arknights Endfield',
        price: 220.00,
        gallery: [
            'img/ArkEnd/Gran Muralla/img_1793853065.png'
        ],
        desc: 'Caja de regalo conmemorativa de edición especial de Arknights Endfield perteneciente a la colaboración oficial con la Gran Muralla (Badaling), producida oficialmente por Hypergryph. Este conjunto de colección de alta gama incluye una distinguida selección de artículos temáticos inspirados en la travesía histórica y el paso fronterizo: un pasaporte ceremonial encuadernado de estilo tradicional, una medalla conmemorativa de aleación metálica con relieves arquitectónicos en acabado dorado, láminas de arte panorámicas en alta resolución, un set de marcapáginas con retratos de operadores en trajes orientales clásicos y un rollo de cinta decorativa washi tape con divertidos diseños en estilo chibi. Todo resguardado en un estuche rígido de colección con motivos dorados. Una pieza imprescindible para los seguidores de Talos-II. Producto oficial con licencia de Hypergryph. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Stand de Acrilico de Personaje - Serie Personaje Acrilico Vol.5',
        game: 'Arknights Endfield',
        price: 80.00,
        gallery: [
            'img/ArkEnd/Acrilico/acrilicsiagent.png'
        ],
        desc: 'Soporte acrílico (standee) de personaje en gran formato con arte oficial en alta definición de Arknights Endfield, producido por HYPERGRYPH / Mountain Contour (OrbiPom). Fabricado en acrílico transparente de alto grosor con impresión HD de gran detalle, incluye base ensamblable temática y elementos decorativos de interfaz. Selección directa de modelo (no sorpresa). Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Set de Postales "Snapshot 5.0"',
        game: 'Arknights Endfield',
        price: 40.00,
        gallery: [
            'img/ArkEnd/Tarjetas de coleccion/vol5setpost.png'
        ],
        desc: 'Set de postales y láminas de arte conmemorativas "Onboarding Snapshot 5.0" con ilustraciones de operadores oficial de Arknights Endfield, producido por HYPERGRYPH / Mountain Contour (OrbiPom). Impresas sobre cartulina gruesa de alta calidad con acabados holográficos/metalizados y detalles de interfaz del juego. Incluye lámina principal de gran formato y set de postales individuales. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Caja Ciega colgante de Acrilico Vol 4',
        game: 'Arknights Endfield',
        price: 38.00,
        variants: [
            { name: 'Unidad Individual (Aleatorio)', price: 38.00 },
            { name: 'Set Completo (Pack de 5)', price: 170.00 }
        ],
        gallery: [
            'img/ArkEnd/Llavero acrilico/Vol4spresa.png'
        ],
        desc: 'Llavero colgante de acrílico rectángular estilo pase de acceso de operador "Whitelist Pass 4.0" oficial de Arknights Endfield, producido por HYPERGRYPH / Mountain Contour (OrbiPom). Confeccionado en acrílico de alta densidad con impresión HD vibrante, incluye argolla metálica y cinta de silicona decorativa amarilla. Disponible en formato individual o en pack de 5 unidades. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Insignia Triangular de Acrílico con Clip Operador Vol. 5',
        game: 'Arknights Endfield',
        price: 30.00,
        gallery: [
            'img/ArkEnd/Insignia/insgniasiagent.png'
        ],
        desc: 'Insignia metálica de formato triangular estilo pase de acceso de operador con clip superior oficial de Arknights Endfield, producido por HYPERGRYPH / Mountain Contour (OrbiPom). Fabricada en aleación metálica con acabado plateado brillante e impresión HD de alta definición. Incluye correa amarilla con clip metálico para enganchar en ropa, mochilas o estuches. Selección directa de modelo (no sorpresa). Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Paquete de Stickers "Pouting"',
        game: 'Arknights Endfield',
        price: 24.00,
        gallery: [
            'img/ArkEnd/Version 1.6/stickersianget.png'
        ],
        desc: 'Paquete de pegatinas / stickers coleccionables en estilo chibi "Pouting" oficial de Arknights Endfield, producido por HYPERGRYPH / Mountain Contour (OrbiPom). Impresos en papel fotográfico adhesivo de alta resistencia con acabado protector brillante/mate, impermeables y duraderos. Ideales para decorar notebooks, laptops, smartphones o agendas. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Sujetalibros de Acrílico con Fondo de Pergamino',
        game: 'Arknights Endfield',
        price: 85.00,
        gallery: [
            'img/ArkEnd/Version 1.6/acrilicpose.png'
        ],
        desc: 'Set de sujetalibros / soporte acrílico para estantería con diseño de pergamino curvo y figura independiente en alta definición oficial de Arknights Endfield, producido por HYPERGRYPH / Mountain Contour (OrbiPom). Confeccionado en acrílico rígido de alta densidad con acabados de gran transparencia e impresión HD, diseñado para organizar libros, tomos o cuadernos mientras exhibe la figura. Selección directa de modelo (no sorpresa). Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Soporte Acrílico con Fondo Escénico y Garabatos',
        game: 'Arknights Endfield',
        price: 86.00,
        gallery: [
            'img/ArkEnd/Version 1.6/acrilicbelleza.png'
        ],
        desc: 'Soporte acrílico (standee) coleccionable con fondo de pergamino escénico y múltiples piezas intercalables de personajes en estilo artístico HD y garabatos cómicos oficial de Arknights Endfield, producido por HYPERGRYPH / Mountain Contour (OrbiPom). Confeccionado en acrílico transparente de alto grosor con capas de ensamblaje en base para crear un efecto tridimensional. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Tapiz Wall Scroll de Tela',
        game: 'Arknights Endfield',
        price: 75.00,
        gallery: [
            'img/ArkEnd/Version 1.6/tapizdepared.png'
        ],
        desc: 'Tapiz decorativo de pared en formato Wall Scroll con ilustración artística oficial en alta definición de Arknights Endfield, producido por HYPERGRYPH / Mountain Contour (OrbiPom). Impreso sobre tela de poliéster de textura suave y gran durabilidad, incluye varillas de soporte superior e inferior con cordón listo para colgar. Selección directa de modelo (no sorpresa). Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Llavero de Acrílico Triple Multicapa',
        game: 'Arknights Endfield',
        price: 42.00,
        gallery: [
            'img/ArkEnd/Version 1.6/colgan3acrili.png'
        ],
        desc: 'Llavero colgante de acrílico articulado en tres secciones con mosquetón metálico e ilustración chibi HD oficial de Arknights Endfield, producido por HYPERGRYPH / Mountain Contour (OrbiPom). Fabricado en acrílico de alta claridad y gran grosor con bordes pulidos y enganches metálicos resistentes. Selección directa de modelo (no sorpresa). Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Correa / Lanyard Multiuso para Accesorios',
        game: 'Arknights Endfield',
        price: 55.00,
        gallery: [
            'img/ArkEnd/Version 1.6/collartinta.png'
        ],
        desc: 'Correa y lanyard multifuncional ajustable para teléfono celular y accesorios con charms decorativos oficial de Arknights Endfield, producido por HYPERGRYPH / Mountain Contour (OrbiPom). Fabricado en cordón trenzado de alta resistencia con mosquetones metálicos, pestañas universales para funda de smartphone y charms intercambiables en acrílico e hule con ilustraciones en HD. Selección directa de modelo (no sorpresa). Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Tapiz de Pared Colgante de Tela "All Things Inside"',
        game: 'Arknights Endfield',
        price: 100.00,
        gallery: [
            'img/ArkEnd/Version 1.6/perchadetela.png'
        ],
        desc: 'Tapiz de pared colgante y organizador de tela con múltiples bolsillos transparentes oficial de Arknights Endfield, producido por HYPERGRYPH / Mountain Contour (OrbiPom). Confeccionado en lona técnica duradera de color amarillo vibrante con soporte de varillas y cordón para colgar, diseñado para exhibir e integrar insignias, pines, cartas, postales o pequeños accesorios de colección. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Soporte Acrílico "Under the Flowers and Moon"',
        game: 'Arknights Endfield',
        price: 54.00,
        gallery: [
            'img/ArkEnd/Version 1.6/acrilicoarcaneflowere.png'
        ],
        desc: 'Soporte acrílico (standee) coleccionable con diorama multicapa y temática conmemorativa del Festival de Medio Otoño oficial de Arknights Endfield, producido por HYPERGRYPH / Mountain Contour (OrbiPom). Confeccionado en acrílico de alta transparencia y grosor superior con impresión HD que incluye base grabada y piezas ensamblables. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Silla Plegable Portátil de Camping',
        game: 'Arknights Endfield',
        price: 90.00,
        gallery: [
            'img/ArkEnd/Version 1.6/taburete.png'
        ],
        desc: 'Silla / piso plegable portátil para camping y exteriores con ilustración en alta definición oficial de Arknights Endfield, producido por HYPERGRYPH / Mountain Contour (OrbiPom). Estructura metálica ligera y ultra resistente de fácil plegado, con asiento de lona técnica acolchada de alta densidad. Compacto y fácil de transportar en mochila. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Set de Reglas Metálicas de Medición de Precisión',
        game: 'Arknights Endfield',
        price: 105.00,
        gallery: [
            'img/ArkEnd/Version 1.6/reglas.png'
        ],
        desc: 'Set de instrumentos de medición métrica de precisión fabricados en aleación de aluminio resistente con acabado en negro mate oficial de Arknights Endfield, producido por HYPERGRYPH / Mountain Contour (OrbiPom). Incluye regla recta con mango ergonómico, escuadra de 45° con transportador integrado y cartabón de 60°, todos con grabado láser resistente al desgaste e iconografía técnica del juego. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Set de Tapetes de Corte Autorreparables',
        game: 'Arknights Endfield',
        price: 90.00,
        gallery: [
            'img/ArkEnd/Version 1.6/placadecorte.png'
        ],
        desc: 'Set de tapetes de corte autorreparables para modelismo y papelería con esquemáticos industriales y cuadrícula métrica técnica oficial de Arknights Endfield, producido por HYPERGRYPH / Mountain Contour (OrbiPom). Fabricado en PVC multicapa de alta densidad que protege la mesa y prolonga la vida útil de las cuchillas. Incluye dos diseños temáticos con impresión HD y guías de medición. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Set de Mousepad Ergonomico con Reposamuñecas y Reposamuñecas para Teclado',
        game: 'Arknights Endfield',
        price: 105.00,
        gallery: [
            'img/ArkEnd/Version 1.6/setsoportemuñeca.png'
        ],
        desc: 'Set ergonómico de mousepad y reposamuñecas para teclado con diseño técnico de interfaz e iconografía "Jigranite Project" oficial de Arknights Endfield, producido por HYPERGRYPH / Mountain Contour (OrbiPom). Incluye un mousepad ergonómico con almohadilla de gel/espuma viscoelástica para soporte de muñeca y un reposamuñecas alargado para teclado. Superficie de tela de alta precisión, impresión HD y base de goma antideslizante. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Mochila / Bolso Multifuncional para Laptop',
        game: 'Arknights Endfield',
        price: 260.00,
        gallery: [
            'img/ArkEnd/Version 1.6/bolso.png'
        ],
        desc: 'Mochila y bolso multifuncional de transporte para laptop con diseño de la Academia de Ciencias de Hongshan oficial de Arknights Endfield, producido por HYPERGRYPH / Mountain Contour (OrbiPom). Confeccionado en lona técnica resistente al agua y al desgaste, con compartimento acolchado para laptop, panel transparente/malla frontal para personalización estilo ita-bag, tarjetero/pase de identificación desmontable y múltiples bolsillos organizadores. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Set Deluxe Coleccionable de Papelería y Accesorios Si',
        game: 'Arknights Endfield',
        price: 180.00,
        gallery: [
            'img/ArkEnd/Version 1.6/packsi.png'
        ],
        desc: 'Caja de colección con set completo de papelería y accesorios temáticos de Si / Qi-Ver. oficial de Arknights Endfield, producido por HYPERGRYPH / Mountain Contour (OrbiPom). Incluye soporte de acrílico (standee), borla ornamental/colgante tradicional, botellita/recipiente decorativo, tarjetas/placas coleccionables e ilustraciones en HD. Presentado en caja de lujo con diseño temático de colección. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Set Deluxe Coleccionable de Papelería y Accesorios Argent Flow',
        game: 'Arknights Endfield',
        price: 180.00,
        gallery: [
            'img/ArkEnd/Version 1.6/packagent.png'
        ],
        desc: 'Caja de colección con set completo de papelería y accesorios temáticos de Akemi / Minghe oficial de Arknights Endfield, producido por HYPERGRYPH / Mountain Contour (OrbiPom). Incluye soporte de acrílico (standee), pase de participación/acreditación, placa conmemorativa, tarjeta metálica/plástica, insignias con acabados especiales y láminas coleccionables impresas en alta definición. Presentado en caja de lujo con diseño temático de colección. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Colgante de Peluche OrbiPom Mini Si',
        game: 'Arknights Endfield',
        price: 43.00,
        gallery: [
            'img/ArkEnd/Peluche lung/si.png'
        ],
        desc: 'Colgante de peluche en formato mini de la mascota OrbiPom versión Qi / Qi-Ver. oficial de Arknights Endfield, producido por HYPERGRYPH / Mountain Contour (OrbiPom). Confeccionado en felpa suave de alta densidad con detalles bordados de alta precisión y cadena de esferas metálicas para enganchar fácilmente en mochilas, bolsos o llaves. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Peluche OrbiPom Si',
        game: 'Arknights Endfield',
        price: 68.00,
        gallery: [
            'img/ArkEnd/Peluche lung/OrbeSi.png'
        ],
        desc: 'Peluche coleccionable de la mascota OrbiPom versión Qi / Qi-Ver. oficial de Arknights Endfield, producido por HYPERGRYPH / Mountain Contour (OrbiPom). Confeccionado en felpa suave de alta densidad con bordados detallados de expresiones faciales y accesorios textiles característicos. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Colgante de Peluche OrbiPom Mini Argent Flow',
        game: 'Arknights Endfield',
        price: 43.00,
        gallery: [
            'img/ArkEnd/Peluche lung/agentflow.png'
        ],
        desc: 'Colgante de peluche en formato mini de la mascota OrbiPom versión Akemi / Minghe oficial de Arknights Endfield, producido por HYPERGRYPH / Mountain Contour (OrbiPom). Confeccionado en felpa suave de alta densidad con detalles bordados de alta precisión y cadena de esferas metálicas para enganchar fácilmente en mochilas, bolsos o llaves. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Peluche OrbiPom Argent Flow',
        game: 'Arknights Endfield',
        price: 68.00,
        gallery: [
            'img/ArkEnd/Peluche lung/orbeagent.png'
        ],
        desc: 'Peluche coleccionable de la mascota OrbiPom versión Akemi / Minghe oficial de Arknights Endfield, producido por HYPERGRYPH / Mountain Contour (OrbiPom). Confeccionado en felpa suave de alta densidad con bordados detallados de expresiones faciales y elementos decorativos característicos. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Colgante de Peluche Estilo Dibujo a Mano',
        game: 'Arknights Endfield',
        price: 50.00,
        gallery: [
            'img/ArkEnd/Version 1.6/estilodibujoamano.png'
        ],
        desc: 'Colgante de peluche coleccionable con diseño estilo garabato / dibujo a mano cómico oficial de Arknights Endfield, producido por HYPERGRYPH / Mountain Contour (OrbiPom). Confeccionado en felpa suave con detalles bordados de trazos simplificados y cadena de esferas metálicas para enganchar fácilmente en bolsos, mochilas o llaves. Selección directa de modelo (no sorpresa). Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Colgante de Peluche Plano Chibi',
        game: 'Arknights Endfield',
        price: 82.00,
        gallery: [
            'img/ArkEnd/Version 1.6/llaveropelucheflat.png'
        ],
        desc: 'Colgante de peluche en formato plano con diseño chibi coleccionable oficial de Arknights Endfield, producido por HYPERGRYPH / Mountain Contour (OrbiPom). Confeccionado en felpa suave de alta densidad con bordados de gran precisión en rostro y vestimenta, además de cordón de sujeción integrado para mochilas o bolsos. Selección directa de modelo (no sorpresa). Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Álbum Binder Coleccionador de Cartas y Postales',
        game: 'Arknights Endfield',
        price: 62.00,
        gallery: [
            'img/ArkEnd/Version 1.6/libroalmacenamiento.png'
        ],
        desc: 'Álbum organizador y coleccionador Binder de tapas rígidas con banda elástica de cierre oficial de Arknights Endfield, producido por HYPERGRYPH / Mountain Contour (OrbiPom). Diseñado para guardar y proteger cartas, postales, insignias o boletos coleccionables, con portada temática ilustrada en HD con acabado mate y hojas transparentes de alta claridad sin ácidos. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Paño de Limpieza Multiuso',
        game: 'Arknights Endfield',
        price: 50.00,
        gallery: [
            'img/ArkEnd/Version 1.6/toallapequeña.png'
        ],
        desc: 'Paño de limpieza multifuncional autoadhesivo de microfibra coleccionable oficial de Arknights Endfield, producido por HYPERGRYPH / Mountain Contour (OrbiPom). Diseñado con microfibra de alta densidad suave al tacto e ilustraciones chibi vibrantes en HD, ideal para limpiar pantallas, lentes y dispositivos móviles, reutilizable y lavable. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Colgante de Acrílico Interactivo Estilo Consola Portátil "Shaker"',
        game: 'Arknights Endfield',
        price: 54.00,
        gallery: [
            'img/ArkEnd/Version 1.6/juguetelungps.png'
        ],
        desc: 'Colgante de acrílico interactivo estilo consola portátil de la serie "Shaker" oficial de Arknights Endfield, producido por HYPERGRYPH / Mountain Contour (OrbiPom). Confeccionado en acrílico multicapa sellado que contiene mini piezas sueltas de acrílico con ilustraciones chibi de las mascotas OrbiPom que se mueven al agitarlo. Incluye mosquetón y correa de sujeción. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Insignia Triangular de Acrílico con Clip Operador Vol. 3',
        game: 'Arknights Endfield',
        price: 30.00,
        gallery: [
            'img/ArkEnd/Insignia/img_1793572994.png'
        ],
        desc: 'Insignia coleccionable oficial de Arknights Endfield perteneciente a la serie «Pase Universal», producida en colaboración oficial con Hypergryph. Diseñada con una distintiva estructura triangular invertida sobre base de aleación metálica con acabado plateado brillante y bordes pulidos. Presenta una impresión de alta nitidez que muestra el retrato de operadoras acompañado por detalles de interfaz gráfica táctica, barras de calibración y códigos identificadores de Endfield Industries. Incluye en la parte superior un práctico broche metálico de mosquetón unido a una etiqueta amarilla de acceso de operador para sujetar con firmeza en prendas, mochilas, llaveros o bolsos. Producto oficial con licencia de Hypergryph. Un complemento moderno, resistente y estilizado para coleccionistas del universo de Talos-II. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Colgante de Peluche OrbiPom Mini Last Rite, Lifeng y Zhuang',
        game: 'Arknights Endfield',
        price: 43.00,
        gallery: [
            'img/ArkEnd/Peluche lung/img_1793572743.png'
        ],
        desc: 'Colgante de peluche coleccionable oficial de Arknights Endfield perteneciente a la serie Shan Tuantuan, producido en colaboración oficial con Hypergryph. Confeccionado en felpa extrasuave de textura aterciopelada y relleno mullido indeformable, presenta un encantador formato esférico con rasgos faciales bordados con gran precisión, orejitas y cuernos en relieve, y detalles ornamentales temáticos como borlas y cintas decorativas. Incluye cadena esférica metálica superior de alta resistencia para colgar cómodamente en llaves, mochilas, estuches o bolsos. Producto oficial con licencia de Hypergryph. Un accesorio tierno, compacto y llamativo para acompañarte a diario. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Caja Ciega colgante de Acrilico Vol 3',
        game: 'Arknights Endfield',
        price: 38.00,
        variants: [
            { name: 'Unidad (Aleatorio)', price: 38.00 },
            { name: 'Set Completo (5 Unidades)', price: 170.00 }
        ],
        gallery: [
            'img/ArkEnd/Llavero acrilico/img_1793572650.png'
        ],
        desc: 'Colgante acrílico coleccionable oficial en formato blind box de Arknights Endfield, correspondiente a la serie «Certificado de Lista Blanca 2.0», producido en colaboración oficial con Hypergryph. Diseñado sobre placa acrílica rectangular con impresión de alta resolución que simula un pase de acceso de identificación táctica con gráficos de interfaz industrial, detalles técnicos de operadoras y código de barras. Incluye aro metálico de alta resistencia acompañado por una etiqueta amarilla grabada en relieve y una cinta decorativa temática. Un accesorio moderno, ligero y resistente, perfecto para portar en llaves, mochilas o estuches. Producto oficial con licencia de Hypergryph. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Peluche OrbiPom Zhuang Fangyi',
        game: 'Arknights Endfield',
        price: 68.00,
        gallery: [
            'img/ArkEnd/Peluche lung/img_1793572421.png'
        ],
        desc: 'Peluche coleccionable oficial de Arknights Endfield de la serie Shan Tuantuan en su versión temática de Zhuang Fangyi, producido en colaboración oficial con Hypergryph. Presenta un diseño redondeado y esponjoso confeccionado en felpa elástica extrasuave de primera calidad con relleno de algodón de alta resiliencia. Incorpora finos bordados en los ojos y el rostro, cornamenta roja característica en relieve, lazo ornamental tradicional al cuello y patitas afelpadas. Perfecto como cojín decorativo para la cama, asiento o para acompañar en el escritorio. Producto oficial con licencia de Hypergryph. Una adición adorable y suave para cualquier colección de Talos-II. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Set de Postales "Snapshot 3.0"',
        game: 'Arknights Endfield',
        price: 40.00,
        gallery: [
            'img/ArkEnd/Tarjetas de coleccion/img_1793572304.png'
        ],
        desc: 'Set de postales y tarjetas conmemorativas oficiales de Arknights Endfield, correspondiente a la serie «Foto de Incorporación 3.0» (Onboarding Snapshot 3.0), producido en colaboración oficial con Hypergryph. Impreso sobre cartulina rígida de alto gramaje con acabado satinado prémium y tratamiento antirreflejo, presenta ilustraciones a todo color en gran formato con diseño de ficha técnica e identificación de operadoras como Zhuang Fangyi, Tangtang, Rossi, Alesh y Akekuri, acompañadas de láminas y tarjetas de registro en miniatura. Un artículo de papelería coleccionable de alta resolución perfecto para enmarcar, exhibir en tableros de colección o conservar en álbumes. Producto oficial con licencia de Hypergryph. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Stand de Acrílico de Personaje - Serie Personaje Acrilico Vol.3',
        game: 'Arknights Endfield',
        price: 80.00,
        gallery: [
            'img/ArkEnd/Acrilico/img_1793572060.png',
            'img/ArkEnd/Acrilico/img_1793572175.png',
            'img/ArkEnd/Acrilico/img_1793572172.png',
            'img/ArkEnd/Acrilico/img_1793572171.png',
            'img/ArkEnd/Acrilico/img_1793572169.png'
        ],
        desc: 'Figura coleccionable oficial en acrílico de Arknights Endfield, producida en colaboración oficial con Hypergryph. Fabricada en acrílico transparente de alta densidad con corte láser de gran precisión e impresión a todo color de máxima nitidez, que retrata a los operadores en posturas dinámicas de combate rodeados de espectaculares efectos visuales y fondos con diagramas técnicos. Cuenta con una base rectangular ensamblable con el logotipo oficial de Endfield en llamativo color amarillo. Ideal para lucir en repisas, escritorios de trabajo o vitrinas de exhibición. Producto oficial con licencia de Hypergryph. Una pieza de colección indispensable para seguidores del título. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Paquete de Stickers "Espera un Momento"',
        game: 'Arknights Endfield',
        price: 24.00,
        gallery: [
            'img/ArkEnd/Version 1.2/img_1793570508.png'
        ],
        desc: 'Paquete de pegatinas troqueladas coleccionables oficial de Arknights Endfield, correspondiente a la serie temática de expresiones chibi «Espera un momento», producido en colaboración oficial con Hypergryph. Fabricado en papel adhesivo de vinilo de alta calidad con acabado laminado brillante, resistente al desgaste y con una adhesión firme que no deja marcas. Incluye una amplia variedad de figuras troqueladas en miniatura con gestos divertidos y cómicos, además de dos pegatinas de mayor tamaño para personalización destacada. Ideal para decorar cuadernos, fundas para móviles, ordenadores portátiles, termos o álbumes de recuerdos. Producto oficial con licencia de Hypergryph. Un complemento tierno, práctico y colorido para el día a día. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Caja de Regalo Conmemorativa Al Despertar de la Primavera Zhuang Fangyi',
        game: 'Arknights Endfield',
        price: 180.00,
        gallery: [
            'img/ArkEnd/Version 1.2/img_1793570473.png'
        ],
        desc: 'Caja de regalo temática oficial de edición especial de Arknights Endfield dedicada a la operadora Zhuang Fangyi, perteneciente a la serie conmemorativa «Al despertar de la primavera» (At the Wake of Spring), producida en colaboración oficial con Hypergryph. Presentada en un empaque de lujo de alta gama decorado con motivos tradicionales y detalles dorados, contiene un conjunto exclusivo de coleccionables: soporte acrílico de gran tamaño con fondo ilustrado, juego de láminas y tarjetas artísticas coleccionables, bloque artesanal de madera tallada para la buena fortuna, bolsa de tela tradicional bordada, disco decorativo con diseño de jade y tiras de bendición conmemorativas. Producto oficial con licencia de Hypergryph. Un set prémium imprescindible para coleccionistas devotos de Talos-II. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Adorno Decorativo Serie Tanghulu con Colgante',
        game: 'Arknights Endfield',
        price: 52.00,
        gallery: [
            'img/ArkEnd/Version 1.2/img_1793570375.png'
        ],
        desc: 'Adorno decorativo coleccionable oficial de Arknights Endfield inspirado en la tradicional brocheta de dulces Tanghulu, producido en colaboración oficial con Hypergryph. Diseñado en PVC y resina traslúcida de acabado brillante que emula el caramelo glaseado y frutas confitadas, rematado en la parte superior con cabecitas estilizadas y orejitas de personajes y mascotas del juego con distintas expresiones faciales. Incluye en el extremo inferior una cinta con cadena metálica de esferas y un dije acrílico temático colgante para sujetar como llavero o colgar en bolsos y mochilas. También funciona como figura de apoyo o marcapáginas decorativo. Producto oficial con licencia de Hypergryph. Un accesorio colorido, dulce y sumamente llamativo para cualquier colección. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Adorno Escultórico Estilo Bolardo de Piedra Versatilidad Cultural y Marcial',
        game: 'Arknights Endfield',
        price: 84.00,
        gallery: [
            'img/ArkEnd/Version 1.2/img_1793570309.png'
        ],
        desc: 'Figura ornamental coleccionable oficial de Arknights Endfield inspirada en los tradicionales bolardos tallados en piedra, correspondiente a la edición temática de versatilidad cultural y marcial, producida en colaboración oficial con Hypergryph. Moldeada en resina sólida de acabado texturizado con efecto mineral y apariencia de granito auténtico, presenta un simpático diseño esférico con rasgos expresivos, orejas esculpidas y una sólida base circular escalonada. Su peso y diseño robusto le otorgan estabilidad perfecta para utilizarse como pisapapeles o pieza decorativa central sobre escritorios, estanterías y vitrinas. Producto oficial con licencia de Hypergryph. Un artículo sobrio, divertido y único para los entusiastas del mundo de Talos-II. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Set de Figuras Acrílicas Momentos Divertidos de Wuling',
        game: 'Arknights Endfield',
        price: 72.00,
        gallery: [
            'img/ArkEnd/Version 1.2/img_1793570202.png'
        ],
        desc: 'Set de figuras acrílicas de pie coleccionables oficiales de Arknights Endfield, correspondiente a la serie temática «Momentos divertidos de Wuling», producido en colaboración oficial con Hypergryph. Fabricado en acrílico de alta densidad y transparencia cristalina con corte láser de precisión e impresión a todo color de gran nitidez. Incluye elementos escénicos interactivos y cotidianos de Talos-II, como la criatura de carga acorazada equipada con arnés y campana, y el vehículo utilitario barredor con señalamientos viales y bases ensamblables temáticas. Ideal para decorar mesas de trabajo, repisas o vitrinas de exhibición. Producto oficial con licencia de Hypergryph. Una adición original y llena de carisma para cualquier colección. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Polo Temático Movilidad Verde Wuling',
        game: 'Arknights Endfield',
        price: 154.00,
        gallery: [
            'img/ArkEnd/Version 1.2/img_1793570147.png'
        ],
        desc: 'Prenda de vestir oficial de Arknights Endfield correspondiente a la serie cultural y conmemorativa de Wuling en su edición «Movilidad Verde», producida en colaboración oficial con Hypergryph. Confeccionado en algodón prémium de alto gramaje en tono negro profundo, ofrece una textura suave, fresca y de excelente durabilidad. Cuenta con un diseño frontal estilizado tipo placa vehicular y una llamativa ilustración serigrafiada en la espalda con arte conceptual de bestia de carga y tipografía urbana de Endfield Industries. Corte holgado de estilo relajado ideal para un look urbano y casual. Producto oficial con licencia de Hypergryph. Una pieza imprescindible para seguidores del universo de Talos-II. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Polo Temático Impresión de Wuling',
        game: 'Arknights Endfield',
        price: 154.00,
        gallery: [
            'img/ArkEnd/Version 1.2/img_1793570022.png'
        ],
        desc: 'Prenda de vestir oficial de Arknights Endfield correspondiente a la colección cultural y conmemorativa «Impresión de Wuling», producida en colaboración oficial con Hypergryph. Confeccionado en algodón de alto gramaje, suave al tacto, transpirable y resistente al uso diario. Presenta un diseño minimalista en color blanco con un discreto detalle gráfico en la parte frontal y una impresionante ilustración artística de paisaje montañoso con tipografía estilizada en la parte posterior. Corte moderno y cómodo de ajuste relajado. Producto oficial con licencia de Hypergryph. Una prenda de colección indispensable para lucir estilo casual inspirado en el universo de Talos-II. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Set de Notas Adhesivas Preparación de Combate Mansión Celestial',
        game: 'Arknights Endfield',
        price: 36.00,
        gallery: [
            'img/ArkEnd/Version 1.2/img_1793569952.png'
        ],
        desc: 'Set de papelería coleccionable con notas adhesivas temáticas de Arknights Endfield, correspondiente a la serie «Preparación de combate en la Mansión Celestial», producido en colaboración oficial con Hypergryph. Incluye múltiples blocs de notas de diversos formatos y tamaños troquelados, como notas de mensaje amplias, separadores de páginas e índices adhesivos con divertidas expresiones chibi de operadoras como Zhuang Fangyi, Gilberta, Levatián y más. Elaborado en papel de alta calidad de escritura suave con adhesivo reposicionable que no deja residuos. Producto oficial con licencia de Hypergryph. Un artículo práctico, decorativo y esencial para organizar libros, apuntes o planificar tareas diarias. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Acrílico Chibi Serie Tiempo de Reunión',
        game: 'Arknights Endfield',
        price: 46.00,
        gallery: [
            'img/ArkEnd/Version 1.2/img_1793569709.png'
        ],
        desc: 'Soporte acrílico de pie coleccionable oficial de Arknights Endfield, correspondiente a la serie temática festiva «Tiempo de reunión», producido en colaboración oficial con Hypergryph. Fabricado en acrílico transparente de alta resistencia y corte láser preciso, cuenta con impresión a doble cara a todo color que ilustra al Administrador junto a sus simpáticos acompañantes en divertidas escenas cotidianas. Incluye base ensamblable con el logotipo oficial del juego y ranuras para colocar las distintas piezas de fondo y personajes. Ideal para decorar escritorios, repisas de exhibición o acompañar tu espacio de trabajo. Producto oficial con licencia de Hypergryph. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Insignia Cuadrada de Cuero PU Expresiones Chibi',
        game: 'Arknights Endfield',
        price: 34.00,
        gallery: [
            'img/ArkEnd/Version 1.2/img_1793569568.png'
        ],
        desc: 'Insignia coleccionable oficial de Arknights Endfield confeccionada sobre base metálica con recubrimiento frontal en cuero sintético PU de tacto suave acolchado, producida en colaboración oficial con Hypergryph. Presenta un diseño cuadrado de bordes redondeados con ilustraciones a todo color de expresiones cómicas y adorables en formato chibi de operadoras como Zhuang Fangyi, Gilberta y Levatián. Cuenta con broche de seguridad posterior de alta resistencia para fijar con firmeza en mochilas, bolsos, prendas o paneles de colección. Producto oficial con licencia de Hypergryph. Un accesorio llamativo, ligero y duradero para coleccionistas. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Set de Piedra Difusora de Aromas Rima Primaveral y Pera Flor',
        game: 'Arknights Endfield',
        price: 140.00,
        gallery: [
            'img/ArkEnd/Version 1.2/img_1793569471.png'
        ],
        desc: 'Set de aromaterapia y piedra difusora oficial de Arknights Endfield con la fragancia temática floral «Rima primaveral y flor de peral», producido en colaboración oficial con Hypergryph. Incluye cuenco ornamental de cerámica decorado con motivos botánicos, piedras porosas difusoras de aroma en elegantes tonos verde y blanco, frasco dosificador de aceite esencial aromático, bolsa de tela de microfibra con estampado de la operadora Zhuang Fangyi para guardado, y posavasos conmemorativos con el emblema de Endfield. Diseñado para ambientar habitaciones, estudios y escritorios con una fragancia fresca, sutil y relajante. Producto oficial con licencia de Hypergryph. Un set distinguido y exclusivo para coleccionistas. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Set de Colgante y Correa de Mano Zhuang Fangyi',
        game: 'Arknights Endfield',
        price: 82.00,
        gallery: [
            'img/ArkEnd/Version 1.2/img_1793569353.png'
        ],
        desc: 'Set de colgante decorativo y correa de mano oficial de Arknights Endfield inspirado en la operadora Zhuang Fangyi, producido en colaboración oficial con Hypergryph. Presenta un marco ovalado ornamental en tono verde jade traslúcido con filigranas orientales y grabado de alta definición, acompañado por una correa circular trenzada con cuentas decorativas superiores y una borla colgante tradicional en color carmesí. Diseñado para usarse como accesorio de muñeca, llavero o colgante decorativo en bolsos, fundas de teléfono y mochilas. Producto oficial con licencia de Hypergryph. Una pieza de colección distinguida, elegante y práctica para el día a día. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Colgante de Peluche Conejito Shanshan Endmin y Perlica',
        game: 'Arknights Endfield',
        price: 50.00,
        gallery: [
            'img/ArkEnd/Version 1.2/img_1793569275.png'
        ],
        desc: 'Colgante de peluche coleccionable oficial de la serie conejito Shanshan de Arknights Endfield, desarrollado en colaboración oficial con Hypergryph. Confeccionado en felpa extrasuave de tacto agradable y esponjoso con detalles finamente bordados en el rostro y atuendos tácticos en miniatura con accesorios característicos inspirados en el Administrador y Perlica. Incluye cadena metálica superior para sujetar fácilmente en mochilas, bolsos, llaves o cartucheras. Producto oficial con licencia de Hypergryph. Un accesorio tierno y portátil perfecto para acompañar el día a día o complementar tu colección de Talos-II. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Placa Plegable Estilo Biombo Serie Al Despertar de la Primavera',
        game: 'Arknights Endfield',
        price: 50.00,
        gallery: [
            'img/ArkEnd/Version 1.2/img_1793569115.png'
        ],
        desc: 'Placa artística conmemorativa plegable en formato de biombo apaisado de Arknights Endfield, correspondiente a la temática «Al despertar de la primavera» (At the Wake of Spring), producida en colaboración oficial con Hypergryph. Fabricada sobre lámina rígida de alta densidad con marco protector oscuro, estructura articulada y acabado brillante de alta resolución que resalta una escena panorámica de gran impacto visual protagonizada por Zhuang Fangyi, los administradores y la tecnología industrial de Talos-II. Una pieza de exhibición panorámica perfecta para lucir abierta sobre escritorios, estantes o vitrinas de colección. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Placa Conmemorativa Holográfica Zhuang Fangyi',
        game: 'Arknights Endfield',
        price: 48.00,
        gallery: [
            'img/ArkEnd/Version 1.2/img_1793569024.png'
        ],
        desc: 'Placa artística conmemorativa oficial de Arknights Endfield protagonizada por la operadora Zhuang Fangyi, producida en colaboración oficial con Hypergryph. Elaborada con lámina rígida de alta densidad y doble efecto holográfico brillante que refleja destellos irisados según el ángulo de la luz, complementada con bordes metálicos reforzados en acabado dorado. Muestra una ilustración detallada a todo color de la operadora en su atuendo característico junto al logotipo oficial del juego. Una pieza de colección distinguida para exhibir en escritorios, repisas o vitrinas. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Camiseta Industrial "Regulation Safety"',
        game: 'Arknights Endfield',
        price: 154.00,
        gallery: [
            'img/ArkEnd/Version 1.1/polosafety1.png'
        ],
        desc: 'Camiseta / polo de corte holgado estilo urbano inspirado en las normas de protección e inspección industrial con casco de seguridad oficial de Arknights Endfield, producido por HYPERGRYPH / Mountain Contour (OrbiPom). Confeccionado en algodón de alto gramaje con gráfico posterior impreso en alta definición del casco protector y texto reglamentario, más detalle icónico en el pecho. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Camiseta Turística "Clear Waters and Green Mountains"',
        game: 'Arknights Endfield',
        price: 154.00,
        gallery: [
            'img/ArkEnd/Version 1.1/poloclear1.png'
        ],
        desc: 'Camiseta / polo de corte holgado estilo urbano de color blanco inspirado en la campaña turística conmemorativa de Hongshan de Endfield Industries oficial de Arknights Endfield, producido por HYPERGRYPH / Mountain Contour (OrbiPom). Confeccionado en algodón de alto gramaje con estampado gráfico de alta durabilidad en tonos verdes y tipografía técnica en la espalda, más parche temático en el pecho. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Peluche OrbiPom Endministrador',
        game: 'Arknights Endfield',
        price: 68.00,
        gallery: [
            'img/ArkEnd/Peluche lung/Orbumendmin1.png'
        ],
        desc: 'Peluche coleccionable de la mascota OrbiPom versión Administrador oficial de Arknights Endfield, producido por HYPERGRYPH / Mountain Contour (OrbiPom). Confeccionado en felpa suave de alta densidad con bordados detallados de expresiones faciales y apliques textiles decorativos. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Peluche OrbiPom Tangtang',
        game: 'Arknights Endfield',
        price: 68.00,
        gallery: [
            'img/ArkEnd/Peluche lung/Orbumtantang.png'
        ],
        desc: 'Peluche coleccionable de la mascota OrbiPom versión Tangtang oficial de Arknights Endfield, producido por HYPERGRYPH / Mountain Contour (OrbiPom). Confeccionado en felpa suave de alta densidad con bordados detallados de expresiones faciales y elementos decorativos característicos. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Peluche OrbiPom Rossi',
        game: 'Arknights Endfield',
        price: 68.00,
        gallery: [
            'img/ArkEnd/Peluche lung/Orbumrossi.png'
        ],
        desc: 'Peluche coleccionable de la mascota OrbiPom versión Rossi oficial de Arknights Endfield, producido por HYPERGRYPH / Mountain Contour (OrbiPom). Confeccionado en felpa suave de alta densidad con bordados detallados de expresiones faciales y elementos decorativos característicos. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Peluche OrbiPom Laevatain',
        game: 'Arknights Endfield',
        price: 68.00,
        gallery: [
            'img/ArkEnd/Peluche lung/Orblevatain.png'
        ],
        desc: 'Peluche coleccionable de la mascota OrbiPom versión Laevatain oficial de Arknights Endfield, producido por HYPERGRYPH / Mountain Contour (OrbiPom). Confeccionado en felpa suave de alta densidad con bordados detallados de expresiones faciales y elementos decorativos característicos. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Colgante de Peluche TangTang, Rossi y Lavetain',
        game: 'Arknights Endfield',
        price: 43.00,
        gallery: [
            'img/ArkEnd/Peluche lung/rossitanleva.png'
        ],
        desc: 'Colgante de peluche en formato mini de la mascota OrbiPom oficial de Arknights Endfield, producido por HYPERGRYPH / Mountain Contour (OrbiPom). Confeccionado en felpa suave de alta densidad con detalles bordados de alta precisión y cadena de esferas metálicas para enganchar fácilmente en mochilas, bolsos o llaves. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Colgante de Peluche Perlica y Chen',
        game: 'Arknights Endfield',
        price: 43.00,
        gallery: [
            'img/ArkEnd/Peluche lung/Perlicahcen.png'
        ],
        desc: 'Colgante de peluche en formato mini de la mascota OrbiPom Serie oficial de Arknights Endfield, producido por HYPERGRYPH / Mountain Contour (OrbiPom). Confeccionado en felpa suave de alta densidad con detalles bordados de alta precisión y cadena de esferas metálicas para enganchar fácilmente en mochilas, bolsos o llaves. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Colgante de Acrílico Pase de Endministrador 2ª Edición',
        game: 'Arknights Endfield',
        price: 40.00,
        gallery: [
            'img/ArkEnd/Llavero acrilico/endmin2edi.png'
        ],
        desc: 'Colgante de acrílico coleccionable con diseño de pase de acceso de Administrador Vol. 2 oficial de Arknights Endfield, producido por HYPERGRYPH / Mountain Contour (OrbiPom). Confeccionado en acrílico transparente de alta densidad con impresión HD de gran definición, herrajes de sujeción con argolla metálica y cinta temática. Selección directa de modelo (no sorpresa). Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Colgante de Acrílico Pase de Administrador Edición Beta',
        game: 'Arknights Endfield',
        price: 40.00,
        gallery: [
            'img/ArkEnd/Version 1.1/Betacognadacrilic.png'
        ],
        desc: 'Colgante de acrílico coleccionable con diseño de pase de acceso de Administrador Edición Beta oficial de Arknights Endfield, producido por HYPERGRYPH / Mountain Contour (OrbiPom). Confeccionado en acrílico transparente de alta densidad con impresión HD de gran definición, herrajes de sujeción con argolla metálica y cinta temática. Selección directa de modelo (no sorpresa). Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Colgante de Cuero Sintético Enddministrador',
        game: 'Arknights Endfield',
        price: 45.00,
        gallery: [
            'img/ArkEnd/Version 1.1/llaverocuero.png'
        ],
        desc: 'Colgante acolchado coleccionable fabricado en cuero sintético con acabado metálico plateado y detalles bordados, con el diseño del Administrador oficial de Arknights Endfield, producido por HYPERGRYPH / Mountain Contour (OrbiPom). Incluye correa de mano, herrajes metálicos reforzados y etiqueta de marca para enganchar fácilmente en bolsos o mochilas. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Taza Cerámica Chibi Operadoras',
        game: 'Arknights Endfield',
        price: 100.00,
        gallery: [
            'img/ArkEnd/Version 1.1/img_1793657380.png'
        ],
        desc: 'Taza de cerámica coleccionable oficial de Arknights Endfield, producida en colaboración oficial con Hypergryph. Fabricada en cerámica horneada a alta temperatura de excelente grosor y durabilidad, cuenta con un acabado esmaltado liso y brillante fácil de limpiar. Presenta un diseño de cuerpo cilíndrico en tono blanco con contrastes de color en el asa y la base, acompañado de adorables ilustraciones en estilo chibi de operadoras junto a su tipografía de combate y detalles gráficos de interfaz táctica. Apta para disfrutar bebidas calientes o frías en casa y en la oficina, o para lucir como elemento decorativo en cualquier estantería. Producto oficial con licencia de Hypergryph. Un artículo práctico y lleno de encanto para coleccionistas de Talos-II. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Set de Imanes de Refrigerador Chibi Rompecabezas',
        game: 'Arknights Endfield',
        price: 45.00,
        gallery: [
            'img/ArkEnd/Version 1.1/imanesrositang.png'
        ],
        desc: 'Set de imanes coleccionables para refrigerador o superficies metálicas con ilustraciones chibi y diseño estilo piezas de rompecabezas acoplables oficial de Arknights Endfield, producido por HYPERGRYPH / Mountain Contour (OrbiPom). Fabricados con reverso magnético de gran adherencia, capa frontal plastificada con impresión HD de alta resolución y bordes encajables. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Insignia Metálica con Tapa Plegable y Cinta',
        game: 'Arknights Endfield',
        price: 58.00,
        gallery: [
            'img/ArkEnd/Version 1.1/insnigiatematica.png'
        ],
        desc: 'Insignia metálica coleccionable con mecanismo de tapa abatible estilo medallón y cinta textil con colgantes temáticos oficial de Arknights Endfield, producida por HYPERGRYPH / Mountain Contour (OrbiPom). Confeccionada en aleación metálica de alta calidad con acabados esmaltados, grabado en relieve e ilustración HD interior que se revela al abrir la tapa. Incluye enganche trasero para exhibición. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Portatarjetas Chibi Serie BETA HEY',
        game: 'Arknights Endfield',
        price: 46.00,
        gallery: [
            'img/ArkEnd/Version 1.1/img_1793657364.png'
        ],
        desc: 'Funda protectora y portatarjetas coleccionable oficial de Arknights Endfield, correspondiente a la línea temática «Serie BETA HEY», producida en colaboración oficial con Hypergryph. Fabricada en material rígido de alta resistencia con acabado suave al tacto y ventana frontal transparente de protección, decorada con un encantador relieve frontal de personajes en estilo chibi asomándose con simpatía. Su reverso y cuerpo presentan el diseño gráfico característico de credencial técnica de Talos-II en tonos blanco y amarillo corporativo. Incorpora una práctica correa elástica de mano con broche metálico para llevar cómodamente pases de transporte, credenciales de trabajo o tarjetas de identificación escolar. Producto oficial con licencia de Hypergryph. Un accesorio utilitario, tierno y funcional para el día a día. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Colgante de Acrílico Chibi "HEY" Serie Beta',
        game: 'Arknights Endfield',
        price: 34.00,
        gallery: [
            'img/ArkEnd/Version 1.1/ColganeteHEy.png'
        ],
        desc: 'Colgante de acrílico coleccionable con marco y figura chibi de la colección "HEY" perteneciente a la Serie Beta oficial de Arknights Endfield, producido por HYPERGRYPH / Mountain Contour (OrbiPom). Confeccionado en acrílico transparente de alta densidad con diseño multicapa en relieve, gráficos HD de gran nitidez y mosquetón plástico resistente para sujetar en mochilas o bolsos. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Placa Acrílico Ilustrado "Gunfire Jianghu"',
        game: 'Arknights Endfield',
        price: 72.00,
        gallery: [
            'img/ArkEnd/Version 1.1/acrilicosoporte.png'
        ],
        desc: 'Placa / panel de acrílico panorámico coleccionable con ilustración conceptual "Gunfire Jianghu" oficial de Arknights Endfield, producido por HYPERGRYPH / Mountain Contour (OrbiPom). Confeccionado en acrílico grueso transparente de alta densidad con impresión HD de alta definición y soportes metálicos en las esquinas para exhibición en escritorio. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Paquete de Pegatinas Chibi "Not Bad"',
        game: 'Arknights Endfield',
        price: 24.00,
        gallery: [
            'img/ArkEnd/Version 1.1/packnotbad.png'
        ],
        desc: 'Paquete de pegatinas decorativas variadas con ilustraciones chibi estilo expresiones de la colección "Not Bad" oficial de Arknights Endfield, producido por HYPERGRYPH / Mountain Contour (OrbiPom). Fabricadas en vinilo resistente con acabado de alta calidad y troquelado individual por figura. Ideal para personalizar notebooks, agendas, laptops y accesorios. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Paquete de Pegatinas Chibi Vida Cotidiana Serie Beta',
        game: 'Arknights Endfield',
        price: 24.00,
        gallery: [
            'img/ArkEnd/Version 1.1/packsticjer.png'
        ],
        desc: 'Paquete de pegatinas decorativas variadas con ilustraciones chibi estilo expresiones de vida cotidiana pertenecientes a la Serie Beta oficial de Arknights Endfield, producido por HYPERGRYPH / Mountain Contour (OrbiPom). Fabricadas en vinilo resistente con acabado de alta calidad y troquelado individual por figura. Ideal para personalizar notebooks, agendas, laptops y accesorios. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Set de Pegatinas Holográficas Chibi Serie Beta',
        game: 'Arknights Endfield',
        price: 30.00,
        gallery: [
            'img/ArkEnd/Version 1.1/peganitansaset.png'
        ],
        desc: 'Set de pegatinas decorativas coleccionables con acabados holográficos/láser y arte chibi perteneciente a la Serie Beta oficial de Arknights Endfield, producido por HYPERGRYPH / Mountain Contour (OrbiPom). Fabricado en vinilo de alta calidad resistente al agua y a los arañazos, con efecto brillante iridiscente y corte preciso troquelado. Ideal para personalizar cuadernos, laptops, fundas de teléfonos o carpetas. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Acrilico Escenario Multicapa Serie Beta',
        game: 'Arknights Endfield',
        price: 98.00,
        gallery: [
            'img/ArkEnd/Version 1.1/acrilicobeta.png'
        ],
        desc: 'Acrilico y diorama multifuncional de acrílico con fondo panorámico y múltiples capas en relieve perteneciente a la Serie Beta oficial de Arknights Endfield, producido por HYPERGRYPH / Mountain Contour (OrbiPom). Fabricado en acrílico transparente de alta densidad con impresión HD de gran definición, efectos visuales de profundidad en 3D y base ensamblable para exhibición en escritorio. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Insignia Metálica Serie Beta',
        game: 'Arknights Endfield',
        price: 42.00,
        gallery: [
            'img/ArkEnd/Version 1.1/insgniapersona.png'
        ],
        desc: 'Insignia metálica coleccionable con acabado esmaltado y silueta troquelada de la Serie Beta oficial de Arknights Endfield, producida por HYPERGRYPH / Mountain Contour (OrbiPom). Fabricada en aleación metálica de alta densidad con grabados en relieve, colores esmaltados de gran durabilidad y broche de seguridad en la parte posterior. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Insignia Metálica Rectangular Serie Beta',
        game: 'Arknights Endfield',
        price: 28.00,
        gallery: [
            'img/ArkEnd/Version 1.1/insigniarectangu.png'
        ],
        desc: 'Insignia metálica coleccionable de formato rectangular con bordes redondeados perteneciente a la Serie Beta oficial de Arknights Endfield, producida por HYPERGRYPH / Mountain Contour (OrbiPom). Fabricada en hojalata de alta resistencia con impresión HD de alta resolución, acabados brillantes y enganche trasero de alfiler para colocación en prendas, mochilas o paneles de exhibición. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Placa de Acrílico "Encargo Cero"',
        game: 'Arknights Endfield',
        price: 70.00,
        gallery: [
            'img/ArkEnd/Version 1.0/arknights_endfield_acrilico_solicitud_cero.png'
        ],
        desc: 'Placa / Adorno de acrílico conmemorativo "Encargo Cero" oficial de Arknights: Endfield. Ilustración panorámica de alta definición con impresión en acrílico prémium y soportes transparentes incluidos. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Set de Stand de Acrílico "Máquina de Gachapon de Yvonne"',
        game: 'Arknights Endfield',
        price: 85.00,
        gallery: [
            'img/ArkEnd/Version 1.0/arknights_endfield_acrilico_gachapon_eivor.png'
        ],
        desc: 'Set de acrílico interactivo "Máquina de Gachapon de Yvonne" oficial de Arknights: Endfield. Incluye estructura de máquina gacha, mini stand de personaje chibi y accesorios de cápsulas intercambiables en acrílico prémium. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Paquete de Stickers "¿Qué pasa?"',
        game: 'Arknights Endfield',
        price: 24.00,
        gallery: [
            'img/ArkEnd/Version 1.0/arknights_endfield_pack_stickers_como_esta.png'
        ],
        desc: 'Paquete de stickers conmemorativos "¿Qué pasa?" oficial de Arknights: Endfield. Incluye variedad de diseños chibi impresos en alta calidad con acabado resistente. Ideal para personalizar cuadernos, dispositivos y accesorios. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Insignia / Pin Metálico "Hora de Descanso"',
        game: 'Arknights Endfield',
        price: 45.00,
        gallery: [
            'img/ArkEnd/Version 1.0/arknights_endfield_pins_metalicos_momento_descanso.png'
        ],
        desc: 'Insignia / pin metálico conmemorativo "Hora de Descanso" oficial de Arknights: Endfield. Presenta diseños estilo chibi de los personajes en situaciones de descanso con acabados metálicos de alta calidad e impresión detallada. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Set de Stand de Acrílico "Tiempo de Juego"',
        game: 'Arknights Endfield',
        price: 60.00,
        gallery: [
            'img/ArkEnd/Version 1.0/arknights_endfield_soporte_acrilico_celular_momento_juego.png'
        ],
        desc: 'Set de Stand de Acrílico "Tiempo de Juego" oficial de Arknights: Endfield. Presenta diseño estilo chibi con los personajes, base de apoyo resistente e impresión de alta definición en acrílico prémium. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Set de Postales "Snapshot 2.0"',
        game: 'Arknights Endfield',
        price: 40.00,
        gallery: [
            'img/ArkEnd/Tarjetas de coleccion/arknights_endfield_set_postales_ingreso_2.0.png'
        ],
        desc: 'Set de postales conmemorativas "Foto de Ingreso 2.0" oficial de Arknights: Endfield. Incluye una colección de postales e imágenes de perfil con ilustraciones en alta resolución de los operadores en cartulina de alta calidad. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Llavero Colgante Acrílico "Hora de Descanso"',
        game: 'Arknights Endfield',
        price: 40.00,
        gallery: [
            'img/ArkEnd/Version 1.0/arknights_endfield_llaveros_colgantes_momento_descanso.png'
        ],
        desc: 'Llavero colgante de acrílico interactivo "Hora de Descanso" oficial de Arknights: Endfield. Diseño en capas con mosquetón resistente e impresiones chibi de alta definición en acrílico prémium. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Insignia Triangular de Acrílico con Clip Operador Vol. 1',
        game: 'Arknights Endfield',
        price: 30.00,
        gallery: [
            'img/ArkEnd/Insignia/vol1insgnia.png',
            'img/ArkEnd/Insignia/insginialastri.png',
            'img/ArkEnd/Insignia/insignaiember.png',
            'img/ArkEnd/Insignia/insigniaangeli.png',
            'img/ArkEnd/Insignia/insignialevatia.png'
        ],
        desc: 'Insignia de acrílico coleccionable en formato triangular con clip temático de pase de acceso oficial de Arknights Endfield, producida por HYPERGRYPH / Mountain Contour (OrbiPom). Confeccionada en acrílico transparente de alta densidad con fondo impreso en acabado metálico plateado, gráficos HD de gran resolución y clip metálico superior para sujetar en prendas, pases o carpetas. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Insignia Triangular de Acrílico con Clip Operador Vol. 2',
        game: 'Arknights Endfield',
        price: 30.00,
        gallery: [
            'img/ArkEnd/Insignia/vol2insignia.png',
            'img/ArkEnd/Insignia/inisiniayvonne.png',
            'img/ArkEnd/Insignia/insigniaardelia.png',
            'img/ArkEnd/Insignia/insignialifeng.png',
            'img/ArkEnd/Insignia/insigniapogra.png'
        ],
        desc: 'Insignia de acrílico coleccionable en formato triangular con clip temático de pase de acceso oficial de Arknights Endfield, producida por HYPERGRYPH / Mountain Contour (OrbiPom). Confeccionada en acrílico transparente de alta densidad con fondo impreso en acabado metálico plateado, gráficos HD de gran resolución y clip metálico superior para sujetar en prendas, pases o carpetas. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Stand de Acrílico de Personaje - Serie Personaje Acrilico Vol.1',
        game: 'Arknights Endfield',
        price: 80.00,
        gallery: [
            'img/ArkEnd/Acrilico/arknights_endfield_standees_acrilico_coleccion_completa.png',
            'img/ArkEnd/Acrilico/arknights_endfield_standee_acrilico_laevatain.png',
            'img/ArkEnd/Acrilico/arknights_endfield_standee_acrilico_yvonne.png',
            'img/ArkEnd/Acrilico/arknights_endfield_standee_acrilico_gilberta.png',
            'img/ArkEnd/Acrilico/arknights_endfield_standee_acrilico_ardelia.png',
            'img/ArkEnd/Acrilico/arknights_endfield_standee_acrilico_last_rite.png',
            'img/ArkEnd/Acrilico/arknights_endfield_standee_acrilico_pogranichnik.png'
        ],
        desc: 'Stand de acrílico de personaje oficial de Arknights: Endfield. Modelos disponibles: Laevatain, Yvonne, Gilberta, Ardelia, Last Rite y Pogranichnik. Impresión en alta resolución sobre acrílico prémium con base personalizada del juego. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Stand de Acrílico de Personaje - Serie Personaje Acrilico Vol.2',
        game: 'Arknights Endfield',
        price: 80.00,
        gallery: [
            'img/ArkEnd/Acrilico/arknights_endfield_standees_acrilico_grupo_3.png',
            'img/ArkEnd/Acrilico/arknights_endfield_standee_acrilico_tangtang.png',
            'img/ArkEnd/Acrilico/arknights_endfield_standee_acrilico_rossi.png',
            'img/ArkEnd/Acrilico/arknights_endfield_standee_acrilico_perlica.png'
        ],
        desc: 'Stand de acrílico de personaje oficial de Arknights: Endfield. Modelos disponibles: Tangtang, Rossi y Perlica. Impresión en alta resolución sobre acrílico prémium con base personalizada del juego. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Stand de Acrílico de Personaje - Endministrator',
        game: 'Arknights Endfield',
        price: 80.00,
        gallery: [
            'img/ArkEnd/Acrilico/arknights_endfield_standees_acrilico_endadministradores_par.png',
            'img/ArkEnd/Acrilico/arknights_endfield_standee_acrilico_endadministrador_masculino.png',
            'img/ArkEnd/Acrilico/arknights_endfield_standee_acrilico_endadministradora_femenina.png'
        ],
        desc: 'Stand de acrílico de personaje oficial de Arknights: Endfield. Modelos disponibles: Endministrador Masculino y Femenina. Impresión en alta resolución sobre acrílico prémium con base personalizada y fondo temático del juego. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Caja Ciega Colgante de Acrílico Vol 1',
        game: 'Arknights Endfield',
        price: 38.00,
        variants: [
            { name: 'Caja Ciega (1 Unidad al Azar)', price: 38.00 },
            { name: 'Set Completo (Pack de 5 Unidades)', price: 170.00 }
        ],
        gallery: [
            'img/ArkEnd/Llavero acrilico/srpresavol1.png'
        ],
        desc: 'Colgante de acrílico coleccionable con diseño de tarjeta de pase con cinta temática oficial de Arknights Endfield, producido por HYPERGRYPH / Mountain Contour (OrbiPom). Confeccionado en acrílico transparente de alta densidad con impresión HD de gran definición y argolla metálica con cinta accesoria. Disponible en unidad individual al azar (caja ciega) o en set completo de 5 unidades. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Colgante de Acrílico Pase de Enddministrador 1ª Edición',
        game: 'Arknights Endfield',
        price: 40.00,
        gallery: [
            'img/ArkEnd/Llavero acrilico/endimen1era.png'
        ],
        desc: 'Colgante de acrílico coleccionable con diseño de pase de acceso de Administrador oficial de Arknights Endfield, producido por HYPERGRYPH / Mountain Contour (OrbiPom). Confeccionado en acrílico transparente de alta densidad con impresión HD de gran definición, herrajes de sujeción con argolla metálica y cinta temática. Selección directa de modelo (no sorpresa). Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Paquete de Stickers "Eh Eh Eh"',
        game: 'Arknights Endfield',
        price: 24.00,
        gallery: [
            'img/ArkEnd/Version 1.0/arknights_endfield_pack_stickers_ehehe.png'
        ],
        desc: 'Paquete de stickers conmemorativos "Eh Eh Eh" oficial de Arknights: Endfield. Incluye variedad de expresiones chibi divertidas de los personajes impresas en alta resolución sobre material resistente. Ideal para personalizar notebooks, laptops y accesorios. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Paquete de Stickers "¿Qué haces?"',
        game: 'Arknights Endfield',
        price: 24.00,
        gallery: [
            'img/ArkEnd/Version 1.0/arknights_endfield_pack_stickers_que_quieres.png'
        ],
        desc: 'Paquete de stickers conmemorativos "¿Qué haces?" oficial de Arknights: Endfield. Incluye colección de pegatinas chibi divertidas con expresiones y reacciones variadas de los personajes en impresión brillante de alta definición. Ideal para personalizar laptops, cuadernos y accesorios. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Mousepad "Full Standby"',
        game: 'Arknights Endfield',
        price: 85.00,
        gallery: [
            'img/ArkEnd/Version 1.0/arknights_endfield_mousepad_mouse_pad_en_espera_general.png'
        ],
        desc: 'Mousepad / Alfombrilla para escritorio "Standby General" oficial de Arknights: Endfield. Ilustración panorámica en alta resolución con bordes reforzados con costura anti-desgaste y base de goma antideslizante. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Sticker / Parche Metálico "Señales de Tráfico"',
        game: 'Arknights Endfield',
        price: 26.00,
        gallery: [
            'img/ArkEnd/Version 1.0/arknights_endfield_placas_metalicas_senalizacion_vial.png'
        ],
        desc: 'Sticker / Parche metálico "Señales de Tráfico" de la serie Full Standby oficial de Arknights: Endfield. Modelos con lemas del juego e íconos de advertencia en acabados metálicos e impresión de alta resistencia. Ideal para personalizar superficies rígidas y accesorios. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Llavero Colgante de Peluche Gilberta y Ardelia',
        game: 'Arknights Endfield',
        price: 43.00,
        gallery: [
            'img/ArkEnd/Peluche lung/arknights_endfield_colgantes_peluche_orbipom_gilberta_ardelia.png'
        ],
        desc: 'Colgante de peluche oficial de la serie Shan Tuantuan de Arknights: Endfield. Versiones disponibles: Gilberta y Ardelia. Fabricado con textura suave al tacto, finos detalles bordados y cadena metálica tipo esferas para colgar en mochilas o bolsos. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Llavero Colgante de Peluche Endmin',
        game: 'Arknights Endfield',
        price: 43.00,
        gallery: [
            'img/ArkEnd/Peluche lung/endminpelcheorbim.png'
        ],
        desc: 'Llavero colgante de peluche coleccionable de la mascota OrbiPom oficial de Arknights Endfield, producido por HYPERGRYPH / Mountain Contour (OrbiPom). Confeccionado en felpa suave de alta calidad con bordados detallados de expresiones faciales y cadena metálica de esferas superior para colgar en mochilas, bolsos o llaves. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Peluche Rabbit Yvonne, Endmin y Lavetain',
        game: 'Arknights Endfield',
        price: 65.00,
        gallery: [
            'img/ArkEnd/Peluches conejo/arknights_endfield_peluche_conejo_yvonne.png',
            'img/ArkEnd/Peluches conejo/arknights_endfield_peluche_conejo_endadministrador.png',
            'img/ArkEnd/Peluches conejo/arknights_endfield_peluche_conejo_laevatain.png'
        ],
        desc: 'Peluche oficial de la serie Shan Shan Rabbit de Arknights: Endfield. Diseño de varios personajes con vestimenta y accesorios detallados del personaje, confeccionado en peluche suave de alta calidad. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Cinta Adhesiva de Embalaje de Emergencia "Modelo A"',
        game: 'Arknights Endfield',
        price: 48.00,
        gallery: [
            'img/ArkEnd/Version 1.0/arknights_endfield_cinta_adhesiva_empaque_emergencia_modelo_a.png'
        ],
        desc: 'Cinta adhesiva decorativa de embalaje "Emergencia Modelo A" oficial de Arknights: Endfield. Diseño industrial con patrones de advertencia, logotipos de Endfield y avisos de "Fragile / Handle with Care". Alta adherencia y durabilidad, ideal para personalizar cajas, paquetes y accesorios. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Colgante Lenticular Recuerdo del Día del Reporte Modelo B',
        game: 'Arknights Endfield',
        price: 42.00,
        gallery: [
            'img/ArkEnd/Version 1.0/img_1793574646.png'
        ],
        desc: 'Colgante coleccionable oficial de Arknights Endfield correspondiente a la serie «Recuerdo del Día del Reporte» en su Modelo B, producido en colaboración oficial con Hypergryph. Presenta una placa con efecto lenticular óptico de rejilla que varía su perspectiva visual e ilustración según el ángulo de observación, acompañada por una correa trenzada de mano de alta resistencia, mosquetón metálico táctico en color negro y un dije triangular con el emblema de Endfield en relieve. Diseñado para acoplarse con seguridad a llaves, mochilas, estuches o bolsos con un estilo marcadamente industrial y moderno. Producto oficial con licencia de Hypergryph. Un accesorio utilitario y coleccionable indispensable para el día a día en Talos-II. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Cuaderno de Notas Manual de Registro de Operaciones y Mantenimiento',
        game: 'Arknights Endfield',
        price: 85.00,
        gallery: [
            'img/ArkEnd/Version 1.0/img_1793656667.png'
        ],
        desc: 'Cuaderno de notas y bitácora coleccionable oficial de Arknights Endfield, correspondiente a la serie técnica «Manual de Registro de Operaciones y Mantenimiento» (O&RE: Endfield Operate and Repair), producido en colaboración oficial con Hypergryph. Presenta un diseño de portada de estilo industrial en blanco y gris con diagramas técnicos de Talos-II, acompañado de una banda envolvente y regla marcapáginas translúcida en llamativo amarillo corporativo con el logotipo oficial de Endfield. Sus páginas internas de alto gramaje brindan una textura suave y resistente para una escritura cómoda sin sangrado de tinta. Ideal para utilizarse como diario de proyectos, agenda de oficina o pieza exclusiva de papelería coleccionable. Producto oficial con licencia de Hypergryph. Un artículo indispensable y de estética vanguardista para cualquier operador. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Termo Portátil Metálico Por Favor Manténgase Hidratado',
        game: 'Arknights Endfield',
        price: 110.00,
        gallery: [
            'img/ArkEnd/Version 1.0/img_1793656735.png'
        ],
        desc: 'Termo hermético portátil coleccionable oficial de Arknights Endfield, correspondiente a la serie utilitaria «Por favor manténgase hidratado», producido en colaboración oficial con Hypergryph. Fabricado en acero inoxidable de grado alimenticio con aislamiento al vacío de doble pared, garantizando una óptima conservación térmica de bebidas frías o calientes durante horas. Luce un sofisticado acabado exterior metálico con degradado en tono acero y titanio, decorado con tipografía técnica de Endfield Industries, señalización de soporte básico y patrones de curvas de nivel topográficas en la base. Su tapa a rosca a prueba de fugas integra una sólida asa plegable de transporte para llevar cómodamente en la mano o sujetar a mochilas de expedición. Producto oficial con licencia de Hypergryph. Un accesorio funcional, resistente y de estética futurista indispensable para el trabajo de campo en Talos-II. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Bolso Bandolera Táctico Diario del Empleado Modelo A',
        game: 'Arknights Endfield',
        price: 195.00,
        gallery: [
            'img/ArkEnd/Version 1.0/img_1793656831.png'
        ],
        desc: 'Bolso bandolera táctico y utilitario oficial de Arknights Endfield correspondiente a la serie «Diario del Empleado» en su Modelo A, producido en colaboración oficial con Hypergryph. Confeccionado en lona técnica impermeable de alta densidad combinada con poliéster reforzado, ofrece resistencia al desgaste y protección óptima contra salpicaduras. Presenta un vanguardista diseño urbano en tonos blanco, negro y amarillo institucional con estética mecha, destacando parches conmemorativos de identificación técnica, correas frontales con hebillas ajustables grabadas con la inscripción de Endfield, cierres sellados y cordones trenzados de alta tensión. Su amplio compartimento principal junto a sus bolsillos organizadores interiores y exteriores permiten transportar de forma cómoda y segura tabletas, libretas, accesorios y objetos personales. Producto oficial con licencia de Hypergryph. Un accesorio moderno, funcional e indispensable para la vida cotidiana de cualquier operador. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Adorno Lumínico "Supresor de Originium"',
        game: 'Arknights Endfield',
        price: 240.00,
        gallery: [
            'img/ArkEnd/Version 1.0/arknights_endfield_figura_luminosa_supresor_de_originium.png'
        ],
        desc: 'Adorno lumínico coleccionable "Supresor de Originium" de la serie "Componente de Energía" oficial de Arknights: Endfield, desarrollado en colaboración por Hypergryph y Star Ring Heavy Industries. Cuenta con efectos de iluminación LED integrados, finos acabados tácticos con textura tipo fibra de carbono y detalles de alta precisión. Producto oficial con empaque protector de colección. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Cojín de Peluche Grande Confused Chen',
        game: 'Arknights Endfield',
        price: 150.00,
        gallery: [
            'img/ArkEnd/Peluche lung/arknights_endfield_cojin_peluche_orbipom_chen_qianyu_desorientada.png'
        ],
        desc: 'Cojín de peluche grande oficial de la serie Shan Tuantuan versión "Confused Chen / Mi Hu Xiao Chen" de Arknights: Endfield. Diseño esférico afelpado con expresión divertida, confeccionado en tela de alta calidad ultrasuave al tacto y relleno acolchado de alta densidad. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Sombrilla Plegable Reflectante "Alerta de Tormenta"',
        game: 'Arknights Endfield',
        price: 125.00,
        gallery: [
            'img/ArkEnd/Version 1.0/arknights_endfield_sombrilla_paraguas_reflectante_alerta_lluvia_torrencial.png'
        ],
        desc: 'Sombrilla plegable reflectante conmemorativa "Alerta de Tormenta" oficial de Arknights: Endfield. Diseño táctico con impresión topográfica, detalles reflectantes para alta visibilidad nocturna y estructura resistente al agua y viento. Producto oficial con funda de transporte protectora. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Set Conmemorativo de Turismo de Hongshan Modelo A',
        game: 'Arknights Endfield',
        price: 130.00,
        gallery: [
            'img/ArkEnd/Version 1.0/img_1793656944.png'
        ],
        desc: 'Set conmemorativo coleccionable oficial de Arknights Endfield correspondiente a la serie temática de turismo y cultura de Hongshan en su edición Modelo A, producido en colaboración oficial con Hypergryph. Incluye un bolso tote de lona técnica resistente en color blanco con correa de hombro ajustable de cinta táctica negra con herrajes reforzados, un set de insignias metálicas circulares con ilustraciones paisajísticas y lemas agrícolas de Talos-II, y un llavero multifuncional con mosquetón metálico junto a dijes acrílicos conmemorativos de bienvenida y buena fortuna. Un paquete completo, práctico y versátil ideal tanto para uso diario como para enriquecer cualquier colección temática. Producto oficial con licencia de Hypergryph. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Caja de Regalo Conmemorativa "Endfield Onboarding Set"',
        game: 'Arknights Endfield',
        price: 198.00,
        gallery: [
            'img/ArkEnd/Version 1.0/arknights_endfield_caja_de_regalo_conmemorativa_set_de_ingreso.png'
        ],
        desc: 'Caja de regalo conmemorativa "Set de Ingreso Endfield" oficial de Arknights: Endfield. Incluye un termo de acero inoxidable con funda táctica, lanyard con colgante de peluche, credencial metálica de personal y puntero/herramienta temática. Presentado en una elegante caja de edición especial ideal para coleccionistas. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Camiseta Industrial "Operational Safety"',
        game: 'Arknights Endfield',
        price: 154.00,
        gallery: [
            'img/ArkEnd/Version 1.0/poloopertaion1.png'
        ],
        desc: 'Camiseta / polo de corte holgado estilo urbano inspirado en el uniforme e iconografía de seguridad industrial oficial de Arknights Endfield, producido por HYPERGRYPH / Mountain Contour (OrbiPom). Confeccionado en algodón de alto gramaje con estampado gráfico de alta durabilidad en espalda y pecho, detalles tipográficos técnicos e insignias temáticas de Endfield Industries. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Camiseta Industrial "Maintenance Team"',
        game: 'Arknights Endfield',
        price: 154.00,
        gallery: [
            'img/ArkEnd/Version 1.0/polomaintance1.png'
        ],
        desc: 'Camiseta / polo de corte holgado estilo urbano inspirado en el equipo de mantenimiento e iconografía técnica oficial de Arknights Endfield, producido por HYPERGRYPH / Mountain Contour (OrbiPom). Confeccionado en algodón de alto gramaje con gráfico posterior impreso en alta definición con herramientas y esquemáticos, más detalle icónico en el pecho. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Camiseta Industrial "Eye Health Notice"',
        game: 'Arknights Endfield',
        price: 154.00,
        gallery: [
            'img/ArkEnd/Version 1.0/poloeye1.png'
        ],
        desc: 'Camiseta / polo de corte holgado estilo urbano inspirado en los avisos de salud e higiene visual laboral oficial de Arknights Endfield, producido por HYPERGRYPH / Mountain Contour (OrbiPom). Confeccionado en algodón de alto gramaje con gráfico posterior impreso en alta definición con gafas de protección y tipografía técnica, más parche frontal en el pecho. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    /* ------------------------------------------------------------------- GI3000 ------------------------------------------------------------------------------------------------ */
    /* ------------------------------------------------------------------- GI3000 ------------------------------------------------------------------------------------------------ */
    /* ------------------------------------------------------------------- GI3000 ------------------------------------------------------------------------------------------------ */
    /* ------------------------------------------------------------------- GI3000 ------------------------------------------------------------------------------------------------ */
    /* ------------------------------------------------------------------- GI3000 ------------------------------------------------------------------------------------------------ */
    /* ------------------------------------------------------------------- GI3000 ------------------------------------------------------------------------------------------------ */
    {
        name: 'Mazo Preconstruido Temporada 5 Serie Invocación de los Sabios',
        game: 'Genshin Impact',
        price: 48.00,
        gallery: [
            'img/Genshin/Cartas/img_1794493757.png'
        ],
        desc: 'Paquete de mazo preconstruido oficial para el juego de cartas coleccionables de Genshin Impact perteneciente a la Temporada 5 de la serie Invocación de los Sabios, producido en colaboración oficial entre miHoYo y ShiningSoul. Cada estuche temático contiene un mazo listo para jugar con cartas de personaje, cartas de acción y accesorios de partida diseñados en cartulina de alto gramaje con acabados brillantes y holográficos de primera calidad. Con ilustraciones exclusivas y temáticas de personajes emblemáticos como Furina, Klee, Navia, Wriothesley, Neuvillette, Lynette, Alhaitham y Kuki Shinobu, permite disfrutar de duelos estratégicos inmediatos o ampliar cualquier colección en Teyvat. Producto oficial con licencia de miHoYo. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Sobre de Expansión Temporada 5 Serie Invocación de los Sabios',
        game: 'Genshin Impact',
        price: 15.00,
        variants: [
            { name: 'Sobre Individual (1 Unidad)', price: 15.00 }
        ],
        gallery: [
            'img/Genshin/Cartas/img_1794533280.png'
        ],
        desc: 'Sobre de cartas coleccionables de expansión oficial para el juego de cartas de Genshin Impact perteneciente a la Temporada 5 de la serie Invocación de los Sabios, producido en colaboración oficial entre miHoYo y ShiningSoul. Cada sobre sellado contiene cartas aleatorias impresas en cartulina de alto gramaje con acabados holográficos, foil y relieves especiales, destacando ilustraciones oficiales de personajes como Furina, Neuvillette, Navia, Wriothesley y Klee junto a cartas de acción y equipamiento. Presentación en sobre individual sellado, ideal para ampliar mazos competitivos o completar la colección en Teyvat. Producto oficial con licencia de miHoYo. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Llavero Metálico con Efecto Cristalino Tipo Abanico',
        game: 'Genshin Impact',
        price: 52.00,
        gallery: [
            'img/Genshin/Coleccion de Pj/img_1794494029.png'
        ],
        desc: 'Llavero metálico coleccionable oficial de Genshin Impact con diseño de abanico ornamental y efecto cristalino, producido en colaboración oficial con miHoYo. Elaborado en aleación de zinc de alta resistencia con acabados esmaltados en tonos plateados y dorados, incorpora un centro traslúcido en capas con efectos de profundidad visual, detalles de pedrería brillante y un mosquetón inferior con forma de estrella. Presenta elegantes retratos estilizados de las arcontes Furina y Nahida enmarcados en motivos heráldicos característicos de Fontaine y Sumeru. Un accesorio distinguido, resistente y llamativo para llevar en llaves, mochilas o bolsos. Producto oficial con licencia de miHoYo. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Set de Insignias Metálicas y Galletas Serie Pastelería Invernal',
        game: 'Genshin Impact',
        price: 145.00,
        gallery: [
            'img/Genshin/Serie Panaderia invernal/img_1794494223.png'
        ],
        desc: 'Set coleccionable oficial de insignias metálicas en lata decorativa de Genshin Impact con temática de galletas navideñas, producido en colaboración oficial con miHoYo. Presentado en un estuche metálico de hojalata con relieves ornamentales y una encantadora ilustración de panadería invernal junto a una postal temática incluida, el conjunto reúne 13 insignias circulares con acabado mate texturizado que simulan galletas horneadas grabadas. Cada insignia luce adorables retratos en estilo chibi de personajes como Diluc, Klee, Albedo, Shogun Raiden, Yae Miko, Nahida, Lyney, Navia, Arlecchino, Kinich, Flins, Durin y Xiangling. Una edición festiva, encantadora y de colección completa ideal para seguidores de Teyvat. Producto oficial con licencia de miHoYo. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Llavero de Peluche Chibi Serie Pastelería Invernal',
        game: 'Genshin Impact',
        price: 90.00,
        gallery: [
            'img/Genshin/Serie Panaderia invernal/img_1794494405.png'
        ],
        desc: 'Llavero de peluche coleccionable oficial de Genshin Impact perteneciente a la serie temática Pastelería Invernal, producido en colaboración oficial con miHoYo. Confeccionado en felpa de poliéster ultrasuave de pelo corto con relleno esponjoso de alta resiliencia, presenta encantadores diseños en estilo chibi de personajes como Diluc, Klee, Albedo, Shogun Raiden, Yae Miko, Nahida, Lyney, Navia, Kinich, Flins, Durin, Arlecchino y Xiangling ataviados con adorables uniformes de repostería, gorros de chef, manoplas de horno y pequeños accesorios dulces bordados. Incluye una cadena metálica de bolitas en la parte superior para colgar cómodamente en mochilas, bolsos o llaves. Un artículo tierno, detallado y de colección imprescindible para los seguidores de Teyvat. Producto oficial con licencia de miHoYo. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Mini Peluche Sorpresa Serie Galletas Invernal',
        game: 'Genshin Impact',
        price: 50.00,
        variants: [
            { name: 'Unidad al Azar (1 Cajita)', price: 50.00 },
            { name: 'Caja Completa (12 Cajitas)', price: 540.00 }
        ],
        gallery: [
            'img/Genshin/Serie Panaderia invernal/img_1794494405.png',
            'img/Genshin/Serie Panaderia invernal/img_1794494515.png',
            'img/Genshin/Serie Panaderia invernal/img_1794494570.png'
        ],
        desc: 'Mini peluche coleccionable en formato caja sorpresa (blind box) oficial de Genshin Impact perteneciente a la serie temática Galletas Invernal, producido en colaboración oficial con miHoYo. Confeccionado en felpa suave de pelo corto con delicados bordados y relleno mullido, presenta adorables versiones chibi con diseño de galletas de jengibre navideñas adornadas con gorritos de Santa Claus y astas de reno. La colección incluye 12 diseños regulares (Diluc, Klee, Albedo, Shogun Raiden, Yae Miko, Nahida, Lyney, Navia, Arlecchino, Kinich, Flins y Durin) además de 1 edición secreta especial de Xiangling con traje de Guoba chef. Disponible tanto en cajita individual sellada al azar como en caja expositora completa de 12 unidades. Un artículo encantador e ideal para coleccionistas de Teyvat. Producto oficial con licencia de miHoYo. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Imán Decorativo Sorpresa Serie Galletas Glaseadas',
        game: 'Genshin Impact',
        price: 32.00,
        variants: [
            { name: 'Sobre Individual al Azar (1 Unidad)', price: 32.00 },
            { name: 'Caja Completa (12 Sobres)', price: 345.00 }
        ],
        gallery: [
            'img/Genshin/Serie Panaderia invernal/img_1794494852.png',
            'img/Genshin/Serie Panaderia invernal/img_1794494854.png',
            'img/Genshin/Serie Panaderia invernal/img_1794494855.png'
        ],
        desc: 'Imán decorativo coleccionable en formato sobre sorpresa oficial de Genshin Impact perteneciente a la serie temática Galletas Glaseadas, producido en colaboración oficial con miHoYo. Elaborado en resina PVC moldeada en relieve tridimensional con acabados mate y detalles que imitan fielmente galletas horneadas con glaseado artesanal de colores, incorpora un potente imán integrado en la parte posterior ideal para refrigeradores, pizarras magnéticas o superficies metálicas. La colección consta de 12 diseños regulares (Diluc, Klee, Albedo, Shogun Raiden, Yae Miko, Nahida, Lyney, Navia, Arlecchino, Kinich, Flins y Durin) además de 1 edición secreta especial de Xiangling sobre una tarta festiva. Disponible tanto en sobre individual sellado al azar como en caja expositora completa de 12 sobres. Una pieza encantadora y llena de detalle para coleccionistas de Teyvat. Producto oficial con licencia de miHoYo. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Collar con Dije de Farol Temático Flins',
        game: 'Genshin Impact',
        price: 189.00,
        gallery: [
            'img/Genshin/Ropa/img_1794532666.png'
        ],
        desc: 'Collar coleccionable de joyería oficial de Genshin Impact inspirado en Flins, producido en colaboración oficial con miHoYo. Elaborado en metal de alta calidad con acabado plateado pulido y detalles finamente esculpidos, presenta un delicado dije en forma de farol gótico que resguarda en su interior una gema traslúcida facetada de tonos azulados profundos y reflejos místicos. El diseño se complementa con una doble cadena que combina eslabones metálicos brillantes con un cordón trenzado azul marino, además de un pequeño colgante geométrico en el extremo inferior del farol. Una pieza elegante, misteriosa y sofisticada ideal para uso diario o colección en Teyvat. Producto oficial con licencia de miHoYo. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Bolso Gótico Tipo Ataúd Temático Flins',
        game: 'Genshin Impact',
        price: 350.00,
        gallery: [
            'img/Genshin/Ropa/img_1794532948.png'
        ],
        desc: 'Bolso de mano y bandolera coleccionable oficial de Genshin Impact inspirado en Flins, producido en colaboración oficial con miHoYo. Confeccionado en cuero sintético de alta resistencia y paneles frontales de acabado aterciopelado negro con estructura rígida en silueta de ataúd gótico, luce aplicaciones metálicas plateadas en relieve con el emblema del farol espectral y flamas violáceas bordadas. Incorpora remaches piramidales decorativos en los bordes, cierre superior de cremallera, asas superiores reforzadas y largas cadenas metálicas desmontables junto con correa ajustable para llevarlo cómodamente al hombro o cruzado. Una pieza de moda alternativa audaz, sofisticada y exclusiva para seguidores de Teyvat. Producto oficial con licencia de miHoYo. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Suéter de Punto Cuello Alto Temático Flins',
        game: 'Genshin Impact',
        price: 310.00,
        gallery: [
            'img/Genshin/Ropa/img_1794533795.png'
        ],
        desc: 'Suéter de punto coleccionable oficial de Genshin Impact inspirado en Flins, producido en colaboración oficial con miHoYo. Confeccionado en tejido de punto suave, cálido y transpirable con corte holgado de mangas ligeramente murciélago, presenta cuello alto drapeado adornado con delicados broches metálicos plateados junto a puños largos y pretina en canalé elástico. Destaca por su patrón jacquard tejido directamente en la prenda en tono negro profundo con flamas espectrales en degradado azul y turquesa que recorren el torso y las mangas. Una prenda elegante, abrigadora y de estética gótica contemporánea ideal para lucir el estilo de Teyvat. Producto oficial con licencia de miHoYo. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Falda Gótica Drapeada en Capas Temática Flins',
        game: 'Genshin Impact',
        price: 380.00,
        gallery: [
            'img/Genshin/Ropa/img_1794532682.png'
        ],
        desc: 'Falda larga de moda alternativa coleccionable oficial de Genshin Impact inspirada en Flins, producida en colaboración oficial con miHoYo. Confeccionada en tejido negro de excelente caída con cintura alta estructurada y doble correa frontal con hebillas metálicas plateadas, presenta una silueta asimétrica en capas con drapeado frontal desmontable y finas cadenas metálicas colgantes con dije geométrico. Destaca por su sobrefalda con bordados ornamentales en azul oscuro en los laterales y una capa inferior plisada de tul suave en tono gris lavanda pálido. Incluye como obsequio especial un llavero y figura acrílica en estilo chibi de Flins con cadena de bolitas. Una prenda elegante, teatral y exclusiva para seguidores de Teyvat. Producto oficial con licencia de miHoYo. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Blusa Gótica de Terciopelo Manga Acampanada Temática Flins',
        game: 'Genshin Impact',
        price: 300.00,
        gallery: [
            'img/Genshin/Ropa/img_1794532714.png'
        ],
        desc: 'Blusa de moda alternativa coleccionable oficial de Genshin Impact inspirada en Flins, producida en colaboración oficial con miHoYo. Confeccionada en suave terciopelo negro de acabado lujoso con inserciones plisadas en tono gris lavanda pálido en el escote, el bajo asimétrico y los puños, presenta un corte entallado de estética gótica aristocrática con hombros abullonados y mangas acampanadas. Incorpora una cinta halter para anudar al cuello, un delicado bordado temático del farol en el pecho y un cinturón ajustado en la cintura con dobles hebillas geométricas plateadas y detalles azules. Incluye como obsequio especial un llavero y acrílico en estilo chibi de Flins con cadena de bolitas. Una prenda elegante, teatral y exclusiva para seguidores de Teyvat. Producto oficial con licencia de miHoYo. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Abrigo Largo con Capa Estilo Gótico Temático Flins',
        game: 'Genshin Impact',
        price: 520.00,
        gallery: [
            'img/Genshin/Ropa/img_1794532730.png'
        ],
        desc: 'Abrigo largo tipo gabardina coleccionable oficial de Genshin Impact inspirado en Flins, producido en colaboración oficial con miHoYo. Confeccionado en paño estructurado negro de caída elegante con forro interior y detalles en tono azul marino profundo, destaca por su diseño de estética gótica aristocrática con cuello alto abotonado con doble correa, esclavina desmontable en los hombros adornada con finas cadenas metálicas plateadas, cinturón ajustable a la cintura y cierre frontal de cremallera con doble botonadura. Incorpora correas decorativas en mangas y puños junto con bordados geométricos y motivos de flamas oscuras en el pecho. Incluye como obsequio especial un llavero y acrílico en estilo chibi de Flins con cadena de bolitas. Una prenda imponente, abrigadora y sofisticada ideal para lucir el estilo de Teyvat. Producto oficial con licencia de miHoYo. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Figura Chibi Furina Hora del Té',
        game: 'Genshin Impact',
        price: 300.00,
        gallery: [
            'img/Genshin/Figura pequeña/img_1793537166.png'
        ],
        desc: 'Figura coleccionable oficial estilo chibi de Furina disfrutando de un elegante banquete y pastel de la hora del té en Fontaine. Fabricada en PVC y ABS de alta calidad con acabados finamente esculpidos, pintura multicapa detallada en su atuendo característico, corona, sombrero de copa y base temática con detalles de burbujas y repostería. Producto oficial producido bajo licencia de HoYoverse. Una pieza imprescindible y encantadora para coleccionistas y fanáticos de Genshin Impact. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Set de Mini Shikishi Serie Día del Destino',
        game: 'Genshin Impact',
        price: 100.00,
        variants: [
            { name: 'Grupo A', price: 100.00 },
            { name: 'Grupo B', price: 100.00 },
            { name: 'Grupo C', price: 100.00 },
            { name: 'Grupo D', price: 100.00 },
            { name: 'Grupo E', price: 100.00 }
        ],
        gallery: [
            'img/Genshin/Serie del destino/img_1793537492.png'
        ],
        desc: 'Set de mini shikishi coleccionables oficiales de la serie conmemorativa Día del Destino de Genshin Impact. Elaborados en lámina de cartón prensado de alta densidad con fino borde dorado metálico, textura suave al tacto e impresión en alta definición a todo color con las ilustraciones conmemorativas de los personajes. Producto oficial producido bajo licencia de HoYoverse. Perfecto para exhibir en mini caballetes, decorar vitrinas o atesorar en carpetas y álbumes de colección. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Insignia Metálica Serie Día del Destino',
        game: 'Genshin Impact',
        price: 22.00,
        gallery: [
            'img/Genshin/Serie del destino/img_1793537855.png'
        ],
        desc: 'Insignia metálica coleccionable oficial de la serie conmemorativa Día del Destino de Genshin Impact. Elaborada en hojalata de alta resistencia con acabado laminado brillante, impresión nítida en alta definición a todo color con las ilustraciones de celebración de los personajes y broche de seguridad en la parte posterior. Producto oficial producido bajo licencia de HoYoverse. Ideal para decorar mochilas, bolsos, tableros ita-bag o vitrinas de colección. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Coleccionables Serie Viajero del Cielo',
        game: 'Genshin Impact',
        price: 22.00,
        variants: [
            { name: 'Insignia Metálica', price: 22.00 },
            { name: 'Stand Acrílico', price: 68.00 }
        ],
        gallery: [
            'img/Genshin/Coleccion de Pj/img_1793538197.png'
        ],
        desc: 'Artículos coleccionables oficiales de la serie conmemorativa Viajero del Cielo de Genshin Impact. Disponibles en dos formatos: insignia metálica fabricada en hojalata de alta resistencia con broche de seguridad posterior y stand decorativo de acrílico transparente de alta densidad con base encastrable para exhibición sobremesa. Ambos cuentan con acabado premium e impresiones nítidas en alta definición a todo color con los atuendos temáticos de Aether y Lumine. Producto oficial producido bajo licencia de HoYoverse. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Coleccionables Oficiales Serie Réquiem al Inframundo',
        game: 'Genshin Impact',
        price: 22.00,
        variants: [
            { name: 'Insignia Metálica', price: 22.00 },
            { name: 'Acrílico Delgado', price: 65.00 },
            { name: 'Acrílico Grueso', price: 78.00 },
            { name: 'Alfombrilla de Ratón', price: 90.00 }
        ],
        gallery: [
            'img/Genshin/Coleccion de Pj/img_1793538327.png'
        ],
        desc: 'Línea de artículos coleccionables oficiales conmemorativos de Genshin Impact. Disponible en cuatro formatos: insignia metálica en hojalata de alta calidad con broche posterior reforzado; placa de acrílico delgado de alta definición con soporte sobremesa; bloque de acrílico grueso autoportante con efecto de profundidad tridimensional; y alfombrilla de ratón fabricada en tela de microfibra de baja fricción con bordes cosidos y base de goma antideslizante. Todos los artículos cuentan con impresión en alta definición a todo color bajo licencia oficial de HoYoverse. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Coleccionables Serie Marionette Sandrone',
        game: 'Genshin Impact',
        price: 22.00,
        variants: [
            { name: 'Insignia Metálica', price: 22.00 },
            { name: 'Set de Postales', price: 38.00 }
        ],
        gallery: [
            'img/Genshin/Coleccion de Pj/img_1793538683.png',
            'img/Genshin/Coleccion de Pj/img_1793538938.png'
        ],
        desc: 'Línea de artículos coleccionables oficiales conmemorativos inspirados en Sandrone (Marionette) de los Once Heraldos de Fatui en Genshin Impact. Disponible en dos presentaciones: insignia metálica circular confeccionada en hojalata de alta calidad con acabado laminado brillante, detalles de brillos sutiles y broche de seguridad posterior; y set de postales impresas en cartulina premium de alto gramaje con acabados especiales y reproducción artística en alta definición. Producto oficial producido bajo licencia de HoYoverse. Excelente opción para decorar mochilas, tableros o complementar álbumes de colección. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Set de Pines Decorativos Serie Aurora',
        game: 'Genshin Impact',
        price: 64.00,
        gallery: [
            'img/Genshin/Serie Aurora/img_1793539011.png'
        ],
        desc: 'Set de pines y broches decorativos coleccionables oficiales de la serie conmemorativa Aurora de Genshin Impact. Fabricados en silicona y PVC flexible de alta densidad con relieve tridimensional y suave acabado mate al tacto, incluyendo cabezas chibi tridimensionales y motivos emblemáticos de personajes como Arlecchino, Trotamundos (Wanderer) y Wriothesley. Producto oficial producido bajo licencia de HoYoverse. Ideales para personalizar calzado con orificios, bolsos, estuches, correas o exhibir en tableros de colección. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Soporte para Teléfono Serie Aurora',
        game: 'Genshin Impact',
        price: 45.00,
        gallery: [
            'img/Genshin/Serie Aurora/img_1793539060.png'
        ],
        desc: 'Soporte y agarre retráctil para teléfono móvil (grip stand) con efecto de arenas movedizas oficial de la serie temática Aurora de Genshin Impact. Fabricado con una cápsula acrílica sellada de alta resistencia que contiene líquido dinámico, purpurina brillante y partículas flotantes que fluyen sobre las ilustraciones en estilo chibi de personajes como Arlecchino, Trotamundos (Wanderer) y Wriothesley. Cuenta con base adhesiva de alta fijación y estructura plegable extensible que facilita un agarre firme y funciona como atril de mesa para visualizar contenido cómodamente. Producto oficial producido bajo licencia de HoYoverse. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Correa Colgante para Teléfono con Peluche Serie Aurora',
        game: 'Genshin Impact',
        price: 68.00,
        gallery: [
            'img/Genshin/Serie Aurora/img_1793539090.png'
        ],
        desc: 'Correa y cordón colgante para teléfono móvil oficial de la serie temática Aurora de Genshin Impact. Cuenta con un pompón de felpa extrasuave con detalles bordados de personajes en estilo chibi como Arlecchino, Trotamundos (Wanderer), Wriothesley y Sandrone, cordón trenzado de alta resistencia ajustable, herrajes metálicos reforzados y tarjeta de anclaje para funda de celular con el nombre grabado del personaje. Producto oficial producido bajo licencia de HoYoverse. Ideal para llevar el dispositivo móvil con seguridad, estilo y comodidad. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Peluche Coleccionable con Accesorios de Esquí Serie Aurora',
        game: 'Genshin Impact',
        price: 96.00,
        gallery: [
            'img/Genshin/Serie Aurora/img_1793539155.png'
        ],
        desc: 'Peluche coleccionable oficial con temática invernal de esquí de la serie Aurora de Genshin Impact. Confeccionado en felpa extrasuave de alta calidad con relleno de algodón PP, finos detalles bordados en rasgos faciales y atuendos térmicos de nieve completos, acompañados de accesorios temáticos como gorros y mini tablas de snowboard de personajes como Trotamundos (Wanderer), Arlecchino y Wriothesley. Producto oficial producido bajo licencia de HoYoverse. Ideal para abrazar, decorar escritorios o lucir en vitrinas de colección. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Teclado Mecánico Magnético Linterna Fantasmal de Flins',
        game: 'Genshin Impact',
        price: 750.00,
        gallery: [
            'img/Genshin/Producto general/img_1793539787.png'
        ],
        desc: 'Teclado mecánico gamer oficial de alta gama con switches magnéticos de efecto Hall, inspirado en la temática de la Linterna Fantasmal de Flins de Genshin Impact. Cuenta con estructura ergonómica con reposamuñecas integrado desmontable, teclas translúcidas y de perfil temático con leyendas nítidas, iluminación RGB personalizable y punto de actuación ajustable de máxima precisión y respuesta ultrarrápida (Rapid Trigger). Conexión estable por cable trenzado de alta durabilidad y materiales de construcción premium. Producto oficial producido bajo licencia de HoYoverse. Diseñado tanto para juego competitivo como para exhibir en un setup de colección. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Set de Calendario de Mesa Conmemorativo 2027',
        game: 'Genshin Impact',
        price: 180.00,
        gallery: [
            'img/Genshin/Producto general/img_1793539909.png'
        ],
        desc: 'Set de calendario de escritorio oficial conmemorativo 2027 de Genshin Impact. Incluye estuche rígido temático de lujo, soporte y marco expositor de acrílico transparente de alta resistencia para láminas intercambiables, páginas de calendario con ilustraciones artísticas en alta definición a todo color de personajes y regiones, láminas de planificación y hoja de pegatinas decorativas en estilo chibi. Producto oficial producido bajo licencia de HoYoverse. Una pieza funcional y de gran valor coleccionable para organizar el año y exhibir en escritorios o repisas. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Placa de Acrílico Conmemorativa 6to Aniversario',
        game: 'Genshin Impact',
        price: 68.00,
        gallery: [
            'img/Genshin/6to Aniversario/Acrilicogeneral.png'
        ],
        desc: 'Placa exhibidora de acrílico de edición especial conmemorativa del 6to Aniversario oficial de Genshin Impact, producida por miHoYo / Hoyoverse. Elaborada en acrílico cristalino de alta densidad con bordes biselados e impresión HD de alta durabilidad con la ilustración conmemorativa del evento. Incluye soportes para exhibición en escritorio o repisa. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Boleto Holográfico Conmemorativo 6to Aniversario',
        game: 'Genshin Impact',
        price: 30.00,
        variants: [
            { name: 'Unidad (Al azar)', price: 30.00 },
            { name: 'Caja Completa / Pack de 8', price: 216.00 }
        ],
        gallery: [
            'img/Genshin/6to Aniversario/Boletoaniv6.png'
        ],
        desc: 'Boleto coleccionable con efecto láser holográfico de edición especial conmemorativa del 6to Aniversario oficial de Genshin Impact, producido por miHoYo / Hoyoverse. Formato blind box (sobre sorpresa al azar) elaborado con acabados iridiscentes y marcos decorativos de color temático. Disponible en unidad individual al azar o en pack completo de 8 unidades. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Standee de Acrílico de Personjes Serie Sudden Snow',
        game: 'Genshin Impact',
        price: 46.00,
        gallery: [
            'img/Genshin/6to Aniversario/Acrilicopesado.png'
        ],
        desc: 'Standee exhibidor de acrílico con marco de diseño gótico/catedral de la serie "Sudden Snow" oficial de Genshin Impact, producido por miHoYo / Hoyoverse. Fabricado en acrílico cristalino de alta calidad con impresión HD y base para montaje en escritorio o repisa. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Postales Coleccionables Serie Sudden Snow',
        game: 'Genshin Impact',
        price: 22.00,
        variants: [
            { name: 'Unidad (Al azar)', price: 22.00 },
            { name: 'Caja Completa / Pack de 18', price: 180.00 }
        ],
        gallery: [
            'img/Genshin/6to Aniversario/Cartasaniv6.png',
            'img/Genshin/6to Aniversario/Cajacartasaniv6.png'
        ],
        desc: 'Set de tarjetas y postales coleccionables de la serie "Sudden Snow" oficial de Genshin Impact, producido por miHoYo / Hoyoverse. Impresas en papel de alta calidad con acabados especiales y marcos decorativos. Cada sobre o unidad incluye combinaciones de arte promocional y retratos temáticos de la colección. Disponible en unidad al azar o en pack completo de 18 unidades. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Insignia Metálica Circular Serie Sudden Snow',
        game: 'Genshin Impact',
        price: 18.00,
        variants: [
            { name: 'Unidad (Al azar)', price: 18.00 },
            { name: 'Caja Completa / Pack de 15', price: 240.00 }
        ],
        gallery: [
            'img/Genshin/6to Aniversario/pinaniv6.png',
            'img/Genshin/6to Aniversario/cajapinaniv6.png'
        ],
        desc: 'Insignia metálica circular coleccionable de la serie "Sudden Snow" oficial de Genshin Impact, producida por miHoYo / Hoyoverse. Impresión de alta definición sobre soporte metálico duradero con acabado brillante y enganche posterior de alfiler. Disponible en formato blind box (unidad individual al azar) o en caja completa de 15 unidades. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Colección Conmemorativa 6to Aniversario',
        game: 'Genshin Impact',
        price: 18.00,
        variants: [
            { name: 'Insignia Metálica', price: 18.00 },
            { name: 'Pin Espejo', price: 22.00 },
            { name: 'Set de Ticket y Carta', price: 38.00 },
            { name: 'Standee de Acrílico', price: 65.00 }
        ],
        gallery: [
            'img/Genshin/6to Aniversario/Conjuntoaniv6.png'
        ],
        desc: 'Colección de artículos conmemorativos del 6to Aniversario oficial de Genshin Impact, producida por miHoYo / Hoyoverse. Disponible en variantes individuales que incluyen insignias metálicas circulares, pines de espejo, sets de ticket con carta conmemorativa y standees de acrílico de alta calidad. Cada artículo cuenta con acabados especiales y diseños temáticos de la serie. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Colección de Insignias y Cartas Genshin Impact Lohen',
        game: 'Genshin Impact',
        price: 20.00,
        variants: [
            { name: 'Pin Tipo A (Rectangular Bordes Redondeados)', price: 20.00 },
            { name: 'Pin Tipo B (Circular)', price: 20.00 },
            { name: 'Pin Tipo C (Ovalado)', price: 20.00 },
            { name: 'Juego de Cartas Coleccionables', price: 50.00 }
        ],
        gallery: [
            'img/Genshin/Coleccion de Pj/Colectionlohen.png'
        ],
        desc: 'Colección oficial de mercadería de Genshin Impact inspirada en el personaje Lohen (Arrowhead Unbound), producida por miHoYo / Hoyoverse. Incluye opciones de insignias metálicas coleccionables en 3 formatos (Tipo A Rectangular, Tipo B Circular y Tipo C Ovalado) con enganche de alfiler e impresión HD de alta resolución, así como el set de juego de cartas coleccionables impresas en cartulina rígida de alta calidad con acabado satinado. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Llavero Peluche Chibi Lumine',
        game: 'Genshin Impact',
        price: 82.00,
        gallery: [
            'img/Genshin/Peluche/llaveropelgenchtravel.png'
        ],
        desc: 'Muñeco de peluche coleccionable estilo chibi de Lumine (Viajera) oficial de Genshin Impact, producido por miHoYo / HoYoverse. Confeccionado en felpa suave de textura corta, detalles faciales bordados con precisión, vestimenta blanca con el símbolo característico en el pecho y relleno de felpa acolchada de alta calidad. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Juego de Taza de Té con Plato y Cuchara, Silencio interior',
        game: 'Genshin Impact',
        price: 180.00,
        gallery: [
            'img/Genshin/Fragil/Juegotazasilenciointerior.png'
        ],
        desc: 'Set elegante de taza de té de cerámica fina con plato estilizado y cuchara metálica oficial de Genshin Impact, producido por miHoYo / HoYoverse. Presenta bordes ondulados con franjas en tono rosa pastel, emblema dorado temático en relieve central, plato con forma de pétalo/hoja y cuchara metálica de postre. Producto oficial presentado en caja conmemorativa protectora. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Taza de Cerámica Grabada con Cuchara, Regreso de la luna',
        game: 'Genshin Impact',
        price: 225.00,
        gallery: [
            'img/Genshin/Fragil/Juegodetazaregresodeluna.png'
        ],
        desc: 'Taza de cerámica fina de edición especial con grabado en relieve tridimensional y cuchara metálica temática oficial de Genshin Impact, producida por miHoYo / HoYoverse. Presenta acabado esmaltado blanco, relieves detallados de estética victoriana/gótica en el cuerpo de la taza, asa geométrica estilizada y cuchara agitadora de metal rematada con adorno alado de luna y estrella. Producto oficial presentado en caja de regalo protectora. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Peluche Chibi Serie Fantasia nocturna',
        game: 'Genshin Impact',
        price: 152.00,
        gallery: [
            'img/Genshin/Peluche/seriefantasianocturna.png'
        ],
        desc: 'Muñeco de peluche coleccionable estilo chibi con atuendo detallado oficial de Genshin Impact, producido por miHoYo / HoYoverse. Confeccionado en felpa suave de textura fina, bordados faciales de alta precisión, vestimenta detallada según el personaje y relleno de algodón PP acolchado. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Llavero de Peluche Copo de Nieve Serie Invierno Tranquilo',
        game: 'Genshin Impact',
        price: 82.00,
        gallery: [
            'img/Genshin/Serie Invierno tranquilo/lleveroinvtran.png'
        ],
        desc: 'Llavero de peluche coleccionable con marco en forma de flor/copo de nieve oficial de Genshin Impact, producido por miHoYo / HoYoverse. Confeccionado en felpa suave de textura acolchada con detalles bordados en el rostro, apliques decorativos temáticos de invierno y cadena metálica dorada con broche para colgar en bolsos o mochilas. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Peluche Chibi Serie Invierno Tranquilo',
        game: 'Genshin Impact',
        price: 152.00,
        gallery: [
            'img/Genshin/Serie Invierno tranquilo/pelucheserieinvtan.png'
        ],
        desc: 'Muñeco de peluche coleccionable estilo chibi con temática y atuendo de invierno oficial de Genshin Impact, producido por miHoYo / HoYoverse. Confeccionado en felpa suave de alta calidad, detalles faciales bordados con precisión, ropa invernal detallada según el modelo (con abrigos, bufandas, gorritos y accesorios) y relleno de algodón PP acolchado. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Caja Figura Miniatura Muñeco de Nieve Serie Gelida invernal',
        game: 'Genshin Impact',
        price: 28.00,
        gallery: [
            'img/Genshin/Serie Escencia GeLida invernal/minifiSGI.png'
        ],
        desc: 'Figura miniatura coleccionable en formato caja ciega (blind box / al azar) con diseño de muñecos de nieve temáticos de invierno oficial de Genshin Impact, producida por miHoYo / HoYoverse. Fabricada en PVC/ABS de alta calidad con acabados detallados y pintado de precisión. Se envía 1 unidad al azar empaquetada en caja sorpresa individual sellada. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Caja Llavero Mini Figura Colgante Serie Gelida invernal',
        game: 'Genshin Impact',
        price: 43.00,
        gallery: [
            'img/Genshin/Serie Escencia GeLida invernal/colganpjSGI.png'
        ],
        desc: 'Llavero con mini figura coleccionable en formato caja ciega (blind box / al azar) con diseño de personajes sostenidos de globitos oficiales de Genshin Impact, producido por miHoYo / HoYoverse. Fabricado en PVC/ABS de alta calidad con acabados detallados, pintado de precisión y correa/cuerda para colgar en celular, mochila o llaves. Se envía 1 unidad al azar empaquetada en caja sorpresa individual sellada. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Figura de Colección Paimon Conejo de la Luna',
        game: 'Genshin Impact',
        price: 135.00,
        gallery: [
            'img/Genshin/Figura pequeña/paimondeconejluna.png'
        ],
        desc: 'Figura de colección oficial de Paimon vistiendo un tierno disfraz de conejo amarillo preparando medicina/mochi con un mortero, producida por miHoYo / HoYoverse. Fabricada en PVC/ABS de alta calidad con acabados impecables, pintura detallada y la característica corona dorada de Paimon sobre las orejas de conejo. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Colección de Mercadería Odette y Serie Pais de Nieve',
        game: 'Genshin Impact',
        price: 20.00,
        variants: [
            { name: 'Insignia Metálica', price: 20.00 },
            { name: 'Llavero Colgante de Acrílico', price: 42.00 },
            { name: 'Placa de Acrílico', price: 62.00 },
            { name: 'Placa de Acrílico Odette', price: 70.00 }
        ],
        gallery: [
            'img/Genshin/6to Aniversario/Seriepaisdenieve.png'
        ],
        desc: 'Colección oficial de mercadería de Genshin Impact inspirada en Odette, producida por miHoYo / HoYoverse. Incluye variadas opciones como insignias metálicas circulares con enganche de alfiler, llaveros colgantes de acrílico con enganche metálico de estrella, y placas/standees exhibidores de acrílico de alta definición. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Prendas de Invierno Serie Aurora',
        game: 'Genshin Impact',
        price: 90.00,
        variants: [
            { name: 'Guantes de Punto', price: 90.00 },
            { name: 'Manta con Capucha', price: 180.00 }
        ],
        gallery: [
            'img/Genshin/Ropa/img_1793540604.png'
        ],
        desc: 'Línea oficial de prendas térmicas de invierno de la serie temática Aurora de Genshin Impact. Disponible en dos opciones: guantes de punto confeccionados en tejido suave y abrigador con patrones nórdicos tradicionales, puños elásticos acanalados y detalle distintivo de la serie; y manta capa con capucha inspirada en motivos animales temáticos, elaborada en tejido polar de franela de tacto afelpado ultrasuave, cierre frontal de botón y pompones decorativos. Producto oficial producido bajo licencia de HoYoverse. Ideal para protegerse del frío en el hogar o lucir un atuendo acogedor y temático. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Peluche Mascotas Serie de Reencuentro',
        game: 'Genshin Impact',
        price: 72.00,
        gallery: [
            'img/Genshin/Peluche/Sreiereencuentroodearroz.png'
        ],
        desc: 'Peluche coleccionable en forma de mascota / animalito temático oficial de Genshin Impact, producido por miHoYo / HoYoverse. Confeccionado en felpa suave de textura acolchada, con detalles bordados en el rostro, orejitas y alas según el modelo, accesorios textiles característicos y relleno de algodón PP de alta calidad. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Libro de Recetas Oficial Brigada de los Gourmets',
        game: 'Genshin Impact',
        price: 200.00,
        gallery: [
            'img/Genshin/Producto general/img_1793541040.png'
        ],
        desc: 'Libro de recetas oficial conmemorativo inspirado en la Brigada de los Gourmets de Genshin Impact. Cuenta con encuadernación de tapa dura de lujo con detalles dorados, papel satinado de alto gramaje con ilustraciones en alta definición a todo color y el paso a paso detallado para recrear los emblemáticos platillos de Teyvat. Incluye obsequios temáticos coleccionables: un posavasos exclusivo con ilustración de huevo frito de Teyvat, sobre conmemorativo y una hoja completa de pegatinas troqueladas con personajes en estilo chibi y sus platos insignia. Producto oficial producido bajo licencia de HoYoverse. Imprescindible para aficionados a la cocina y apasionados del universo del juego. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Set de Placas Ilustradas',
        game: 'Genshin Impact',
        price: 80.00,
        gallery: [
            'img/Genshin/Fragil/Setcartasdeberangel.png'
        ],
        desc: 'Lámina / placa coleccionable de acrílico con ilustración artística en marco decorativo estilo carta/tarot temática Nicole oficial de Genshin Impact, producida por miHoYo / HoYoverse. Elaborada en acrílico trasparente de alta densidad con impresión HD de gran nitidez, bordes ornamentados y acabados brillantes de alta calidad. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Insignias Metálicas Octogonales (Nicole)',
        game: 'Genshin Impact',
        price: 24.00,
        variants: [
            { name: 'Unidad al Azar', price: 24.00 },
            { name: 'Caja Completa', price: 128.00 }
        ],
        gallery: [
            'img/Genshin/Fragil/img_1793541279.png'
        ],
        desc: 'Insignias metálicas coleccionables oficiales de corte octogonal biselado de Genshin Impact. Fabricadas en hojalata de alta calidad con acabado laminado brillante, bordes decorativos en relieve y detalladas ilustraciones artísticas a todo color con finos efectos luminosos. Disponibles por unidad individual aleatoria o en caja completa sellada con la colección de diseños. Producto oficial producido bajo licencia de HoYoverse. Perfectas para colocar en mochilas, bolsos, tableros o vitrinas de colección. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Figura a Escala Yae Miko 1/7',
        game: 'Genshin Impact',
        price: 980.00,
        gallery: [
            'img/Genshin/Figura/img_1793540803.png'
        ],
        desc: 'Figura coleccionable oficial a escala de Yae Miko, la Guuji del Gran Santuario Narukami de Genshin Impact. Esculpida en PVC y ABS de la más alta calidad con una fidelidad milimétrica en cada detalle de su atuendo ceremonial, mangas ondeantes, accesorios dorados y vara ritual gohei. La base diorama temática recrea una pasarela tradicional de madera bermellón sobrepuesta con ramas de cerezo en flor, farol conmemorativo y elementos florales de Inazuma. Pintura multicapa premium con acabados degradados en su cabello rosado y vestiduras. Producto oficial producido bajo licencia de HoYoverse. Una auténtica obra de arte para coleccionistas exigentes. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Set de Perfume Coleccionable Temático Columbina',
        game: 'Genshin Impact',
        price: 450.00,
        gallery: [
            'img/Genshin/Tematica columbina/img_1793541719.png'
        ],
        desc: 'Perfume coleccionable oficial de edición especial inspirado en Columbina (Damselette), la Tercera de los Once Heraldos de Fatui de Genshin Impact. Presenta un frasco de vidrio facetado en delicado tono lavanda traslúcido, tapón ornamental finamente esculpido que recrea su icónico tocado de plumas y alas, y un lazo con medalla temática conmemorativa. Viene resguardado en una caja rígida de apertura magnética de acabado prémium junto a su tarjeta artística exclusiva. Producto oficial producido bajo licencia de HoYoverse. Una pieza distinguida tanto para disfrutar de su aroma como para destacar en vitrinas de exhibición. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Collar con Dije Conmemorativo Temático Columbina',
        game: 'Genshin Impact',
        price: 180.00,
        gallery: [
            'img/Genshin/Tematica columbina/img_1793541788.png'
        ],
        desc: 'Collar de joyería coleccionable oficial de edición especial inspirado en Columbina (Damselette), la Tercera de los Once Heraldos de Fatui de Genshin Impact. Presenta un fino dije colgante de diseño celestial con acabado plateado brillante, detalles de medialuna calada y estrella resplandeciente engastada con circonitas brillantes, suspendido en una delicada cadena metálica de eslabones reforzados. Incluye estuche rígido de presentación de alta calidad con acabados prémium e ilustración temática de fondo. Producto oficial producido bajo licencia de HoYoverse. Un accesorio refinado tanto para lucir a diario como para resguardar en vitrinas de colección. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Bolso de Hombro Temático Columbina',
        game: 'Genshin Impact',
        price: 250.00,
        gallery: [
            'img/Genshin/Tematica columbina/img_1793541803.png'
        ],
        desc: 'Bolso de hombro coleccionable oficial de edición especial inspirado en Columbina (Damselette) de Genshin Impact. Confeccionado en cuero sintético de alta calidad con diseño en forma de media luna, presenta una solapa frontal decorada con lazo plisado en delicado tono celeste satinado, cadena plateada colgante con perlas de fantasía, estrellas metálicas y grabado de luna temática. Incluye correa reforzada con fino pañuelo de encaje floral desmontable, cremallera superior suave y amplio compartimento interior forrado para resguardar objetos personales con estilo. Producto oficial producido bajo licencia de HoYoverse. Accesorio ideal tanto para ocasiones especiales como para complementar el atuendo diario. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Casaca Cortavientos Temática Columbina',
        game: 'Genshin Impact',
        price: 360.00,
        gallery: [
            'img/Genshin/Tematica columbina/img_1793541842.png'
        ],
        desc: 'Casaca cortavientos oficial de edición conmemorativa inspirada en Columbina (Damselette) de Genshin Impact. Confeccionada en tejido técnico cortavientos ligero, transpirable y resistente al agua, con un diseño en bloques de color blanco y celeste pastel, capucha ajustable mediante cordones temáticos, cremallera frontal completa y bordado decorativo con el emblema de la luna. Incluye como obsequio exclusivo un llavero acrílico conmemorativo de Columbina en estilo chibi. Producto oficial producido bajo licencia de HoYoverse. Prenda versátil y de gran estilo para uso diario o para complementar atuendos temáticos. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Pantalón Denim Temático Columbina',
        game: 'Genshin Impact',
        price: 350.00,
        gallery: [
            'img/Genshin/Tematica columbina/img_1793541864.png'
        ],
        desc: 'Pantalón vaquero oficial de corte recto y edición especial inspirado en Columbina (Damselette) de Genshin Impact. Confeccionado en mezclilla de algodón de alta durabilidad con lavado degradado en tonos azul grisáceo y nubes etéreas, detalles deshilachados en la pretina, y motivos serigrafiados de lunas crecientes y estrellas que evocan su estética mística. Incluye como obsequio exclusivo un llavero acrílico conmemorativo de Columbina en estilo chibi. Producto oficial producido bajo licencia de HoYoverse. Prenda moderna y versátil para complementar outfits urbanos y coleccionistas del universo del juego. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Polo Camiseta Temática Columbina',
        game: 'Genshin Impact',
        price: 150.00,
        gallery: [
            'img/Genshin/Tematica columbina/img_1793541864.png'
        ],
        desc: 'Polo camiseta femenina oficial de edición especial inspirada en Columbina (Damselette) de Genshin Impact. Confeccionada en algodón peinado de alta suavidad y transpirabilidad en color blanco puro, presenta un corte entallado con bajo de volante plisado, cuello redondo amplio, delicado detalle de flecos colgantes en el hombro y un motivo serigrafiado sutil en el pecho con los emblemas de la luna y las alas de Columbina. Producto oficial producido bajo licencia de HoYoverse. Prenda fresca, elegante y versátil, perfecta para uso diario o para combinar en atuendos casuales temáticos. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Caja Sorpresa de Figura Miniatura Vida Escolar',
        game: 'Genshin Impact',
        price: 75.00,
        variants: [
            { name: 'Caja Ciega (1 Unidad al Azar)', price: 75.00 },
            { name: 'Set Completo (Pack de 12 Unidades)', price: 810.00 }
        ],
        gallery: [
            'img/Genshin/Caja Sorpresa/cajaescolarchibi.png'
        ],
        desc: 'Figura miniatura coleccionable estilo chibi con temática de vida escolar/academia oficial de Genshin Impact, producida por miHoYo / HoYoverse. Fabricada en PVC/ABS de alta calidad con pintado detallado, accesorios temáticos (instrumentos, cámaras, cuadernos, bolsos) y base transparente de exhibición. Disponible en unidad individual al azar (caja ciega) o en set completo de 12 unidades en caja sellada. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Colección de Papelería y Accesorios Chibi (Nicole)',
        game: 'Genshin Impact',
        price: 16.00,
        variants: [
            { name: 'Insignia Metálica', price: 16.00 },
            { name: 'Llavero Colgante de Acrílico', price: 30.00 },
            { name: 'Bloc de Notas Adhesivas', price: 32.00 }
        ],
        gallery: [
            'img/Genshin/Coleccion de Pj/nicoleinsgllaver.png'
        ],
        desc: 'Colección oficial de mercadería en estilo chibi de Genshin Impact inspirada en el personaje Nicole, producida por miHoYo / HoYoverse. Incluye opciones de insignia metálica circular con enganche de alfiler, llavero colgante de acrílico con gancho dorado, y bloc de notas adhesivas desplegable para escritorio con ilustraciones ilustradas en HD. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Colección de Insignias y Láminas Sandrone',
        game: 'Genshin Impact',
        price: 22.00,
        variants: [
            { name: 'Insignia Metálica', price: 22.00 }
        ],
        gallery: [
            'img/Genshin/Coleccion de Pj/sandronecoleccnorm.png'
        ],
        desc: 'Colección oficial de mercadería de Genshin Impact, producida por miHoYo / HoYoverse. Incluye opciones de insignias metálicas circulares con acabado brillante y enganche de alfiler, así como cuadros / láminas ilustradas rígidas con acabado tipo shikishi y bordes decorativos con impresión HD de alta resolución. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Colección Serie Skin Charlote y Citlali',
        game: 'Genshin Impact',
        price: 19.00,
        variants: [
            { name: 'Insignia Metálica', price: 19.00 },
            { name: 'Stand Acrílico', price: 64.00 }
        ],
        gallery: [
            'img/Genshin/Coleccion de skin/citaliacri.png',
            'img/Genshin/Coleccion de skin/citaliapin.png',
            'img/Genshin/Coleccion de skin/charloteacri.png',
            'img/Genshin/Coleccion de skin/charltpin.png'
        ],
        desc: 'Colección oficial de mercadería temática de atuendos especiales (skins) de Genshin Impact, producida por miHoYo / HoYoverse. Incluye opciones de insignias metálicas circulares con enganche de alfiler e impresión HD con acabados brillantes, y standees de acrílico transparente de alta densidad con base decorativa y escenario de exhibición. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Colección de Temática teatro de mesa Genshin Impact',
        game: 'Genshin Impact',
        price: 19.00,
        variants: [
            { name: 'Insignia Metálica', price: 19.00 },
            { name: 'Juego de Boletos', price: 42.00 },
            { name: 'Acrílico', price: 68.00 }
        ],
        gallery: [
            'img/Genshin/Coleccion de skin/Coleccteatrodemesa.png'
        ],
        desc: 'Colección oficial de mercadería temática de Genshin Impact con elegante diseño de marcos clásicos, producida por miHoYo / HoYoverse. Incluye insignias metálicas circulares con enganche de alfiler, juego de boletos/tickets conmemorativos de papel premium con acabados especiales, y standees de acrílico de alta densidad con marco barroco ornamentado y base exhibidora. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Stand de Acrílico Ilustrado Serie Invierno',
        game: 'Genshin Impact',
        price: 58.00,
        gallery: [
            'img/Genshin/Serie Invierno tranquilo/acriliinvierno.png'
        ],
        desc: 'Placa exhibidora / standee de acrílico coleccionable con ilustración detallada sobre fondo ornamental oficial de Genshin Impact, producida por miHoYo / HoYoverse. Fabricada en acrílico transparente de alta densidad con impresión HD de gran nitidez, bordes pulidos y base encajable para exhibición en escritorio o estantería. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Insignia Metálica Ilustrada Serie Invierno',
        game: 'Genshin Impact',
        price: 18.00,
        gallery: [
            'img/Genshin/Serie Invierno tranquilo/pinginvierno.png'
        ],
        desc: 'Insignia metálica coleccionable circular oficial de Genshin Impact, producida por miHoYo / HoYoverse. Fabricada en hojalata de alta resistencia con impresión HD de gran nitidez, capa protectora de acabado brillante y enganche trasero de alfiler para colocar en mochilas, prendas o exhibidores. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    /* ------------------------------------------------------------------- HI3RD ------------------------------------------------------------------------------------------------ */
    {
        name: 'Caja de Regalo Conmemorativa Serie Festival de Medio Otoño',
        game: 'Honkai Impact 3rd',
        price: 220.00,
        gallery: [
            'img/Honkai_Impact_3rd/caja_regalo_festival_medio_otono.jpg'
        ],
        desc: 'Caja de regalo coleccionable oficial de Honkai Impact 3rd perteneciente a la serie conmemorativa Festival de Medio Otoño, producida con licencia oficial de miHoYo. Presentada en un elegante estuche rígido de colección con ventana troquelada, acabados metalizados en dorado y temática nocturna lunar protagonizada por Helia y Coralie en atuendos festivos tradicionales. El set reúne pastelillos lunares moldeados en adorables diseños chibi empaquetados individualmente, un acrílico decorativo de exhibición con escena arquitectónica iluminada por la luna y dos insignias metálicas temáticas de ambos personajes. Una edición especial, festiva y de colección completa ideal para los capitanes de la Hyperion. Producto oficial con licencia de miHoYo. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Llavero Acrílico Articulado Chibi Seele',
        game: 'Honkai Impact 3rd',
        price: 36.00,
        gallery: [
            'img/Honkai_Impact_3rd/llavero_acrilico_articulado_chibi_leysee.jpg'
        ],
        desc: 'Llavero acrílico coleccionable oficial de Honkai Impact 3rd protagonizado por Seele en adorables expresiones chibi, producido con licencia oficial de miHoYo. Fabricado en metacrilato acrílico transparente de alta resistencia con impresión de doble cara a todo color y acabado brillante, presenta un ingenioso diseño articulado con remache metálico giratorio y correa degradada en tonos violáceos con el logotipo oficial del juego. Muestra a Seele sosteniendo carteles expresivos de aprobación en verde por un lado y de negación en rojo por el reverso, acompañado de un resistente mosquetón metálico plateado. Un accesorio divertido, ligero y lleno de personalidad ideal para colgar en mochilas, llaves o estuches. Producto oficial con licencia de miHoYo. Tiempo estimado de importación: 2 a 3 meses.'
    },
    /* ------------------------------------------------------------------- WUWA4000 ------------------------------------------------------------------------------------------------ */
    /* ------------------------------------------------------------------- WUWA4000 ------------------------------------------------------------------------------------------------ */
    /* ------------------------------------------------------------------- WUWA4000 ------------------------------------------------------------------------------------------------ */
    /* ------------------------------------------------------------------- WUWA4000 ------------------------------------------------------------------------------------------------ */
    /* ------------------------------------------------------------------- WUWA4000 ------------------------------------------------------------------------------------------------ */
    /* ------------------------------------------------------------------- WUWA4000 ------------------------------------------------------------------------------------------------ */
    {
        name: 'Figura Iuno 1/7',
        game: 'Wuthering Waves',
        price: 920.00,
        gallery: [
            'img/Wuwa/Figura Escala/img_1793943107.png'
        ],
        desc: 'Espectacular figura de colección oficial a escala 1/7 producida en colaboración oficial con Kuro Games. Elaborada en PVC y ABS de alta calidad con acabados de pintura prémium, plasma a la resonadora en una pose grácil y dinámica recostada sobre una majestuosa estructura circular astronómica con detalles metalizados en oro y gemas translúcidas. Cuenta con una cuidada fidelidad en las texturas de su vestimenta, detalles dorados, caída de tela semitransparente y un degradado vibrante en su cabello azul. Una auténtica obra de arte para vitrinas y coleccionistas exigentes del universo de Solaris-3. Producto oficial con licencia de Kuro Games. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Figura Cartethyia 1/6',
        game: 'Wuthering Waves',
        price: 880.00,
        gallery: [
            'img/Wuwa/Figura Escala/img_1793944113.png'
        ],
        desc: 'Impresionante figura de colección oficial a escala producida por SSR-FIGURE en colaboración oficial con Kuro Games. Fabricada en PVC y ABS de alta calidad con acabados de pintura prémium, captura con absoluta fidelidad y elegancia a la resonadora sosteniendo en alto su distintivo títere de combate. Destaca por el minucioso trabajo en el dinamismo de su larga cabellera rubia, los delicados pliegues de su vestimenta con detalles dorados y telas semitransparentes en degradado celeste, culminando en una base diorama con efectos de salpicadura de agua translúcida de gran impacto visual. Una pieza de exhibición imprescindible para los coleccionistas del universo de Solaris-3. Producto oficial con licencia de Kuro Games. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Figura Lynae 1/7',
        game: 'Wuthering Waves',
        price: 800.00,
        variants: [
            { name: 'Solo Personaje', price: 800.00 },
            { name: 'Personaje con Moto (Edición Coleccionista)', price: 1200.00 }
        ],
        gallery: [
            'img/Wuwa/Figura Escala/img_1793944245.png'
        ],
        desc: 'Figura de colección oficial a escala producida por Animester en colaboración oficial con Kuro Games. Fabricada en PVC y ABS de alta calidad con acabados prémium y detalles de pintura de máxima precisión, presenta a la resonadora con un audaz atuendo urbano apoyada con soltura sobre una impresionante motocicleta de diseño futurista. El conjunto destaca por el realismo mecánico del vehículo, los neumáticos detallados, efectos metalizados, la recreación minuciosa de accesorios como auriculares, pase identificador y una base temática con motivo geométrico electrizante. La edición coleccionista con moto incluye como beneficio exclusivo un minitapiz ilustrado conmemorativo. Una obra maestra indispensable para los seguidores del universo de Solaris-3. Producto oficial con licencia de Kuro Games. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Figura Chibi Hora del Té Mingchao',
        game: 'Wuthering Waves',
        price: 195.00,
        gallery: [
            'img/Wuwa/Figura/img_1793944541.png'
        ],
        desc: 'Figura coleccionable oficial en versión chibi estilo Q producida por Ribose en colaboración oficial con Kuro Games. Fabricada en PVC y ABS de alta calidad con acabados suaves y detallados de pintura prémium, presenta a las resonadoras luciendo adorables atuendos clásicos de sirvienta con temática de cafetería y repostería, acompañadas de accesorios minuciosos como tetera y rebanada de tarta. La base modular imita un suelo de tablones de madera que permite exhibirlas de forma individual o combinadas para recrear una acogedora escena de sobremesa. Un complemento tierno, elegante y llamativo para vitrinas, escritorios o estanterías de coleccionistas de Solaris-3. Producto oficial con licencia de Kuro Games. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Peluche Coleccionable Mingchao NICE FUN',
        game: 'Wuthering Waves',
        price: 170.00,
        gallery: [
            'img/Wuwa/Figura/img_1793944791.png'
        ],
        desc: 'Peluche articulado coleccionable oficial de Wuthering Waves producido por NICE FUN en colaboración oficial con Kuro Games. Confeccionado en felpa suave de textura aterciopelada y detalles bordados con gran esmero, reproduce con delicadeza la estética y los atuendos tradicionales ceremoniales de Jinhsi y Changli. Destaca por sus accesorios textiles tridimensionales en capas, motivos florales, lazos ornamentales y aplicaciones doradas con acabado prémium. Su estructura permite mantenerlo en posición sentada, convirtiéndolo en un adorno encantador para repisas, camas o escritorios. Producto oficial con licencia de Kuro Games. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Colgante de Acrílico con Campana Serie tour del lago Wuthering Waves',
        game: 'Wuthering Waves',
        price: 44.00,
        gallery: [
            'img/Wuwa/Tour del Lago Moyun de Mingchao/colganteacrilictourmancha.png'
        ],
        desc: 'Colgante decorativo de acrílico con diseño de estilo tradicional chino oficial de Wuthering Waves, producido por KURO GAMES. Elaborado en acrílico transparente de alta densidad con ilustración HD, complementado con cuerda para colgar, una cascabel/campana metálica y borla de hilo sedoso de alta calidad. Ideal para colgar en bolsos, mochilas o estanterías. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Set de Tarjetas Ilustradas Serie tour del lago Wuthering Waves',
        game: 'Wuthering Waves',
        price: 28.00,
        gallery: [
            'img/Wuwa/Tour del Lago Moyun de Mingchao/setcartaasserietourmichao.png'
        ],
        desc: 'Set coleccionable de papelería fina de estilo tradicional chino oficial de Wuthering Waves, producido por KURO GAMES. Incluye tarjetas de colección con arte conceptual impreso en alta definición sobre papel de gramaje premium y marcadores de página a juego con detalles ilustrados. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Lámina Ilustrada de Acrílico Estilo Serie tour del lago Wuthering Waves',
        game: 'Wuthering Waves',
        price: 45.00,
        gallery: [
            'img/Wuwa/Tour del Lago Moyun de Mingchao/placaacrilicaserietourmichao.png'
        ],
        desc: 'Lámina / cuadro de acrílico coleccionable estilo shikishi con arte conceptual de estilo tradicional chino oficial de Wuthering Waves, producido por KURO GAMES. Fabricado en acrílico transparente de alta densidad con borde dorado ornamentado e impresión HD de gran nitidez y fidelidad de color. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Insignia Metálica Rectangular Serie Tour del lago Wuthering Waves',
        game: 'Wuthering Waves',
        price: 22.00,
        gallery: [
            'img/Wuwa/Tour del Lago Moyun de Mingchao/insigniserietourdelago.png'
        ],
        desc: 'Insignia metálica coleccionable de formato rectangular con bordes redondeados y arte de estilo tradicional chino oficial de Wuthering Waves, producida por KURO GAMES. Fabricada en hojalata de alta calidad con impresión HD de gran resolución, capa protectora de acabado brillante y enganche trasero de alfiler para exhibición. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Set de Cuaderno Temático de Resonadores con Marcapáginas Luz Ardiente',
        game: 'Wuthering Waves',
        price: 100.00,
        gallery: [
            'img/Wuwa/Serie Lámpara en el Espejismo/img_1793944939.png'
        ],
        desc: 'Set de papelería coleccionable oficial de Wuthering Waves producido en colaboración oficial con Kuro Games. Incluye un cuaderno de encuadernación rígida con cubierta texturizada en tono oscuro, decorado con relieves temáticos, detalles rúnicos en azul cian vibrante y banda elástica de sujeción para un cierre seguro. El conjunto se complementa con un set de tres elegantes marcapáginas artísticos con cordón superior, impresos en alta resolución sobre material de gran durabilidad con ilustraciones oficiales de resonadores en intensas poses de batalla. Ideal para uso diario en apuntes, bitácora de juego o como pieza de colección para seguidores del universo de Solaris-3. Producto oficial con licencia de Kuro Games. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Cuadro Resonador Qingxiao',
        game: 'Wuthering Waves',
        price: 120.00,
        gallery: [
            'img/Wuwa/Serie Lámpara en el Espejismo/img_1793945007.png'
        ],
        desc: 'Cuadro decorativo iluminado con tecnología LED oficial de Wuthering Waves producido en colaboración oficial con Kuro Games. Enmarcado en una sólida estructura de madera con acabado clásico en tono nogal, cuenta con un panel frontal multicapa de alta definición y efecto de profundidad visual tipo diorama. Al encender la iluminación integrada, se proyecta un cálido resplandor nocturno que realza de manera impresionante la silueta y los tonos celestes del personaje, la luna llena y las aves sobre las ramas florales. Una pieza ornamental sofisticada y envolvente para dormitorios, escritorios o vitrinas de colección de Solaris-3. Producto oficial con licencia de Kuro Games. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Acrílico Temático de Resonadores Despertar',
        game: 'Wuthering Waves',
        price: 48.00,
        gallery: [
            'img/Wuwa/Serie Lámpara en el Espejismo/img_1793944881.png'
        ],
        desc: 'Lámina artística shikishi en acrílico coleccionable oficial de Wuthering Waves perteneciente a la serie temática del despertar de resonadores, producida en colaboración oficial con Kuro Games. Elaborada sobre panel acrílico rígido de alta densidad con bordes pulidos y biselados, cuenta con una impresión en alta definición a todo color complementada con elegantes detalles de tipografía caligráfica metalizada y marcos translúcidos. Presenta impactantes ilustraciones panorámicas de combate y resonancia de personajes destacados en plena acción. Una pieza de exhibición refinada, resistente y muy duradera, ideal para lucir en caballetes de escritorio, vitrinas o estanterías. Producto oficial con licencia de Kuro Games. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Cojín de Felpa Serie Colaboración YUE XIN MEOW',
        game: 'Wuthering Waves',
        price: 75.00,
        gallery: [
            'img/Wuwa/YUE XIN MEOW/img_1793945156.png'
        ],
        desc: 'Cojín de felpa coleccionable oficial de Wuthering Waves perteneciente a la línea conmemorativa en colaboración con YUE XIN MEOW, producido con licencia oficial de Kuro Games. Diseñado con una tierna silueta troquelada con orejas de gato, está confeccionado en tela de felpa elástica ultrasuave al tacto y relleno de algodón PP de alta resiliencia que conserva su forma y volumen. Presenta una vibrante impresión digital en alta definición que plasma adorables ilustraciones en estilo chibi de los resonadores interactuando con gatitos sobre coloridos fondos temáticos en tonos pastel. Una pieza decorativa acogedora, cómoda y con acabados de primera calidad, ideal para colocar en camas, sofás o sillas de juego. Producto oficial con licencia de Kuro Games. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Colgante de Felpa Serie Colaboración YUE XIN MEOW',
        game: 'Wuthering Waves',
        price: 56.00,
        gallery: [
            'img/Wuwa/YUE XIN MEOW/img_1793971457.png'
        ],
        desc: 'Colgante de felpa coleccionable oficial de Wuthering Waves perteneciente a la línea conmemorativa en colaboración con YUE XIN MEOW, producido con licencia oficial de Kuro Games. Confeccionado en felpa suave de textura aterciopelada y bordados de alta precisión, presenta un diseño adorable y cómico de gatitos personificados con rasgos, peinados, cuernos y accesorios icónicos de los resonadores en poses divertidas. Incluye una argolla metálica resistente en la parte superior, perfecta para lucir en mochilas, bolsos, estuches o llaves. Un accesorio tierno, ligero y lleno de personalidad para los seguidores de Solaris-3. Producto oficial con licencia de Kuro Games. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Sujetador de Teléfono en Acrílico Serie Colaboración YUE XIN MEOW',
        game: 'Wuthering Waves',
        price: 45.00,
        gallery: [
            'img/Wuwa/YUE XIN MEOW/img_1793971501.png'
        ],
        desc: 'Sujetador y correa colgante para teléfono móvil en acrílico oficial de Wuthering Waves perteneciente a la línea conmemorativa en colaboración con YUE XIN MEOW, producido con licencia oficial de Kuro Games. Fabricado en lámina acrílica de alta densidad con bordes redondeados y acabado transparente, presenta adorables ilustraciones en estilo chibi de los resonadores acompañados de gatitos sobre fondos con tipografías coloridas en tonos pastel. Incluye cordones de sujeción resistentes con terminales ajustables para llevar el móvil cómodamente colgado o sujeto a la mano. Un accesorio práctico, moderno y muy vistoso para personalizar el smartphone con el encanto de Solaris-3. Producto oficial con licencia de Kuro Games. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Acrílico Serie Colaboración YUE XIN MEOW',
        game: 'Wuthering Waves',
        price: 46.00,
        gallery: [
            'img/Wuwa/YUE XIN MEOW/img_1793972993.png'
        ],
        desc: 'Figura de acrílico coleccionable oficial de Wuthering Waves perteneciente a la línea conmemorativa en colaboración con YUE XIN MEOW, producida con licencia oficial de Kuro Games. Elaborada en metacrilato acrílico de alta densidad y excelente transparencia con corte láser preciso y bordes pulidos, presenta simpáticas ilustraciones en estilo chibi de los resonadores acompañados de tiernos gatitos interactuando en divertidas situaciones cotidianas. El conjunto se compone de una placa de personaje multicapa y una base decorativa a juego en tonos pastel con motivos de huellas y marcos ilustrados. Perfecta para exhibir en escritorios, repisas o vitrinas de colección de Solaris-3. Producto oficial con licencia de Kuro Games. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Insignia Metálica Forma Gatito Serie Colaboración YUE XIN MEOW',
        game: 'Wuthering Waves',
        price: 20.00,
        gallery: [
            'img/Wuwa/YUE XIN MEOW/img_1793973019.png'
        ],
        desc: 'Insignia metálica coleccionable oficial de Wuthering Waves perteneciente a la serie conmemorativa en colaboración con YUE XIN MEOW, producida con licencia oficial de Kuro Games. Diseñada con una original silueta troquelada en forma de cabeza de gato, está fabricada en hojalata de alta resistencia con laminado protector brillante que realza los colores y previene arañazos. Presenta adorables ilustraciones en estilo chibi de los resonadores interactuando con simpáticos gatitos sobre fondos decorativos en tonos pastel. Dispone de un broche de imperdible metálico trasero firme y seguro, ideal para personalizar mochilas, bolsos, prendas o paneles de pines. Producto oficial con licencia de Kuro Games. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Insignia Lenticular Serie Colaboración YUE XIN MEOW',
        game: 'Wuthering Waves',
        price: 20.00,
        gallery: [
            'img/Wuwa/YUE XIN MEOW/img_1793973075.png'
        ],
        desc: 'Insignia coleccionable oficial de Wuthering Waves con efecto lenticular óptico perteneciente a la serie conmemorativa en colaboración con YUE XIN MEOW, producida con licencia oficial de Kuro Games. Fabricada sobre base metálica resistente con recubrimiento frontal de rejilla lenticular de alta precisión, genera una divertida transición visual con movimiento al cambiar el ángulo de visión, mostrando simpáticas animaciones y reacciones cómicas de gatitos personificados con elementos distintivos de los resonadores. Cuenta con sujeción posterior de imperdible metálico reforzado, perfecta para personalizar mochilas, bolsos, prendas o paneles de exhibición. Producto oficial con licencia de Kuro Games. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Paquete de Pegatinas Serie Colaboración YUE XIN MEOW',
        game: 'Wuthering Waves',
        price: 20.00,
        gallery: [
            'img/Wuwa/YUE XIN MEOW/img_1793973104.png'
        ],
        desc: 'Paquete de pegatinas troqueladas coleccionables oficial de Wuthering Waves perteneciente a la línea conmemorativa en colaboración con YUE XIN MEOW, producido con licencia oficial de Kuro Games. Impreso en vinilo adhesivo de alta calidad con laminado protector resistente a salpicaduras y desgaste, presenta simpáticas y expresivas ilustraciones estilo chibi de gatitos personificados con elementos característicos de los resonadores en escenas cotidianas y divertidas. Cuentan con un corte de precisión fácil de despegar, ideales para personalizar cuadernos, diarios, fundas de teléfonos, portátiles y accesorios. Producto oficial con licencia de Kuro Games. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Peluche Nesoberi Serie Lámpara en el Espejismo',
        game: 'Wuthering Waves',
        price: 94.00,
        gallery: [
            'img/Wuwa/Serie Lámpara en el Espejismo/img_1794070663.png'
        ],
        desc: 'Peluche coleccionable oficial de Wuthering Waves en pose acostada tipo nesoberi perteneciente a la serie Lámpara en el Espejismo, producido en colaboración oficial con Kuro Games. Confeccionado en tejido de felpa ultrasuave y agradable al tacto con relleno esponjoso de alta densidad, presenta minuciosos bordados en los ojos, expresiones y accesorios faciales, complementado con detalles estampados fieles a la vestimenta y peinado de cada resonador. Incluye como obsequio especial un posavasos en acrílico a juego con la ilustración del personaje correspondiente. Una pieza tierna, decorativa y apilable, perfecta para escritorios, camas o vitrinas de exhibición. Producto oficial con licencia de Kuro Games. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Acrílico Personaje Serie Lámpara en el Espejismo con Escenario',
        game: 'Wuthering Waves',
        price: 76.00,
        gallery: [
            'img/Wuwa/Serie Lámpara en el Espejismo/img_1794071918.png'
        ],
        desc: 'Figura de acrílico coleccionable oficial de Wuthering Waves perteneciente a la serie Lámpara en el Espejismo, producida en colaboración oficial con Kuro Games. Elaborada en metacrilato acrílico de alta densidad y óptima transparencia con corte láser de precisión y bordes pulidos, exhibe una espectacular composición diorama con los resonadores en plena liberación de poder frente a un imponente fondo escénico detallado con efectos elementales y arquitectónicos. Incluye una sólida base decorativa a juego grabada con el nombre del personaje y motivos ornamentales dinámicos. Una pieza de exhibición imponente y de gran formato para vitrinas, escritorios o estanterías. Producto oficial con licencia de Kuro Games. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Tarjeta Tridimensional Serie Lámpara en el Espejismo',
        game: 'Wuthering Waves',
        price: 35.00,
        gallery: [
            'img/Wuwa/Serie Lámpara en el Espejismo/img_1794071974.png'
        ],
        desc: 'Tarjeta decorativa tridimensional coleccionable oficial de Wuthering Waves perteneciente a la serie temática Mengzhou Huaying, producida en colaboración oficial con Kuro Games. Elaborada con múltiples capas de papel especial de alto gramaje y corte láser de alta precisión, genera un cautivador efecto diorama con volumen y profundidad visual dentro de un marco ornamental de inspiración oriental tradicional. Presenta hermosas ilustraciones a todo color en alta resolución de los resonadores rodeados de elementos etéreos, nubes estilizadas y motivos de combate característicos. Un artículo de colección delicado y elegante, perfecto para exhibir en estanterías, escritorios o vitrinas de Solaris-3. Producto oficial con licencia de Kuro Games. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Colgante en Acrílico con Borla Serie Lámpara en el Espejismo',
        game: 'Wuthering Waves',
        price: 44.00,
        gallery: [
            'img/Wuwa/Serie Lámpara en el Espejismo/img_1794072058.png'
        ],
        desc: 'Colgante decorativo oficial de Wuthering Waves perteneciente a la serie temática Mengzhou Huaying, producido en colaboración oficial con Kuro Games. Elaborado en lámina acrílica de alta densidad con acabados translúcidos y corte de precisión, presenta a los resonadores en detalladas ilustraciones de estilo oriental tradicional con fondos atmosféricos. El diseño se complementa con un elegante cordón superior de suspensión, cuentas ornamentales de imitación jade y una fina borla sedosa de caída fluida en la parte inferior a juego con la paleta de color del personaje. Un adorno tradicional y sofisticado, ideal para colgar en mochilas, bolsos, paredes o vehículos. Producto oficial con licencia de Kuro Games. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Acrílico Panorámico Temático de Serie Lámpara en el Espejismo',
        game: 'Wuthering Waves',
        price: 50.00,
        gallery: [
            'img/Wuwa/Serie Lámpara en el Espejismo/img_1794072076.png'
        ],
        desc: 'Bloque decorativo en acrílico coleccionable oficial de Wuthering Waves, producido en colaboración oficial con Kuro Games. Elaborado en metacrilato acrílico macizo de alto grosor con excelente transmisión de luz y bordes perfectamente biselados y pulidos, lo que le permite sostenerse de pie sin necesidad de base adicional. Cuenta con una impresión de máxima nitidez a todo color en la cara posterior que genera un notable efecto de profundidad tridimensional sobre la superficie cristalina. Muestra magníficas ilustraciones panorámicas de resonadores en composiciones artísticas épicas con detalles de caligrafía y paisajes de fantasía. Una pieza sobria y elegante, perfecta para decorar escritorios, repisas o vitrinas de Solaris-3. Producto oficial con licencia de Kuro Games. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Shikishi Plegable Tipo Biombo Temático de Serie Lámpara en el Espejismo',
        game: 'Wuthering Waves',
        price: 45.00,
        gallery: [
            'img/Wuwa/Serie Lámpara en el Espejismo/img_1794072109.png'
        ],
        desc: 'Lámina artística coleccionable oficial de Wuthering Waves con estructura plegable estilo biombo oriental tradicional, producida en colaboración oficial con Kuro Games. Confeccionada en cartón rígido de alto gramaje con cantos finamente acabados y textura prémium, despliega una escena panorámica continua en varios paneles articulados que le permiten sostenerse de pie con gran estabilidad. Presenta exquisitas ilustraciones a todo color con detalles caligráficos orientales y acabados metalizados brillantes, capturando momentos reflexivos y ambientales de los resonadores en entornos de calma y belleza escénica. Una obra decorativa elegante y única para vitrinas, repisas o escritorios de coleccionistas de Solaris-3. Producto oficial con licencia de Kuro Games. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Caja de Regalo Temática Resonador Jingran',
        game: 'Wuthering Waves',
        price: 280.00,
        gallery: [
            'img/Wuwa/Serie Lámpara en el Espejismo/img_1794072216.png'
        ],
        desc: 'Edición conmemorativa de caja de regalo temática de colección de Wuthering Waves, producida en colaboración oficial con Kuro Games. Presentada en un empaque rígido prémium con solapa de cordón y sellos ornamentales de estilo oriental clásico, este conjunto reúne una exclusiva selección de artículos temáticos del personaje: un acrílico con escenario detallado, un colgante ornamental tradicional con borla y monedas decorativas, una insignia lenticular con marco dinámico, una tarjeta conmemorativa holográfica y un broche decorativo chibi con detalles en relieve. Un conjunto de lujo imprescindible con acabados de la más alta calidad, ideal para coleccionistas devotos del universo de Solaris-3. Producto oficial con licencia de Kuro Games. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Caja de Regalo Temática Resonador Qingxiao',
        game: 'Wuthering Waves',
        price: 280.00,
        gallery: [
            'img/Wuwa/Serie Lámpara en el Espejismo/img_1794072369.png'
        ],
        desc: 'Edición conmemorativa de caja de regalo temática de colección de Wuthering Waves, producida en colaboración oficial con Kuro Games. Presentada en un lujoso estuche rígido de estilo tradicional oriental en tonalidades celestes y níveas, reúne una selecta colección de artículos temáticos del personaje: un acrílico con escenario dinámico detallado con efectos etéreos de viento y dragón, un colgante ornamental tradicional con borla y disco grabado estilo jade, una insignia ovalada con marco brillante, una tarjeta artística conmemorativa en alta definición y un broche decorativo chibi con detalles en relieve. Un conjunto de gran valor estético e imprescindible para coleccionistas y seguidores devotos de Solaris-3. Producto oficial con licencia de Kuro Games. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Acrílico Retrato de Serie Lámpara en el Espejismo',
        game: 'Wuthering Waves',
        price: 52.00,
        gallery: [
            'img/Wuwa/Serie Lámpara en el Espejismo/img_1794072403.png'
        ],
        desc: 'Bloque decorativo en acrílico coleccionable oficial de Wuthering Waves con diseño de retrato de resonador, producido en colaboración oficial con Kuro Games. Elaborado en metacrilato acrílico sólido de alto grosor con bordes pulidos y biselados de máxima transparencia, permitiendo su exhibición de pie sin necesidad de soporte adicional. Presenta una impresión en alta definición a doble cara o por capas que aporta un atractivo efecto tridimensional y de profundidad visual, mostrando primeros planos refinados de los resonadores junto a sus nombres en caligrafía estilizada y sutiles fondos atmosféricos. Una pieza sobria y distinguida, perfecta para decorar vitrinas, escritorios o estanterías de colección de Solaris-3. Producto oficial con licencia de Kuro Games. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Insignia Metálica con Efecto Holográfico Doble Retrato de Serie Lámpara en el Espejismo',
        game: 'Wuthering Waves',
        price: 20.00,
        gallery: [
            'img/Wuwa/Serie Lámpara en el Espejismo/img_1794072456.png'
        ],
        desc: 'Insignia metálica coleccionable oficial de Wuthering Waves con acabado holográfico doble, producida en colaboración oficial con Kuro Games. Fabricada en hojalata de alta resistencia con recubrimiento especial multicapa que combina destellos holográficos con efecto de brillo reflectante en el fondo, resaltando con viveza los retratos en primer plano de los resonadores en alta resolución. Incorpora un broche de imperdible metálico reforzado en la parte trasera, ideal para llevar en mochilas, bolsos, prendas o lucir en paneles de colección. Un artículo elegante, ligero y muy vistoso para los seguidores de Solaris-3. Producto oficial con licencia de Kuro Games. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Insignia Metálica Serie Lámpara en el Espejismo',
        game: 'Wuthering Waves',
        price: 20.00,
        gallery: [
            'img/Wuwa/Serie Lámpara en el Espejismo/img_1794072510.png'
        ],
        desc: 'Insignia metálica coleccionable oficial de Wuthering Waves perteneciente a la serie temática Xuanfang Wanxiang, producida en colaboración oficial con Kuro Games. Fabricada en hojalata de alta resistencia con laminado protector brillante de excelente definición, exhibe retratos en plano medio de los resonadores en pose marcial acompañados de inscripciones caligráficas tradicionales sobre fondos con motivos etéreos y paisajes orientales. Cuenta con un broche de imperdible metálico reforzado en la parte trasera, idóneo para sujetar firmemente en mochilas, bolsos, chaquetas o paneles de exhibición. Una pieza clásica y elegante para seguidores del universo de Solaris-3. Producto oficial con licencia de Kuro Games. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Acrílico Personaje Serie Lámpara en el Espejismo',
        game: 'Wuthering Waves',
        price: 58.00,
        gallery: [
            'img/Wuwa/Serie Lámpara en el Espejismo/img_1794072531.png'
        ],
        desc: 'Figura de acrílico coleccionable oficial de Wuthering Waves perteneciente a la serie temática Xuanfang Wanxiang, producida en colaboración oficial con Kuro Games. Elaborada en metacrilato acrílico de alta densidad y excelente transparencia con corte láser preciso y bordes pulidos, presenta a los resonadores de cuerpo entero en pose de combate sobre un fondo escénico con elementos arquitectónicos de corte oriental y siluetas de pabellones tradicionales. Incluye una base poligonal ornamentada con patrones de celosía que asegura una perfecta estabilidad al exhibirla. Una pieza de gran porte y belleza visual, ideal para vitrinas, escritorios o estanterías de coleccionistas de Solaris-3. Producto oficial con licencia de Kuro Games. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Bolso Tote Serie Colaboración GLOBAL WORK',
        game: 'Wuthering Waves',
        price: 188.00,
        gallery: [
            'img/Wuwa/Ropa/img_1794152656.png'
        ],
        desc: 'Bolso de hombro tipo tote bag coleccionable oficial de Wuthering Waves perteneciente a la línea de moda en colaboración con la reconocida marca japonesa GLOBAL WORK, producido con licencia oficial de Kuro Games. Confeccionado en lona de algodón de alta resistencia con costuras reforzadas en las asas para soportar peso de uso cotidiano, cuenta con un práctico sistema de cierre ajustable fruncido mediante cordones decorativos en tono contrastante. Luce un bordado frontal de alta definición con un parche heráldico tradicional y motivos estilizados de golondrina inspirados en los resonadores. Una prenda de moda urbana versátil, resistente y sofisticada para el día a día. Producto oficial con licencia de Kuro Games. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Gorra Serie Colaboración GLOBAL WORK',
        game: 'Wuthering Waves',
        price: 158.00,
        gallery: [
            'img/Wuwa/Ropa/img_1794152687.png'
        ],
        desc: 'Gorra clásica coleccionable oficial de Wuthering Waves perteneciente a la línea de moda en colaboración con la prestigiosa marca japonesa GLOBAL WORK, producida con licencia oficial de Kuro Games. Confeccionada en sarga de algodón prémium de textura suave y gran transpirabilidad, presenta una estructura de paneles con ojales de ventilación bordados, visera curva reforzada y una correa posterior ajustable para un calce cómodo y personalizado. Luce un sutil y sofisticado bordado frontal de alta definición inspirado en los resonadores. Una prenda versátil, moderna y de corte minimalista ideal para el uso diario o completar atuendos urbanos. Producto oficial con licencia de Kuro Games. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Polera con Capucha Serie Colaboración GLOBAL WORK',
        game: 'Wuthering Waves',
        price: 349.00,
        gallery: [
            'img/Wuwa/Ropa/img_1794152891.png'
        ],
        desc: 'Polera con capucha de corte holgado oficial de Wuthering Waves perteneciente a la exclusiva colección de moda urbana en colaboración con la reconocida marca japonesa GLOBAL WORK, producida con licencia oficial de Kuro Games. Confeccionada en mezcla prémium de algodón pesado y forro suave de gran calidez y comodidad al vestir, cuenta con capucha espaciosa, hombros caídos y acabados acanalados elásticos en puños y pretina. Destaca por una imponente gráfica artística en la espalda con serigrafía de alta durabilidad que plasma la silueta del dragón de Huanglong integrada en un paisaje estilizado, complementada con detalles estampados temáticos a lo largo de las mangas. Una prenda de diseño vanguardista y confort prémium para lucir la estética de Solaris-3. Producto oficial con licencia de Kuro Games. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Polera Cuello Redondo Serie Colaboración GLOBAL WORK',
        game: 'Wuthering Waves',
        price: 259.00,
        gallery: [
            'img/Wuwa/Ropa/img_1794152930.png'
        ],
        desc: 'Polera de cuello redondo oficial de Wuthering Waves perteneciente a la exclusiva colección de moda urbana en colaboración con la reconocida marca japonesa GLOBAL WORK, producida con licencia oficial de Kuro Games. Confeccionada en tejido de punto prémium con mezcla de algodón de textura suave y gran transpirabilidad, presenta un calce relajado de hombros ligeramente caídos junto a cuello, puños y basta en canalé elástico reforzado. Destaca por una exquisita ilustración frontal a la altura del pecho inspirada en la pintura oriental tradicional de aguadas, combinando montañas brumosas, golondrinas al vuelo y refinados detalles caligráficos en dorado. Una prenda versátil, sofisticada y confortable para vestir el estilo único de Solaris-3. Producto oficial con licencia de Kuro Games. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Polo Manga Corta Serie Colaboración GLOBAL WORK',
        game: 'Wuthering Waves',
        price: 149.00,
        gallery: [
            'img/Wuwa/Ropa/img_1794152977.png'
        ],
        desc: 'Polo de manga corta oficial de Wuthering Waves perteneciente a la exclusiva colección de moda urbana en colaboración con la reconocida marca japonesa GLOBAL WORK, producido con licencia oficial de Kuro Games. Confeccionado en algodón prémium de alto gramaje, suave al tacto y sumamente transpirable, presenta un corte holgado de estilo relajado con cuello redondo reforzado para mantener su forma con el uso cotidiano. Destaca por su sobrio y elegante bordado en la espalda con el emblema estilizado del dragón de Huanglong junto a la tipografía temática del resonador, brindando un acabado textil de gran durabilidad y relieve. Una prenda casual, moderna y versátil para lucir el universo de Solaris-3. Producto oficial con licencia de Kuro Games. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Figura Mornye 1/6',
        game: 'Wuthering Waves',
        price: 1100.00,
        gallery: [
            'img/Wuwa/Figura Escala/img_1794153066.png'
        ],
        desc: 'Figura a escala 1/6 oficial de Mornye de Wuthering Waves, fabricada por la prestigiosa casa Hobby Sakura en colaboración oficial con Kuro Games. Esculpida en PVC y ABS de alta calidad con acabados prémium y pintura de gran precisión, representa fielmente a la investigadora en una pose elegante y reflexiva suspendida en el aire, destacando la fluidez de su larga cabellera con tonalidades degradadas, el delicado halo celestial que corona su cabeza y la meticulosa textura de su bata de laboratorio con detalles dorados y accesorios característicos. Incluye una base soporte diseñada a juego que garantiza total firmeza y dinamismo visual. Una pieza de exhibición imprescindible y de máximo nivel de detalle para coleccionistas devotos de Solaris-3. Producto oficial con licencia de Kuro Games. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Insignia Metálica BP01 Serie Duelo',
        game: 'Wuthering Waves',
        price: 24.00,
        gallery: [
            'img/Wuwa/Extra/img_1794153547.png'
        ],
        desc: 'Insignia metálica coleccionable oficial de Wuthering Waves perteneciente a la serie conmemorativa Duelo (BP01), producida en colaboración oficial con Kuro Games. Fabricada en hojalata de alta calidad con acabado multicapa brillante y efecto perlado reflectante, resalta con extraordinaria nitidez los retratos dinámicos de los resonadores en ilustraciones oficiales de batalla. Incorpora un seguro sistema de cierre por broche de imperdible metálico en la parte posterior, resultando perfecta para personalizar mochilas, bolsos, estuches o decorar tableros de colección de itabags. Un accesorio distintivo, compacto y de gran impacto visual para los seguidores de Solaris-3. Producto oficial con licencia de Kuro Games. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Tapete de Juego TCG Serie Duelo Volumen 1',
        game: 'Wuthering Waves',
        price: 60.00,
        gallery: [
            'img/Wuwa/Extra/img_1794153562.png'
        ],
        desc: 'Tapete de juego oficial para cartas coleccionables (TCG) y alfombrilla de escritorio de Wuthering Waves perteneciente a la primera entrega de la serie Duelo, producido en colaboración oficial con Kuro Games. Confeccionado con superficie de microfibra de tela ultra suave de baja fricción que facilita el deslizamiento preciso y la protección de cartas o ratón, complementado con una base de caucho natural antideslizante de gran agarre y bordes remallados reforzados que evitan el desgaste por fricción. Presenta impresionantes ilustraciones panorámicas en alta resolución de resonadores como Shorekeeper, Camellya y Encore, integrando las zonas delimitadas para juego de cartas y tipografías conmemorativas. Un complemento imprescindible y versátil para partidas competitivas de cartas o configuraciones de escritorio en Solaris-3. Producto oficial con licencia de Kuro Games. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Morral Táctico de Hombro Serie Colaboración bilibili Goods',
        game: 'Wuthering Waves',
        price: 225.00,
        gallery: [
            'img/Wuwa/Ropa/img_1794153462.png'
        ],
        desc: 'Bolso morral táctico de hombro coleccionable oficial de Wuthering Waves perteneciente a la línea en colaboración con bilibili Goods, producido con licencia oficial de Kuro Games. Fabricado en tejido Oxford impermeable de alta resistencia al desgarro con paneles ripstop y detalles reflectantes, combina una estética técnica de estilo techwear con una funcionalidad urbana superior. Incorpora múltiples compartimentos organizadores internos y externos, correas de ajuste frontal con broches de hebilla rápida, tiradores de cuerda elástica bicolor, herrajes metálicos reforzados y cintas tejidas con el grabado tipográfico característico de Wuthering Waves. Incluye correa bandolera ancha y acolchada de longitud regulable para un transporte ergonómico y cómodo. Un accesorio moderno, utilitario y duradero para el día a día. Producto oficial con licencia de Kuro Games. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Caja Organizadora Multifuncional con Tapa en Acrílico Serie Colaboración bilibili Goods',
        game: 'Wuthering Waves',
        price: 82.00,
        gallery: [
            'img/Wuwa/Ropa/img_1794153636.png'
        ],
        desc: 'Caja organizadora decorativa coleccionable oficial de Wuthering Waves perteneciente a la línea en colaboración con bilibili Goods, producida con licencia oficial de Kuro Games. Diseñada con un cuerpo rígido de acabado aterciopelado prémium y una tapa superior fabricada en metacrilato acrílico de alta transparencia y resistencia. Presenta en la superficie frontal una exquisita ilustración temática de los resonadores en estilo artístico clásico medieval con marcos ornamentales y tipografía dorada en relieve, otorgando un efecto visual refinado y tridimensional. Es idónea para resguardar cartas coleccionables, dados, joyas, insignias metálicas o accesorios de escritorio. Un artículo elegante, práctico y de gran valor estético para los seguidores de Solaris-3. Producto oficial con licencia de Kuro Games. Tiempo estimado de importación: 2 a 3 meses.'
    },
    /* ------------------------------------------------------------------- ARK7000 ------------------------------------------------------------------------------------------------ */
    /* ------------------------------------------------------------------- ARK7000 ------------------------------------------------------------------------------------------------ */
    /* ------------------------------------------------------------------- ARK7000 ------------------------------------------------------------------------------------------------ */
    /* ------------------------------------------------------------------- ARK7000 ------------------------------------------------------------------------------------------------ */
    /* ------------------------------------------------------------------- ARK7000 ------------------------------------------------------------------------------------------------ */
    /* ------------------------------------------------------------------- ARK7000 ------------------------------------------------------------------------------------------------ */
    {
        name: 'Adorno de Arenas Movedizas Tipo Reloj de Arena Movimiento Reunión',
        game: 'Arknights',
        price: 110.00,
        gallery: [
            'img/Ark/Reunion Movement/img_1793666539.png'
        ],
        desc: 'Adorno decorativo coleccionable oficial de Arknights con mecanismo de arenas movedizas líquidas, producido en colaboración oficial con Hypergryph. Fabricado en acrílico transparente de alta densidad y cierre hermético a prueba de fugas, presenta una composición vertical de estilo reloj de arena que ilustra de forma simétrica el destino y evolución de Talulah dentro del Movimiento Reunión (Reunion Movement). Al girar la pieza, las partículas suspendidas fluyen lentamente creando una atmósfera visual dinámica y envolvente sobre el fondo ilustrado en alta nitidez. Ideal para lucir en escritorios, repisas o vitrinas de exhibición temática. Producto oficial con licencia de Hypergryph. Una pieza artística y conmemorativa imprescindible para seguidores de Terra. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Caja de Regalo Conmemorativa Talulah',
        game: 'Arknights',
        price: 200.00,
        gallery: [
            'img/Ark/Reunion Movement/img_1793666570.png'
        ],
        desc: 'Caja de regalo coleccionable de edición especial de Arknights temática de Talulah, perteneciente a la serie «Chispa» (What Lies Beneath the Ashes), producida en colaboración oficial con Hypergryph. Presentada en un empaque rígido de lujo con acabados en relieve y detalles metalizados, incluye una cuidada selección de artículos conmemorativos: un elegante reloj de bolsillo con cadena y grabados ornamentales en la tapa, un set de insignias metálicas poligonales con retratos en alta definición que narran su historia, un juego de postales conmemorativas con escenas clave y un soporte tipo marco ilustrado. Un set de categoría prémium indispensable para seguidores de la historia de Terra y admiradores de la líder del Movimiento Reunión. Producto oficial con licencia de Hypergryph. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Acrílico Escénico Efecto Espejo Tierra Helada y Chispa Talulah',
        game: 'Arknights',
        price: 88.00,
        gallery: [
            'img/Ark/Reunion Movement/img_1793719384.png'
        ],
        desc: 'Figura de colección oficial en acrílico multicapa de Arknights correspondiente a la serie temática «Tierra Helada y Chispa», producida en colaboración oficial con Hypergryph. Fabricada en acrílico de alta densidad con corte láser de gran precisión, destaca por su innovador panel de fondo poligonal con acabado de espejo semitransparente que revela retratos y escenas conmemorativas al iluminarse o según el ángulo de luz ambiental. En el plano frontal luce a Talulah envuelta en intensas llamas de combate sobre una base decorada con placa de título oficial. Una pieza artística y escénica imprescindible para lucir en escritorios, repisas o vitrinas. Producto oficial con licencia de Hypergryph. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Set de Insignias Acrílicas Tierra Helada y Chispa',
        game: 'Arknights',
        price: 45.00,
        gallery: [
            'img/Ark/Reunion Movement/img_1793719453.png'
        ],
        desc: 'Set de insignias acrílicas coleccionables oficiales de Arknights perteneciente a la serie temática «Tierra Helada y Chispa», producido en colaboración oficial con Hypergryph. Diseñadas con una llamativa silueta hexagonal y marco en relieve de bisel oscuro, presentan emblemas y símbolos icónicos vinculados a la historia de Talulah y el frente de batalla, elaborados con impresión de alta definición, efecto de profundidad visual y detalles que simulan chispas incandescentes. En el reverso incorporan un broche de sujeción firme ideal para lucir en mochilas, bolsos tácticos, gorras o tableros de exhibición. Producto oficial con licencia de Hypergryph. Un accesorio distintivo y cargado de simbolismo para todo comandante de Terra. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Set de Marcapáginas de Película Cuando Tu Alma Duele',
        game: 'Arknights',
        price: 85.00,
        gallery: [
            'img/Ark/Reunion Movement/img_1793722393.png'
        ],
        desc: 'Set coleccionable oficial de marcapáginas translúcidos de Arknights perteneciente a la serie temática «Cuando Tu Alma Duele», producido en colaboración oficial con Hypergryph. Fabricados en acetato de polímero tipo celuloide de alta durabilidad con marcos oscuros que imitan fotogramas de película cinematográfica, reproducen con extraordinaria nitidez escenas clave, momentos emotivos e ilustraciones históricas del universo de Terra. El conjunto se entrega protegido en una exclusiva caja metálica de almacenamiento estilo contenedor táctico con cierres laterales herméticos e insignia grabada en relieve. Perfecto para acompañar lecturas, cuadernos de notas o exhibir en marcos y vitrinas como piezas de arte en miniatura. Producto oficial con licencia de Hypergryph. Una joya nostálgica indispensable para todo comandante. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Acrílico Multifuncional con Clip Chibi Operadores',
        game: 'Arknights',
        price: 32.00,
        gallery: [
            'img/Ark/Reunion Movement/img_1793722632.png'
        ],
        desc: 'Adorno acrílico multifuncional coleccionable oficial de Arknights, producido en colaboración oficial con Hypergryph. Fabricado en acrílico transparente de alta definición con corte láser pulido, presenta entrañables ilustraciones en estilo chibi de personajes como Talulah, SilverAsh, Viviana y Horn, entre otros, acompañados por fondos temáticos ilustrados y una sólida base de soporte para exhibición en escritorios o repisas. Incorpora además en su estructura un práctico mecanismo posterior de clip que permite utilizarlo como soporte decorativo para notas, recordatorios, fotografías o tarjetas. Una pieza tierna, práctica y altamente coleccionable que combina utilidad y decoración para cualquier rincón de trabajo o estudio. Producto oficial con licencia de Hypergryph. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Placa Acrílica con Firma ¡Tiempo, Avanza!',
        game: 'Arknights',
        price: 42.00,
        gallery: [
            'img/Ark/Reunion Movement/img_1793722973.png'
        ],
        desc: 'Placa acrílica conmemorativa de colección oficial de Arknights perteneciente a la serie «¡Tiempo, avanza!», producida en colaboración oficial con Hypergryph. Fabricada en panel acrílico rígido de alta densidad con un elegante marco perimetral texturizado en tono oscuro, destaca por su impresión artística de alta definición que recrea una intensa escena de batalla con colores vivos, destellos de fuego y aves en vuelo. Su acabado brillante realza la profundidad visual de la composición, convirtiéndola en una pieza perfecta para exhibir sobre escritorios, estanterías o vitrinas de colección. Producto oficial con licencia de Hypergryph. Una obra decorativa indispensable para los entusiastas del universo de Terra. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Set de Fotos de Archivo Coleccionables ¡Tiempo, Avanza!',
        game: 'Arknights',
        price: 75.00,
        gallery: [
            'img/Ark/Reunion Movement/img_1793723128.png'
        ],
        desc: 'Set coleccionable oficial de tarjetas fotográficas conmemorativas de Arknights perteneciente a la serie temática «¡Tiempo, avanza!», producido en colaboración oficial con Hypergryph. Impresas sobre cartulina rígida de alta densidad con acabado satinado antirreflectante, cada fotografía captura escenas cinematográficas cruciales, momentos de combate y eventos dramáticos del lore de Terra con un marco perimetral oscuro de estilo expediente militar. Viene presentado en un exclusivo sobre contenedor de archivo clasificado de estética documental vintage con sellos oficiales de Hypergryph. Una colección documental nostálgica y artística ideal para coleccionistas, diarios visuales o marcos decorativos. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Set de Posavasos de Cuero PU Banquete de Nieve en Invierno Cálido',
        game: 'Arknights',
        price: 62.00,
        gallery: [
            'img/Ark/Reunion Movement/img_1793723385.png'
        ],
        desc: 'Set de posavasos coleccionables oficiales de Arknights perteneciente a la serie temática «Banquete de Nieve en Invierno Cálido», producido en colaboración oficial con Hypergryph. Confeccionados en cuero sintético PU de alta calidad con costuras perimetrales reforzadas, base antideslizante y superficie impermeable resistente al calor y a las manchas. El conjunto incluye cuatro piezas decorativas (tres circulares y una cuadrada con esquinas redondeadas) con hermosas ilustraciones a todo color que retratan a Viviana, SilverAsh y operadoras en cálidas escenas invernales. Un accesorio refinado, práctico y muy duradero para proteger superficies en el escritorio o el hogar con estilo oficial de Terra. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Placa Acrílica con Firma Conmemorativa Operadores Movimiento Reunión',
        game: 'Arknights',
        price: 42.00,
        gallery: [
            'img/Ark/Reunion Movement/img_1793723652.png'
        ],
        desc: 'Placa acrílica conmemorativa de colección oficial de Arknights, producida en colaboración oficial con Hypergryph. Fabricada en panel acrílico rígido de alta densidad y transparencia con marco perimetral de acabado fino, reproduce con extraordinaria vivacidad y nitidez las elegantes ilustraciones de archivo de operadores como SilverAsh, Viviana y Horn en sus atuendos especiales. Su superficie brillante y biselado pulido realzan los contrastes de iluminación y la riqueza visual de cada escena, convirtiéndola en un elemento decorativo de lujo ideal para escritorios, repisas o vitrinas de exhibición. Producto oficial con licencia de Hypergryph. Una pieza artística imprescindible para cualquier coleccionista de Terra. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Set de Libreta y Tarjeta Coleccionable Tocka',
        game: 'Arknights',
        price: 74.00,
        gallery: [
            'img/Ark/Reunion Movement/img_1793723812.png'
        ],
        desc: 'Set de libreta y papelería coleccionable oficial de Arknights correspondiente a la edición temática del operador Donghe, producido en colaboración oficial con Hypergryph. La funda está confeccionada en cuero sintético de alta resistencia en un sobrio tono verde militar con grabados en relieve de arquitectura clásica imperial y motivos ornamentales de Ursus. Cuenta con cierre de banda elástica ajustable con una chapa metálica decorativa estilo moneda conmemorativa antigua. Incluye una lámina artística coleccionable con acabado de postal clásica y estampas postales con la ilustración detallada del personaje en atuendo invernal de expedición. Un set funcional, elegante y cargado de narrativa para tomar notas o sumar a la colección de Terra. Producto oficial con licencia de Hypergryph. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Peluche de Gato Shanshan Pramanix Versión Campana Sagrada',
        game: 'Arknights',
        price: 115.00,
        gallery: [
            'img/Ark/Reunion Movement/img_1793724039.png'
        ],
        desc: 'Peluche coleccionable oficial de Arknights de la serie Felina Shanshan en su edición especial de Pramanix versión Campana Sagrada, producido en colaboración oficial con Hypergryph. Confeccionado en felpa extrasuave de alta densidad con relleno mullido indeformable, presenta un encantador diseño de felino blanco con ojos bordados en hilo de precisión, orejas con degradado cálido y el accesorio característico de cuerno y gema celeste. Luce la vestimenta ceremonial de doncella de Kjerag en tonos azul marino y blanco con detalles dorados, borlas y almohadillas bordadas en las patas. Ideal para abrazar, decorar camas o sumar un toque adorable y acogedor a cualquier estantería de colección. Producto oficial con licencia de Hypergryph. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Peluche Conejito Chen Alter Filo',
        game: 'Arknights',
        price: 65.00,
        gallery: [
            'img/Ark/Reunion Movement/img_1793724370.png'
        ],
        desc: 'Peluche coleccionable oficial de Arknights de la serie Conejito Shanshan en su edición especial de Ch\'en (Filo Carmesí), producido en colaboración oficial con Hypergryph. Elaborado en felpa suave de textura aterciopelada y relleno mullido indeformable, presenta un adorable diseño en forma de conejito con largas orejas erguidas, mirada seria y decidida bordada en hilo de alta precisión, y detalles faciales característicos. Luce un elegante uniforme táctico confeccionado a medida en tela real con cuello azul marino, detalles de botones dobles y una banda diagonal carmesí con borla colgante. Perfecto para colocar en repisas, escritorios o coleccionar junto al resto de la serie. Producto oficial con licencia de Hypergryph. Un artículo tierno, decorativo e imprescindible para los seguidores de Ch\'en y el universo de Terra. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Peluche Conejito Talulah',
        game: 'Arknights',
        price: 65.00,
        gallery: [
            'img/Ark/Reunion Movement/img_1793727461.png'
        ],
        desc: 'Peluche coleccionable oficial de Arknights de la serie Conejito Shanshan en su edición especial de Talulah, producido en colaboración oficial con Hypergryph. Confeccionado en felpa extrasuave con relleno esponjoso de alta resistencia, presenta un tierno diseño en forma de conejito con largas orejas erguidas, mirada intensa y decidida en tonos rojizos bordada con hilo de precisión, y el característico accesorio de corona oscura en una de sus orejas. Viste su emblemático atuendo de líder del Movimiento Reunión en tela real, combinando una túnica negra con detalles en blanco y un llamativo lazo carmesí al cuello. Perfecto para colocar en escritorios, estanterías o coleccionar junto a las demás piezas de la línea. Producto oficial con licencia de Hypergryph. Un artículo tierno, decorativo e imprescindible para fanáticos de Terra. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Peluche Conejito Virtuosa',
        game: 'Arknights',
        price: 65.00,
        gallery: [
            'img/Ark/Reunion Movement/img_1793727637.png'
        ],
        desc: 'Peluche coleccionable oficial de Arknights de la serie Conejito Shanshan en su edición especial de Arturia (Virtuosa), producido en colaboración oficial con Hypergryph. Fabricado en felpa suave y esponjosa de tonalidad grisácea con relleno mullido indeformable, presenta un encantador diseño en forma de conejito con largas orejas erguidas, mirada serena y contemplativa bordada en hilo de alta precisión, y un lazo negro decorativo en una de sus orejas. Viste su característico atuendo de concierto confeccionado a medida en tela real, combinando un elegante vestido oscuro con ribetes dorados y sobrotúnica blanca cruzada. Perfecto para exhibir en repisas, escritorios o coleccionar junto al resto de la serie. Producto oficial con licencia de Hypergryph. Una pieza entrañable y decorativa para los seguidores del universo de Terra. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Colgante Acrílico Certificación de Tránsito 44.0',
        game: 'Arknights',
        price: 35.00,
        variants: [
            { name: 'Unidad al Azar', price: 35.00 },
            { name: 'Caja Completa (14 Unidades)', price: 440.00 }
        ],
        gallery: [
            'img/Ark/Reunion Movement/img_1793727673.png'
        ],
        desc: 'Colgante acrílico coleccionable oficial de Arknights perteneciente a la serie «Certificación de Tránsito 44.0», producido en colaboración oficial con Hypergryph. Diseñado con una estética de credencial táctica de operador, cuenta con mosquetón metálico negro de alta durabilidad, cinta textil técnica grabada con el emblema de Rhodes Island y una placa acrílica transparente con impresión de alta resolución que retrata a operadores destacados como Lappland the Decadenza, Suzuran y Vulpisfoglia, entre otros. Disponible en formato de sobre sorpresa individual al azar (caja ciega) o en caja sellada con el set completo de 14 unidades sin repetir. Ideal para personalizar mochilas, estuches, llaves o exhibir en tableros de colección. Producto oficial con licencia de Hypergryph. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Colgante Acrílico Certificación de Tránsito 24.0',
        game: 'Arknights',
        price: 35.00,
        variants: [
            { name: 'Unidad al Azar', price: 35.00 },
            { name: 'Caja Completa (14 Unidades)', price: 440.00 }
        ],
        gallery: [
            'img/Ark/Reunion Movement/img_1793728129.png'
        ],
        desc: 'Colgante acrílico coleccionable oficial de Arknights perteneciente a la serie «Certificación de Tránsito 24.0», producido en colaboración oficial con Hypergryph. Diseñado con una marcada estética de credencial táctica de operador, cuenta con mosquetón metálico negro de alta resistencia, cinta textil técnica grabada con el emblema de Rhodes Island y una placa acrílica transparente con impresión de alta definición que retrata a operadores destacados como Ch\'en, Hoshiguma, Swire, Qiubai y Shirayuki, entre otros. Disponible en formato de sobre sorpresa individual al azar (caja ciega) o en caja sellada con la colección completa de 14 unidades sin repetir. Ideal para personalizar mochilas, bolsos, llaves o exhibir en paneles de colección. Producto oficial con licencia de Hypergryph. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Colgante Acrílico Certificación de Tránsito 56.0',
        game: 'Arknights',
        price: 35.00,
        variants: [
            { name: 'Unidad al Azar', price: 35.00 },
            { name: 'Caja Completa (14 Unidades)', price: 440.00 }
        ],
        gallery: [
            'img/Ark/Reunion Movement/img_1793728199.png'
        ],
        desc: 'Colgante acrílico coleccionable oficial de Arknights perteneciente a la serie «Certificación de Tránsito 56.0», producido en colaboración oficial con Hypergryph. Diseñado con una refinada estética de credencial táctica militar, incorpora un mosquetón metálico negro mate de alta resistencia, cinta técnica textil con el grabado de Rhodes Island y una placa de acrílico transparente de alta durabilidad con impresión en alta definición que retrata a personajes destacados como Talulah y Mechanist, entre otros operadores de Terra. Disponible en formato de sobre sorpresa individual al azar (caja ciega) o en caja sellada con el set completo de 14 unidades sin repetir. Ideal para colgar en llaves, bolsos, mochilas o exhibir en colecciones personales. Producto oficial con licencia de Hypergryph. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Paquete de Pegatinas ¡Tiempo, Avanza!',
        game: 'Arknights',
        price: 24.00,
        gallery: [
            'img/Ark/Reunion Movement/img_1793729059.png'
        ],
        desc: 'Paquete de pegatinas coleccionables oficiales de Arknights perteneciente a la serie temática «¡Tiempo, avanza!», producido en colaboración oficial con Hypergryph. Impresas sobre material adhesivo de alta calidad con acabado resistente al agua y a los roces cotidianos, presentan un variado repertorio de divertidas y tiernas ilustraciones en estilo chibi de Talulah, SilverAsh y múltiples operadores en situaciones cotidianas y de campamento. Incluye piezas individuales troqueladas con precisión a prueba de desgarros, ideales para personalizar fundas de móviles, cuadernos, laptops, termos o planificadores con un toque distintivo del universo de Terra. Producto oficial con licencia de Hypergryph. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Insignia Metálica con Efecto Doble Brillo Operadores Movimiento Reunión',
        game: 'Arknights',
        price: 24.00,
        gallery: [
            'img/Ark/Reunion Movement/img_1793729115.png'
        ],
        desc: 'Insignia metálica coleccionable oficial de Arknights con acabado de doble brillo holográfico, producida en colaboración oficial con Hypergryph. Fabricada sobre una base de aleación metálica de alta resistencia con recubrimiento protector brillante, destaca por su tratamiento especial de doble destello que refleja la luz de manera dinámica realzando cada detalle de la ilustración. La colección presenta retratos en alta definición de destacados operadores como SilverAsh, Viviana y Horn, entre otros, enmarcados por composiciones gráficas y tipografías temáticas de gran impacto visual. En el reverso incorpora un práctico broche de sujeción firme para lucir en mochilas, bolsos, estuches, prendas o tableros de pines. Producto oficial con licencia de Hypergryph. Un complemento elegante e indispensable para todo coleccionista de Terra. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Colgante Acrílico de Colección Operadores Serie Época',
        game: 'Arknights',
        price: 42.00,
        gallery: [
            'img/Ark/Reunion Movement/img_1793729141.png'
        ],
        desc: 'Colgante acrílico coleccionable oficial de Arknights perteneciente a la elegante línea conmemorativa de atuendos especiales, producido en colaboración oficial con Hypergryph. Fabricado en acrílico transparente de alta densidad con bordes biselados pulidos, presenta ilustraciones en alta definición de operadores destacados como SilverAsh, Viviana y Horn en atuendos formales y de gala. El diseño incorpora un mosquetón metálico con silueta estilizada, argolla de conexión reforzada y una correa decorativa semitransparente con tipografía conmemorativa en relieve. Un accesorio distintivo y refinado, perfecto para personalizar bolsos, mochilas, estuches o exhibir en vitrinas de colección. Producto oficial con licencia de Hypergryph. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Set de Postales Coleccionables Mensajero de Moda 26.0',
        game: 'Arknights',
        price: 40.00,
        gallery: [
            'img/Ark/Reunion Movement/img_1793729278.png'
        ],
        desc: 'Set coleccionable oficial de postales artísticas de Arknights perteneciente a la serie temática «Mensajero de Moda 26.0», producido en colaboración oficial con Hypergryph. Impresas sobre cartulina gráfica de alto gramaje con acabado texturizado premium, presentan un diseño editorial inspirado en portadas de revistas de alta costura de Terra con operadores como SilverAsh, Viviana y Horn, entre otros. El set incluye postales a gran escala con ilustraciones a todo color y fichas monocromáticas de estilo catálogo de moda con detalles y conceptos de atuendos en el reverso. Perfecto para coleccionistas, enmarcar en cuadros decorativos o incluir en agendas y paneles de exhibición. Producto oficial con licencia de Hypergryph. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Set de Postales Expediente de Personal 25.0',
        game: 'Arknights',
        price: 60.00,
        gallery: [
            'img/Ark/Reunion Movement/img_1793729649.png'
        ],
        desc: 'Set coleccionable oficial de postales artísticas de Arknights perteneciente a la serie temática «Expediente de Personal 25.0», producido en colaboración oficial con Hypergryph. Impresas sobre cartulina rígida de alta densidad con acabado satinado antirreflectante, cada tarjeta reproduce el formato de archivo confidencial de recursos humanos de Rhodes Island, presentando a operadores clave como Talulah tanto en su pose estándar de incorporación como en su imponente ilustración de ascenso Élite 2. El conjunto incluye fichas adicionales con registros visuales, datos de archivo y retratos detallados de diversos operadores del universo de Terra. Perfecto para coleccionistas, diarios visuales o marcos decorativos. Producto oficial con licencia de Hypergryph. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Insignia Metálica Coleccionable de Personajes Movimiento Reunión',
        game: 'Arknights',
        price: 32.00,
        gallery: [
            'img/Ark/Reunion Movement/img_1793731473.png'
        ],
        desc: 'Insignia metálica coleccionable oficial de Arknights perteneciente a la serie temática de personajes, producida en colaboración oficial con Hypergryph. Fabricada sobre una resistente base de hojalata y aleación metálica con recubrimiento protector brillante de alta calidad, destaca por su impresión nítida a todo color con acabados vibrantes y tipografía conmemorativa de fondo. La colección presenta retratos detallados en dos versiones por personaje, incluyendo a Talulah, Donghe y combatientes de Ursus. En la parte posterior cuenta con un seguro broche de alfiler para lucir en mochilas, bolsos, chaquetas o exhibir en paneles de colección. Producto oficial con licencia de Hypergryph. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Acrílico de Personaje de Colección Movimiento Reunión',
        game: 'Arknights',
        price: 58.00,
        gallery: [
            'img/Ark/Reunion Movement/img_1793731487.png'
        ],
        desc: 'Figura decorativa en acrílico coleccionable oficial de Arknights perteneciente a la serie conmemorativa de operadores, producida en colaboración oficial con Hypergryph. Fabricada en panel acrílico transparente de alta densidad con corte láser de precisión y bordes completamente pulidos, reproduce con absoluta fidelidad y gran riqueza de color las ilustraciones oficiales de cuerpo completo de Talulah, Donghe y figuras clave de la trama. Incorpora una sólida base ensamblable con señalética temática de incorporación táctica para una exhibición estable y destacada sobre escritorios, estanterías o vitrinas. Una pieza visualmente imponente e indispensable para los seguidores del universo de Terra. Producto oficial con licencia de Hypergryph. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Peluche Serie Mochipico Specter y Gladiia',
        game: 'Arknights',
        price: 94.00,
        gallery: [
            'img/Ark/Peluche/img_1793542391.png'
        ],
        desc: 'Peluche coleccionable oficial de la serie Mochipico de Arknights, desarrollado en colaboración entre Hypergryph y FuRyu. Confeccionado en felpa suave de textura agradable al tacto con relleno esponjoso, finos detalles bordados en el rostro y recreación estilizada de los atuendos de operadoras como Gladiia y Specter en formato chibi con diseño compacto y tierno. Producto oficial con licencia. Ideal para acompañar tu espacio de trabajo, decorar estanterías o sumar a tu colección de cazadores abisales. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Libro de Arte Oficial Arknights Official Artworks Vol. 5',
        game: 'Arknights',
        price: 280.00,
        variants: [
            { name: 'Edición Estándar', price: 280.00 },
            { name: 'Edición Coleccionista', price: 450.00 }
        ],
        gallery: [
            'img/Ark/Coleccionables/img_1793543001.png',
            'img/Ark/Coleccionables/img_1793543100.png'
        ],
        desc: 'Libro de arte oficial conmemorativo Arknights Official Artworks Vol. 5 editado por Hypergryph. Una recopilación visual de gran formato con encuadernación de lujo, papel satinado de alto gramaje e ilustraciones de personajes, eventos, diseños conceptuales y escenarios de Terra en máxima resolución. Disponible en Edición Estándar y Edición Coleccionista (Collector\'s Edition), la cual incluye un estuche rígido exclusivo conmemorativo, cuadernillo especial de entrevistas y notas de producción, soporte acrílico de gran tamaño, tarjetas conmemorativas de operadores, marcapáginas decorativos y obsequios coleccionables temáticos. Producto oficial con licencia de Hypergryph. Imprescindible para seguidores del universo de Arknights. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Figura a Escala 1/7 Surtr Prelude to Transcendence',
        game: 'Arknights',
        price: 1050.00,
        gallery: [
            'img/Ark/Fiegura escala/img_1793543283.png'
        ],
        desc: 'Figura coleccionable oficial a escala 1/7 de la operadora Surtr en su versión Prelude to Transcendence (Preludio a la Trascendencia) de Arknights, fabricada por Myethos en colaboración con Hypergryph. Esculpida en PVC y ABS de alta gama con un nivel de detalle extraordinario, reproduce fielmente su elegante vestido blanco de caída fluida con ornamentos dorados de hojas de laurel, capa bermellón ondeante, cornamenta estilizada y su icónica espada reposando sobre un pedestal clásico de estilo arquitectónico grecorromano. Pintura prémium con degradados suaves en su cabellera carmesí y acabados translúcidos de máxima fidelidad. Producto oficial con licencia de Hypergryph. Una pieza central imprescindible para coleccionistas de alto nivel. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Figura a Escala 1/7 Skadi Waverider WR04',
        game: 'Arknights',
        price: 1100.00,
        gallery: [
            'img/Ark/Fiegura escala/img_1793543497.png'
        ],
        desc: 'Figura coleccionable oficial a escala 1/7 de la operadora Skadi en su atuendo veraniego Waverider WR04 de la colección Coral Coast de Arknights, producida por Good Smile Arts en colaboración con Hypergryph. Fabricada en PVC y ABS de máxima calidad, retrata a Skadi sentada sobre una base de arena costera finamente detallada con conchas marinas, acompañada de su funda táctica para instrumentos, sombrero playero y un flotador con diseño de orca. Presenta un esculpido meticuloso en los pliegues de su traje de baño, textura de la piel y acabado sedoso en su larga cabellera plateada. Producto oficial con licencia de Hypergryph. Una pieza imprescindible para los admiradores de los cazadores abisales y coleccionistas exigentes. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Figura a Escala 1/7 Amiya Jardín de las Estaciones',
        game: 'Arknights',
        price: 1150.00,
        gallery: [
            'img/Ark/Fiegura escala/img_1793543554.png'
        ],
        desc: 'Figura coleccionable oficial a escala 1/7 de la líder Amiya en su edición especial de atuendo de gala Jardín de las Estaciones de Arknights, fabricada por Myethos en colaboración con Hypergryph. Esculpida en PVC y ABS de gama prémium con una atención impecable en cada pliegue de su vestido en tonos turquesa y blanco degradado, ornamentos de coronas de flores, trenzas flotantes de gran longitud y báculo ceremonial con filigranas traslúcidas. Presenta un modelado delicado en la expresión facial y acabados sedosos en textura y pintura. Producto oficial con licencia de Hypergryph. Una pieza imprescindible y de máxima elegancia para la colección de cualquier Doctor de Rhodes Island. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Figura a Escala 1/7 Skadi the Corrupting Heart Ambience Synesthesia',
        game: 'Arknights',
        price: 1100.00,
        gallery: [
            'img/Ark/Fiegura escala/img_1793543731.png'
        ],
        desc: 'Figura coleccionable oficial a escala 1/7 de la operadora Skadi the Corrupting Heart en su versión temática de gala para el concierto Ambience Synesthesia, producida por APEX-TOYS en colaboración con Hypergryph. Fabricada en PVC y ABS de máxima calidad, reproduce con exquisito detalle su elegante vestido en blanco marfil con corsé ornamental dorado y detalles en carmesí, mangas traslúcidas de caída fluida, báculo ceremonial finamente esculpido y tocado floral sobre su sombrero característico. Presenta pintura multicapa de alta fidelidad con acabados satinados y degradados suaves en su larga cabellera plateada. Producto oficial con licencia de Hypergryph. Una pieza de exhibición imprescindible y de imponente elegancia para cualquier colección de Terra. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Libro de Arte Oficial Amiya\'s Photo Album',
        game: 'Arknights',
        price: 180.00,
        variants: [
            { name: 'Edición A', price: 180.00 },
            { name: 'Edición B', price: 180.00 }
        ],
        gallery: [
            'img/Ark/Coleccionables/img_1793547130.png',
            'img/Ark/Coleccionables/img_1793543833.png'
        ],
        desc: 'Libro de arte oficial conmemorativo de Arknights titulado «Amiya\'s Photo Album» (El álbum de fotos de Amiya), publicado por Hypergryph en colaboración con Tianwen Kadokawa. Presenta una cuidada edición de gran formato en papel satinado de alto gramaje con una vasta recopilación de ilustraciones conceptuales, escenas cotidianas y conmemorativas de operadoras como Kal\'tsit, Amiya y Rosmontis a lo largo del viaje por Terra. Disponible en Edición A y Edición B, cada una incluyendo obsequios temáticos coleccionables como láminas artísticas translúcidas, postales y marcapáginas exclusivos. Producto oficial con licencia de Hypergryph. Una pieza imprescindible para enriquecer la biblioteca de cualquier Doctor de Rhodes Island. Tiempo estimado de importación: 2 a 3 meses.'
    },
    /* ------------------------------------------------------------------- ANI8000 ------------------------------------------------------------------------------------------------ */
    /* ------------------------------------------------------------------- ANI8000 ------------------------------------------------------------------------------------------------ */
    /* ------------------------------------------------------------------- ANI8000 ------------------------------------------------------------------------------------------------ */
    /* ------------------------------------------------------------------- ANI8000 ------------------------------------------------------------------------------------------------ */
    /* ------------------------------------------------------------------- ANI8000 ------------------------------------------------------------------------------------------------ */
    /* ------------------------------------------------------------------- ANI8000 ------------------------------------------------------------------------------------------------ */
    {
        name: 'Peluche Esférico Mascotas Traviesas Aniimo',
        game: 'ANIIMO',
        price: 64.00,
        gallery: [
            'img/Aniimo/llaverotravies.png'
        ],
        desc: 'Peluche coleccionable en formato esférico / bola de las mascotas oficiales de Aniimo, producido por Pawprint Studio. Confeccionado en felpa ultra suave de alta calidad con bordados detallados en el rostro y elementos distintivos. Relleno de algodón PP de gran esponjosidad y firmeza, ideal para apretar, decorar escritorios o añadir a colecciones de peluches. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Insignia Metálica Mascotas Traviesas Aniimo',
        game: 'ANIIMO',
        price: 18.00,
        gallery: [
            'img/Aniimo/insigniareflecta.png'
        ],
        desc: 'Insignia / pin metálico circular con ilustración oficial de las mascotas coleccionables de Aniimo, producido por Pawprint Studio. Fabricado en hojalata de alta calidad con acabado brillante, impresión HD sobre fondo anaranjado e incluye broche de seguridad en la parte posterior. Ideal para personalizar mochilas, bolsos, estuches o itabags. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Etiqueta de Equipaje / Luggage Tag ANIIMO',
        game: 'ANIIMO',
        price: 40.00,
        gallery: [
            'img/Aniimo/Etiquetaequipaje.png'
        ],
        desc: 'Etiqueta de equipaje / identificador para maleta con silueta de camper oficial de ANIIMO, producido por Pawprint Studio. Confeccionada en cuero sintético PU de alta calidad con ilustración frontal impresa en HD, ventana trasera transparente con tarjeta de identificación de datos (nombre y teléfono) y correa de sujeción ajustable con hebilla metálica. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Insignia Metálica Circular ANIIMO',
        game: 'ANIIMO',
        price: 18.00,
        variants: [
            { name: 'Unidad', price: 18.00 },
            { name: 'Pack x5 Completo', price: 80.00 }
        ],
        gallery: [
            'img/Aniimo/insignia.5v.png'
        ],
        desc: 'Insignia metálica circular coleccionable oficial de ANIIMO, producida por Pawprint Studio. Fabricada en base metálica de alta calidad con impresión HD de las criaturas/mascotas del juego, acabado suave al tacto y enganche posterior de alfiler. Disponible por unidad individual o en pack con la colección completa de 5 personajes. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Marco de Acrílico para Fotos ANIIMO',
        game: 'ANIIMO',
        price: 28.00,
        variants: [
            { name: 'Unidad', price: 28.00 },
            { name: 'Pack x5 Completo', price: 126.00 }
        ],
        gallery: [
            'img/Aniimo/Marcoacrilic.png'
        ],
        desc: 'Marco de acrílico portafotos / marco exhibidor con diseño temático oficial de ANIIMO, producido por Pawprint Studio. Fabricado en acrílico transparente de alta definición con ranura para insertar fotos o photocards, bordes decorados con ilustraciones de criaturas/mascotas y base rígida de soporte. Disponible por unidad individual o en pack completo de 5 modelos. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Stand de Acrílico Multicapa Escenario ANIIMO',
        game: 'ANIIMO',
        price: 74.00,
        gallery: [
            'img/Aniimo/Setacrilicdiadepartida.png'
        ],
        desc: 'Set de diorama / standee de acrílico multicapa con diseño de escenario de estación / parada oficial de ANIIMO, producido por Pawprint Studio. Fabricado en acrílico transparente de alta definición con piezas encajables que incluyen fondo, letrero, banca y múltiples personajes/mascotas para armar una escena tridimensional completa sobre una base fija. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Estuche Carpeta para Billetes y Cards ANIIMO',
        game: 'ANIIMO',
        price: 34.00,
        gallery: [
            'img/Aniimo/capetasalida.png'
        ],
        desc: 'Estuche portadocumentos y organizador de tickets/cards estilo maleta con asa oficial de ANIIMO, producido por Pawprint Studio. Confeccionado en plástico rígido resistente con diseño impreso HD en tonos pasteles, ilustración central de los personajes, broche de cierre seguro y asa superior para fácil transporte. Ideal para almacenar y proteger tickets conmemorativos, boletos, sobres OPP y cards de colección. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Bolso Cosmetiquero Transparente ANIIMO',
        game: 'ANIIMO',
        price: 52.00,
        gallery: [
            'img/Aniimo/Setacrilicdiadepartida.png'
        ],
        desc: 'Bolso cosmetiquero transparente oficial de ANIIMO, producido por Pawprint Studio. Confeccionado en PVC/PU impermeable con ventana frontal transparente, ilustración HD de la escena de personajes en la estación, bordes reforzados en tono verde pastel y cierre de cremallera superior suave. Ideal para organizar artículos de cuidado personal, cosméticos o accesorios de viaje. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Gorro de Pescador ANIIMO',
        game: 'ANIIMO',
        price: 110.00,
        gallery: [
            'img/Aniimo/Sombreoropescador.png'
        ],
        desc: 'Gorro de pescador / sombrero tipo bucket oficial de ANIIMO, producido por Pawprint Studio. Confeccionado en algodón textil de alta calidad en tono azul claro grisáceo, con parche bordado de personaje en el ala, etiqueta temática central de la estación, detalles de bordado blanco y borde inferior con acabado deshilachado de estilo urbano y forro con patrón a rayas. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Peluche Mascotas ANIIMO',
        game: 'ANIIMO',
        price: 68.00,
        variants: [
            { name: 'Unidad A elección', price: 68.00 },
            { name: 'Set Completo (x3)', price: 182.00 }
        ],
        gallery: [
            'img/Aniimo/animo_pawprint_studio_peluches_mascotas.png'
        ],
        desc: 'Peluche coleccionable oficial de la serie ANIIMO de Pawprint Studio. Disponible en tres adorables personajes con textura afelpada ultrasuave, finos detalles bordados y acabados de alta calidad. Opción de compra individual o set completo de 3 unidades. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Set de Pins Esmaltados en Caja Decorativa ANIIMO',
        game: 'ANIIMO',
        price: 100.00,
        gallery: [
            'img/Aniimo/animo_pawprint_studio_set_pins_metalicos_mascotas_caja_ventana.png'
        ],
        desc: 'Set de pins esmaltados coleccionables oficiales de la serie ANIIMO de Pawprint Studio. Incluye insignias metálicas con acabado esmaltado de alta calidad y detalles vibrantes de las criaturas de ANIIMO, presentados en un empaque especial de exhibición tipo diorama. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Llavero Acrílico Mascotas ANIIMO',
        game: 'ANIIMO',
        price: 34.00,
        variants: [
            { name: 'Unidad (A elección)', price: 34.00 },
            { name: 'Pack Completo (x3)', price: 91.00 }
        ],
        gallery: [
            'img/Aniimo/animo_pawprint_studio_llaveros_acrilicos_mascotas.png'
        ],
        desc: 'Llavero acrílico coleccionable oficial de la serie ANIIMO de Pawprint Studio. Fabricado en acrílico transparente de alta durabilidad con impresión a doble cara de alta resolución y mosquetón metálico para sujetar a llaves o bolsos. Opción de compra individual o pack completo de 3 unidades. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Alfombra Decorativa de Piso',
        game: 'ANIIMO',
        price: 220.00,
        gallery: [
            'img/Aniimo/animo_pawprint_studio_alfombra_alfombrilla.png'
        ],
        desc: 'Alfombra decorativa de piso oficial de la serie ANIIMO de Pawprint Studio. Diseño troquelado con ilustración de mascota recostada sobre césped verde, elaborada en tejido afelpado de alta densidad suave al tacto y base antideslizante para mayor seguridad. Ideal para dormitorio o zona de descanso. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Set de Clips Decorativos ANIIMO',
        game: 'ANIIMO',
        price: 22.00,
        gallery: [
            'img/Aniimo/animo_pawprint_studio_set_clips_marcadores_acrilicos_mascotas.png'
        ],
        desc: 'Set de clips decorativos coleccionables oficiales de la serie ANIIMO de Pawprint Studio. Incluye diversos diseños de las criaturas de ANIIMO en un soporte de libreta/exhibidor temático. Impresión de alta definición con acabado brillante y resistente. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Títeres de Mano de Peluche ANIIMO',
        game: 'ANIIMO',
        price: 64.00,
        variants: [
            { name: 'Unidad (A elección / Aleatorio)', price: 64.00 },
            { name: 'Set Completo (x2)', price: 115.00 }
        ],
        gallery: [
            'img/Aniimo/animo_pawprint_studio_titeres_guantes_limpieza_mascotas.png'
        ],
        desc: 'Títeres de mano de peluche oficiales de la serie ANIIMO de Pawprint Studio. Elaborados en felpa suave de alta calidad con acabados bordados, ideales para entretenimiento, decoración o colección. Disponibles en dos adorables modelos. Opción de compra individual o set completo de 2 unidades. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    /* ------------------------------------------------------------------- GF11000 ------------------------------------------------------------------------------------------------ */
    /* ------------------------------------------------------------------- GF11000 ------------------------------------------------------------------------------------------------ */
    /* ------------------------------------------------------------------- GF11000 ------------------------------------------------------------------------------------------------ */
    /* ------------------------------------------------------------------- GF11000 ------------------------------------------------------------------------------------------------ */
    /* ------------------------------------------------------------------- GF11000 ------------------------------------------------------------------------------------------------ */
    /* ------------------------------------------------------------------- GF11000 ------------------------------------------------------------------------------------------------ */
    {
        name: 'Insignia Táctica de Goma PVC Serie Accompanying',
        game: 'Girls Frontline',
        price: 22.00,
        gallery: [
            'img/GFL/Insignia/Insgniapcv1.png',
            'img/GFL/Insignia/insigniapcv2.png'
        ],
        desc: 'Insignia táctica fabricada en goma de PVC flexible oficial de Girls Frontline, producida por SUNBORN. Diseñada con respaldo de velcro para adherir a mochilas, chaquetas o equipo táctico. Disponible en modelos como copos de nieve con orejas de conejo, placa ELMO, planeta decorativo y logo del escuadrón DEFY. Impresión en relieve con excelente durabilidad. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Insignia Metálica Circular de Personajes',
        game: 'Girls Frontline',
        price: 24.00,
        gallery: [
            'img/GFL/Insignia/insgpj.png'
        ],
        desc: 'Insignia metálica circular coleccionable oficial de Girls Frontline, producida por SUNBORN. Cuenta con acabados de alta definición e ilustraciones detalladas de personajes como Groza, Cheeta, Colphne, Tololo, Nemesis, Littara, Mayung, ar, Ksenia, Peritya, Mosinnagant, Sabrina, Qiongyu, Daiyan, Nagant y Vepley. Incluye enganche posterior de alfiler. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Insignia Holográfica Doble Serie Heatwave Memory 2026',
        game: 'Girls Frontline',
        price: 24.00,
        variants: [
            { name: 'Unidad (Al azar)', price: 24.00 },
            { name: 'Caja Completa / Pack de 10', price: 216.00 }
        ],
        gallery: [
            'img/GFL/Insignia/ingiginapj2.png'
        ],
        desc: 'Insignia metálica coleccionable con efecto doble destello/holográfico de la serie "Heatwave Memory 2026" oficial de Girls Frontline, producida por SUNBORN. Formato blind box (sobre sorpresa al azar). Incluye a personajes como Persicaria, Soppo, AR-15, AK-12, Undine, Klukai, Jefuty, Cheyanne, M4A1 y Lige. Disponible en unidad individual al azar o en pack completo de 10 unidades. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Insignia Metálica Doble Destello Serie Frontline Imprint',
        game: 'Girls Frontline',
        price: 28.00,
        gallery: [
            'img/GFL/Insignia/ingnsniav4.png'
        ],
        desc: 'Insignia metálica de hojalata con acabado especial doble destello de la serie "Frontline Imprint" oficial de Girls Frontline, producida por SUNBORN. Impresión de alta resolución con efectos de brillo holográfico/brillante. Disponible en diseños de personajes como Leva, Klukai, Makiatto y Qiuhua. Incluye enganche posterior de alfiler. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Insignia Metálica Doble Destello Klukai',
        game: 'Girls Frontline',
        price: 28.00,
        gallery: [
            'img/GFL/Insignia/insigniakuklai.png'
        ],
        desc: 'Insignia metálica coleccionable con acabado especial de doble destello de Klukai (HK416) en su versión de traje de baño "Azure Orbit", oficial de Girls Frontline, producida por SUNBORN. Impresión de alta calidad sobre soporte metálico duradero con enganche posterior de alfiler. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Insignia Metálica Doble Destello Lainie',
        game: 'Girls Frontline',
        price: 28.00,
        gallery: [
            'img/GFL/Insignia/insignialaine.png'
        ],
        desc: 'Insignia metálica coleccionable con acabado especial de doble destello del personaje Lainie (Mirror Chrysalis & Caged Butterfly) oficial de Girls Frontline, producida por SUNBORN. Impresión de alta definición sobre soporte metálico duradero con enganche posterior de alfiler. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Set de Stickers Chibi Serie I.O.P Tactical Doll',
        game: 'Girls Frontline',
        price: 16.00,
        gallery: [
            'img/GFL/Stiker/stikverv4.png'
        ],
        desc: 'Paquete de stickers en versión Q (chibi) de la serie I.O.P Tactical Doll oficial de Girls Frontline, producido por SUNBORN. Cada paquete incluye 9 piezas de stickers troquelados de alta calidad con expresiones divertidas y variadas. Disponible en modelos temáticos de personajes como Krolik, Soppo, Astrea e Igret. Ideal para decorar cuadernos, laptops o accesorios. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Set de Tarjetas Fotográficas Coleccionables Serie Tender Whispers / Photo Card Set',
        game: 'Girls Frontline',
        price: 22.00,
        gallery: [
            'img/GFL/Cartas/SerieSweet.png'
        ],
        desc: 'Set de tarjetas fotográficas de colección de la serie Tender Whispers oficial de Girls Frontline, producido por SUNBORN. Impresas en papel fotográfico de alta calidad con efecto de marco estilo Polaroid y firmas metálicas impresas. Incluye variantes de personajes como Klukai, Makiatto y Groza en distintas poses e ilustraciones. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Boleto Holográfico',
        game: 'Girls Frontline',
        price: 22.00,
        gallery: [
            'img/GFL/Cartas/Ticket1.png'
        ],
        desc: 'Boleto coleccionable con efecto láser holográfico de la serie "Frontline Imprint" oficial de Girls Frontline, producido por SUNBORN. Impresión de alta definición con acabados iridiscentes que cambian con el brillo de la luz. Disponible en diseños de personajes como Klukai, Qiuhua, Makiatto y Leva. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Boleto Holográfico Vol. 2',
        game: 'Girls Frontline',
        price: 22.00,
        gallery: [
            'img/GFL/Cartas/ticket2.png'
        ],
        desc: 'Boleto coleccionable con efecto láser holográfico de la serie Frontline Imprint oficial de Girls Frontline, producido por SUNBORN. Impresión de alta resolución con acabados iridiscentes que reflejan la luz. Disponible en diseños de personajes como Helen, Lewis, Voymastina, Alva y Suomi. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Insignia Rectangular Serie After-School Operation',
        game: 'Girls Frontline',
        price: 24.00,
        gallery: [
            'img/GFL/Insignia/insgkloxt.png'
        ],
        desc: 'Insignia metálica rectangular de la serie "After-School Operation" oficial de Girls Frontline, producida por SUNBORN. Diseñada con estilo de cartas de juego e ilustraciones detalladas de personajes en uniforme escolar como OTs-14, Leva, Klukai, Cheyanne y Soppo. Incluye enganche posterior de alfiler. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Insignia Alva y Voymastina Mate con Relieve',
        game: 'Girls Frontline',
        price: 25.00,
        gallery: [
            'img/GFL/Insignia/insigniaALvayT.png'
        ],
        desc: 'Insignia metálica con acabado mate y textura en relieve de alta calidad oficial de Girls Frontline, producida por SUNBORN. Disponible en modelos de los personajes Alva y Voymastina con detalles tácticos y acabados de alta precisión. Incluye enganche posterior de alfiler. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Tarjeta Transparente Acrílica Festival de Música',
        game: 'Girls Frontline',
        price: 28.00,
        gallery: [
            'img/GFL/Acrilico/acrilyccuadro.png'
        ],
        desc: 'Tarjeta transparente de acrílico para tomar fotografías con marco temático del festival de música (Music Festival) oficial de Girls Frontline, producida por SUNBORN. Fabricada en acrílico cristalino con detalles impresos de la serie y cadena de perlas de colores para transportar como llavero o accesorio. Disponible en 3 modelos con diseños chibi de personajes. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Folder de Doble Capa Serie Tactical Doll',
        game: 'Girls Frontline',
        price: 32.00,
        gallery: [
            'img/GFL/Producto general/CArptea.png'
        ],
        desc: 'Folder organizador de doble capa con diseño temático de expediente confidencial de la serie Tactical Doll File oficial de Girls Frontline, producido por SUNBORN. Elaborado en Polipropileno (PP) de alta resistencia con detalles impresos en estampado plateado mate y dimensiones de 22x22 cm. Disponible en modelos con ilustraciones de personajes como Groza, Vepley, Tololo, Qiongyu, Cheeta, Peritya, Nemesis, Mayling, Charolic, Colphne, Sabrina y Sharkry. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    /* ------------------------------------------------------------------- NIKKE12000 ------------------------------------------------------------------------------------------------ */
    /* ------------------------------------------------------------------- NIKKE12000 ------------------------------------------------------------------------------------------------ */
    /* ------------------------------------------------------------------- NIKKE12000 ------------------------------------------------------------------------------------------------ */
    /* ------------------------------------------------------------------- NIKKE12000 ------------------------------------------------------------------------------------------------ */
    /* ------------------------------------------------------------------- NIKKE12000 ------------------------------------------------------------------------------------------------ */
    /* ------------------------------------------------------------------- NIKKE12000 ------------------------------------------------------------------------------------------------ */
    {
        name: 'Portacartas Deslizante Acrílico Alicia',
        game: 'Goddess of Victory: NIKKE',
        price: 42.00,
        gallery: [
            'img/Nikke/Colgante/Colgantealicia.png'
        ],
        desc: 'Llavero portacartas deslizante de acrílico con arte oficial de Alice en su versión Wonderland Bunny (Conejita del País de las Maravillas) perteneciente a la serie Nueva Esperanza de Goddess of Victory: NIKKE, producido por Shift Up / Level Infinite. Fabricado en acrílico multicapa de alta calidad con sistema de extracción para tarjetas fotográficas, photocards o pases de transporte, e incluye argolla metálica rosa con dije decorativo de zanahoria. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Insignia Metálica Chibi Meme "Crown"',
        game: 'Goddess of Victory: NIKKE',
        price: 22.00,
        gallery: [
            'img/Nikke/Insignia/pincrown.png'
        ],
        desc: 'Insignia / pin metálico circular con ilustración en arte chibi estilo meme de Crown oficial de Goddess of Victory: NIKKE, producido por Shift Up / Level Infinite. Fabricado en hojalata/aleación metálica con acabado brillante e impresión HD sobre fondo azul estrellado, e incluye cierre posterior tipo aguja de seguridad. Ideal para decorar mochilas, estuches, ropa o tableros de exhibición. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Amuleto Reflectante "Doro"',
        game: 'Goddess of Victory: NIKKE',
        price: 38.00,
        gallery: [
            'img/Nikke/Colgante/amuletoreflectante.png'
        ],
        desc: 'Llavero de material reflectante de la serie "Doro" temática veraniega oficial de Goddess of Victory: NIKKE, producido por Shift Up / Level Infinite. Diseñado en formato de silueta con cadena de bolitas metálica e incluye etiqueta con nombre en relieve ("DORO" / "ELDORO"). Fabricado con capas reflectantes de alta visibilidad, ideal para colgar en mochilas, bolsos o llaves. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Soporte Acrílico Giratorio Chibi',
        game: 'Goddess of Victory: NIKKE',
        price: 56.00,
        gallery: [
            'img/Nikke/Tema/alefigplaya.png'
        ],
        desc: 'Soporte acrílico giratorio coleccionable con arte chibi dinámico oficial de Goddess of Victory: NIKKE, producido por Shift Up / Level Infinite. Fabricado en acrílico transparente de alta durabilidad con base circular giratoria e impresión HD de alta fidelidad. Permite apreciar múltiples piezas y personajes en perspectiva 360 grados. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Peluche Llavero Chibi',
        game: 'Goddess of Victory: NIKKE',
        price: 92.00,
        gallery: [
            'img/Nikke/Colgante/peluchehormi.png'
        ],
        desc: 'Llavero de peluche estilizado en versión chibi oficial de Goddess of Victory: NIKKE, producido por Shift Up / Level Infinite. Confeccionado en felpa suave de alta calidad con bordados detallados e incluye cadena metálica de bolitas en la parte superior para colgar en mochilas, bolsos o accesorios. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Soporte Acrílico "Little Mermaid - Abyss Flower"',
        game: 'Goddess of Victory: NIKKE',
        price: 76.00,
        gallery: [
            'img/Nikke/Tema/flordeabism.png'
        ],
        desc: 'Soporte acrílico de exhibición con arte de la temática "Little Mermaid - Abyss Flower" oficial de Goddess of Victory: NIKKE, producido por Shift Up / Level Infinite. Fabricado en acrílico transparente de alta densidad con impresión HD de gran definición y detalles brillantes en tono violeta y marino. Incluye base acrílica con grabado temático para exhibición en escritorio o vitrina. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Soporte Acrílico Estilo Fotograma Film',
        game: 'Goddess of Victory: NIKKE',
        price: 58.00,
        variants: [
            { name: 'Cinderella (Beautiful Me)', price: 58.00 },
            { name: 'Rapi: Red Hood (Red Flavor)', price: 58.00 }
        ],
        gallery: [
            'img/Nikke/Tema/Beautinewho.png'
        ],
        desc: 'Soporte acrílico de exhibición con diseño de tira de película de cine y detalles tipográficos oficial de Goddess of Victory: NIKKE, producido por Shift Up / Level Infinite. Fabricado en acrílico rígido transparente con impresión HD de gran resolución, disponible en variantes de personaje con su respectiva base y tiras de fotogramas temáticas. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Insignia Metálica "Boom! The Ghost! / Beauty Full Shot"',
        game: 'Goddess of Victory: NIKKE',
        price: 20.00,
        variants: [
            { name: 'Dorothy (Boom! The Ghost!)', price: 20.00 },
            { name: 'Sakura (Beauty Full Shot)', price: 20.00 }
        ],
        gallery: [
            'img/Nikke/Insignia/artisboom.png'
        ],
        desc: 'Insignia / pin metálico circular con ilustraciones oficiales de la colección de verano oficial de Goddess of Victory: NIKKE, producido por Shift Up / Level Infinite. Fabricado en hojalata de alta densidad con acabado brillante, impresión HD y detalles tipográficos temáticos, e incluye broche de seguridad en la parte posterior. Ideal para personalizar mochilas, bolsos, estuches o coleccionar en itabags. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Abrebotellas Magnético de Metal "Doro"',
        game: 'Goddess of Victory: NIKKE',
        price: 90.00,
        gallery: [
            'img/Nikke/General/doroabrebotella.png'
        ],
        desc: 'Abrebotellas magnético de metal con diseño del personaje "Doro" de la serie Nueva Esperanza oficial de Goddess of Victory: NIKKE, producido por Shift Up / Level Infinite. Confeccionado en aleación metálica resistente de alta durabilidad con acabado brillante, relieve detallado e imán posterior para fijar en el refrigerador u otras superficies metálicas. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Llavero Acrílico con Correa "Dorothy: Serendipity"',
        game: 'Goddess of Victory: NIKKE',
        price: 42.00,
        gallery: [
            'img/Nikke/Colgante/dorothycolg.png'
        ],
        desc: 'Llavero acrílico con strap/correa decorativa temática "Dorothy: Serendipity" oficial de Goddess of Victory: NIKKE, producido por Shift Up / Level Infinite. Fabricado en acrílico transparente de alta resistencia con impresión HD a todo color e incluye mosquetón metálico con dije rectilíneo a juego. Perfecto para personalizar llaves, mochilas o bolsos. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Mousepad Recortado "Doro Summer"',
        game: 'Goddess of Victory: NIKKE',
        price: 42.00,
        gallery: [
            'img/Nikke/General/alfombridoro.png'
        ],
        desc: 'Mousepad con silueta recortada del personaje "Doro" en su edición de verano oficial de Goddess of Victory: NIKKE, producido por Shift Up / Level Infinite. Confeccionado en tela de microfibra de deslizamiento suave con superficie de alta precisión, bordes reforzados y base de goma antideslizante. Ideal para complementar la configuración de tu escritorio con estilo coleccionable. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Insignia Metálica Chibi Meme "Doro"',
        game: 'Goddess of Victory: NIKKE',
        price: 22.00,
        gallery: [
            'img/Nikke/Insignia/pindoro.png'
        ],
        desc: 'Insignia / pin metálico circular con ilustración en arte chibi estilo meme del personaje Doro oficial de Goddess of Victory: NIKKE, producido por Shift Up / Level Infinite. Fabricado en hojalata/aleación metálica con acabado brillante e impresión HD sobre fondo rosado con detalles de lunares y frutas, e incluye broche de seguridad en la parte posterior. Ideal para personalizar mochilas, bolsos, estuches o coleccionar. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Varita Acrílica Portátil',
        game: 'Goddess of Victory: NIKKE',
        price: 36.00,
        gallery: [
            'img/Nikke/Tema/persnopaloacrilic.png'
        ],
        desc: 'Varita / paleta acrílica transparente con mango alargado diseñada para sostener con la mano y tomar fotografías del personaje en paisajes, viajes y eventos, oficial de Goddess of Victory: NIKKE, producida por Shift Up / Level Infinite. Fabricada en acrílico rígido transparente de alta durabilidad con impresión HD de alta fidelidad, disponible en distintas variantes con diseño de empuñadura e indicación del personaje. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Imán Hexagonal para Refrigerador',
        game: 'Goddess of Victory: NIKKE',
        price: 28.00,
        gallery: [
            'img/Nikke/Tema/imannuwespera.png'
        ],
        desc: 'Imán decorativo para refrigerador en formato hexagonal interconectable oficial de Goddess of Victory: NIKKE, producido por Shift Up / Level Infinite. Fabricado en material acrílico rígido con base magnética posterior e impresión HD de alta fidelidad, diseñado con bordes modulares que permiten unir múltiples piezas formando un mosaico interactivo. Ideal para personalizar refrigeradores, pizarras metálicas o gabinetes. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Soporte Acrílico de Exhibición Trajes Especiales',
        game: 'Goddess of Victory: NIKKE',
        price: 58.00,
        gallery: [
            'img/Nikke/Tema/acrilicprincescristal.png'
        ],
        desc: 'Soporte acrílico de exhibición de la colección de trajes especiales oficial de Goddess of Victory: NIKKE, producido por Shift Up / Level Infinite. Fabricado en acrílico rígido transparente de alta calidad con impresión HD a todo color y detalles temáticos en la base. Ideal para exhibir en escritorio, repisa o vitrina coleccionable. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Set de Insignia y Tarjeta Conmemorativa "Little Mermaid"',
        game: 'Goddess of Victory: NIKKE',
        price: 28.00,
        gallery: [
            'img/Nikke/Insignia/lasitrenicombo.png'
        ],
        desc: 'Set coleccionable que incluye una insignia metálica circular y una tarjeta conmemorativa con ilustración de la temática "Little Mermaid" oficial de Goddess of Victory: NIKKE, producido por Shift Up / Level Infinite. La insignia está fabricada en metálico con acabado brillante e impresión HD, mientras que la tarjeta presenta efectos visuales de alta calidad sobre soporte rígido. Presentado en cartón decorativo oficial listo para exhibición. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Soporte Acrílico de Exhibición Colección de Verano',
        game: 'Goddess of Victory: NIKKE',
        price: 58.00,
        gallery: [
            'img/Nikke/Tema/acrilictemaveran.png'
        ],
        desc: 'Soporte acrílico de exhibición de la colección temática de verano oficial de Goddess of Victory: NIKKE, producido por Shift Up / Level Infinite. Fabricado en acrílico rígido transparente de alta densidad con impresión HD a todo color, bordes pulidos y base circular decorativa con detalles veraniegos para exhibición en escritorio o vitrina. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Llavero Acrílico Colección Aniversario con Cordón de Nudo Tradicional NIKKE',
        game: 'Goddess of Victory: NIKKE',
        price: 40.00,
        gallery: [
            'img/Nikke/Colgante/colgredohddoro.png'
        ],
        desc: 'Llavero acrílico conmemorativo de aniversario con colgante de cordón trenzado de estilo tradicional oficial de Goddess of Victory: NIKKE, producido por Shift Up / Level Infinite. Fabricado en acrílico rígido transparente con impresión HD a todo color, dijes inferiores de corte romboidal y argolla dorada de alta durabilidad. Ideal para personalizar mochilas, bolsos, llaves o itabags. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Insignia Metálica de Personaje',
        game: 'Goddess of Victory: NIKKE',
        price: 20.00,
        gallery: [
            'img/Nikke/Insignia/isnignirappisirn.png'
        ],
        desc: 'Insignia / pin metálico circular con ilustraciones oficiales de la colección conmemorativa de Goddess of Victory: NIKKE, producido por Shift Up / Level Infinite. Fabricado en hojalata de alta densidad con acabado brillante, impresión HD y detalles tipográficos temáticos, e incluye broche de seguridad en la parte posterior. Perfecto para personalizar mochilas, bolsos, estuches o itabags. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Set de Polaroid y Insignia Metálica Trajes Especiales',
        game: 'Goddess of Victory: NIKKE',
        price: 28.00,
        gallery: [
            'img/Nikke/Insignia/comobofiestdorm.png'
        ],
        desc: 'Set coleccionable que incluye una tarjeta estilo foto polaroid y una insignia metálica circular con ilustraciones oficiales de la colección de trajes especiales de Goddess of Victory: NIKKE, producido por Shift Up / Level Infinite. Fabricado con impresión HD de alta resolución en material resistente y broche metálico posterior en la insignia. Presentado en empaque decorativo listo para exhibición o uso personal. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Shikishi Lenticular Conmemorativo',
        game: 'Goddess of Victory: NIKKE',
        price: 42.00,
        gallery: [
            'img/Nikke/General/laminaperjrefre.png'
        ],
        desc: 'Shikishi coleccionable con efecto lenticular 3D / cambio de imagen oficial de Goddess of Victory: NIKKE, producido por Shift Up / Level Infinite. Fabricado sobre soporte de cartón rígido de alta calidad con bordes dorados e impresión lenticular HD que alterna la ilustración según el ángulo de visión. Ideal para exhibición en escritorio, repisa o coleccionar en marcos. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Soporte Acrílico de Exhibición de Personaje',
        game: 'Goddess of Victory: NIKKE',
        price: 58.00,
        gallery: [
            'img/Nikke/Tema/acrilictemrappsosp.png'
        ],
        desc: 'Soporte acrílico de exhibición de personaje oficial de Goddess of Victory: NIKKE, producido por Shift Up / Level Infinite. Fabricado en acrílico rígido transparente de alta calidad con impresión HD a todo color, bordes pulidos y base rectangular decorativa con detalles temáticos para exhibición en escritorio o vitrina. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Llavero de Rollo de Película Film CG Conmemorativo',
        game: 'Goddess of Victory: NIKKE',
        price: 40.00,
        gallery: [
            'img/Nikke/Colgante/conmemonewesperan.png'
        ],
        desc: 'Llavero coleccionable con diseño de carrete de película fotográfica desplegable que incluye ilustraciones CG conmemorativas oficial de Goddess of Victory: NIKKE, producido por Shift Up / Level Infinite. Presenta un contenedor cilíndrico temático con aro metálico resistente y tira de película flexible de alta definición con escenas del personaje. Ideal para personalizar llaves, mochilas, bolsos o itabags. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Shikishi Conmemorativo Aniversario',
        game: 'Goddess of Victory: NIKKE',
        price: 48.00,
        gallery: [
            'img/Nikke/Tema/acrilicanivers.png'
        ],
        desc: 'Shikishi coleccionable conmemorativo del aniversario oficial de Goddess of Victory: NIKKE, producido por Shift Up / Level Infinite. Confeccionado sobre tabla de cartón rígido de alta calidad con bordes biselados e ilustración a todo color con acabado brillante e impresión HD de gran resolución. Ideal para exhibición en escritorio, repisa o coleccionar en marcos. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Tarjeta Metálica Conmemorativa de Comandante Aniversario',
        game: 'Goddess of Victory: NIKKE',
        price: 36.00,
        gallery: [
            'img/Nikke/General/terjtametalic.png'
        ],
        desc: 'Tarjeta coleccionable de metal conmemorativa del aniversario con diseño de credencial oficial de Comandante ("Central Government Authorized Commander") de Goddess of Victory: NIKKE, producida por Shift Up / Level Infinite. Confeccionada en aleación metálica rígida de alta calidad con grabado de precisión, acabado mate y detalles tipográficos temáticos en reliev. Ideal para coleccionar en billeteras, porta credenciales o exhibir en estuche. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Placa Acrílica con Capa de Vapor Interactivamente Retirable NIKKE',
        game: 'Goddess of Victory: NIKKE',
        price: 92.00,
        gallery: [
            'img/Nikke/General/adornomagnetico.png'
        ],
        desc: 'Placa / bloque acrílico interactivo de exhibición con efecto de condensación / vapor de agua magnetizado oficial de Goddess of Victory: NIKKE, producido por Shift Up / Level Infinite. Diseñado en acrílico rígido multicapa de alta calidad que permite retirar o colocar la placa frontal con textura de vapor mediante fijación magnética, revelando la ilustración interior. Ideal para exhibir en escritorio, repisa o vitrina de colección. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Peluche Chibi Sentado "Cinderella"',
        game: 'Goddess of Victory: NIKKE',
        price: 170.00,
        gallery: [
            'img/Nikke/Peluche/peluchcindirella.png'
        ],
        desc: 'Peluche de colección en postura sentada del personaje Cinderella oficial de Goddess of Victory: NIKKE, producido por Shift Up / Level Infinite. Confeccionado en felpa suave de alta calidad con bordados detallados de alta precisión en el rostro y traje. Diseñado con relleno de algodón PP de gran firmeza para mantenerse erguido, ideal para decorar escritorios, camas o estantes coleccionables. Producto oficial con etiqueta y empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    /* ------------------------------------------------------------------- BA13500 ------------------------------------------------------------------------------------------------ */
    /* ------------------------------------------------------------------- BA13500 ------------------------------------------------------------------------------------------------ */
    /* ------------------------------------------------------------------- BA13500 ------------------------------------------------------------------------------------------------ */
    /* ------------------------------------------------------------------- BA13500 ------------------------------------------------------------------------------------------------ */
    /* ------------------------------------------------------------------- BA13500 ------------------------------------------------------------------------------------------------ */
    /* ------------------------------------------------------------------- BA13500 ------------------------------------------------------------------------------------------------ */
    {
        name: 'Set de Pin Insignia + Ticket Visual Conmemorativo',
        game: 'Blue Archive',
        price: 65.00,
        gallery: [
            'img/BA/SeriePJ/img_1793480913.png'
        ],
        desc: 'Set coleccionable oficial de Blue Archive compuesto por pin metálico tipo insignia con acabado brillante e impresión en alta resolución, acompañado de ticket visual conmemorativo con ilustraciones de los personajes en empaque temático decorativo. Producto oficial producido bajo licencia de NEXON Games & Yostar. Ideal para coleccionar, exhibir o personalizar mochilas y estuches. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Coleccion Mascot (Almohada, Marioneta y Pantuflas)',
        game: 'Blue Archive',
        price: 85.00,
        variants: [
            { name: 'Marioneta de Mano Peluche', price: 85.00 },
            { name: 'Pantuflas de Peluche (Par)', price: 110.00 },
            { name: 'Almohada de Cuello Para Viaje', price: 120.00 }
        ],
        gallery: [
            'img/BA/Hallowenmistery/img_1793481391.png'
        ],
        desc: 'Coleccion de productos oficiales de felpa con diseño tematico de mascota de Blue Archive. Confeccionados en textil suave de alta calidad con acabados bordados. Disponibles en variantes de marioneta de mano interactiva, pantuflas acolchadas antideslizantes y almohada ergonomica de cuello para viaje. Producto oficial producido bajo licencia de NEXON Games & Yostar. Tiempo estimado de importacion: 2 a 3 meses.'
    },
    {
        name: 'Set de Shiroko Terror (Wandering Witch)',
        game: 'Blue Archive',
        price: 68.00,
        variants: [
            { name: 'Stand Acrilico Shiroko Terror', price: 68.00 },
            { name: 'Pack Completo de Merch', price: 210.00 }
        ],
        gallery: [
            'img/BA/Hallowenmistery/img_1793481405.png'
        ],
        desc: 'Coleccion de productos oficiales de Shiroko Terror con tematica Wandering Witch de Blue Archive. Disponible en variante individual de stand acrilico de alta calidad con base decorativa o en pack completo que incluye stand acrilico, pines metalicos, llavero de peluche mascot, libreta ilustrada y accesorios coleccionables. Producto oficial producido bajo licencia de NEXON Games & Yostar. Tiempo estimado de importacion: 2 a 3 meses.'
    },
    {
        name: 'Polera con Capucha Kayoko (Problem Solver 68)',
        game: 'Blue Archive',
        price: 250.00,
        gallery: [
            'img/BA/Hallowenmistery/img_1793481413.png'
        ],
        desc: 'Polera con capucha oficial inspirada en Kayoko de Problem Solver 68 de Blue Archive. Confeccionada en tela de alta calidad con estampados de gran durabilidad del logo y la leyenda BORN TO KILL en el frente y detalle en mangas. Diseño fiel al personaje con corte urbano y acabados de primera. Producto oficial producido bajo licencia de NEXON Games & Yostar. Tiempo estimado de importacion: 2 a 3 meses.'
    },
    {
        name: 'Stand Acrilico Ovalado Shiroko Terror (Wandering Witch)',
        game: 'Blue Archive',
        price: 54.00,
        gallery: [
            'img/BA/Hallowenmistery/img_1793481418.png'
        ],
        desc: 'Stand de acrilico coleccionable oficial de Shiroko Terror con tematica Wandering Witch de Blue Archive. Diseñado en formato ovalado con impresion HD de alta resolucion sobre acrilico transparente de gran durabilidad. Producto oficial producido bajo licencia de NEXON Games & Yostar. Ideal para exhibicion en escritorio o repisa. Tiempo estimado de importacion: 2 a 3 meses.'
    },
    {
        name: 'Stand Acrilico Ovalado Ibuki / Iroha (Gehenna Academy)',
        game: 'Blue Archive',
        price: 54.00,
        variants: [
            { name: 'Ibuki', price: 54.00 },
            { name: 'Iroha', price: 54.00 }
        ],
        gallery: [
            'img/BA/Hallowenmistery/img_1793481426.png'
        ],
        desc: 'Stand de acrilico coleccionable oficial en forma ovalada con ilustraciones de Ibuki e Iroha de Gehenna Academy de Blue Archive. Confeccionado con impresion de alta resolucion HD sobre acrilico transparente de alta calidad. Producto oficial producido bajo licencia de NEXON Games & Yostar. Ideal para exhibicion en escritorio o repisa. Tiempo estimado de importacion: 2 a 3 meses.'
    },
    {
        name: 'Almohada Peluche Larga Shiroko Lobo',
        game: 'Blue Archive',
        price: 110.00,
        gallery: [
            'img/BA/Hallowenmistery/img_1793481431.png'
        ],
        desc: 'Almohada de peluche alargada coleccionable oficial de Shiroko en su adorable version de lobo con bufanda de Blue Archive. Confeccionada en suave tela de felpa con relleno acolchado de alta densidad y acabados bordados de precision. Producto oficial producido bajo licencia de NEXON Games & Yostar. Perfecta para abrazar, decorar la habitacion o como pieza de coleccion. Tiempo estimado de importacion: 2 a 3 meses.'
    },
    {
        name: 'Almohada Peluche Larga Hoshino Gato',
        game: 'Blue Archive',
        price: 110.00,
        gallery: [
            'img/BA/Hallowenmistery/img_1793481435.png'
        ],
        desc: 'Almohada de peluche alargada coleccionable oficial de Hoshino en su version de gato rosado con corbata de Blue Archive. Confeccionada en material textil de felpa ultrasuave con relleno acolchado de alta densidad y finos detalles bordados. Producto oficial producido bajo licencia de NEXON Games & Yostar. Excelente para abrazar, reposar o exhibir en tu habitacion. Tiempo estimado de importacion: 2 a 3 meses.'
    },
    {
        name: 'Llavero Peluche Saco de Dormir Sweet Dreams Vol. 3',
        game: 'Blue Archive',
        price: 72.00,
        variants: [
            { name: 'Unidad (Al Azar)', price: 72.00 },
            { name: 'Pack de 6 (Set Completo)', price: 388.00 }
        ],
        gallery: [
            'img/BA/Hallowenmistery/img_1793481438.png'
        ],
        desc: 'Llavero colgante de peluche coleccionable oficial de la serie Sweet Dreams Vol. 3 de Blue Archive, con las alumnas durmiendo dentro de sacos de dormir tematicos personalizados. Confeccionado en tela de felpa suave de primera calidad con detalles bordados de alta precision, antifaz tematico y cadena de esferas metalica para colgar. Producto oficial producido bajo licencia de NEXON Games & Yostar. Tiempo estimado de importacion: 2 a 3 meses.'
    },
    {
        name: 'Cuadro Decorativo Enmarcado Halloween Ibuki & Iroha Blue Archive',
        game: 'Blue Archive',
        price: 48.00,
        gallery: [
            'img/BA/Hallowenmistery/img_1793481442.png'
        ],
        desc: 'Coleccion oficial de cuadros decorativos enmarcados edicion especial Halloween de Blue Archive, protagonizados por las alumnas de la Academia Gehenna (Pandemonium Society): Ibuki con atuendo tematico de gatito negro y pata felina, e Iroha caracterizada de hechicera con sombrero de ala ancha y grimorio magico. Fabricados con marco rigido texturizado en acabado negro mate, impresion artistica de alta definicion con tratamiento de proteccion antipolvo y soporte dual para exhibir sobre mesa o colgar en pared. Modelos disponibles a eleccion entre Ibuki e Iroha. Producto oficial licenciado por NEXON Games & Yostar. Tiempo estimado de importacion: 2 a 3 meses.'
    },
    {
        name: 'Pin Metálico Ovalado Halloween Ibuki & Iroha Blue Archive',
        game: 'Blue Archive',
        price: 22.00,
        gallery: [
            'img/BA/Hallowenmistery/img_1793481446.png'
        ],
        desc: 'Insignia metalica coleccionable de formato ovalado edicion especial Halloween de Blue Archive, con las alumnas de la Academia Gehenna (Pandemonium Society): Ibuki con diadema y tematica de gatito negro, e Iroha como hechicera con sombrero de bruja y grimorio magico. Fabricada en hojalata metalica de alta durabilidad con impresion de alta definicion, acabado laminado brillante de proteccion antipolvo y broche posterior de alfiler de seguridad ideal para lucir en mochilas, bolsos, prendas o itabags. Modelos disponibles a eleccion entre Ibuki e Iroha. Producto oficial licenciado por NEXON Games & Yostar. Tiempo estimado de importacion: 2 a 3 meses.'
    },
    {
        name: 'Coleccion de Merch Natsu Sugar Rush',
        game: 'Blue Archive',
        price: 22.00,
        variants: [
            { name: 'Juego de Tarjeta', price: 22.00 },
            { name: 'Pin Metalico', price: 38.00 },
            { name: 'Juego de Llavero', price: 46.00 },
            { name: 'Stand Acrilico', price: 68.00 }
        ],
        gallery: [
            'img/BA/Hallowenmistery/img_1793481452.png'
        ],
        desc: 'Coleccion oficial de articulos conmemorativos de Yutori Natsu en su atuendo de banda Sugar Rush de Blue Archive. Incluye opciones coleccionables como pin metalico decorativo, stand de acrilico impreso en alta definicion, juego de tarjeta coleccionable con portatarjetas y juego de llavero acrilico con correa tematica. Producto oficial producido bajo licencia de NEXON Games & Yostar. Ideal para exhibir en escritorio o llevar como accesorio. Tiempo estimado de importacion: 2 a 3 meses.'
    },
    {
        name: 'Stand Acrilico Eri / Kanoe',
        game: 'Blue Archive',
        price: 58.00,
        gallery: [
            'img/BA/Hallowenmistery/img_1793481457.png'
        ],
        desc: 'Stand de acrilico coleccionable oficial de Erika y Kanoe de Blue Archive. Confeccionado en acrilico transparente de alta calidad con impresion frontal de alta definicion y base tematica con el nombre de cada estudiante. Producto oficial producido bajo licencia de NEXON Games & Yostar. Excelente para decorar escritorios o repisas de coleccion. Tiempo estimado de importacion: 2 a 3 meses.'
    },
    {
        name: 'Pin Metalico Eri / Kanoe',
        game: 'Blue Archive',
        price: 32.00,
        gallery: [
            'img/BA/Hallowenmistery/img_1793481461.png'
        ],
        desc: 'Pin metalico redondo coleccionable oficial con ilustraciones de Erika y Kanoe de Blue Archive. Fabricado con impresion de alta definicion sobre base metalica resistente, acabado brillante y broche de seguridad posterior. Producto oficial producido bajo licencia de NEXON Games & Yostar. Excelente para lucir en mochilas, bolsos, chaquetas o exhibir en tu coleccion. Tiempo estimado de importacion: 2 a 3 meses.'
    },
    {
        name: 'Cuadro de Arena Movediza Acrilico Mika Momento Impecable',
        game: 'Blue Archive',
        price: 88.00,
        gallery: [
            'img/BA/Mika/img_1793481618.png'
        ],
        desc: 'Cuadro decorativo de acrilico con efecto de arena movediza y purpurina brillante oficial de Misono Mika en su version Momento Impecable de Blue Archive. Confeccionado en acrilico transparente multicapa de alta calidad con impresion de alta definicion, liquido interno sellado con destellos brillantes y base de soporte para exhibicion. Producto oficial producido bajo licencia de NEXON Games & Yostar. Ideal para exhibir en escritorio o vitrina. Tiempo estimado de importacion: 2 a 3 meses.'
    },
    {
        name: 'Coleccion de Merch Mika Vestido Celestial',
        game: 'Blue Archive',
        price: 28.00,
        variants: [
            { name: 'Insignia Metalica', price: 28.00 },
            { name: 'Stand Acrilico Escenico', price: 72.00 }
        ],
        gallery: [
            'img/BA/Mika/img_1793482124.png'
        ],
        desc: 'Coleccion oficial de articulos conmemorativos de Misono Mika en su version de vestido celestial de Blue Archive. Incluye opciones como insignia metalica ovalada con acabados brillantes y stand de acrilico multicapa de gran tamano con fondo escenico detallado e impresion en alta definicion. Producto oficial producido bajo licencia de NEXON Games & Yostar. Ideal para exhibir en vitrinas o escritorios de coleccion. Tiempo estimado de importacion: 2 a 3 meses.'
    },
    {
        name: 'Tira de Boletos Holograficos Mika Himno Astral',
        game: 'Blue Archive',
        price: 22.00,
        gallery: [
            'img/BA/Mika/img_1793482230.png'
        ],
        desc: 'Set de boletos conmemorativos coleccionables oficiales con acabado laser holografico de Misono Mika bajo la tematica Himno Astral de Blue Archive. Elaborados en cartulina especial de alto gramaje con impresion brillante en alta definicion y efectos refractivos que cambian de color segun la luz. Producto oficial producido bajo licencia de NEXON Games & Yostar. Ideal para coleccionar en carpetas, exhibir en vitrinas o usar como separador de libros. Tiempo estimado de importacion: 2 a 3 meses.'
    },
    {
        name: 'Moneda Conmemorativa de Metal Mika Himno Astral',
        game: 'Blue Archive',
        price: 58.00,
        gallery: [
            'img/BA/Mika/img_1793482264.png'
        ],
        desc: 'Moneda conmemorativa metalica coleccionable oficial de Misono Mika bajo la tematica Himno Astral de Blue Archive. Elaborada en aleacion de zinc de alta densidad con bano de esmalte brillante, relieve tridimensional en los bordes y marco protector transparente para conservacion y exhibicion. Producto oficial producido bajo licencia de NEXON Games & Yostar. Excelente pieza para coleccionistas y vitrinas. Tiempo estimado de importacion: 2 a 3 meses.'
    },
    {
        name: 'Llavero Acrilico Tamagotchi Mascota Virtual Seia',
        game: 'Blue Archive',
        price: 65.00,
        gallery: [
            'img/BA/Veranotrinity/img_1793483995.png'
        ],
        desc: 'Llavero de acrilico coleccionable oficial inspirado en una consola de mascota virtual retro con ilustracion de Yurizono Seia de Blue Archive. Confeccionado en acrilico transparente multicapa de alta calidad con efecto visual interactivo, pequenas cuentas colgantes con iconos de manzana y libros, mini caballete para exhibicion y herraje metalico reforzado para colgar. Producto oficial producido bajo licencia de NEXON Games & Yostar. Excelente para llevar en bolsos o decorar repisas. Tiempo estimado de importacion: 2 a 3 meses.'
    },
    {
        name: 'Vaso de Vidrio Termocromico Tea Party Mika de Verano',
        game: 'Blue Archive',
        price: 72.00,
        gallery: [
            'img/BA/Veranotrinity/img_1793484119.png'
        ],
        desc: 'Vaso de vidrio coleccionable oficial con efecto termocromico sensible a la temperatura fria con ilustracion chibi de Misono Mika bajo la tematica Tea Party de verano de Blue Archive. Fabricado en vidrio transparente de alta resistencia con pigmentos termorreactivos que revelan colores vivos al llenarse con bebidas frias o hielo. Producto oficial producido bajo licencia de NEXON Games & Yostar. Perfecto para uso diario o vitrina de coleccion. Tiempo estimado de importacion: 2 a 3 meses.'
    },
    {
        name: 'Soporte Acrilico para Gafas Seia Traje de Baño',
        game: 'Blue Archive',
        price: 76.00,
        gallery: [
            'img/BA/Veranotrinity/img_1793484213.png'
        ],
        desc: 'Soporte funcional y decorativo de acrilico para lentes oficial de Yurizono Seia en su version de traje de bano y playa de Blue Archive. Confeccionado en acrilico rigido de alta calidad y gran grosor, con impresion a todo color en alta definicion y una ranura disenada especificamente para apoyar y exhibir gafas de forma estable. Producto oficial producido bajo licencia de NEXON Games & Yostar. Accesorio practico e ideal para escritorios de trabajo o estudio. Tiempo estimado de importacion: 2 a 3 meses.'
    },
    {
        name: 'Stand Acrilico Personajes Trinity Traje de Baño',
        game: 'Blue Archive',
        price: 68.00,
        gallery: [
            'img/BA/Veranotrinity/img_1793484280.png'
        ],
        desc: 'Stand de acrilico coleccionable oficial de la serie de trajes de baño de la Academia Trinity de Blue Archive. Confeccionado en acrilico transparente de alta calidad con impresion frontal y trasera en alta definicion, corte de precision y base decorada individual para soporte en superficies planas. Producto oficial producido bajo licencia de NEXON Games & Yostar. Excelente pieza para lucir en escritorios, repisas y vitrinas de coleccion. Tiempo estimado de importacion: 2 a 3 meses.'
    },
    {
        name: 'Set de Insignias Metalicas Trinity Traje de Baño',
        game: 'Blue Archive',
        price: 38.00,
        gallery: [
            'img/BA/Veranotrinity/img_1793486103.png'
        ],
        desc: 'Set de insignias metalicas conmemorativas oficiales de la linea de trajes de baño de la Academia Trinity de Blue Archive. Fabricadas en hojalata de alta resistencia con acabado laminado brillante, impresion en alta definicion a todo color y cierre de seguridad posterior. Producto oficial producido bajo licencia de NEXON Games & Yostar. Perfecto para decorar bolsos, mochilas, tableros o vitrinas de coleccion. Tiempo estimado de importacion: 2 a 3 meses.'
    },
    {
        name: 'Set de Boletos Holográficos Láser Trinity Traje de Baño',
        game: 'Blue Archive',
        price: 22.00,
        gallery: [
            'img/BA/Veranotrinity/img_1793486177.png'
        ],
        desc: 'Set de boletos coleccionables conmemorativos con acabado láser holográfico oficial de la línea de trajes de baño de la Academia Trinity de Blue Archive. Confeccionados en papel ilustración de alto gramaje con recubrimiento refractivo especial que proyecta destellos multicolores según el ángulo de la luz e impresión en alta definición. Producto oficial producido bajo licencia de NEXON Games & Yostar. Excelente para coleccionar en álbumes, exhibir o utilizar como separador de lectura. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Placa Acrílica con Borde Ondulado Trinity Traje de Baño',
        game: 'Blue Archive',
        price: 45.00,
        gallery: [
            'img/BA/Veranotrinity/img_1793486721.png'
        ],
        desc: 'Placa decorativa de acrílico coleccionable oficial de la serie de trajes de baño de la Academia Trinity de Blue Archive. Diseñada con un elegante borde festoneado ondulado que simula la textura marina, impresión a todo color en alta definición con detalles brillantes y mini caballete de soporte transparente para su exhibición vertical. Producto oficial producido bajo licencia de NEXON Games & Yostar. Excelente para decorar escritorios, estanterías o vitrinas. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Llavero Acrílico Cámara Fotográfica Trinity Traje de Baño',
        game: 'Blue Archive',
        price: 30.00,
        gallery: [
            'img/BA/Veranotrinity/img_1793486825.png'
        ],
        desc: 'Llavero de acrílico coleccionable oficial diseñado con marco interactivo en forma de cámara digital compacta y mini colgante tipo fotografía instantánea de la serie de trajes de baño de la Academia Trinity de Blue Archive. Fabricado en acrílico de alta densidad y transparencia cristalina con impresión en alta definición a doble cara y herraje metálico reforzado para sujeción. Producto oficial producido bajo licencia de NEXON Games & Yostar. Excelente para personalizar mochilas, estuches o llaves. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Peluche Chibi Costa Colorida Trinity Traje de Baño',
        game: 'Blue Archive',
        price: 180.00,
        gallery: [
            'img/BA/Veranotrinity/img_1793486897.png'
        ],
        desc: 'Peluche coleccionable oficial de la línea Costa Colorida con temática de traje de baño de Blue Archive. Confeccionado en felpa suave de alta calidad con relleno esponjoso de algodón PP, finos detalles bordados en el rostro y diseño chibi representativo de los personajes. Producto oficial producido bajo licencia de NEXON Games y Yostar. Ideal para decorar repisas, dormitorios o vitrinas de colección. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Set de Peluche Seia y su Auto Descapotable Traje de Baño',
        game: 'Blue Archive',
        price: 230.00,
        gallery: [
            'img/BA/Veranotrinity/img_1793486936.png'
        ],
        desc: 'Set de peluche oficial de Yurizono Seia junto a su vehículo descapotable con temática de verano y traje de baño de Blue Archive. Confeccionado en felpa extrasuave de alta calidad con relleno de algodón PP de gran volumen, finos bordados detallados y accesorios temáticos de playa. Producto oficial producido bajo licencia de NEXON Games & Yostar. Una pieza de colección única e interactiva para exhibir en repisas, sillones o escritorios. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Auto Acrílico a Fricción Seia y Mika en Descapotable',
        game: 'Blue Archive',
        price: 45.00,
        gallery: [
            'img/BA/Veranotrinity/img_1793486999.png'
        ],
        desc: 'Figura interactiva de acrílico con mecanismo de retrofricción oficial con ilustración chibi de Yurizono Seia al volante y Misono Mika a bordo de su vehículo descapotable de Blue Archive. Confeccionada en lámina de acrílico resistente de alta transparencia con impresión nítida a todo color, montada sobre una base con ruedas funcionales que permiten deslizar el carrito al tirar hacia atrás. Producto oficial producido bajo licencia de NEXON Games & Yostar. Una pieza dinámica y divertida para exhibir en tu escritorio o vitrina. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Placa Acrílica Panorámica Promesa del Cielo de Verano Tea Party',
        game: 'Blue Archive',
        price: 80.00,
        gallery: [
            'img/BA/Veranotrinity/img_1793487028.png'
        ],
        desc: 'Placa decorativa de acrílico conmemorativa oficial de la colección Promesa del Cielo de Verano con las integrantes del Tea Party de Blue Archive en la playa. Fabricada en panel acrílico transparente de gran grosor con bordes redondeados pulidos, impresión a todo color en alta definición con vivos detalles veraniegos y soportes metálicos en las esquinas inferiores para exhibición sobremesa estable. Producto oficial producido bajo licencia de NEXON Games & Yostar. Excelente pieza panorámica para lucir en escritorios, repisas o vitrinas. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Tarjeta de Transporte Coleccionable Shanghai T-Union Blue Archive',
        game: 'Blue Archive',
        price: 75.00,
        gallery: [
            'img/BA/coleccionable/img_1793487793.png'
        ],
        desc: 'Tarjeta de transporte público oficial coleccionable conmemorativa en colaboración especial con Shanghai Public Transportation Card y China T-Union de Blue Archive. Confeccionada en PVC multicapa de alta resistencia con chip integrado y acabado laminado brillante de alta definición, incluyendo a personajes como Shirasu Azusa, Hikari & Nozomi y Sorasaki Hina. Producto oficial producido bajo licencia de NEXON Games & Yostar. Excelente artículo conmemorativo para coleccionistas. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Tarjeta de Transporte Coleccionable Momo Friends Shanghai T-Union Blue Archive',
        game: 'Blue Archive',
        price: 45.00,
        gallery: [
            'img/BA/coleccionable/img_1793487906.png'
        ],
        desc: 'Tarjeta de transporte público oficial conmemorativa en colaboración especial con Shanghai Public Transportation Card y China T-Union inspirada en la temática Momo Friends de Blue Archive. Elaborada en PVC rígido de alta densidad con chip integrado, acabado brillante de alta definición al frente con múltiples personajes de la serie y reverso estilizado con diseño de postal. Producto oficial producido bajo licencia de NEXON Games & Yostar. Excelente artículo de colección o para uso funcional en sistemas compatibles. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Caja de Regalo Conmemorativa Festival de Medio Otoño',
        game: 'Blue Archive',
        price: 260.00,
        gallery: [
            'img/BA/Toki/img_1793488361.png'
        ],
        desc: 'Caja de regalo conmemorativa de edición limitada con temática del Festival de Medio Otoño de Blue Archive. Incluye una caja de colección tematizada con ventana diorama, stand acrílico escénico multicapa, insignias metálicas coleccionables, llavero acrílico con correa decorativa y set de postales holográficas conmemorativas en alta definición. Fabricado en materiales premium con acabados brillantes y troquelados de precisión. Producto oficial producido bajo licencia de NEXON Games & Yostar. Excelente set de colección para exhibir en vitrinas o repisas. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Insignia Metálica Toki Festival de Medio Otoño',
        game: 'Blue Archive',
        price: 24.00,
        gallery: [
            'img/BA/Toki/img_1793488976.png'
        ],
        desc: 'Insignia metálica coleccionable oficial conmemorativa de Asuka Toki bajo la temática del Festival de Medio Otoño de Blue Archive. Elaborada en hojalata de alta calidad con acabado laminado brillante, detalles de impresión en alta definición a todo color y cierre de broche de seguridad en la parte posterior. Producto oficial producido bajo licencia de NEXON Games & Yostar. Excelente para lucir en mochilas, bolsos, tableros o vitrinas de colección. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Placa Acrílica Panorámica Festival de Medio Otoño Toki',
        game: 'Blue Archive',
        price: 75.00,
        gallery: [
            'img/BA/Toki/img_1793489039.png'
        ],
        desc: 'Placa decorativa de acrílico conmemorativa oficial de Asuka Toki bajo la temática del Festival de Medio Otoño de Blue Archive. Confeccionada en lámina de acrílico transparente de alta densidad y acabado pulido, impresión panorámica a todo color en alta definición con marco oriental estilizado y soporte acrílico para exhibición sobremesa. Producto oficial producido bajo licencia de NEXON Games & Yostar. Excelente pieza para coleccionistas y decoración de repisas o vitrinas. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Set de Almacenamiento y Exhibición de Insignias Toki Festival de Medio Otoño',
        game: 'Blue Archive',
        price: 56.00,
        gallery: [
            'img/BA/Toki/img_1793489183.png'
        ],
        desc: 'Marco decorativo y soporte de acrílico para exhibición y almacenamiento de insignias metálicas oficial de Asuka Toki bajo la temática del Festival de Medio Otoño de Blue Archive. Confeccionado en acrílico de alta densidad y transparencia con motivos tradicionales orientales, diseñado especialmente para alojar, proteger y lucir insignias o pines con base de mesa estable. Producto oficial producido bajo licencia de NEXON Games & Yostar. Excelente complemento para organizar y resaltar piezas de colección en repisas o vitrinas. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Stand Acrílico Escénico Toki Festival de Medio Otoño',
        game: 'Blue Archive',
        price: 68.00,
        gallery: [
            'img/BA/Toki/img_1793489268.png'
        ],
        desc: 'Stand de acrílico conmemorativo oficial de Asuka Toki bajo la temática del Festival de Medio Otoño de Blue Archive. Confeccionado en lámina de acrílico transparente de alta resistencia con impresión en alta definición a todo color, fondo escénico con motivos orientales y base decorativa encastrable para soporte firme. Producto oficial producido bajo licencia de NEXON Games & Yostar. Una pieza elegante y llamativa para exhibir en escritorios, repisas o vitrinas de colección. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Llavero Acrílico con Borla Toki Festival de Medio Otoño',
        game: 'Blue Archive',
        price: 38.00,
        gallery: [
            'img/BA/Toki/img_1793489440.png'
        ],
        desc: 'Llavero colgante de acrílico conmemorativo oficial de Asuka Toki bajo la temática del Festival de Medio Otoño de Blue Archive. Confeccionado en placa de acrílico transparente de alta resistencia con marco ornamental oriental, impresión nítida a todo color, cuentas decorativas y una elegante borla artesanal de hilo sedoso con herraje dorado reforzado. Producto oficial producido bajo licencia de NEXON Games & Yostar. Perfecto para complementar mochilas, estuches, bolsos o lucir en exhibición. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Peluche Articulado con Esqueleto Interno Toki Traje de Bunny',
        game: 'Blue Archive',
        price: 175.00,
        gallery: [
            'img/BA/Toki/img_1793536552.png'
        ],
        desc: 'Peluche coleccionable oficial articulado de Asuka Toki con atuendo de bunny de Blue Archive. Confeccionado en felpa extrasuave de alta calidad con relleno de algodón PP y estructura de esqueleto interno articulable que permite posar sus extremidades en distintas posiciones. Incluye finos acabados bordados en los rasgos faciales y detalles completos de su traje temático. Producto oficial producido bajo licencia de NEXON Games & Yostar. Una pieza interactiva y encantadora para exhibir en escritorios, repisas o vitrinas. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Set de Stand Acrílico Chibi y Mini Lienzo Toki Festival de Medio Otoño',
        game: 'Blue Archive',
        price: 35.00,
        gallery: [
            'img/BA/Toki/img_1793536771.png'
        ],
        desc: 'Set decorativo coleccionable oficial de Asuka Toki bajo la temática del Festival de Medio Otoño de Blue Archive. Incluye un stand de acrílico chibi a todo color con base personalizada y un mini panel texturizado con ilustración lineal estilizada, acompañado de su soporte transparente para exhibición. Producto oficial producido bajo licencia de NEXON Games & Yostar. Una combinación adorable y elegante para decorar escritorios, repisas o vitrinas. Tiempo estimado de importación: 2 a 3 meses.'
    },
    /* ------------------------------------------------------------------- SS13000 ------------------------------------------------------------------------------------------------ */
    /* ------------------------------------------------------------------- SS13000 ------------------------------------------------------------------------------------------------ */
    /* ------------------------------------------------------------------- SS13000 ------------------------------------------------------------------------------------------------ */
    /* ------------------------------------------------------------------- SS13000 ------------------------------------------------------------------------------------------------ */
    /* ------------------------------------------------------------------- SS13000 ------------------------------------------------------------------------------------------------ */
    /* ------------------------------------------------------------------- SS13000 ------------------------------------------------------------------------------------------------ */
    {
        name: 'Set de Colección Especial Conmemorativa Star Tower Traveler',
        game: 'Stella Sora',
        price: 200.00,
        gallery: [
            'img/Stella Sora/Producto general/img_1794537341.png'
        ],
        desc: 'Set coleccionable oficial de edición especial de Stella Sora perteneciente a la serie conmemorativa de Yostar, producido con licencia oficial de Yostar. Este completo conjunto de exhibición reúne piezas exclusivas ilustradas a todo color con acabados de primera calidad: un diorama acrílico tridimensional con arcos ornamentales y base personalizada protagonizado por el trío principal, una placa acrílica circular con efecto brillante e ilustración dinámica, un adorable llavero de peluche chibi de felpa suave, un póster artístico en papel de alto gramaje y una colección de tarjetas conmemorativas con bordes troquelados tipo boleto e impresión holográfica de diversos personajes del juego. Un paquete imprescindible y lleno de detalles para coleccionistas de Nova. Producto oficial con licencia de Yostar. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Llavero de Peluche Chibi Tipo Pastelillo Temático',
        game: 'Stella Sora',
        price: 54.00,
        gallery: [
            'img/Stella Sora/Peluche/img_1794537752.png'
        ],
        desc: 'Llavero de peluche coleccionable oficial de Stella Sora con adorable diseño temático de pastelillo cupcake, producido con licencia oficial de Yostar. Confeccionado en felpa suave de pelo corto combinada con un mullido aro de peluche esponjoso en tono rosa pastel que simula crema batida y una base acanalada marrón decorada con un lazo de cinta rayada, presenta un encantador diseño en estilo chibi con delicados rasgos faciales bordados, cabello plateado recogido en un moño con adorno de cinta negra y dorada y orejas puntiagudas. Incorpora una cadena superior para colgar cómodamente en mochilas, bolsos o llaves. Una pieza tierna, original y llena de detalle para seguidores de Nova. Producto oficial con licencia de Yostar. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Acrílico Coleccionable de Personajes',
        game: 'Stella Sora',
        price: 58.00,
        gallery: [
            'img/Stella Sora/Serie Doble acrilico/img_1794537841.png'
        ],
        desc: 'Acrílico decorativo coleccionable oficial de Stella Sora perteneciente a la serie oficial de Yostar, producido con licencia oficial de Yostar. Fabricado en metacrilato acrílico transparente de alto grosor con impresión de alta definición a todo color y cortes troquelados de precisión, presenta ilustraciones de cuerpo completo de las protagonistas Eleanor, Chalon y Kasumi acompañadas de sus respectivas bases rectangulares con estampado ajedrezado y el nombre de cada personaje en relieve gráfico. Ideal para exhibir en escritorios, repisas o vitrinas de colección con un acabado nítido y resistente. Producto oficial con licencia de Yostar. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Acrílico Coleccionable de Personajes Atuendos Especiales',
        game: 'Stella Sora',
        price: 58.00,
        gallery: [
            'img/Stella Sora/Serie Doble acrilico/img_1794538078.png'
        ],
        desc: 'Acrílico decorativo coleccionable oficial de Stella Sora perteneciente a la serie oficial de Yostar, producido con licencia oficial de Yostar. Fabricado en metacrilato acrílico transparente de alto grosor con impresión de alta definición a todo color y acabados brillantes, presenta ilustraciones de cuerpo completo con atuendos temáticos de los personajes Suntide Willow en traje de baño con flotador veraniego y Firstlight Noya con vestimenta ceremonial junto a un arco ornamental estelar. Cada pieza incluye su respectiva base decorativa personalizada para exhibir con estabilidad en escritorios, repisas o vitrinas de colección. Producto oficial con licencia de Yostar. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Llavero Acrílico Articulado Chibi Parte 4',
        game: 'Stella Sora',
        price: 20.00,
        gallery: [
            'img/Stella Sora/Acrilico/img_1794538104.png'
        ],
        desc: 'Llavero acrílico coleccionable oficial de Stella Sora perteneciente a la serie oficial de Yostar, producido con licencia oficial de Yostar. Fabricado en metacrilato acrílico transparente de alta calidad con impresión a todo color de gran nitidez, presenta un divertido diseño articulado con remache giratorio que une el retrato en estilo chibi del personaje con una correa acrílica alargada impresa con su nombre y cadena metálica de bolitas. La colección reúne encantadores diseños de Firstlight Noya, Suntide Willow, Eleanor, Karin y Chalon. Un accesorio ligero, original y llamativo ideal para colgar en mochilas, llaves o estuches. Producto oficial con licencia de Yostar. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Set de Insignias Metálicas Dobles Parte 4',
        game: 'Stella Sora',
        price: 32.00,
        gallery: [
            'img/Stella Sora/Insignia/img_1794538127.png'
        ],
        desc: 'Set de insignias metálicas coleccionables oficiales de Stella Sora perteneciente a la serie oficial de Yostar, producido con licencia oficial de Yostar. Fabricadas en hojalata de alta calidad con impresión a todo color de gran nitidez, acabado brillante y reflejos holográficos sutiles, cada set incluye dos insignias circulares con ilustraciones complementarias en distintas expresiones y atuendos de cada personaje. La colección reúne pares dedicados a Chalon, Karin, Eleanor, Firstlight Noya y Suntide Willow, equipados con seguro metálico posterior para sujetar cómodamente en mochilas, prendas o paneles de exhibición. Una pieza vibrante y llena de detalle para coleccionistas de Nova. Producto oficial con licencia de Yostar. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Diorama Acrílico Chibi Firstlight Noya',
        game: 'Stella Sora',
        price: 36.00,
        gallery: [
            'img/Stella Sora/Acrilico/img_1794538153.png'
        ],
        desc: 'Diorama acrílico tridimensional coleccionable oficial de Stella Sora protagonizado por Firstlight Noya perteneciente a la serie oficial de Yostar, producido con licencia oficial de Yostar. Fabricado en metacrilato acrílico transparente de alto grosor con impresión de alta definición a todo color y cortes troquelados de precisión, presenta una estructura plegable tipo escenario esquinero con fondo estelar nocturno, base semicircular cuadriculada con el logotipo oficial del juego y la figura chibi de Firstlight Noya en primer plano creando un llamativo efecto de profundidad. Ideal para exhibir con elegancia en escritorios, repisas o vitrinas de colección. Producto oficial con licencia de Yostar. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Tarjeta Coleccionable de Transporte Conmemorativa Stella Sora',
        game: 'Stella Sora',
        price: 45.00,
        gallery: [
            'img/Stella Sora/Producto general/img_1793663054.png',
            'img/Stella Sora/Producto general/img_1793663210.png'
        ],
        desc: 'Tarjeta coleccionable oficial conmemorativa de transporte inteligente de Stella Sora producida bajo licencia oficial de Yostar. Fabricada en PVC rígido de alta resistencia con laminado protector satinado contra rayones y desgaste, cuenta con chip interno funcional para redes de transporte compatibles. Luce una hermosa ilustración a todo color en su cara frontal con acabado brillante de alta nitidez que retrata una escena mística del universo del juego, y un reverso detallado con numeración técnica e ilustraciones de fondo. Ideal para coleccionistas de recuerdos oficiales o para portar a diario como pieza exclusiva en fundas y portatarjetas. Producto oficial con licencia de Shanghai Yostar Co., Ltd. Tiempo estimado de importación: 2 a 3 meses.'
    }, {
        name: 'Figura Nendoroid Coleccionable Amber',
        game: 'Stella Sora',
        price: 360.00,
        gallery: [
            'img/Stella Sora/Figura/img_1793662888.png'
        ],
        desc: 'Figura coleccionable oficial articulada en estilo chibi de Amber, producida con licencia oficial de Yostar. Fabricada en PVC y ABS de alta calidad con acabados prémium, captura con fidelidad su distintivo diseño con tiara dorada sobre su cabello corto azul oscuro, ojos dorados expresivos y su atuendo de exploradora con detalles geométricos y capas estilizadas. Viene equipada con su dispositivo portátil de comunicación y manos intercambiables, permitiendo recrear posturas dinámicas y su característico gesto de la paz. Incluye base de soporte transparente articulada para exhibición personalizada en vitrinas o escritorios. Producto oficial con licencia de Yostar. Una pieza adorable e imprescindible para fanáticos del universo de Terra. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Figura a Escala Boss 1/7',
        game: 'Stella Sora',
        price: 1100.00,
        gallery: [
            'img/Stella Sora/Figura/img_1793662513.png'
        ],
        desc: 'Espectacular figura estática a escala de colección oficial producida bajo licencia de Yostar. Elaborada en PVC y ABS de alta fidelidad, destaca por el impecable nivel de detalle en su exuberante cabellera plateada con mechones en caída dinámica, sus orejas puntiagudas estilizadas y una expresión facial cautivadora. Luce un sofisticado atuendo en tonos azul y negro con bordes ondulados, corsé detallado con adornos dorados, mangas guante y medias con patrones ornamentales sobre una sólida base de exposición en gradiente azul. Cada pliegue de la vestimenta y acabado de pintura ha sido recreado con máxima precisión artesanal para capturar la esencia visual del personaje. Producto oficial con licencia de Yostar. Una pieza central de lujo imprescindible para vitrinas de alta gama y entusiastas del coleccionismo prémium. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Llavero de Acrílico con Cadena Chibi',
        game: 'Stella Sora',
        price: 20.00,
        gallery: [
            'img/Stella Sora/Acrilico/acdeacilicrv2.png',
            'img/Stella Sora/Acrilico/cadacrilicv1.png',
            'img/Stella Sora/Acrilico/cadenacrilicv3.png'
        ],
        desc: 'Llavero de acrílico en versión chibi con tira acrílica articulada oficial de Stella Sora, producido por Yostar. Fabricado en acrílico cristalino transparente con impresión HD de colores vivos, grabado de nombre en la tira articulada y cadena de bolitas metálica para fácil sujeción. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Stand de Acrílico a Escala',
        game: 'Stella Sora',
        price: 58.00,
        gallery: [
            'img/Stella Sora/Serie Doble acrilico/Srei3dobleacrilic.png',
            'img/Stella Sora/Serie Doble acrilico/Srei3acilicpar.png',
            'img/Stella Sora/Serie Doble acrilico/Blacktrv.png',
            'img/Stella Sora/Serie Doble acrilico/Blacktrv2.png',
            'img/Stella Sora/Serie Doble acrilico/Flower.png',
            'img/Stella Sora/Serie Doble acrilico/Fretrach.png',
            'img/Stella Sora/Serie Doble acrilico/Graywin.png',
            'img/Stella Sora/Serie Doble acrilico/Hannarei.png',
            'img/Stella Sora/Serie Doble acrilico/Hualing.png',
            'img/Stella Sora/Serie Doble acrilico/Travelgr.png'
        ],
        desc: 'Standee exhibidor de acrílico con ilustración oficial a escala completa de Stella Sora, producido por Yostar. Fabricado en acrílico cristalino de alta densidad con impresión HD de colores intensos, corte preciso de silueta y base rectangular personalizada con diseño de tablero para exhibición en escritorio o estantería. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Lámina de Acrílico Cuadrada',
        game: 'Stella Sora',
        price: 42.00,
        gallery: [
            'img/Stella Sora/Cuadro acrilico/cuadacrilipart2.png',
            'img/Stella Sora/Cuadro acrilico/acri1.png',
            'img/Stella Sora/Cuadro acrilico/acri2.png',
            'img/Stella Sora/Cuadro acrilico/acri3.png',
            'img/Stella Sora/Cuadro acrilico/acri4.png',
            'img/Stella Sora/Cuadro acrilico/acri5.png',
            'img/Stella Sora/Cuadro acrilico/acri6.png',
        ],
        desc: 'Lámina / panel de acrílico cuadrado coleccionable con ilustración de escenas del juego oficial de Stella Sora, producido por Yostar. Fabricado en acrílico rígido cristalino con bordes biselados de acabado holográfico iridiscente e impresión en alta definición de paisajes y personajes. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Stand de Acrílico - Serie Moda',
        game: 'Stella Sora',
        price: 58.00,
        gallery: [
            'img/Stella Sora/Acrilico/SMacrilic.png',
            'img/Stella Sora/Acrilico/SMacrilicv2.png'
        ],
        desc: 'Standee exhibidor de acrílico con ilustración oficial a escala completa de Stella Sora, producido por Yostar. Fabricado en acrílico transparente de alta densidad con impresión HD de colores intensos, corte preciso de silueta y base ovalada personalizada para exhibición en escritorio o estantería. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Set de Insignias Metálicas Circulares Dobles',
        game: 'Stella Sora',
        price: 32.00,
        gallery: [
            'img/Stella Sora/Insignia/insigniav2.png',
            'img/Stella Sora/Insignia/black5.png',
            'img/Stella Sora/Insignia/blacktr7.png',
            'img/Stella Sora/Insignia/blacktrc1.png',
            'img/Stella Sora/Insignia/blacktrv3.png',
            'img/Stella Sora/Insignia/blacktrv4.png',
            'img/Stella Sora/Insignia/blactrav2.png',
            'img/Stella Sora/Insignia/blactrv8.png',
            'img/Stella Sora/Insignia/flower6.png'
        ],
        desc: 'Set de insignias metálicas circulares coleccionables de Stella Sora, producido por Yostar. Incluye dos insignias por personaje con ilustraciones oficiales en color y tono estilizado con acabados brillantes, tipografía holográfica y enganche posterior de alfiler. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Juego de Posavasos Acrílico',
        game: 'Stella Sora',
        price: 45.00,
        gallery: [
            'img/Stella Sora/Producto general/Portavasos.png'
        ],
        desc: 'Juego de posavasos de acrílico decorativos oficiales de Stella Sora, producido por Yostar. Fabricados en acrílico transparente de alta resistencia con ilustración impresa en alta definición de la saga y marco circular protector. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Colgante Metálico Giratorio de Doble Cara Serie Demon King',
        game: 'Stella Sora',
        price: 72.00,
        gallery: [
            'img/Stella Sora/Colgante/Colgseriereydemon.png'
        ],
        desc: 'Llavero / colgante metálico con pieza central giratoria de doble cara con temática del Rey Demonio oficial de Stella Sora, producido por Yostar. Fabricado en aleación metálica resistente con marco romboidal, enganche superior en forma de estrella y acabados en esmalte de alta calidad. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Marioneta de Peluche Serie Demon King',
        game: 'Stella Sora',
        price: 110.00,
        gallery: [
            'img/Stella Sora/Producto general/Marionetayooo.png'
        ],
        desc: 'Marioneta de mano confeccionada en peluche de felpa suave con temática del Rey Demonio oficial de Stella Sora, producida por Yostar. Diseñada con detalles bordados en el rostro, vestimenta de tela con acabados detallados y apertura posterior para manipular como títere. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Stand de Acrílico Chibi Serie Sueño de Verano',
        game: 'Stella Sora',
        price: 32.00,
        gallery: [
            'img/Stella Sora/Sueño de verano/acrilicov2.png'
        ],
        desc: 'Standee exhibidor de acrílico en versión chibi de la serie Sueño de Verano (Dive In! Nova Seaside) oficial de Stella Sora, producido por Yostar. Fabricado en acrílico cristalino de alta calidad con impresión HD, detalles playeros y base temática para exhibición en escritorio o repisa. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Cojín / Almohada Formada Serie Sueño de Verano',
        game: 'Stella Sora',
        price: 68.00,
        gallery: [
            'img/Stella Sora/Sueño de verano/cojin.png'
        ],
        desc: 'Cojín decorativo troquelado en versión chibi de la serie Sueño de Verano oficial de Stella Sora, producido por Yostar. Confeccionado con tela de tacto suave de alta Calidad y relleno acolchado de gran densidad. Presenta ilustraciones impresas en alta resolución con temática veraniega y bordes contorneados. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Llavero de Acrílico con Correa Serie Sueño de Verano',
        game: 'Stella Sora',
        price: 36.00,
        gallery: [
            'img/Stella Sora/Sueño de verano/acrilicocolgante.png'
        ],
        desc: 'Llavero de acrílico con correa textil de la serie Sueño de Verano (Dive In! Nova Seaside) oficial de Stella Sora, producido por Yostar. Fabricado en acrílico transparente con impresión en alta resolución, acompañado de correa decorativa con grabado temático y mosquetón metálico para sujetar a mochilas o bolsos. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Tarjeta Coleccionable Serie Sueño de Verano',
        game: 'Stella Sora',
        price: 22.00,
        gallery: [
            'img/Stella Sora/Sueño de verano/SetCartas.png'
        ],
        desc: 'Tarjeta coleccionable de la serie Sueño de Verano (Dive In! Nova Seaside) oficial de Stella Sora, producida por Yostar. Impresa en papel grueso de alta calidad con acabado especial brillante y diseño a doble cara que incluye ilustraciones en estilo normal y chibi veraniego. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Insignia Metálica Serie Sueño de Verano',
        game: 'Stella Sora',
        price: 24.00,
        gallery: [
            'img/Stella Sora/Sueño de verano/Insigniasv.png'
        ],
        desc: 'Insignia metálica circular coleccionable de la serie Sueño de Verano oficial de Stella Sora, producida por Yostar. Fabricada en soporte metálico resistente con impresión HD de alta definición, acabado brillante iridiscente y enganche posterior de alfiler. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Imán Cuadrado Chibi',
        game: 'Stella Sora',
        price: 26.00,
        gallery: [
            'img/Stella Sora/Serie Viajero/Juegoimanessviajer.png'
        ],
        desc: 'Imán decorativo cuadrado en versión chibi oficial de Stella Sora, producido por Yostar. Fabricado en soporte acrílico rígido con esquina redondeadas, impresión en alta definición de expresiones y escenas cotidianas, e imán posterior de alta adherencia para superficies metálicas. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Portacredencial de Acrílico con Gancho Metálico',
        game: 'Stella Sora',
        price: 30.00,
        gallery: [
            'img/Stella Sora/Colgante/Colganinsiinversusurro.png'
        ],
        desc: 'Portacredencial / funda protectora de acrílico con diseño de tarjeta de identificación oficial de Stella Sora, producido por Yostar. Fabricado en acrílico rígido transparente con impresión en alta definición, espacio interno para credencial o tarjeta personal y gancho mosquetón metálico para sujeción. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Peluche en Saco de Dormir',
        game: 'Stella Sora',
        price: 72.00,
        gallery: [
            'img/Stella Sora/Peluche/peluchedormdia.png',
            'img/Stella Sora/Peluche/peluchedormidaflor.png'
        ],
        desc: 'Peluche de felpa suave en formato de saco de dormir con antifaz oficial de Stella Sora, producido por Yostar. Confeccionado con materiales de alta calidad, detalles bordados en el rostro y accesorio de saco textil acolchado con parche decorativo. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Cuadro Ilustrativo de Acrílico',
        game: 'Stella Sora',
        price: 50.00,
        gallery: [
            'img/Stella Sora/Acrilico/AcrilantiguaEspada.png'
        ],
        desc: 'Cuadro expositor de acrílico con ilustración oficial de alta resolución de Stella Sora, producido por Yostar. Fabricado en panel acrílico rígido cristalino con bordes biselados, impresión HD de colores vibrantes y detalles en tonos lilas. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Insignia Metálica Ovalada Serie Demon King',
        game: 'Stella Sora',
        price: 22.00,
        gallery: [
            'img/Stella Sora/Insignia/Insginvbanqute.png'
        ],
        desc: 'Insignia metálica ovalada coleccionable de la serie con temática del Rey Demonio oficial de Stella Sora, producida por Yostar. Fabricada en soporte metálico resistente con impresión HD de alta definición, finos detalles dorados y enganche posterior de alfiler. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Cojín de Peluche Rostro Chibi',
        game: 'Stella Sora',
        price: 64.00,
        gallery: [
            'img/Stella Sora/Peluche/carahehesad.png'
        ],
        desc: 'Cojín de peluche acolchado con forma de rostro chibi oficial de Stella Sora, producido por Yostar. Confeccionado en felpa ultra suave de alta calidad con expresiones faciales bordadas en detalle y relleno mullido. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Llavero de Acrílico Traje de Baño',
        game: 'Stella Sora',
        price: 38.00,
        gallery: [
            'img/Stella Sora/Colgante/veranoacrliccolg.png'
        ],
        desc: 'Llavero de acrílico coleccionable con ilustración oficial en traje de baño de Stella Sora, producido por Yostar. Fabricado en acrílico transparente de alta densidad con fondo con textura acuática, impresión HD de colores vibrantes y enganche metálico superior en forma de flor o estrella. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Caja de Regalo Conmemorativa Serie Demon King',
        game: 'Stella Sora',
        price: 192.00,
        gallery: [
            'img/Stella Sora/Producto general/cajapionero.png',
            'img/Stella Sora/Producto general/cajapionero1.png',
            'img/Stella Sora/Producto general/cajapionero2.png',
            'img/Stella Sora/Producto general/cajapionero3.png',
            'img/Stella Sora/Producto general/cajapionero4.png'
        ],
        desc: 'Caja de regalo coleccionable de edición conmemorativa de la serie con temática del Rey Demonio oficial de Stella Sora, producida por Yostar. Presenta un empaque rígido especial de lujo con acabados holográficos, marco geométrico con ilustración en alta definición y contenido exclusivo para coleccionistas. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Stand de Acrílico Pijama Boss',
        game: 'Stella Sora',
        price: 62.00,
        gallery: [
            'img/Stella Sora/Acrilico/reyacrilc.png',
            'img/Stella Sora/Acrilico/reycrilic.png'
        ],
        desc: 'Standee exhibidor de acrílico con ilustración oficial en atuendo de pijama / descanso de Stella Sora, producido por Yostar. Fabricado en acrílico transparente de alta definición con detalles impresos en fondo claro, pieza decorativa con elemento de ajedrez y base rectangular rígida para exhibición en escritorio. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Taza de Cerámica con Asa en Forma de Corazón Serie Demon King',
        game: 'Stella Sora',
        price: 60.00,
        gallery: [
            'img/Stella Sora/Producto general/tazareydemon.png'
        ],
        desc: 'Taza de cerámica coleccionable con asa en forma de corazón de la serie con temática del Rey Demonio oficial de Stella Sora, producida por Yostar. Fabricada en cerámica blanca de alta calidad con impresión HD de ilustraciones en versión chibi del Rey Demonio y la Viajera, acompañada de tipografía estilizada del juego. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Imán de Acrílico Forma de Flor',
        game: 'Stella Sora',
        price: 22.00,
        gallery: [
            'img/Stella Sora/Acrilico/imanacrilicflor.png'
        ],
        desc: 'Imán decorativo de acrílico troquelado en forma de flor de cerezo oficial de Stella Sora, producido por Yostar. Fabricado en acrílico grueso de alta transparencia con ilustración portrait impresa en alta definición, bordes perfilados en forma de flor e imán de alta adherencia para superficies metálicas. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Llavero de Acrílico Doble Dijes Chibi Serie Demon King',
        game: 'Stella Sora',
        price: 24.00,
        gallery: [
            'img/Stella Sora/Colgante/seriepionecolg.png'
        ],
        desc: 'Llavero de acrílico coleccionable con dijes dobles de la serie con temática del Rey Demonio oficial de Stella Sora, producido por Yostar. Incluye figura chibi del personaje junto a un dije acrílico con forma de pieza de ajedrez, fabricados en acrílico transparente con impresión HD de alta definición y sujetador de guaya/cable metálico con cierre de rosca. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Antifaz para Dormir',
        game: 'Stella Sora',
        price: 48.00,
        gallery: [
            'img/Stella Sora/Producto general/paradomir.png'
        ],
        desc: 'Antifaz de descanso para dormir oficial de Stella Sora, producido por Yostar. Confeccionado en tela suave al tacto y transpirable con diseño impreso de ojos, bordes reforzados, detalles decorativos aplicados y banda elástica posterior ajuste cómodo. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Alfombrilla para Ratón Serie Demon King',
        game: 'Stella Sora',
        price: 35.00,
        gallery: [
            'img/Stella Sora/Producto general/alfombrillaraonrey.png'
        ],
        desc: 'Mousepad / alfombrilla para ratón de la serie con temática del Rey Demonio oficial de Stella Sora, producido por Yostar. Fabricado en superficie textil suave de alta precisión con impresión HD de colores oscuros intensos, bordes reforzados antideshilachado y base de goma antideslizante para máximo agarre. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Alfombrilla de Escritorio Pajama Party',
        game: 'Stella Sora',
        price: 55.00,
        gallery: [
            'img/Stella Sora/Producto general/mantelpu.png'
        ],
        desc: 'Deskmat / alfombrilla de escritorio extra grande con ilustración oficial de la pijama party de Stella Sora, producido por Yostar. Fabricado en superficie de tela microtejida suave de alta precisión para un excelente deslizamiento del ratón, bordes con costura reforzada y base de goma natural antideslizante. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Colgante Acrílico Gemelo Serie Demon King',
        game: 'Stella Sora',
        price: 32.00,
        gallery: [
            'img/Stella Sora/Colgante/colgacrilicreyd.png'
        ],
        desc: 'Colgante decorativo y standee de acrílico con corte en forma de gema facetada de la serie con temática del Rey Demonio oficial de Stella Sora, producido por Yostar. Fabricado en acrílico rígido cristalino con bordes biselados, ilustración HD de alta definición, cordón de sujeción para colgar y soporte/caballete transparente para exhibición en escritorio. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Marco de Acrílico Flotante Serie Demon King',
        game: 'Stella Sora',
        price: 60.00,
        gallery: [
            'img/Stella Sora/Acrilico/Sereiepionergrand.png'
        ],
        desc: 'Standee exhibidor de acrílico multicapa en formato de marco flotante de la serie con temática del Rey Demonio oficial de Stella Sora, producido por Yostar. Fabricado en acrílico transparente de alta densidad con marco exterior grabado en detalles celestiales y estelares, ilustración HD en capa interior y base circular graduada para un efecto de profundidad tridimensional. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Standee de Acrílico Escala Serie Demon King',
        game: 'Stella Sora',
        price: 58.00,
        gallery: [
            'img/Stella Sora/Acrilico/acrilcstandreyde.png'
        ],
        desc: 'Standee exhibidor de acrílico a escala de la serie con temática del Rey Demonio oficial de Stella Sora, producido por Yostar. Fabricado en acrílico transparente de alta densidad con impresión HD de alta definición, corte de silueta preciso y base temática con tipografía estilizada para exhibición en escritorio o estantería. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Insignia Metálica Circular Holográfica Serie Demon King',
        game: 'Stella Sora',
        price: 20.00,
        gallery: [
            'img/Stella Sora/Insignia/reydemseriepione.png'
        ],
        desc: 'Insignia metálica circular coleccionable de la serie con temática del Rey Demonio oficial de Stella Sora, producida por Yostar. Fabricada en base metálica resistente con impresión HD de ilustraciones de personajes, acabado brillante con detalles tipográficos holográficos iridiscentes y enganche posterior de alfiler. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Muñeco de Pájaro Pingüino',
        game: 'Stella Sora',
        price: 62.00,
        gallery: [
            'img/Stella Sora/Producto general/martilloxiaohecompa.png'
        ],
        desc: 'Muñeco de peluche coleccionable de la mascota ave/pingüino con corbatín oficial de Stella Sora, producido por Yostar. Confeccionado en felpa suave de textura corta, detalles faciales bordados, moño morado de fieltro y relleno acolchado de alta densidad. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Serie Viajero Despertar',
        game: 'Stella Sora',
        price: 25.00,
        gallery: [
            'img/Stella Sora/Serie Viajero Despertar/Seriests1.png',
            'img/Stella Sora/Serie Viajero Despertar/Seriests3.png',
            'img/Stella Sora/Serie Viajero Despertar/Seriests4.png',
            'img/Stella Sora/Serie Viajero Despertar/Seriests5.png',
            'img/Stella Sora/Serie Viajero Despertar/Serists2.png'
        ],
        desc: 'Placa decorativa con ilustración oficial en alta resolución de Stella Sora, producida por Yostar. Presenta un borde especial con acabado de purpurina brillante e incluye soportes acrílicos para exhibición sobre mesa o repisa. Producto oficial con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    /* ------------------------------------------------------------------- RG14000 ------------------------------------------------------------------------------------------------ */
    /* ------------------------------------------------------------------- RG14000 ------------------------------------------------------------------------------------------------ */
    /* ------------------------------------------------------------------- RG14000 ------------------------------------------------------------------------------------------------ */
    /* ------------------------------------------------------------------- RG14000 ------------------------------------------------------------------------------------------------ */
    /* ------------------------------------------------------------------- RG14000 ------------------------------------------------------------------------------------------------ */
    /* ------------------------------------------------------------------- RG14000 ------------------------------------------------------------------------------------------------ */
    {
        name: 'Set de Pins Blind Box HEARTSTEEL',
        game: 'Riot Games',
        price: 43.00,
        variants: [
            { name: 'Unidad (Aleatorio)', price: 43.00 },
            { name: 'Pack Completo (x6)', price: 232.00 }
        ],
        gallery: [
            'img/Riotgames/Blind Box/league_of_legends_caja_sorpresa_pins_heartsteel.png',
            'img/Riotgames/Blind Box/league_of_legends_set_pins_metalicos_heartsteel.png'
        ],
        desc: 'Set de pins coleccionables en caja ciega (Blind Box) de la banda HEARTSTEEL de League of Legends. Disponible en caja individual aleatoria o en pack completo de 6 unidades sin repetir. Incluye insignias metálicas con acabado esmaltado de alta calidad y diseños estilo chibi de los integrantes: Ezreal, Kayn, Aphelios, Yone, K\'Sante y Sett. Producto oficial de Riot Games con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Caja sorpresa de Keycaps Decorativos para Teclado',
        game: 'Riot Games',
        price: 61.00,
        variants: [
            { name: 'Unidad (Aleatorio)', price: 61.00 },
            { name: 'Pack Completo (x15)', price: 823.00 }
        ],
        gallery: [
            'img/Riotgames/Blind Box/valorant_soap_studio_keycaps_decorativas_teclado.png',
            'img/Riotgames/Blind Box/valorant_soap_studio_coleccion_completa_keycaps_agentes.png',
            'img/Riotgames/Blind Box/valorant_soap_studio_caja_sorpresa_empaque_keycaps.png'
        ],
        desc: 'Set de keycaps decorativos coleccionables para teclado en caja ciega (Blind Box) de VALORANT, en colaboración con Soap Studio. Diseños en miniatura estilo chibi con los agentes del juego, ideales para personalizar teclas mecánicas estándar. Producto oficial de Riot Games con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    },
    {
        name: 'Colgante de Peluche Agentes de VALORANT',
        game: 'Riot Games',
        price: 55.00,
        gallery: [
            'img/Riotgames/Blind Box/valorant_bilibili_goods_peluches_colgantes_agentes_grupo.png'
        ],
        desc: 'Colgante de peluche oficial de la línea bilibili Goods para VALORANT. Modelos estilo chibi de los agentes con sus respectivos accesorios y detalles característicos, confeccionados en peluche suave con argolla metálica superior para sujetar a mochilas o llaveros. Producto oficial de Riot Games con empaque protector. Tiempo estimado de importación: 2 a 3 meses.'
    }
];
