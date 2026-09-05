const PRODUCTOS_INICIALES = {
    mesas: [
        {
            id: 1,
            name: 'Mesa Cuadrada Elegante',
            description: 'Mesa cuadrada para 4 personas, ideal para eventos formales y reuniones íntimas.',
            price: 6,
            images: ['imagen/Mesa-Silla/Mesa1.webp'],
            colors: ['#70030cff'],
            category: 'mesas'
        },
        {
            id: 2,
            name: 'Silla Rom',
            description: 'Silla estilo rom, elegante y cómoda para cualquier celebración.',
            price: 5,
            images: ['imagen/Mesa-Silla/SillaRom1.webp', 'imagen/Mesa-Silla/SillaRom2.webp'],
            colors: ['#70030cff'],
            category: 'mesas'
        },
        {
            id: 3,
            name: 'Set Mesa y Silla Cuadrada',
            description: 'Set completo con mesa cuadrada y cuatro sillas para reuniones familiares y fiestas.',
            price: 10,
            images: ['images/set-mesa1.jpg'],
            colors: ['#70030cff'],
            category: 'mesas'
        }
    ],
    centros: [
        {
            id: 1,
            name: 'Centro de Mesa Floral',
            description: 'Centro floral clásico para bodas, quinceañeras y eventos elegantes.',
            price: 75,
            images: ['imagen/Centro-Mesa/Centro1.jpeg'],
            colors: ['#FF69B4', '#FFD700', '#32CD32'],
            category: 'centros'
        },
        {
            id: 2,
            name: 'Centro Moderno con Velas',
            description: 'Diseño moderno con flores eternas y velas para ambientación contemporánea.',
            price: 60,
            images: ['imagen/Centro-Mesa/Centro2.jpeg'],
            colors: ['#FFFFFF', '#000000', '#808080'],
            category: 'centros'
        },
        {
            id: 3,
            name: 'Centro de Mesa Clásico',
            description: 'Diseño sobrio y elegante con flores eternas para decoración especial.',
            price: 50,
            images: ['imagen/Centro-Mesa/Centro3.jpeg'],
            colors: ['#FFFFFF', '#000000', '#808080'],
            category: 'centros'
        },
        {
            id: 4,
            name: 'Centro de Mesa Rosas',
            description: 'Arreglo floral con rosas para mesas principales y recepciones.',
            price: 95,
            images: ['imagen/Centro-Mesa/Centro4.jpeg'],
            colors: ['#FFFFFF', '#000000', '#808080'],
            category: 'centros'
        },
        {
            id: 5,
            name: 'Centro de Mesa Copa',
            description: 'Diseño elegante con rosas y follaje en composición premium.',
            price: 150,
            images: ['imagen/Centro-Mesa/Centro5.jpeg'],
            colors: ['#FFFFFF', '#000000', '#808080'],
            category: 'centros'
        },
        {
            id: 6,
            name: 'Centro de Mesa Primaveral',
            description: 'Combinación fresca y femenina para eventos de temporada.',
            price: 65,
            images: ['imagen/Centro-Mesa/Centro6.jpeg'],
            colors: ['#FFFFFF', '#000000', '#808080'],
            category: 'centros'
        },
        {
            id: 7,
            name: 'Centro de Mesa Encanto',
            description: 'Diseño romántico con flores suaves y detalles delicados.',
            price: 100,
            images: ['imagen/Centro-Mesa/Centro7.jpeg'],
            colors: ['#FFFFFF', '#000000', '#808080'],
            category: 'centros'
        },
        {
            id: 8,
            name: 'Centro de Mesa Princesa',
            description: 'Centro con rosas y papel de seda para un toque romántico.',
            price: 40,
            images: ['imagen/Centro-Mesa/Centro8.jpeg'],
            colors: ['#FFFFFF', '#000000', '#808080'],
            category: 'centros'
        },
        {
            id: 9,
            name: 'Rosa Encantada',
            description: 'Diseño romántico en tonos rosados para una decoración especial.',
            price: 65,
            images: ['imagen/Centro-Mesa/Centro9.jpeg'],
            colors: ['#FFFFFF', '#000000', '#808080'],
            category: 'centros'
        },
        {
            id: 10,
            name: 'Sueño de Colores',
            description: 'Arreglo floral vibrante con colores alegres para celebraciones.',
            price: 150,
            images: ['imagen/Centro-Mesa/Centro10.jpeg'],
            colors: ['#FFFFFF', '#000000', '#808080'],
            category: 'centros'
        },
        {
            id: 11,
            name: 'Perla de Corazón',
            description: 'Centro de mesa con detalles románticos y estilo boutique.',
            price: 60,
            images: ['imagen/Centro-Mesa/Centro11.jpeg'],
            colors: ['#FFFFFF', '#000000', '#808080'],
            category: 'centros'
        },
        {
            id: 12,
            name: 'Encanto Rosal',
            description: 'Diseño floral delicado con rosas y texturas suaves.',
            price: 130,
            images: ['imagen/Centro-Mesa/Centro12.jpeg'],
            colors: ['#FFFFFF', '#000000', '#808080'],
            category: 'centros'
        },
        {
            id: 13,
            name: 'Brillo Eterno',
            description: 'Centro elegante en tonos neutros para ambientación premium.',
            price: 70,
            images: ['imagen/Centro-Mesa/Centro13.jpeg'],
            colors: ['#FFFFFF', '#000000', '#808080'],
            category: 'centros'
        }
    ],
    ramos: [
        {
            id: 1,
            name: 'Caja de Rosas',
            description: 'Caja elegante con rosas premium para regalar en cualquier ocasión.',
            price: 180,
            images: ['imagen/Ramo-Flores/Caja1.jpeg'],
            colors: ['#FF0000', '#FF69B4', '#FFFFFF'],
            category: 'ramos'
        },
        {
            id: 2,
            name: 'Ramo de Stitch',
            description: 'Ramo con estilo moderno y acabado elegante para un detalle especial.',
            price: 250,
            images: ['imagen/Ramo-Flores/Ramo1.jpeg'],
            colors: ['#FFD700', '#C0C0C0'],
            category: 'ramos'
        },
        {
            id: 3,
            name: 'Ramo de Dinero y Rosas',
            description: 'Ramo creativo combinado con rosas y detalles de valor.',
            price: 250,
            images: ['imagen/Ramo-Flores/RamoBillete1.jpeg'],
            colors: ['#FF0000', '#FF69B4', '#FFFFFF'],
            category: 'ramos'
        },
        {
            id: 4,
            name: 'Flores que no Mueren',
            description: 'Arreglo floral elegante con flores eternas para durar mucho tiempo.',
            price: 70,
            images: ['imagen/Ramo-Flores/RamoCaja1.jpeg'],
            colors: ['#FF0000', '#FF69B4', '#FFFFFF'],
            category: 'ramos'
        },
        {
            id: 5,
            name: 'Ramo de Hot Wheels',
            description: 'Ramo temático con toque deportivo y detalles únicos.',
            price: 90,
            images: ['imagen/Ramo-Flores/RamoCarro1.jpeg'],
            colors: ['#FF0000', '#FF69B4', '#FFFFFF'],
            category: 'ramos'
        },
        {
            id: 6,
            name: 'Rosas y Peluche Personalizado',
            description: 'Detalle romántico con rosas y peluche para un regalo inolvidable.',
            price: 250,
            images: ['imagen/Ramo-Flores/RamoD1.jpeg'],
            colors: ['#FF0000', '#FF69B4', '#FFFFFF'],
            category: 'ramos'
        },
        {
            id: 7,
            name: 'Caja Sorpresa',
            description: 'Caja floral con diseño sorpresa para celebrar momentos especiales.',
            price: 150,
            images: ['imagen/Ramo-Flores/Caja2.jpeg'],
            colors: ['#FF0000', '#FF69B4', '#FFFFFF'],
            category: 'ramos'
        },
        {
            id: 8,
            name: 'Flores Eternas',
            description: 'Ramo elegante con flores eternas para un detalle duradero.',
            price: 120,
            images: ['imagen/Ramo-Flores/Ramo2.jpeg'],
            colors: ['#FF0000', '#FF69B4', '#FFFFFF'],
            category: 'ramos'
        },
        {
            id: 9,
            name: 'Ramo de Margaritas',
            description: 'Arreglo fresco y luminoso para regalar con estilo.',
            price: 200,
            images: ['imagen/Ramo-Flores/RamoBillete2.jpeg'],
            colors: ['#FF0000', '#FF69B4', '#FFFFFF'],
            category: 'ramos'
        },
        {
            id: 10,
            name: 'Círculo de Vida',
            description: 'Ramo con diseño circular y elegante para celebraciones simbólicas.',
            price: 150,
            images: ['imagen/Ramo-Flores/RamoCaja2.jpeg'],
            colors: ['#FF0000', '#FF69B4', '#FFFFFF'],
            category: 'ramos'
        },
        {
            id: 11,
            name: 'Ramo de Spider Man',
            description: 'Ramo temático con diseño divertido y alegre para fans.',
            price: 140,
            images: ['imagen/Ramo-Flores/RamoCarro2.jpeg'],
            colors: ['#FF0000', '#FF69B4', '#FFFFFF'],
            category: 'ramos'
        },
        {
            id: 12,
            name: 'Ramo de Golosinas y Hot Wheels',
            description: 'Ramo divertido con dulces y detalles para una sorpresa original.',
            price: 170,
            images: ['imagen/Ramo-Flores/RamoD2.jpeg'],
            colors: ['#FF0000', '#FF69B4', '#FFFFFF'],
            category: 'ramos'
        },
        {
            id: 13,
            name: 'Ramo a Toda Velocidad',
            description: 'Diseño energético y original para celebraciones con estilo.',
            price: 130,
            images: ['imagen/Ramo-Flores/Caja3.jpeg'],
            colors: ['#FF0000', '#FF69B4', '#FFFFFF'],
            category: 'ramos'
        },
        {
            id: 14,
            name: 'Granada de Girasol',
            description: 'Arreglo floral con girasoles y tonos cálidos para sorprender.',
            price: 35,
            images: ['imagen/Ramo-Flores/Ramo3.jpeg'],
            colors: ['#FF0000', '#FF69B4', '#FFFFFF'],
            category: 'ramos'
        },
        {
            id: 15,
            name: 'Rosas con Dinero',
            description: 'Ramo creativo con rosas y un toque de originalidad.',
            price: 150,
            images: ['imagen/Ramo-Flores/RamoBillete3.jpeg'],
            colors: ['#FF0000', '#FF69B4', '#FFFFFF'],
            category: 'ramos'
        },
        {
            id: 16,
            name: 'Corazón de Rosas y Chocolate',
            description: 'Detalle romántico con rosas y chocolate para regalar.',
            price: 170,
            images: ['imagen/Ramo-Flores/RamoCaja3.jpeg'],
            colors: ['#FF0000', '#FF69B4', '#FFFFFF'],
            category: 'ramos'
        },
        {
            id: 17,
            name: 'Pink Flowers',
            description: 'Ramo elegante en tonos rosados para un detalle fresco y sofisticado.',
            price: 250,
            images: ['imagen/Ramo-Flores/RamoD3.jpeg'],
            colors: ['#FF0000', '#FF69B4', '#FFFFFF'],
            category: 'ramos'
        },
        {
            id: 18,
            name: 'Suspiro del Cielo',
            description: 'Ramo delicado y romántico para momentos especiales.',
            price: 150,
            images: ['imagen/Ramo-Flores/Ramo4.jpeg'],
            colors: ['#FF0000', '#FF69B4', '#FFFFFF'],
            category: 'ramos'
        },
        {
            id: 19,
            name: 'Alma Eterna',
            description: 'Diseño floral premium para un regalo con impacto visual.',
            price: 260,
            images: ['imagen/Ramo-Flores/RamoCaja4.jpeg'],
            colors: ['#FF0000', '#FF69B4', '#FFFFFF'],
            category: 'ramos'
        },
        {
            id: 20,
            name: 'Coche y Flor',
            description: 'Ramo original con estilo temático para un detalle inolvidable.',
            price: 70,
            images: ['imagen/Ramo-Flores/RamoCarro4.jpeg'],
            colors: ['#FF0000', '#FF69B4', '#FFFFFF'],
            category: 'ramos'
        },
        {
            id: 21,
            name: 'Regalo Personalizado',
            description: 'Ramo diseñado para un detalle único y personalizado.',
            price: 150,
            images: ['imagen/Ramo-Flores/RamoD4.jpeg'],
            colors: ['#FF0000', '#FF69B4', '#FFFFFF'],
            category: 'ramos'
        },
        {
            id: 22,
            name: 'Tulipanes Eternos',
            description: 'Arreglo con tulipanes en tonos suaves para decoración elegante.',
            price: 65,
            images: ['imagen/Ramo-Flores/Ramo5.jpeg'],
            colors: ['#FF0000', '#FF69B4', '#FFFFFF'],
            category: 'ramos'
        },
        {
            id: 23,
            name: 'Elegancia',
            description: 'Ramo premium con diseño sofisticado para celebraciones especiales.',
            price: 270,
            images: ['imagen/Ramo-Flores/RamoCaja5.jpeg'],
            colors: ['#FF0000', '#FF69B4', '#FFFFFF'],
            category: 'ramos'
        },
        {
            id: 24,
            name: 'Ramo Velóz',
            description: 'Ramo con estilo contemporáneo y toques modernos.',
            price: 180,
            images: ['imagen/Ramo-Flores/RamoCarro5.jpeg'],
            colors: ['#FF0000', '#FF69B4', '#FFFFFF'],
            category: 'ramos'
        },
        {
            id: 25,
            name: 'Rosa Individual',
            description: 'Rosa elegante para un detalle íntimo y romántico.',
            price: 25,
            images: ['imagen/Ramo-Flores/Ramo6.jpeg'],
            colors: ['#FF0000', '#FF69B4', '#FFFFFF'],
            category: 'ramos'
        },
        {
            id: 26,
            name: 'Luxury Wheels',
            description: 'Ramo moderno y distintivo con un diseño premium.',
            price: 145,
            images: ['imagen/Ramo-Flores/RamoCaja6.jpeg'],
            colors: ['#FF0000', '#FF69B4', '#FFFFFF'],
            category: 'ramos'
        },
        {
            id: 27,
            name: 'Ramo Sobre Ruedas',
            description: 'Diseño original con estilo moderno y mezcla artística.',
            price: 130,
            images: ['imagen/Ramo-Flores/RamoCarro6.jpeg'],
            colors: ['#FF0000', '#FF69B4', '#FFFFFF'],
            category: 'ramos'
        },
        {
            id: 28,
            name: 'Buchón de Rosas',
            description: 'Ramo de gran impacto con rosas seleccionadas y diseño elegante.',
            price: 750,
            images: ['imagen/Ramo-Flores/Ramo7.jpeg'],
            colors: ['#FF0000', '#FF69B4', '#FFFFFF'],
            category: 'ramos'
        },
        {
            id: 29,
            name: 'Ruta Dorada',
            description: 'Ramo creativo con presencia visual y un estilo único.',
            price: 85,
            images: ['imagen/Ramo-Flores/RamoCarro7.jpeg'],
            colors: ['#FF0000', '#FF69B4', '#FFFFFF'],
            category: 'ramos'
        },
        {
            id: 30,
            name: 'Ramo de Rosas Elegante',
            description: 'Ramo clásico con rosas premium para regalos y decoraciones.',
            price: 300,
            images: ['imagen/Ramo-Flores/Ramo8.jpeg'],
            colors: ['#FF0000', '#FF69B4', '#FFFFFF'],
            category: 'ramos'
        },
        {
            id: 31,
            name: 'Ramo de Rosas y Detalles',
            description: 'Arreglo elegante con rosas y detalles modernos para sorprender.',
            price: 55,
            images: ['imagen/Ramo-Flores/RamoCarro8.jpeg'],
            colors: ['#FF0000', '#FF69B4', '#FFFFFF'],
            category: 'ramos'
        },
        {
            id: 32,
            name: 'Ramo Deportivo',
            description: 'Ramo con estilo deportivo y diseño dinámico para regalar.',
            price: 160,
            images: ['imagen/Ramo-Flores/Ramo9.jpeg'],
            colors: ['#FF0000', '#FF69B4', '#FFFFFF'],
            category: 'ramos'
        },
        {
            id: 33,
            name: 'Ramo de Tulipanes',
            description: 'Arreglo floral con tulipanes para decorar con estilo.',
            price: 300,
            images: ['imagen/Ramo-Flores/Ramo10.jpeg'],
            colors: ['#FF0000', '#FF69B4', '#FFFFFF'],
            category: 'ramos'
        },
        {
            id: 34,
            name: 'Ramo de Rosas y Follaje',
            description: 'Combinación elegante con rosas y follaje para un acabado refinado.',
            price: 80,
            images: ['imagen/Ramo-Flores/Ramo11.jpeg'],
            colors: ['#FF0000', '#FF69B4', '#FFFFFF'],
            category: 'ramos'
        },
        {
            id: 35,
            name: 'Ramo de Rosas Amarillas',
            description: 'Arreglo vibrante con rosas amarillas para momentos alegres.',
            price: 175,
            images: ['imagen/Ramo-Flores/Ramo12.jpeg'],
            colors: ['#FF0000', '#FF69B4', '#FFFFFF'],
            category: 'ramos'
        },
        {
            id: 36,
            name: 'Ramo de Rosas Clásico',
            description: 'Ramo clásico y romántico para expresar sentimientos con estilo.',
            price: 100,
            images: ['imagen/Ramo-Flores/Ramo13.jpeg'],
            colors: ['#FF0000', '#FF69B4', '#FFFFFF'],
            category: 'ramos'
        },
        {
            id: 37,
            name: 'Ramo de Rosas Premium',
            description: 'Ramo con rosas seleccionadas y diseño elegante para ocasiones especiales.',
            price: 100,
            images: ['imagen/Ramo-Flores/Ramo14.jpeg'],
            colors: ['#FF0000', '#FF69B4', '#FFFFFF'],
            category: 'ramos'
        },
        {
            id: 38,
            name: 'Ramo de Rosas Suaves',
            description: 'Arreglo delicado para eventos y regalos con un estilo sobrio.',
            price: 90,
            images: ['imagen/Ramo-Flores/Ramo15.jpeg'],
            colors: ['#FF0000', '#FF69B4', '#FFFFFF'],
            category: 'ramos'
        },
        {
            id: 39,
            name: 'Ramo de Rosas Romántico',
            description: 'Diseño romántico con rosas y estilo clásico para una sorpresa.',
            price: 50,
            images: ['imagen/Ramo-Flores/Ramo16.jpeg'],
            colors: ['#FF0000', '#FF69B4', '#FFFFFF'],
            category: 'ramos'
        },
        {
            id: 40,
            name: 'Ramo de Rosas Mixtas',
            description: 'Arreglo floral equilibrado con rosas de tonos variados.',
            price: 225,
            images: ['imagen/Ramo-Flores/Ramo17.jpeg'],
            colors: ['#FF0000', '#FF69B4', '#FFFFFF'],
            category: 'ramos'
        },
        {
            id: 41,
            name: 'Ramo Animado',
            description: 'Ramo divertido y lleno de color para celebraciones únicas.',
            price: 500,
            images: ['imagen/Ramo-Flores/Ramo18.jpeg'],
            colors: ['#FF0000', '#FF69B4', '#FFFFFF'],
            category: 'ramos'
        },
        {
            id: 42,
            name: 'Ramo con Girasoles',
            description: 'Arreglo alegre con girasoles y rosas para ambientar cualquier espacio.',
            price: 110,
            images: ['imagen/Ramo-Flores/Ramo19.jpeg'],
            colors: ['#FF0000', '#FF69B4', '#FFFFFF'],
            category: 'ramos'
        },
        {
            id: 43,
            name: 'Ramo de Rosas y Flores',
            description: 'Arreglo floral balanceado y elegante para cualquier ocasión.',
            price: 190,
            images: ['imagen/Ramo-Flores/Ramo21.jpeg'],
            colors: ['#FF0000', '#FF69B4', '#FFFFFF'],
            category: 'ramos'
        },
        {
            id: 44,
            name: 'Ramo de Rosas Moderno',
            description: 'Ramo contemporáneo con un acabado refinado y elegante.',
            price: 95,
            images: ['imagen/Ramo-Flores/Ramo22.jpeg'],
            colors: ['#FF0000', '#FF69B4', '#FFFFFF'],
            category: 'ramos'
        },
        {
            id: 45,
            name: 'Ramo de Rosas Boutique',
            description: 'Diseño premium con rosas y detalles sofisticados.',
            price: 450,
            images: ['imagen/Ramo-Flores/Ramo23.jpeg'],
            colors: ['#FF0000', '#FF69B4', '#FFFFFF'],
            category: 'ramos'
        },
        {
            id: 46,
            name: 'Ramo de Rosas Premium',
            description: 'Arreglo de alta gama con acabados refinados y estilo elegante.',
            price: 280,
            images: ['imagen/Ramo-Flores/Ramo24.jpeg'],
            colors: ['#FF0000', '#FF69B4', '#FFFFFF'],
            category: 'ramos'
        },
        {
            id: 47,
            name: 'Rosas Arcoíris',
            description: 'Ramo colorido y alegre para momentos especiales.',
            price: 200,
            images: ['imagen/Ramo-Flores/Ramo25.jpeg'],
            colors: ['#FF0000', '#FF69B4', '#FFFFFF'],
            category: 'ramos'
        },
        {
            id: 48,
            name: 'Girasol Individual',
            description: 'Detalle floral simple y luminoso para un regalo encantador.',
            price: 40,
            images: ['imagen/Ramo-Flores/Ramo26.jpeg'],
            colors: ['#FF0000', '#FF69B4', '#FFFFFF'],
            category: 'ramos'
        }
    ],
    tarjetas: [
        {
            id: 1,
            name: 'Tarjeta de Bodas Elegante',
            description: 'Tarjeta de invitación para boda con diseño elegante y sobres a juego.',
            price: 8,
            images: ['images/tarjeta-boda1.jpg', 'images/tarjeta-boda2.jpg'],
            colors: ['#FFF8DC', '#F5F5F5', '#FFE4E1'],
            category: 'tarjetas'
        },
        {
            id: 2,
            name: 'Tarjeta Cumpleaños Infantil',
            description: 'Diseño divertido y colorido para fiestas de cumpleaños infantiles.',
            price: 6,
            images: ['images/tarjeta-infantil1.jpg'],
            colors: ['#FF69B4', '#32CD32', '#1E90FF'],
            category: 'tarjetas'
        }
    ]
};

if (typeof window !== 'undefined') {
    window.PRODUCTOS_INICIALES = PRODUCTOS_INICIALES;
}
