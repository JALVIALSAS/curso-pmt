// ============================================================================
// MANEJO DE SECCIONES
// ============================================================================

document.addEventListener('DOMContentLoaded', function() {
    // Event listeners para los botones de navegación
    const navButtons = document.querySelectorAll('.nav-btn');
    navButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const sectionId = this.getAttribute('data-section');
            navigateToSection(sectionId);
        });
    });

    // Restaurar scroll al actualizar
    window.addEventListener('beforeunload', () => {
        sessionStorage.setItem('scrollPosition', window.scrollY);
    });
});

function navigateToSection(sectionId) {
    // Ocultar todas las secciones
    const sections = document.querySelectorAll('.section');
    sections.forEach(section => {
        section.classList.remove('active');
    });

    // Mostrar la sección seleccionada
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.classList.add('active');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    // Actualizar botones de navegación activos
    const navButtons = document.querySelectorAll('.nav-btn');
    navButtons.forEach(btn => {
        btn.classList.remove('active');
        if (btn.getAttribute('data-section') === sectionId) {
            btn.classList.add('active');
        }
    });
}

function scrollToModulos() {
    navigateToSection('modulos');
}

// ============================================================================
// CONTENIDO DE MÓDULOS
// ============================================================================

const moduleContent = {
    1: {
        title: 'Módulo 1: Conceptos Fundamentales',
        content: `
            <h2>Conceptos Fundamentales del PMT</h2>
            
            <h3>¿Qué es un Plan de Manejo de Tránsito (PMT)?</h3>
            <p>El Plan de Manejo de Tránsito es un documento técnico que contiene todas las medidas, estrategias y acciones que se implementarán para minimizar el impacto generado por actividades específicas en la vialidad urbana.</p>

            <h3>Importancia del PMT</h3>
            <p>Los PMT son esenciales para:</p>
            <ul>
                <li>Garantizar la seguridad vial de conductores y peatones</li>
                <li>Minimizar la congestión vehicular</li>
                <li>Proteger la infraestructura vial</li>
                <li>Cumplir con regulaciones legales y normativas</li>
                <li>Mejorar la percepción ciudadana de los proyectos</li>
            </ul>

            <h3>Tipos de Actividades que Requieren PMT</h3>
            <p>Los PMT son necesarios para:</p>
            <ul>
                <li>Proyectos de construcción y remodelación</li>
                <li>Eventos especiales y masivos</li>
                <li>Operaciones de transporte especial de carga</li>
                <li>Trabajos en vías y servicios públicos</li>
                <li>Actividades comerciales temporales</li>
            </ul>

            <h3>Actores Involucrados</h3>
            <p>En la implementación de un PMT participan:</p>
            <ul>
                <li><strong>Autoridades de Tránsito:</strong> Entidades reguladoras municipales</li>
                <li><strong>Responsable del Proyecto:</strong> Constructor o generador de la actividad</li>
                <li><strong>Consultores:</strong> Especialistas en tránsito y movilidad</li>
                <li><strong>Operadores:</strong> Vigías de tránsito y personal de control</li>
                <li><strong>Ciudadanía:</strong> Usuarios de la vía afectada</li>
            </ul>

            <h3>Fases de un PMT</h3>
            <p>Todo PMT integral debe incluir:</p>
            <ul>
                <li><strong>Diagnóstico:</strong> Análisis de la situación actual</li>
                <li><strong>Planificación:</strong> Diseño de estrategias y medidas</li>
                <li><strong>Implementación:</strong> Ejecución del plan</li>
                <li><strong>Monitoreo:</strong> Seguimiento y ajustes</li>
                <li><strong>Evaluación:</strong> Medición de resultados</li>
            </ul>
        `
    },

    2: {
        title: 'Módulo 2: Normativa y Regulaciones',
        content: `
            <h2>Normativa y Regulaciones aplicables a PMT</h2>
            
            <h3>Marco Legal General</h3>
            <p>En Colombia, los PMT están regulados por:</p>
            <ul>
                <li><strong>Código Nacional de Tránsito:</strong> Decreto 1081 de 2015 - Normativa principal en materia de tránsito</li>
                <li><strong>Resoluciones del Ministerio de Transporte:</strong> Especificaciones técnicas</li>
                <li><strong>Manuales Técnicos de Señalización:</strong> Estándares de señales y dispositivos</li>
            </ul>

            <h3>Requisitos de Autorización</h3>
            <p>Para implementar un PMT es necesario:</p>
            <ul>
                <li>Obtener aprobación de la autoridad de tránsito municipal</li>
                <li>Cumplir con especificaciones técnicas establecidas</li>
                <li>Contar con personal capacitado y certificado</li>
                <li>Implementar señalización normativa</li>
                <li>Realizar comunicación previa a la ciudadanía</li>
            </ul>

            <h3>Normativa de Señalización</h3>
            <p>Las señales deben cumplir con:</p>
            <ul>
                <li>Dimensiones especificadas en manuales técnicos</li>
                <li>Colores estandarizados (rojo, amarillo, blanco, negro)</li>
                <li>Visibilidad nocturna mediante materiales reflectivos</li>
                <li>Mantenimiento y limpieza periódica</li>
                <li>Distribución según estándares internacionales</li>
            </ul>

            <h3>Responsabilidades Legales</h3>
            <p>El responsable del PMT debe garantizar:</p>
            <ul>
                <li>Implementación correcta y completa del plan</li>
                <li>Supervisión constante durante la ejecución</li>
                <li>Mantenimiento de la infraestructura de control</li>
                <li>Atención a reclamos y quejas ciudadanas</li>
                <li>Cumplimiento de horarios y plazos establecidos</li>
            </ul>

            <h3>Sanciones por Incumplimiento</h3>
            <p>El incumplimiento de normativa PMT puede resultar en:</p>
            <ul>
                <li>Multas económicas significativas</li>
                <li>Clausura del proyecto</li>
                <li>Responsabilidad civil por daños ocasionados</li>
                <li>Pérdida de licencias y autorizaciones</li>
                <li>Antecedentes en registros públicos</li>
            </ul>
        `
    },

    3: {
        title: 'Módulo 3: Señalización y Dispositivos',
        content: `
            <h2>Señalización y Dispositivos de Control de Tránsito</h2>
            
            <h3>Tipos de Señales Verticales</h3>
            <p><strong>Señales Preventivas (Amarillas):</strong></p>
            <ul>
                <li>Advierten sobre situaciones especiales en la vía</li>
                <li>Fondo amarillo con símbolo o texto en negro</li>
                <li>Ejemplos: Trabajo en vía, Desvío, Zona de construcción</li>
            </ul>

            <p><strong>Señales Restrictivas (Rojas/Blancas):</strong></p>
            <ul>
                <li>Ordenan o prohíben acciones específicas</li>
                <li>Ejemplos: No pasar, Pare, Ceda paso</li>
                <li>Deben ser acatadas obligatoriamente</li>
            </ul>

            <p><strong>Señales Informativas (Azules):</strong></p>
            <ul>
                <li>Proporcionan información útil para conductores</li>
                <li>Rutas alternas, servicios, distancias</li>
                <li>Facilitan navegación en zonas con PMT</li>
            </ul>

            <h3>Marcas en el Pavimento</h3>
            <ul>
                <li><strong>Línea Blanca Continua:</strong> No cruzar en ningún caso</li>
                <li><strong>Línea Blanca Segmentada:</strong> Cambio de carril permitido</li>
                <li><strong>Línea Amarilla:</strong> Prohibición de estacionamiento</li>
                <li><strong>Flechas Direccionales:</strong> Indican sentido de circulación</li>
            </ul>

            <h3>Dispositivos Físicos de Control</h3>
            <ul>
                <li><strong>Conos Plásticos:</strong> Delimitación de zonas, bajo costo, fácil colocación</li>
                <li><strong>Vallas Metálicas:</strong> Mayor durabilidad, uso en perímetros</li>
                <li><strong>Barreras de Hormigón:</strong> Protección física de zonas críticas</li>
                <li><strong>Bolardos:</strong> Delimitación de aceras y áreas peatonales</li>
                <li><strong>Malla de Seguridad:</strong> Contención y protección visual</li>
            </ul>

            <h3>Señalización Nocturna</h3>
            <ul>
                <li>Materiales reflectivos y fluorescentes</li>
                <li>Cintas de seguridad con bandas reflectivas</li>
                <li>Luces de delineación en puntos críticos</li>
                <li>Señales con iluminación propia</li>
            </ul>

            <h3>Ubicación y Distancias</h3>
            <p>Las señales deben colocarse respetando:</p>
            <ul>
                <li>Distancia visual mínima (100-200m según velocidad)</li>
                <li>Altura de 1.5-2.0m desde el suelo</li>
                <li>Lateral a la vía o suspendidas según corresponda</li>
                <li>Alineación y verticalidad correctas</li>
            </ul>
        `
    },

    4: {
        title: 'Módulo 4: Implementación Práctica',
        content: `
            <h2>Implementación Práctica de un PMT</h2>
            
            <h3>Paso 1: Diagnóstico de la Situación</h3>
            <ul>
                <li>Estudiar mapas de tránsito de la zona</li>
                <li>Analizar flujos vehiculares en diferentes horarios</li>
                <li>Identificar puntos críticos y conflictivos</li>
                <li>Evaluar capacidad de vías alternas</li>
                <li>Consultar con autoridades de tránsito locales</li>
            </ul>

            <h3>Paso 2: Diseño del PMT</h3>
            <ul>
                <li>Establecer horarios de trabajo con mínimo impacto</li>
                <li>Diseñar rutas alternas claramente delineadas</li>
                <li>Planificar ubicación de señalización y dispositivos</li>
                <li>Crear planos técnicos detallados</li>
                <li>Establecer medidas de seguridad específicas</li>
            </ul>

            <h3>Paso 3: Comunicación y Socialización</h3>
            <ul>
                <li>Informar a la comunidad sobre el plan y su duración</li>
                <li>Utilizar medios digitales y tradicionales</li>
                <li>Realizar reuniones informativas si es necesario</li>
                <li>Disponer líneas de comunicación con ciudadanos</li>
                <li>Considerar retroalimentación recibida</li>
            </ul>

            <h3>Paso 4: Implementación del Plan</h3>
            <ul>
                <li>Colocar señalización según diseño aprobado</li>
                <li>Verificar visibilidad y claridad de señales</li>
                <li>Asignar personal capacitado en puntos estratégicos</li>
                <li>Establecer turnos de vigilancia y mantenimiento</li>
                <li>Documentar avance e incidencias</li>
            </ul>

            <h3>Paso 5: Monitoreo Continuo</h3>
            <ul>
                <li>Observar comportamiento de conductores</li>
                <li>Detectar cuellos de botella emergentes</li>
                <li>Verificar que usuarios sigan el plan</li>
                <li>Mantener comunicación con autoridades</li>
                <li>Realizar ajustes necesarios en tiempo real</li>
            </ul>

            <h3>Mejores Prácticas</h3>
            <ul>
                <li>Usar personal profesional y certificado en vigía de tránsito</li>
                <li>Mantener señalización limpia y en buen estado</li>
                <li>Coordinarse con empresas de transporte público</li>
                <li>Implementar medidas de protección para peatones</li>
                <li>Documentar fotográficamente el estado diario</li>
            </ul>

            <h3>Indicadores de Éxito</h3>
            <ul>
                <li>Reducción de tiempos de viaje en vías alternas</li>
                <li>Ausencia de accidentes relacionados con PMT</li>
                <li>Cumplimiento de horarios establecidos</li>
                <li>Satisfacción ciudadana medida mediante encuestas</li>
                <li>Eficiencia operacional del plan</li>
            </ul>
        `
    },

    5: {
        title: 'Módulo 5: Casos de Estudio',
        content: `
            <h2>Casos de Estudio: PMT Exitosos</h2>
            
            <h3>Caso 1: Construcción Línea Metro en Medellín</h3>
            <p><strong>Situación Inicial:</strong> Construcción de extensión de línea de metro en zona comercial con alto tráfico vehicular.</p>
            <p><strong>Desafíos:</strong> Cierre de dos carriles principales durante 3 años, necesidad de mantener acceso a comercios, evento importante (Feria de Flores) durante construcción.</p>
            <p><strong>Solución PMT:</strong></p>
            <ul>
                <li>Horarios de obra: 9 PM a 6 AM para minimizar impacto diurno</li>
                <li>Doble carril alterno con señalización clara</li>
                <li>Personal profesional en 8 puntos de control</li>
                <li>Comunicación semanal con comerciantes y ciudadanía</li>
                <li>Ajustes especiales durante Feria de Flores</li>
            </ul>
            <p><strong>Resultados:</strong> Proyecto completado a tiempo con mínimos incidentes, alta satisfacción ciudadana, reducción de conflictos viales.</p>

            <h3>Caso 2: Remodelación Avenida Principal Bogotá</h3>
            <p><strong>Situación Inicial:</strong> Repavimentación completa de avenida con 6 carriles, alto flujo en horas pico.</p>
            <p><strong>Desafíos:</strong> Cierre total de avenida, necesidad de rutas alternas, impacto en transporte público.</p>
            <p><strong>Solución PMT:</strong></p>
            <ul>
                <li>Implementación por fases (3 carriles a la vez)</li>
                <li>Coordinación con autoridades de tránsito municipal</li>
                <li>Información a sistemas de GPS y aplicaciones de navegación</li>
                <li>Buses con rutas alternas habilitadas previamente</li>
                <li>Centro de información ciudadana 24/7</li>
            </ul>
            <p><strong>Resultados:</strong> Incremento promedio de viajes de 8 minutos (aceptable), aumento en uso de transporte público, conciencia de ciudadanía sobre proyecto.</p>

            <h3>Caso 3: PMT para Eventos Masivos</h3>
            <p><strong>Situación Inicial:</strong> Concierto musical con asistencia de 50,000 personas en zona residencial.</p>
            <p><strong>Desafíos:</strong> Llegada simultánea de miles de vehículos, estacionamiento limitado, impacto en residentes.</p>
            <p><strong>Solución PMT:</strong></p>
            <ul>
                <li>Identificación de 5 zonas de estacionamiento alternativo</li>
                <li>Transporte público especial (busetas) desde estacionamientos</li>
                <li>40 agentes de tránsito en puntos estratégicos</li>
                <li>Cierres parciales de vías 4 horas antes del evento</li>
                <li>Plan de evacuación post-evento</li>
            </ul>
            <p><strong>Resultados:</strong> 92% de satisfacción ciudadana, sin congestionamientos mayores, evento transcurrió sin incidentes graves.</p>

            <h3>Lecciones Aprendidas</h3>
            <ul>
                <li>La comunicación previa es fundamental para aceptación ciudadana</li>
                <li>Flexibilidad en el plan permite ajustes necesarios</li>
                <li>Personal capacitado es inversión clave en éxito</li>
                <li>Coordinación intersectorial multiplica efectividad</li>
                <li>Monitoreo permite detectar y corregir problemas rápidamente</li>
            </ul>
        `
    },

    6: {
        title: 'Módulo 6: Evaluación y Monitoreo',
        content: `
            <h2>Evaluación y Monitoreo de PMT</h2>
            
            <h3>Indicadores de Desempeño</h3>
            <p><strong>Indicadores Operacionales:</strong></p>
            <ul>
                <li>Tiempo promedio de viaje en rutas afectadas</li>
                <li>Velocidad promedio de circulación</li>
                <li>Volumen de vehículos que siguen rutas alternas</li>
                <li>Cumplimiento de horarios de transporte público</li>
                <li>Número de congestiones diarias</li>
            </ul>

            <p><strong>Indicadores de Seguridad:</strong></p>
            <ul>
                <li>Número de accidentes en zona PMT</li>
                <li>Infracciones de tránsito registradas</li>
                <li>Quejas sobre inseguridad vial</li>
                <li>Incidentes de conflicto entre conductores</li>
            </ul>

            <p><strong>Indicadores de Satisfacción:</strong></p>
            <ul>
                <li>Encuestas a usuarios de vías afectadas</li>
                <li>Quejas y reclamos recibidos</li>
                <li>Consultas al centro de información</li>
                <li>Aceptación ciudadana del PMT</li>
            </ul>

            <h3>Herramientas de Monitoreo</h3>
            <ul>
                <li><strong>Aforos Vehiculares:</strong> Conteo de vehículos en puntos estratégicos</li>
                <li><strong>Encuestas Origen-Destino:</strong> Información sobre desplazamientos</li>
                <li><strong>Tecnología GPS:</strong> Análisis de trayectorias vehiculares</li>
                <li><strong>Cámaras de Video:</strong> Supervisión en tiempo real</li>
                <li><strong>Redes Sociales:</strong> Percepción ciudadana en plataformas digitales</li>
            </ul>

            <h3>Evaluación de Resultados</h3>
            <p><strong>Comparación Antes-Durante:</strong></p>
            <ul>
                <li>Establecer línea base antes de implementación</li>
                <li>Realizar mediciones durante ejecución del PMT</li>
                <li>Analizar variaciones y tendencias</li>
                <li>Identificar causas de desviaciones</li>
            </ul>

            <p><strong>Análisis de Impacto:</strong></p>
            <ul>
                <li>Impacto en tiempos de viaje totales</li>
                <li>Redistribución de tránsito hacia vías alternas</li>
                <li>Afectación a comercios cercanos</li>
                <li>Cambios en patrones de movilidad</li>
                <li>Percepción de ciudadanos sobre desarrollo urbano</li>
            </ul>

            <h3>Ajustes y Mejora Continua</h3>
            <ul>
                <li>Realizar revisiones semanales de desempeño</li>
                <li>Identificar oportunidades de mejora</li>
                <li>Implementar cambios en tiempo real</li>
                <li>Documentar lecciones aprendidas</li>
                <li>Aplicar mejoras en futuras implementaciones</li>
            </ul>

            <h3>Reporte Final</h3>
            <p>Todo PMT debe culminar con un reporte que incluya:</p>
            <ul>
                <li>Resumen ejecutivo del plan y su implementación</li>
                <li>Análisis de indicadores de desempeño</li>
                <li>Comparación con objetivos iniciales</li>
                <li>Evaluación de satisfacción ciudadana</li>
                <li>Recomendaciones para futuros PMT</li>
                <li>Archivos fotográficos y documentación técnica</li>
            </ul>

            <h3>Éxito en Evaluación</h3>
            <p>Un PMT es considerado exitoso cuando:</p>
            <ul>
                <li>Se cumple el objetivo principal (minimizar impacto vial)</li>
                <li>Se reportan menos accidentes que lo esperado</li>
                <li>Ciudadanía muestra satisfacción en encuestas</li>
                <li>Proyecto se ejecuta dentro de plazos y presupuesto</li>
                <li>Se generan conocimientos aplicables a futuro</li>
            </ul>
        `
    }
};

