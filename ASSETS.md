# Procedencia de los recursos

| Recurso local | Procedencia | Uso en la demo |
| --- | --- | --- |
| `public/images/brand/ancestral.webp` y `favicon.webp` | JPG adjunto por el usuario, `557673831_1302866744872860_1575244306322253629_n.jpg` | Marca original. Se redujo el margen blanco del logo y se exportó a WebP. |
| `public/images/editorial/chocolate-cacao.webp` | OpenAI ImageGen, herramienta integrada | Imagen referencial. Bodegón editorial con chocolate oscuro, mazorcas y nibs, sin empaques ni tipografía. |
| `public/images/editorial/cusco.webp` | OpenAI ImageGen, herramienta integrada | Imagen referencial. Vista editorial de tejados cusqueños y montañas andinas, sin personas. |
| `public/images/products/*.webp` | OpenAI ImageGen, herramienta integrada | Seis bodegones referenciales de chocolate, mango, sal, quinua, café y nibs. Se generaron juntos en una cuadrícula y se recortaron como imágenes individuales. |
| Cormorant Garamond y DM Sans | Fontsource Variable, paquetes de npm | Fuentes locales incorporadas al build. SIL Open Font License 1.1. |
| Iconos | Lucide React, paquete de npm | Licencia ISC. |

## Fuentes de contenido

- [Inicio de la marca](https://chocolatecuscoperu.pe/). Referencias preliminares del carrusel y sus descripciones de imágenes. Los nombres del catálogo se cotejaron con los empaques visibles y quedan sujetos a validación comercial. Dark Stevia, Stevia Quinua, Ají con Sal de Maras y Bitter with Raisins reproducen los nombres que aparecen en los empaques del carrusel. La portada menciona 18 sabores y muestra 15 imágenes de productos.
- [Quiénes somos](https://chocolatecuscoperu.pe/quienes-somos/). Fundación en Cusco en 2008, actividad empresarial e ingredientes regionales y nacionales a nivel de la marca.
- [Dónde comprar](https://chocolatecuscoperu.pe/donde-comprar/). Cuatro puntos de venta. El enlace de INTIPUNKU lleva a la fuente oficial porque la dirección figura sin numeración.
- [Atención al cliente](https://chocolatecuscoperu.pe/atencion-al-cliente/). Correo y enlaces a redes publicados por la marca. Los números publicados varían según la página.
- [Productos](https://chocolatecuscoperu.pe/productos/). La respuesta oficial devolvió HTTP 200 con el cuerpo vacío durante la revisión.

Las fotografías de empaques del sitio oficial se consultaron como referencia documental. Su incorporación a la demo queda pendiente de autorización. El catálogo distingue sus imágenes gastronómicas referenciales de los espacios reservados para fotos de empaque. Las familias son una organización editorial de la demo.

## Indicaciones de generación

- Portada. Fotografía gastronómica de estudio en formato horizontal 3:2. Sobre una losa oscura, tabletas partidas, nibs y mazorcas de cacao, con luz cálida lateral y sin marcas ni letras.
- Historia. Vista editorial horizontal de tejados de teja roja de Cusco y colinas andinas al atardecer, con color cálido y sin personas ni texto.
- Catálogo. Hoja fotográfica de tres columnas y dos filas, con bodegones separados de chocolate oscuro, mango, sal rosa, quinua, café tostado y nibs. Luz natural y fondos cálidos. Sin envolturas, letras ni marcas.
