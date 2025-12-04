# El ABC del PMT - SPA Educativa

## Descripción

**El ABC del PMT** es una aplicación web de una sola página (SPA - Single Page Application) diseñada para educar a usuarios y clientes sobre los **Planes de Manejo de Tránsito (PMT)**.

Desarrollada por **JAL VIAL SAS**, esta plataforma interactiva busca **concientizar** sobre la adecuada implementación y detalles técnicos de los PMT, dirigida a profesionales, empresas constructoras, autoridades de tránsito y ciudadanía en general.

## Características Principales

### 📚 Contenido Educativo Completo
- **6 módulos temáticos** que cubren desde conceptos básicos hasta evaluación práctica
- **Contenido detallado y profesional** sobre el Plan de Manejo de Tránsito
- **Presentación interactiva** mediante modal dinámico

### 🎯 Secciones Disponibles

1. **Inicio**
   - Presentación de la plataforma
   - Información sobre JAL VIAL SAS
   - Preguntas frecuentes iniciales
   - Botón CTA para comenzar el curso

2. **Módulos**
   - Módulo 1: Conceptos Fundamentales
   - Módulo 2: Normativa y Regulaciones
   - Módulo 3: Señalización y Dispositivos
   - Módulo 4: Implementación Práctica
   - Módulo 5: Casos de Estudio
   - Módulo 6: Evaluación y Monitoreo

3. **Glosario**
   - 10 términos clave definidos
   - Búsqueda en tiempo real
   - Filtrado dinámico por palabra clave

4. **Recursos**
   - 6 documentos descargables:
     - Checklist de Implementación
     - Plantilla de Análisis de Impacto
     - Guía de Señalización
     - Ejemplos de PMT Implementados
     - Herramientas para Mapeo de Rutas
     - Normativa Completa

5. **Contacto**
   - Información de JAL VIAL SAS
   - Formulario de contacto funcional
   - Datos de ubicación y comunicación

## Tecnología Utilizada

- **HTML5**: Estructura semántica y accesible
- **CSS3**: Estilos modernos con gradientes y animaciones
- **JavaScript Vanilla**: Interactividad sin dependencias externas

## Cómo Usar

### 1. Abrir la Aplicación
- Abra el archivo `index.html` en su navegador web (Chrome, Firefox, Safari, Edge)
- La aplicación cargará automáticamente en la sección de Inicio

### 2. Navegar Entre Secciones
- Use los botones de navegación en la barra superior
- Los botones se resaltan cuando están activos
- La transición entre secciones es suave con animaciones

### 3. Acceder a los Módulos
- Haga clic en "Módulos" en el menú principal
- Cada módulo muestra un botón "Ver Contenido"
- Se abrirá una ventana modal con el contenido detallado
- La barra de progreso se actualizará a 100% al abrir un módulo
- Cierre el modal haciendo clic en la X o fuera del modal

### 4. Usar el Glosario
- Vaya a la sección "Glosario"
- Use la barra de búsqueda para filtrar términos
- Los resultados se actualizan en tiempo real
- Todos los 10 términos son búsquedos por título y descripción

### 5. Descargar Recursos
- Acceda a la sección "Recursos"
- Cada recurso tiene un botón de descarga
- Los archivos se descargan en formato TXT
- Se mostrará una notificación confirmando la descarga

### 6. Contactar a JAL VIAL SAS
- Visite la sección "Contacto"
- En el lado izquierdo encontrará información de contacto
- Complete el formulario en el lado derecho con:
  - Nombre
  - Email
  - Asunto
  - Mensaje
- Haga clic en "Enviar Mensaje"
- Recibirá confirmación de envío

## Estructura de Archivos

```
curso-pmt/
│
├── index.html          # Archivo principal HTML
├── styles.css          # Estilos CSS
├── script.js           # Lógica JavaScript
└── README.md          # Este archivo
```

## Características Técnicas

### Navegación SPA
- Cambio de secciones sin recargar la página
- URLs amigables (uso de data-attributes)
- Transiciones suaves con animaciones CSS

### Interactividad
- **Búsqueda en glosario**: Filtrado en tiempo real
- **Modal dinámico**: Contenido de módulos cargado dinámicamente
- **Descargas**: Generación y descarga de documentos TXT
- **Validación de formulario**: Validación básica HTML5