function openModule(moduleNumber) {
    const module = moduleContent[moduleNumber];
    if (module) {
        const moduleBody = document.getElementById('moduleBody');
        moduleBody.innerHTML = module.content;
        
        const modal = document.getElementById('moduleModal');
        modal.classList.add('active');
        
        // Marcar progreso del módulo
        updateModuleProgress(moduleNumber);
    }
}

function closeModule() {
    const modal = document.getElementById('moduleModal');
    modal.classList.remove('active');
}

function updateModuleProgress(moduleNumber) {
    const moduleCard = document.querySelector(`.module-card[data-module="${moduleNumber}"]`);
    if (moduleCard) {
        const progressSpan = moduleCard.querySelector('.module-progress');
        progressSpan.textContent = '100%';
        progressSpan.style.color = 'var(--success-color)';
    }
}

// Cerrar modal al hacer clic fuera de él
window.addEventListener('click', function(event) {
    const modal = document.getElementById('moduleModal');
    if (event.target === modal) {
        closeModule();
    }
});

// ============================================================================
// GLOSARIO - BÚSQUEDA
// ============================================================================

function filterGlosario() {
    const searchInput = document.getElementById('searchGlosario').value.toLowerCase();
    const glossaryItems = document.querySelectorAll('.glossary-item');
    
    glossaryItems.forEach(item => {
        const title = item.querySelector('h4').textContent.toLowerCase();
        const description = item.querySelector('p').textContent.toLowerCase();
        
        if (title.includes(searchInput) || description.includes(searchInput)) {
            item.classList.remove('hidden');
        } else {
            item.classList.add('hidden');
        }
    });
}

// ============================================================================
// RECURSOS - DESCARGAS
// ============================================================================

function downloadResource(resourceType) {
    const resources = {
        'checklist': {
            filename: 'Checklist_Implementacion_PMT.txt',
            content: generateChecklistContent()
        },
        'analisis': {
            filename: 'Plantilla_Analisis_Impacto_Vial.txt',
            content: generateAnalisisContent()
        },
        'senales': {
            filename: 'Guia_Senalizacion_PMT.txt',
            content: generateSenalizacionContent()
        },
        'ejemplos': {
            filename: 'Ejemplos_PMT_Implementados.txt',
            content: generateEjemplosContent()
        },
        'mapas': {
            filename: 'Herramienta_Mapas_Rutas.txt',
            content: generateMapasContent()
        },
        'normativa': {
            filename: 'Normativa_Completa_PMT.txt',
            content: generateNormativaContent()
        }
    };

    const resource = resources[resourceType];
    if (resource) {
        downloadFile(resource.filename, resource.content);
        showNotification(`Descargando: ${resource.filename}`);
    }
}

function downloadFile(filename, content) {
    const element = document.createElement('a');
    element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(content));
    element.setAttribute('download', filename);
    element.style.display = 'none';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
}

function showNotification(message) {
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: var(--success-color);
        color: white;
        padding: 1rem 1.5rem;
        border-radius: var(--border-radius);
        box-shadow: var(--shadow-hover);
        z-index: 9999;
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideIn 0.3s ease reverse';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// ============================================================================
// GENERADORES DE CONTENIDO PARA DESCARGAS
// ============================================================================

function generateChecklistContent() {
    return `CHECKLIST DE IMPLEMENTACIÓN DE PMT
================================

FASE 1: PREPARACIÓN
[ ] Obtener aprobación de autoridades de tránsito
[ ] Realizar diagnóstico de tránsito
[ ] Diseñar rutas alternas
[ ] Calcular impacto estimado
[ ] Presupuestar recursos necesarios
[ ] Contratar personal especializado

FASE 2: COMUNICACIÓN
[ ] Crear plan de comunicación
[ ] Preparar materiales informativos
[ ] Comunicar a medios de prensa
[ ] Informar a comerciantes afectados
[ ] Publicar en redes sociales
[ ] Instalar señales informativos

FASE 3: IMPLEMENTACIÓN FÍSICA
[ ] Adquirir señalización normativa
[ ] Adquirir dispositivos de contención
[ ] Verificar reflectancia de señales
[ ] Colocar señales previas
[ ] Colocar delineadores
[ ] Instalar señalización nocturna
[ ] Capacitar personal de vigía

FASE 4: OPERACIÓN
[ ] Iniciar supervisión diaria
[ ] Monitorear flujos vehiculares
[ ] Mantener señalización en perfecto estado
[ ] Atender reclamos ciudadanos
[ ] Realizar ajustes necesarios
[ ] Documentar incidencias

FASE 5: CIERRE
[ ] Realizar aforos finales
[ ] Recopilar datos de monitoreo
[ ] Evaluar satisfacción ciudadana
[ ] Remover señalización
[ ] Preparar reporte final
[ ] Archivar documentación
`;
}

function generateAnalisisContent() {
    return `PLANTILLA DE ANÁLISIS DE IMPACTO VIAL
===================================

INFORMACIÓN DEL PROYECTO
Nombre: _______________________________
Ubicación: _____________________________
Tipo de Actividad: ____________________
Duración Estimada: _____________________
Responsable: ____________________________

CARACTERÍSTICAS DE LA VÍA
Número de Carriles: _____________________
Velocidad Permitida: ____________________
Capacidad Vial (veh/hora): _____________
Volumen Actual (veh/día): ______________

AFECTACIÓN PREVISTA
Carriles a Cerrar: _____________________
Ancho Disponible: ______________________
Velocidad Estimada en PMT: ______________

RUTAS ALTERNAS PROPUESTAS
Ruta 1: _________________________________
Distancia: _____ km  Tiempo Adicional: _____ min
Ruta 2: _________________________________
Distancia: _____ km  Tiempo Adicional: _____ min
Ruta 3: _________________________________
Distancia: _____ km  Tiempo Adicional: _____ min

ANÁLISIS DE IMPACTO
Congestión Estimada: ____________________
Aumento de Tiempo de Viaje: ____________
Zonas Críticas Identificadas: ___________
Períodos de Mayor Impacto: ______________

MEDIDAS MITIGADORAS
[ ] Horarios especiales de operación
[ ] Mejora en sistemas de transporte público
[ ] Señalización mejorada
[ ] Personal adicional en puntos críticos
[ ] Comunicación ciudadana proactiva
[ ] Otros: _____________________________

PRESUPUESTO ESTIMADO
Señalización: ____________________________
Personal: _________________________________
Materiales: _______________________________
Otros: ____________________________________
TOTAL: _____________________________________
`;
}

function generateSenalizacionContent() {
    return `GUÍA DE SEÑALIZACIÓN PARA PMT
=============================

SEÑALES PREVENTIVAS (Fondo Amarillo)
- Trabajos en la Vía: Símbolo de construcción
- Zona de Construcción: Múltiples advertencias
- Desvío Obligatorio: Flecha indicando dirección
- Cierre Próximo: Advertencia de cierre vial
- Tránsito Lento: Indicador de baja velocidad

SEÑALES PROHIBITIVAS (Fondo Rojo/Blanco)
- Prohibido No Pasar: Línea blanca continua
- PARE: Octágono rojo
- CEDA PASO: Triángulo invertido
- No Estacione: Símbolo con prohibición
- Circulación Prohibida: Círculo rojo

SEÑALES INFORMATIVAS (Fondo Azul)
- Ruta Alterna: Flecha con dirección
- Desvío Próximo: Símbolo de giro
- Distancia a Destino: Información kilométrica
- Servicios Disponibles: Teléfono, primeros auxilios

ESPECIFICACIONES TÉCNICAS
- Tamaño Mínimo: 0.60m x 0.60m
- Material: Aluminio o lámina galvanizada
- Altura: 1.50m - 2.00m desde el suelo
- Separación Entre Señales: 50-100m
- Reflectancia: Cumplir estándar ICONTEC

MARCAS EN PAVIMENTO
- Línea Blanca Continua: Prohibición de cambio
- Línea Blanca Segmentada: Cambio permitido
- Línea Amarilla: Prohibición de estacionamiento
- Flechas Direccionales: Sentido de tránsito
- Triángulos: Área de Reducción Gradual

SEÑALIZACIÓN NOCTURNA
- Cintas Reflectivas: Blanco y rojo alternado
- Luces LED: En puntos críticos
- Neumáticos Pintados: Señalización de bordes
- Conos Reflectivos: Máxima visibilidad
`;
}

function generateEjemplosContent() {
    return `EJEMPLOS DE PMT IMPLEMENTADOS EXITOSAMENTE
=========================================

EJEMPLO 1: CONSTRUCCIÓN LÍNEA METRO
Proyecto: Extensión Línea Metro - Bogotá
Duración: 36 meses
Vías Afectadas: 2 avenidas principales
Población Impactada: 50,000 personas/día

Estrategia Implementada:
- Cierre de carriles con operación 24/7
- Personal profesional en 6 puntos de control
- 3 rutas alternas claramente delineadas
- Información semanal a ciudadanía
- Centro de atención 24/7

Resultados:
- 8% aumento en tiempos de viaje
- 2 accidentes graves (vs 12 estimados)
- 85% satisfacción ciudadana
- Proyecto completado a tiempo

---

EJEMPLO 2: REMODELACIÓN VIAL
Proyecto: Repavimentación Cra. 7 - Medellín
Duración: 18 meses
Carriles Cerrados: 4 de 6
Volumen Diario: 80,000 vehículos

Estrategia Implementada:
- Ejecución por fases de 3 meses
- Horarios especiales (6 AM - 10 PM)
- Coordinación con transporte público
- Información en GPS y navegadores
- Campañas de comunicación digital

Resultados:
- Incremento de 12 minutos en viajes
- Aumento en uso de transporte público (18%)
- Menor congestión que predicciones
- Comunidad percibió proyecto como necesario

---

EJEMPLO 3: PMT PARA EVENTO ESPECIAL
Proyecto: Festival Musical - Cali
Asistencia Estimada: 40,000 personas
Duración: 2 días
Área de Impacto: 2 km²

Estrategia Implementada:
- Identificación de 5 parqueaderos satélite
- Transporte complementario gratuito
- 35 agentes de tránsito distribuidos
- Cierres parciales 4 horas antes del evento
- Plan de evacuación post-evento

Resultados:
- 92% de personas llegaron según plan
- Cero congestionamientos mayores
- 96% satisfacción de asistentes
- Modelo replicable para eventos futuros
`;
}

function generateMapasContent() {
    return `HERRAMIENTAS PARA MAPEO DE RUTAS PMT
====================================

PASOS PARA MAPEAR RUTAS ALTERNAS

1. IDENTIFIQUE LA ZONA AFECTADA
   - Determine carriles que cierran
   - Identifique extensión del cierre
   - Marque puntos de inicio y fin

2. ANALICE VÍAS DISPONIBLES
   - Liste todas las vías que pueden servir
   - Verifique capacidad de cada vía
   - Considere intersecciones críticas
   - Evalúe proximidad a comercios

3. DISEÑE RUTAS ALTERNAS
   - Máximo 3 rutas de desvío
   - Cada ruta máximo 25% más larga
   - Considere capacidad de vías
   - Asigne ruta por tipo de vehículo

4. PLANIFIQUE SEÑALIZACIÓN
   - Marque ubicación de señales de desvío
   - Coloque señales cada 100-150m
   - Use símbolos claros y consistentes
   - Incluya información de distancia

5. VALIDE CON AUTORIDADES
   - Presente plano a autoridades
   - Considere retroalimentación
   - Realice ajustes necesarios
   - Obtenga aprobación formal

HERRAMIENTAS TECNOLÓGICAS
- Google Maps: Análisis de rutas
- ArcGIS: Mapeo profesional
- Waze: Información de tránsito en tiempo real
- AutoCAD: Diseño técnico preciso
- Software de Aforos: Análisis de capacidad

INFORMACIÓN A INCLUIR EN MAPAS
- Vía principal cerrada (línea roja)
- Rutas alternas (líneas azules)
- Puntos de señalización (símbolos)
- Instalaciones críticas cercanas
- Transporte público afectado
- Leyenda con símbolos utilizados
`;
}

function generateNormativaContent() {
    return `NORMATIVA COMPLETA APLICABLE A PMT
===================================

NORMATIVA NACIONAL

Decreto 1081 de 2015 - Código Nacional de Tránsito
- Definiciones de responsabilidades
- Requisitos de PMT
- Sanciones por incumplimiento
- Obligaciones del responsable

Resolución 3000 de 2008 - Manual de Señalización
- Especificaciones técnicas de señales
- Dimensiones y colores
- Ubicación de señalización
- Mantenimiento requerido

Resolución 1500 de 2009 - Dispositivos de Control
- Especificaciones de conos y vallas
- Materiales permitidos
- Certificación requerida
- Procedimientos de control

NORMATIVA MUNICIPAL

Ordenanza sobre Tránsito
- Autoridades competentes
- Procedimientos de aprobación
- Requisitos específicos por municipio
- Vigías autorizados

Decreto sobre PMT
- Duración máxima permitida
- Horarios restringidos
- Abonas de impacto estimado
- Pólizas de cumplimiento

REGLAMENTOS ESPECIALES

Transporte de Carga Especial
- Pesos máximos permitidos
- Rutas autorizadas
- Horarios de circulación
- Requiere PMT especial

Eventos Masivos
- Capacidad máxima de asistentes
- Requisitos de seguridad
- PMT obligatorio
- Aprobación municipal previa

RESPONSABILIDADES LEGALES

Del Responsable del PMT:
- Obtener aprobación previa
- Implementar plan correctamente
- Supervisión constante
- Resolución de problemas
- Reporte final obligatorio

De las Autoridades:
- Aprobar o rechazar PMT
- Supervisar cumplimiento
- Aplicar sanciones
- Resolver conflictos
- Proteger interés público

SANCIONES POR INCUMPLIMIENTO
- Multas de 2 a 50 SMLMV
- Clausura del proyecto
- Cancelación de licencias
- Responsabilidad civil
- Antecedentes públicos
`;
}

// ============================================================================
// FORMULARIO DE CONTACTO
// ============================================================================

function submitForm(event) {
    event.preventDefault();
    
    const nombre = document.getElementById('nombre').value;
    const email = document.getElementById('email').value;
    const asunto = document.getElementById('asunto').value;
    const mensaje = document.getElementById('mensaje').value;
    
    // Simular envío (en producción se conectaría a un servidor)
    console.log('Datos del formulario:', { nombre, email, asunto, mensaje });
    
    showNotification('¡Mensaje enviado exitosamente! Nos contactaremos pronto.');
    
    // Limpiar formulario
    event.target.reset();
}

// ============================================================================
// INICIALIZACIÓN
// ============================================================================

document.addEventListener('DOMContentLoaded', function() {
    console.log('Plataforma de El ABC del PMT cargada correctamente');
    
    // Cargar posición de scroll guardada
    const scrollPosition = sessionStorage.getItem('scrollPosition');
    if (scrollPosition) {
        window.scrollTo(0, parseInt(scrollPosition));
    }
});