### Diseño Responsivo
- Compatible con escritorio, tablet y móvil
- Breakpoints en 768px y 480px
- Navegación adaptable para pantallas pequeñas
- Imágenes y elementos escalables

### Accesibilidad
- Estructura HTML semántica
- Contraste de colores accesibles
- Navegación por teclado
- Textos alternativos y etiquetas

## Paleta de Colores

- **Primario**: #2c3e50 (Azul oscuro)
- **Secundario**: #3498db (Azul claro)
- **Acento**: #e74c3c (Rojo)
- **Éxito**: #27ae60 (Verde)
- **Fondo Claro**: #ecf0f1 (Gris claro)
- **Blanco**: #ffffff
- **Texto Oscuro**: #2c3e50
- **Texto Gris**: #7f8c8d

## Mejoras Potenciales Futuras

- [ ] Integración con backend para gestionar contactos
- [ ] Sistema de evaluación y certificado
- [ ] Videos educativos en los módulos
- [ ] Base de datos de casos de estudio expandida
- [ ] Sistema de suscripción para recibir actualizaciones
- [ ] Modo oscuro
- [ ] Soporte multiidioma
- [ ] Integración con plataformas de aprendizaje (LMS)
- [ ] Sistema de comentarios y foro
- [ ] Versión móvil nativa

## Requisitos del Sistema

- Navegador moderno (Chrome, Firefox, Safari, Edge)
- JavaScript habilitado
- Conexión a internet (opcional, para descargas)
- Resolución mínima recomendada: 768px

## Compatibilidad de Navegadores

| Navegador | Versión Mínima | Compatibilidad |
|-----------|----------------|---|
| Chrome    | 80+            | ✅ Total |
| Firefox   | 75+            | ✅ Total |
| Safari    | 13+            | ✅ Total |
| Edge      | 80+            | ✅ Total |
| IE 11     | -              | ❌ No soportado |

## Instalación Local

1. **Descargar archivos**
   - Coloque `index.html`, `styles.css` y `script.js` en la misma carpeta

2. **Servir localmente** (opcional, para desarrollo)
   ```bash
   # Python 3
   python -m http.server 8000
   
   # Node.js
   npx http-server
   
   # Luego acceda a: http://localhost:8000
   ```

3. **O simplemente abra**
   - Haga doble clic en `index.html`

## Guía de Contenidos

### Módulo 1: Conceptos Fundamentales
Introduce qué es un PMT, su importancia, tipos de actividades que requieren PMT, actores involucrados y fases de implementación.

**Temas clave**: Definición, importancia, necesidad, participantes, estructura

### Módulo 2: Normativa y Regulaciones
Detalla el marco legal, requisitos de autorización, normativa de señalización, responsabilidades legales y sanciones.

**Temas clave**: Marco legal, requisitos, responsabilidades, sanciones

### Módulo 3: Señalización y Dispositivos
Explica tipos de señales (preventivas, restrictivas, informativas), marcas en pavimento, dispositivos físicos y ubicación.

**Temas clave**: Señales, colores, dispositivos, ubicación, normativa

### Módulo 4: Implementación Práctica
Guía paso a paso para implementar un PMT: diagnóstico, diseño, comunicación, implementación y monitoreo.

**Temas clave**: Pasos prácticos, mejores prácticas, indicadores de éxito

### Módulo 5: Casos de Estudio
Presenta 3 casos reales exitosos: Metro, Remodelación vial y Evento especial, con soluciones y resultados.

**Temas clave**: Casos reales, soluciones, resultados, lecciones aprendidas

### Módulo 6: Evaluación y Monitoreo
Explica indicadores de desempeño, herramientas de monitoreo, evaluación de resultados y ajustes continuos.

**Temas clave**: Indicadores, monitoreo, evaluación, mejora continua

## Soporte y Contacto

**JAL VIAL SAS**
- Email: info@jalvial.com
- Teléfono: +57 (1) 123 4567
- Sitio Web: www.jalvial.com
- Ubicación: Colombia

## Licencia

© 2025 JAL VIAL SAS. Todos los derechos reservados.

## Autor

Desarrollado por: JAL VIAL SAS
Especialistas en soluciones de tránsito y movilidad urbana

---

**Última actualización**: Diciembre 2025

Para reportar problemas o sugerencias, contacte a JAL VIAL SAS.
