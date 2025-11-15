Requerimientos Funcionales Definitivos - Sistema Electoral Tinder 2026
1. MÓDULO DE AUTENTICACIÓN Y USUARIO
RF-001: Registro de Usuario con DNI
•	El sistema debe permitir el registro mediante DNI y contraseña
•	El sistema debe validar que el DNI sea válido (8 dígitos numéricos)
•	El sistema debe validar que la contraseña sea segura (mínimo 8 caracteres, 1 mayúscula, 1 número)
•	El sistema debe verificar que el DNI no esté registrado previamente
•	El sistema debe solicitar: DNI, contraseña, nombre completo, fecha de nacimiento
•	El sistema debe enviar confirmación de registro exitoso
RF-002: Login con DNI
•	El sistema debe permitir inicio de sesión con DNI y contraseña
•	El sistema debe validar credenciales contra la base de datos
•	El sistema debe mantener la sesión activa usando tokens JWT
•	El sistema debe mostrar mensaje de error si las credenciales son incorrectas
•	El sistema debe bloquear cuenta después de 5 intentos fallidos
•	El sistema debe permitir recuperación de contraseña mediante DNI
RF-003: Logout
•	El sistema debe permitir cerrar sesión desde cualquier pantalla
•	El sistema debe eliminar tokens de sesión al cerrar sesión
•	El sistema debe redirigir a la pantalla de login después del logout
•	El sistema debe confirmar cierre de sesión con mensaje
RF-004: Perfil de Usuario
•	El sistema debe mostrar el perfil del usuario con: 
o	DNI (parcialmente oculto: 12345***)
o	Nombre completo
o	Fecha de nacimiento
o	Tu Match Electoral 2026 con porcentajes de compatibilidad
o	Historial de evaluaciones realizadas
o	Temas de interés seleccionados
o	Tipo de candidatura evaluada
•	El sistema debe permitir editar: nombre, contraseña
•	El sistema debe permitir eliminar cuenta (solicitar confirmación)
________________________________________
2. MÓDULO DE ONBOARDING Y PERSONALIZACIÓN
RF-005: Tutorial Interactivo Inicial
•	El sistema debe mostrar un tutorial de 4 pantallas al primer ingreso: 
o	Pantalla 1: Bienvenida y objetivo de la plataforma
o	Pantalla 2: Cómo funcionar las cards (deslizar/botones like/dislike)
o	Pantalla 3: Qué es el "Match Electoral" y cómo se calcula
o	Pantalla 4: "Comienza tu evaluación"
•	El sistema debe permitir saltar el tutorial con botón "Omitir"
•	El sistema debe guardar en LocalStorage que el usuario completó el tutorial
•	El sistema debe permitir volver a ver el tutorial desde Configuración
RF-006: Selección de Tipo de Candidatura (FILTRO INICIAL)
•	El sistema debe mostrar ANTES de evaluar propuestas las opciones: 
o	☑️ Candidaturas a la Cámara de Diputados
o	☑️ Candidaturas a la Cámara de Senadores - Nacional
o	☑️ Candidaturas a la Cámara de Senadores - Regional
o	☑️ Candidatos al Parlamento Andino
•	El sistema debe permitir seleccionar UNA SOLA opción
•	El sistema debe filtrar todas las propuestas y candidatos según la selección
•	El sistema debe permitir cambiar el tipo de candidatura en cualquier momento
•	El sistema debe mostrar claramente qué tipo de candidatura está evaluando el usuario
RF-007: Selección de Temas de Interés (FILTRO SECUNDARIO)
•	El sistema debe mostrar DESPUÉS de seleccionar tipo de candidatura los sectores: 
o	☑️ Economía y Empleo
o	☑️ Salud
o	☑️ Educación
o	☑️ Seguridad Ciudadana
o	☑️ Transporte e Infraestructura
o	☑️ Medio Ambiente
o	☑️ Justicia
o	☑️ Agricultura
o	☑️ Vivienda
o	☑️ Tecnología y Digitalización
•	El sistema debe permitir seleccionar mínimo 3 temas y máximo 10
•	El sistema debe mostrar contador de temas seleccionados
•	El sistema debe filtrar propuestas según temas elegidos
•	El sistema debe permitir modificar temas desde Configuración
•	El sistema debe guardar selección en perfil del usuario
________________________________________
3. MÓDULO DE EVALUACIÓN DE PROPUESTAS (CORE)
RF-008: Visualización de Cards de Propuestas
•	El sistema debe mostrar propuestas en formato de tarjetas (cards) conteniendo: 
o	Sector al que pertenece (con ícono visual)
o	Texto de la propuesta (máximo 200 caracteres)
o	Partido político proponente (logo y nombre)
o	Candidato autor (nombre y foto)
o	Tipo de candidatura (Diputados/Senadores/Parlamento Andino)
o	Botón "Ver en lenguaje simple" (ℹ️ ícono)
•	El sistema debe mostrar indicador de progreso: "5 de 30 propuestas"
•	El sistema debe cargar propuestas filtradas por tipo de candidatura y temas seleccionados
•	El sistema debe mostrar propuestas de forma aleatoria para evitar sesgos
RF-009: Botón "Ver en Lenguaje Simple"
•	El sistema debe incluir en cada card un botón "Ver en lenguaje simple" o ícono ℹ️
•	Al presionar el botón, el sistema debe mostrar modal/panel con: 
o	Título: "¿Qué significa esta propuesta?"
o	Explicación simplificada (máximo 100 palabras, lenguaje coloquial)
o	Impacto esperado: datos concretos y ejemplos prácticos
o	Ejemplo real: "Esto significa que..."
o	Fuente: Plan de Gobierno - Página XX
•	El sistema debe permitir cerrar el modal y continuar evaluando
•	El sistema debe mantener la card actual visible tras cerrar el modal
RF-010: Interacción Swipe/Like/Dislike
•	El sistema debe permitir 3 formas de interacción: 
o	Deslizar a la derecha = Like (estoy de acuerdo) ✅
o	Deslizar a la izquierda = Dislike (no estoy de acuerdo) ❌
o	Botón 👍 = Like
o	Botón 👎 = Dislike
•	El sistema debe registrar cada interacción inmediatamente en memoria
•	El sistema debe animar la transición (deslizamiento) entre cards
•	El sistema debe reproducir feedback visual (animación/color) al dar like/dislike
•	El sistema debe avanzar automáticamente a la siguiente card tras interactuar
RF-011: Botón "Deshacer"
•	El sistema debe incluir botón "⏪ Deshacer" o "Volver"
•	El sistema debe permitir deshacer solo la última acción
•	El sistema debe restaurar la card anterior con su estado original
•	El sistema debe actualizar los puntajes al deshacer
•	El sistema debe deshabilitar el botón si es la primera card
RF-012: Guardado Automático de Evaluaciones
•	El sistema debe guardar automáticamente cada like/dislike en: 
o	LocalStorage (para modo offline)
o	Base de datos (cuando haya conexión)
•	El sistema debe asociar cada evaluación con: 
o	DNI del usuario
o	ID de la propuesta
o	Tipo de interacción (like/dislike)
o	Timestamp
o	Tipo de candidatura
o	Sector
•	El sistema debe sincronizar datos locales con backend cada 30 segundos
•	El sistema debe mostrar ícono de "guardado" tras cada interacción
RF-013: Pausa y Reanudación de Evaluación
•	El sistema debe permitir salir de la evaluación en cualquier momento
•	El sistema debe guardar el progreso actual
•	El sistema debe permitir reanudar desde donde el usuario dejó
•	El sistema debe mostrar mensaje: "Continuarás desde la propuesta #X"
________________________________________
4. MÓDULO DE RESULTADOS Y MATCH ELECTORAL
RF-014: Cálculo de Compatibilidad
•	El sistema debe calcular porcentaje de compatibilidad usando la fórmula: 
o	Compatibilidad = (Likes al candidato / Total de likes del usuario) × 100
•	El sistema debe calcular compatibilidad solo para candidatos del tipo de candidatura seleccionado
•	El sistema debe ordenar candidatos de mayor a menor compatibilidad
•	El sistema debe actualizar cálculos en tiempo real después de cada like
•	El sistema debe considerar solo los sectores evaluados por el usuario
RF-015: Pantalla "Tu Match Electoral 2026"
•	El sistema debe mostrar pantalla de resultados después de evaluar mínimo 15 propuestas
•	El sistema debe mostrar: 
o	Título: "Tu Match Electoral 2026"
o	Subtítulo: "Candidatos a [Tipo de Candidatura]"
o	Top 5 candidatos con: 
	Foto oficial del candidato
	Nombre completo
	Partido político (logo y nombre)
	Porcentaje de compatibilidad (grande y destacado)
	Barra de progreso visual (color degradado)
	Botón "Ver propuestas en las que coincidimos"
•	El sistema debe incluir botones: 
o	"Comparar candidatos"
o	"Compartir mis resultados"
o	"Seguir evaluando propuestas"
RF-016: Detalle de Coincidencias por Candidato
•	El sistema debe mostrar al hacer clic en "Ver propuestas en las que coincidimos": 
o	Lista completa de propuestas que el usuario dio like
o	Organización por sector
o	Texto completo de cada propuesta
o	Opción "Ver en lenguaje simple" por propuesta
o	Botón "Cambiar mi opinión" (permite re-evaluar)
•	El sistema debe permitir regresar al ranking general
RF-017: Actualización Dinámica de Resultados
•	El sistema debe mostrar el match actualizado en tiempo real en el perfil
•	El sistema debe recalcular porcentajes al evaluar nuevas propuestas
•	El sistema debe notificar si un candidato sube/baja en el ranking
•	El sistema debe mantener histórico de cambios en compatibilidad
________________________________________
5. MÓDULO DE INFORMACIÓN DE CANDIDATOS
RF-018: Catálogo de Candidatos
•	El sistema debe mostrar lista de candidatos filtrada por tipo de candidatura
•	El sistema debe mostrar por candidato: 
o	Foto oficial
o	Nombre completo
o	Partido político
o	Porcentaje de compatibilidad (si ya evaluó propuestas)
o	Número de plancha
•	El sistema debe permitir ordenar por: compatibilidad, nombre, partido
•	El sistema debe incluir barra de búsqueda por nombre
RF-019: Perfil Completo del Candidato
•	El sistema debe mostrar al hacer clic en un candidato: 
o	Header: Foto, nombre, partido, número de plancha, % compatibilidad
o	Biografía resumida (máximo 200 palabras)
o	Trayectoria política (lista de cargos previos)
o	Profesión y educación
o	Tabs o secciones para: 
	Hoja de vida
	Plan de gobierno
	Actividades
	Noticias
•	El sistema debe incluir botón "Compartir perfil"
RF-020: Hoja de Vida Detallada
•	El sistema debe mostrar en sección "Hoja de Vida": 
o	Experiencia laboral (últimos 5 empleos)
o	Cargos políticos previos (con fechas)
o	Formación académica (universidad, grado, año)
o	Declaraciones juradas (enlace a PDF oficial)
o	Antecedentes judiciales/penales
o	Sentencias vigentes (si aplica)
o	Multas electorales (si aplica)
•	El sistema debe indicar fuente: JNE (Jurado Nacional de Elecciones)
•	El sistema debe mostrar fecha de última actualización
RF-021: Plan de Gobierno por Sectores
•	El sistema debe mostrar propuestas organizadas por los 10 sectores: 
o	Economía y Empleo
o	Salud
o	Educación
o	Seguridad Ciudadana
o	Transporte e Infraestructura
o	Medio Ambiente
o	Justicia
o	Agricultura
o	Vivienda
o	Tecnología y Digitalización
•	Cada sector debe mostrar: 
o	Lista expandible de propuestas
o	Texto completo de cada propuesta
o	Objetivos y metas específicas
o	Presupuesto estimado (si está disponible)
o	Botón "Ver en lenguaje simple"
•	El sistema debe permitir descargar PDF oficial del plan completo
•	El sistema debe resaltar propuestas en las que el usuario coincidió (si las evaluó)
RF-022: Actividades y Agenda del Candidato
•	El sistema debe mostrar en sección "Actividades": 
o	Próximos 5 eventos: mítines, cierres de campaña
o	Por cada evento: título, fecha, hora, ubicación (mapa), descripción
o	Últimas 3 entrevistas (título, medio, fecha, enlace)
o	Debates programados (fecha, canal, moderador)
•	El sistema debe permitir agregar evento a Google Calendar/Outlook
•	El sistema debe mostrar eventos ordenados cronológicamente
•	El sistema debe actualizar información cada 24 horas
RF-023: Noticias Relacionadas (MODIFICADO A 3)
•	El sistema debe mostrar en sección "Noticias": 
o	Últimas 3 noticias del candidato
o	Por cada noticia: 
	Título (máximo 80 caracteres)
	Fuente (medio de comunicación)
	Fecha de publicación
	Resumen (máximo 50 palabras)
	Imagen destacada (si disponible)
	Enlace a noticia completa (abre en nueva pestaña)
•	El sistema debe filtrar noticias por relevancia (menciones del candidato)
•	El sistema debe actualizar noticias cada 12 horas
•	El sistema debe mostrar mensaje "No hay noticias recientes" si no hay datos
________________________________________
6. MÓDULO DE AGRUPACIONES POLÍTICAS
RF-024: Catálogo de Partidos Políticos
•	El sistema debe listar todos los partidos participantes en el tipo de candidatura seleccionado
•	El sistema debe mostrar por partido: 
o	Logo oficial (alta resolución)
o	Nombre completo del partido
o	Ideología política (izquierda, centro, derecha, etc.)
o	Número de candidatos inscritos
o	Año de fundación
•	El sistema debe permitir búsqueda por nombre de partido
•	El sistema debe ordenar alfabéticamente por defecto
RF-025: Información Detallada del Partido
•	El sistema debe mostrar al hacer clic en un partido: 
o	Logo y nombre completo
o	Historia del partido (máximo 300 palabras)
o	Principios e ideario (puntos clave)
o	Plancha presidencial completa (si aplica)
o	Lista de candidatos según tipo de candidatura
o	Resultados en elecciones anteriores (gráfico de barras)
o	Página web oficial (enlace externo)
o	Redes sociales oficiales
•	El sistema debe incluir botón "Comparar con otro partido"
RF-026: Plancha Presidencial Completa
•	El sistema debe mostrar (solo para candidatura presidencial): 
o	Candidato a la presidencia: foto, nombre, biografía breve
o	Primer vicepresidente: foto, nombre, biografía breve
o	Segundo vicepresidente: foto, nombre, biografía breve
•	El sistema debe permitir acceder al perfil completo de cada integrante
•	El sistema debe mostrar compatibilidad individual si el usuario evaluó propuestas
RF-027: Lista de Candidatos al Congreso
•	El sistema debe mostrar (para Diputados y Senadores): 
o	Lista completa de candidatos del partido
o	Por candidato: foto, nombre, número de lista, distrito (si aplica)
o	Orden de aparición en la cédula electoral
•	El sistema debe permitir filtrar por distrito (para diputados)
•	El sistema debe permitir acceder al perfil de cada candidato
________________________________________
7. MÓDULO DE COMPARACIÓN
RF-028: Comparador de Candidatos (2 o 3)
•	El sistema debe permitir seleccionar 2 o 3 candidatos para comparar
•	El sistema debe mostrar tabla comparativa con columnas por candidato: 
o	Foto y nombre
o	Partido político
o	% de compatibilidad
o	Propuestas por sector (lado a lado)
o	Diferencias marcadas en rojo
o	Coincidencias resaltadas en verde
•	El sistema debe permitir descargar comparación como imagen PNG
•	El sistema debe permitir compartir comparación en redes sociales
RF-029: Comparador por Sector Específico
•	El sistema debe permitir comparar propuestas de todos los candidatos en un solo sector
•	El sistema debe mostrar grid/tabla con: 
o	Columnas: candidatos
o	Filas: propuestas del sector seleccionado
•	El sistema debe resaltar propuestas similares entre candidatos
•	El sistema debe mostrar leyenda: "Propuestas que evaluaste con like" (color especial)
________________________________________
8. MÓDULO DE BÚSQUEDA Y FILTROS
RF-030: Búsqueda General
•	El sistema debe incluir barra de búsqueda global en header: 
o	Buscar por nombre de candidato
o	Buscar por partido político
o	Buscar por palabra clave en propuestas
•	El sistema debe mostrar resultados en tiempo real (mientras escribe)
•	El sistema debe categorizar resultados: "Candidatos", "Partidos", "Propuestas"
•	El sistema debe limitar a 5 resultados por categoría
•	El sistema debe incluir botón "Ver todos los resultados"
RF-031: Filtros Avanzados
•	El sistema debe incluir panel de filtros con opciones: 
o	Por sector (checkboxes múltiples)
o	Por partido político (dropdown)
o	Por rango de compatibilidad (slider: 0-100%)
o	Por tipo de candidatura (radio buttons)
•	El sistema debe aplicar filtros en tiempo real
•	El sistema debe mostrar cantidad de resultados: "15 candidatos encontrados"
•	El sistema debe permitir limpiar todos los filtros con un botón
•	El sistema debe guardar filtros aplicados en sesión
________________________________________
9. MÓDULO DE FUNCIONALIDAD OFFLINE
RF-032: Modo Offline Completo
•	El sistema debe funcionar completamente sin conexión a internet: 
o	Cargar propuestas desde LocalStorage
o	Registrar likes/dislikes localmente
o	Mostrar perfiles de candidatos cacheados
o	Calcular match electoral local
o	Mostrar noticias cacheadas
•	El sistema debe mostrar banner: "Modo offline activado" (parte superior)
•	El sistema debe deshabilitar funciones que requieren internet: compartir, noticias en tiempo real
•	El sistema debe sincronizar automáticamente al reconectar
RF-033: Sincronización al Reconectar
•	El sistema debe detectar cuando se recupera la conexión
•	El sistema debe sincronizar automáticamente: 
o	Evaluaciones pendientes (likes/dislikes)
o	Cambios en perfil de usuario
o	Actualizaciones de candidatos
•	El sistema debe mostrar notificación: "Datos sincronizados correctamente"
•	El sistema debe resolver conflictos (si los hay) priorizando datos locales más recientes
RF-034: Caché Inteligente
•	El sistema debe guardar en caché automáticamente: 
o	Últimas 100 propuestas vistas
o	Perfiles de los 10 candidatos con mayor compatibilidad
o	Últimas 3 noticias por candidato visitado
o	Imágenes de candidatos (comprimidas)
•	El sistema debe actualizar caché cada 24 horas (cuando haya conexión)
•	El sistema debe permitir limpiar caché manualmente desde Configuración
•	El sistema debe mostrar espacio usado por caché
________________________________________
10. MÓDULO DE NOTIFICACIONES Y ALERTAS
RF-035: Notificaciones Push
•	El sistema debe solicitar permiso para enviar notificaciones
•	El sistema debe enviar notificaciones sobre: 
o	Nuevas propuestas publicadas en sectores de interés
o	Debates programados con candidatos de alto match
o	Cambios significativos en compatibilidad (±10%)
o	Eventos próximos de candidatos favoritos
o	Recordatorio: faltan X días para las elecciones
•	El sistema debe permitir activar/desactivar notificaciones desde Configuración
•	El sistema debe permitir configurar qué tipo de notificaciones recibir
RF-036: Recordatorios Inteligentes
•	El sistema debe enviar recordatorios sobre: 
o	"Completa tu evaluación" (si evaluó menos de 20 propuestas)
o	"Faltan 7 días para las elecciones"
o	"Encuentra tu local de votación"
o	"Revisa los candidatos con mayor match"
•	El sistema debe permitir posponer recordatorio (1 día, 3 días, 1 semana)
•	El sistema debe permitir desactivar recordatorios completamente
RF-037: Alertas de Sistema
•	El sistema debe mostrar alertas en pantalla sobre: 
o	Cambios importantes en planes de gobierno
o	Retiro de candidaturas
o	Nuevos candidatos inscritos
o	Actualizaciones de la app
•	El sistema debe mostrar alertas con colores según importancia: rojo (urgente), amarillo (importante), azul (info)
________________________________________
11. MÓDULO DE COMPARTIR Y SOCIALIZAR
RF-038: Compartir Resultados del Match
•	El sistema debe generar imagen personalizada con: 
o	Título: "Mi Match Electoral 2026"
o	Top 3 candidatos con fotos y porcentajes
o	Tipo de candidatura evaluada
o	Diseño visual atractivo (gradientes, íconos)
o	Logo de la app y marca de agua
•	El sistema debe permitir compartir en: 
o	Facebook
o	Twitter / X
o	WhatsApp
o	Instagram Stories (formato vertical)
o	Descargar imagen PNG
•	El sistema debe incluir texto predefinido: "Descubrí mi compatibilidad con los candidatos. ¡Pruébalo tú también!"
•	El sistema debe incluir enlace corto a la app
RF-039: Compartir Perfil de Candidato
•	El sistema debe permitir compartir perfil de candidato específico
•	El sistema debe generar enlace único: app.com/candidato/[id]
•	El sistema debe mostrar preview con foto y nombre al pegar enlace
•	El sistema debe trackear compartidos por candidato (estadísticas)
RF-040: Comparación con Amigos (Opcional)
•	El sistema debe generar código único de comparación (6 caracteres)
•	El sistema debe permitir ingresar código de amigo
•	El sistema debe mostrar compatibilidad entre usuarios: "Coinciden en 75%"
•	El sistema debe mostrar propuestas en común y diferencias
•	El sistema debe mantener privacidad: no muestra likes individuales, solo porcentaje
________________________________________
12. MÓDULO DE AYUDA Y SOPORTE
RF-041: Centro de Ayuda (FAQ)
•	El sistema debe incluir sección "Ayuda" con preguntas frecuentes: 
o	¿Cómo funciona el sistema de evaluación?
o	¿De dónde provienen las propuestas?
o	¿Cómo se calcula el porcentaje de compatibilidad?
o	¿Mis datos están seguros?
o	¿Puedo cambiar mi evaluación?
o	¿Qué es "lenguaje simple"?
o	¿Cómo funciona el modo offline?
o	¿Cada cuánto se actualizan los datos?
•	El sistema debe incluir buscador dentro de FAQ
•	El sistema debe mostrar respuestas expandibles (accordion)
•	El sistema debe incluir capturas de pantalla ilustrativas
RF-042: Reportar Problema o Error
•	El sistema debe incluir formulario "Reportar problema": 
o	Tipo de problema (dropdown): Propuesta errónea, Información incorrecta, Error técnico, Sugerencia
o	Descripción (textarea, máximo 500 caracteres)
o	Captura de pantalla (opcional)
o	Candidato/propuesta relacionada (opcional)
•	El sistema debe enviar reporte a administradores con: 
o	DNI del usuario reportante
o	Timestamp
o	Información del dispositivo (navegador, SO)
•	El sistema debe mostrar mensaje: "Reporte enviado. Gracias por ayudarnos a mejorar"
•	El sistema debe permitir ver historial de reportes propios
RF-043: Acerca de / Sobre la App
•	El sistema debe mostrar sección "Acerca de" con: 
o	Propósito: Promover el voto informado mediante gamificación
o	Equipo desarrollador: nombres, roles, fotos
o	Fuentes de información: JNE, ONPE, planes de gobierno oficiales
o	Metodología: cómo se procesan las propuestas
o	Versión de la app: v1.0.0 (con changelog)
o	Tecnologías usadas: React, TailwindCSS, etc.
o	Contacto: email de soporte
•	El sistema debe incluir enlaces a: 
o	Términos y condiciones
o	Política de privacidad
o	Código fuente (GitHub, si es open source)
RF-044: Términos y Condiciones
•	El sistema debe mostrar documento legal con: 
o	Aceptación de términos
o	Uso permitido de la plataforma
o	Limitación de responsabilidad
o	Derechos de autor
o	Modificaciones a los términos
•	El sistema debe requerir aceptación al registrarse
•	El sistema debe guardar fecha de aceptación
RF-045: Política de Privacidad
•	El sistema debe explicar: 
o	Qué datos recopila (DNI, evaluaciones, uso de la app)
o	Cómo se usan los datos
o	Con quién se comparten (nadie)
o	Derechos del usuario (acceso, rectificación, eliminación)
o	Medidas de seguridad implementadas
o	Uso de cookies
•	El sistema debe cumplir con Ley de Protección de Datos Personales del Perú
________________________________________
13. MÓDULO DE CONFIGURACIÓN
RF-046: Configuración General
•	El sistema debe incluir pantalla "Configuración" con opciones: 
o	Cuenta: editar nombre, cambiar contraseña, eliminar cuenta
o	Notificaciones: activar/desactivar, configurar tipos
o	Privacidad: compartir datos anónimos para estadísticas (opt-in)
o	Idioma: Español (futuro: Quechua, Aymara)
o	Tema visual: Claro, Oscuro, Automático
o	Caché: ver espacio usado, limpiar caché
o	Datos y almacenamiento: sincronizar ahora, modo offline
•	El sistema debe guardar cambios automáticamente
RF-047: Cambiar Contraseña
•	El sistema debe solicitar: 
o	DNI (confirmación)
o	Contraseña actual
o	Nueva contraseña (dos veces)
•	El sistema debe validar que la nueva contraseña cumple requisitos
•	El sistema debe cerrar todas las sesiones activas después del cambio
RF-048: Eliminar Cuenta
•	El sistema debe solicitar confirmación: "¿Estás seguro?"
•	El sistema debe solicitar contraseña para confirmar
•	El sistema debe explicar consecuencias: "Se eliminarán todas tus evaluaciones"
•	El sistema debe permitir cancelar la acción
•	El sistema debe eliminar permanentemente todos los datos del usuario
•	El sistema debe cerrar sesión y redirigir a login
________________________________________
14. MÓDULO DE ADMINISTRACIÓN (BACKEND)
RF-049: Dashboard Administrativo
•	El sistema debe incluir panel de administración protegido con autenticación
•	El sistema debe mostrar estadísticas generales: 
o	Total de usuarios registrados
o	Total de evaluaciones realizadas
o	Candidatos más evaluados
o	Sectores más populares
o	Propuestas con más likes/dislikes
•	El sistema debe incluir gráficos interactivos
RF-050: Gestión de Propuestas
•	El sistema debe permitir a administradores: 
o	Crear nueva propuesta: sector, texto, texto simplificado, candidato, tipo de candidatura
o	Editar propuesta existente
o	Eliminar propuesta (con confirmación)
o	Activar/Desactivar propuesta (visible/oculta para usuarios)
o	Importar propuestas desde archivo CSV/Excel
o	Exportar propuestas a CSV
•	El sistema debe validar que cada propuesta tenga todos los campos requeridos
•	El sistema debe auditar cambios (quién, cuándo, qué cambió)
RF-051: Gestión de Candidatos
•	El sistema debe permitir a administradores: 
o	Crear perfil de candidato: nombre, DNI, foto, partido, tipo de candidatura, biografía
o	Editar información de candidato
o	Subir documentos: hoja de vida (PDF), plan de gobierno (PDF)
o	Actualizar actividades: agregar eventos, entrevistas
o	Gestionar noticias: vincular noticias manualmente o mediante scraping
o	Desactivar candidato (si se retira de elecciones)
•	El sistema debe validar formato de archivos (PDF, JPG/PNG)
•	El sistema debe comprimir imágenes automáticamente
RF-052: Gestión de Partidos Políticos
•	El sistema debe permitir a administradores: 
o	Crear partido: nombre, logo, ideología, historia, principios
o	Editar información
o	Vincular candidatos al partido
o	Actualizar resultados electorales históricos
•	El sistema debe validar que el logo sea imagen PNG/JPG con fondo transparente
RF-053: Gestión de Noticias
•	El sistema debe permitir a administradores: 
o	Agregar noticia manualmente: título, fuente, fecha, resumen, enlace, candidato relacionado
o	Editar/eliminar noticias
o	Activar scraping automático de medios específicos
o	Moderar noticias antes de publicar
•	El sistema debe limitar a 3 noticias por candidato (las más recientes)
RF-054: Analíticas y Reportes
•	El sistema debe generar reportes descargables: 
o	Reporte de uso: usuarios activos, evaluaciones por día/semana/mes
o	Reporte de propuestas: propuestas más/menos populares por sector
o	Reporte de candidatos: ranking de evaluación, tendencias de compatibilidad
o	Reporte de engagement: tiempo promedio en app, tasa de completitud de evaluaciones
o	Reporte demográfico: distribución por edad (rangos), tipo de candidatura preferida
•	El sistema debe permitir exportar reportes en formato PDF y Excel
•	El sistema debe mostrar gráficos: barras, líneas, torta, mapas de calor
•	El sistema debe permitir filtrar reportes por rango de fechas
RF-055: Gestión de Usuarios
•	El sistema debe permitir a administradores: 
o	Ver lista de usuarios: DNI (parcial), nombre, fecha de registro, última actividad
o	Buscar usuario por DNI o nombre
o	Ver detalle de usuario: evaluaciones realizadas, match actual, reportes enviados
o	Desactivar/Reactivar cuenta (en caso de abuso)
o	Eliminar cuenta (con justificación)
o	Ver actividad sospechosa: múltiples cuentas desde mismo dispositivo
•	El sistema debe registrar todas las acciones administrativas (auditoría)
RF-056: Gestión de Reportes de Usuarios
•	El sistema debe mostrar cola de reportes: 
o	Nuevos reportes (sin revisar)
o	En proceso (bajo investigación)
o	Resueltos (acción tomada)
o	Rechazados (no procede)
•	El sistema debe permitir: 
o	Ver detalle completo del reporte
o	Asignar reporte a administrador específico
o	Cambiar estado del reporte
o	Agregar comentarios internos
o	Contactar al usuario reportante (notificación en app)
o	Tomar acción: corregir propuesta, editar información, etc.
•	El sistema debe enviar notificación al usuario cuando su reporte sea resuelto
RF-057: Configuración del Sistema
•	El sistema debe permitir a administradores configurar: 
o	Fecha de elecciones (afecta recordatorios)
o	Tipos de candidatura activos (habilitar/deshabilitar)
o	Sectores disponibles (agregar/quitar sectores)
o	Mínimo de propuestas a evaluar antes de ver resultados
o	Frecuencia de sincronización de datos
o	Límite de evaluaciones por día (prevenir abuso)
•	El sistema debe validar que los cambios no afecten datos existentes
•	El sistema debe notificar a usuarios si hay cambios importantes
RF-058: Moderación de Contenido
•	El sistema debe incluir herramienta de moderación para: 
o	Revisar propuestas antes de publicar (modo pre-moderación opcional)
o	Detectar contenido inapropiado (palabras prohibidas)
o	Validar fuentes de propuestas (verificación manual)
o	Aprobar/rechazar noticias scraped automáticamente
•	El sistema debe alertar sobre contenido sensible o tendencioso
•	El sistema debe permitir marcar contenido como "verificado"
________________________________________
15. MÓDULO DE SEGURIDAD
RF-059: Protección de Datos Personales
•	El sistema debe encriptar contraseñas usando bcrypt (mínimo 10 rounds)
•	El sistema debe encriptar DNI en base de datos
•	El sistema debe usar HTTPS en todas las comunicaciones
•	El sistema debe implementar tokens JWT con expiración (24 horas)
•	El sistema debe no almacenar contraseñas en texto plano nunca
•	El sistema debe cumplir con Ley N° 29733 (Ley de Protección de Datos Personales - Perú)
RF-060: Prevención de Abuso
•	El sistema debe implementar rate limiting: 
o	Máximo 100 evaluaciones por día por usuario
o	Máximo 5 intentos de login fallidos (bloqueo temporal 15 min)
o	Máximo 10 búsquedas por minuto
•	El sistema debe detectar comportamiento sospechoso: 
o	Múltiples registros desde misma IP
o	Evaluaciones automatizadas (bot)
o	Spam en reportes
•	El sistema debe implementar CAPTCHA en registro y login
RF-061: Auditoría y Logs
•	El sistema debe registrar en logs: 
o	Todos los intentos de login (exitosos y fallidos)
o	Cambios en datos de candidatos y propuestas
o	Acciones administrativas
o	Errores del sistema
o	Evaluaciones de usuarios (con timestamp)
•	El sistema debe almacenar logs por mínimo 1 año
•	El sistema debe permitir a administradores consultar logs
RF-062: Backup y Recuperación
•	El sistema debe realizar backup automático: 
o	Base de datos completa: diario (retención 30 días)
o	Archivos de usuarios: semanal (retención 90 días)
o	Configuración del sistema: cada cambio
•	El sistema debe permitir restaurar backup manualmente
•	El sistema debe notificar a administradores si falla un backup
•	El sistema debe almacenar backups en ubicación externa
________________________________________
16. MÓDULO DE ACCESIBILIDAD
RF-063: Accesibilidad Visual
•	El sistema debe cumplir con WCAG 2.1 nivel AA: 
o	Contraste mínimo 4.5:1 entre texto y fondo
o	Tamaño de fuente ajustable (pequeño, mediano, grande)
o	Soporte para lectores de pantalla (ARIA labels)
o	Navegación completa por teclado (Tab, Enter, Esc)
o	Texto alternativo en todas las imágenes
•	El sistema debe incluir modo alto contraste
•	El sistema debe permitir desactivar animaciones (para usuarios con sensibilidad)
RF-064: Accesibilidad Cognitiva
•	El sistema debe usar lenguaje simple en toda la interfaz
•	El sistema debe incluir íconos visuales además de texto
•	El sistema debe mantener navegación consistente
•	El sistema debe mostrar indicadores de progreso claros
•	El sistema debe confirmar acciones importantes antes de ejecutar
RF-065: Soporte Multiidioma (Futuro)
•	El sistema debe preparar infraestructura para: 
o	Español (default)
o	Quechua
o	Aymara
o	Inglés
•	El sistema debe permitir cambiar idioma desde Configuración
•	El sistema debe guardar preferencia de idioma del usuario
________________________________________
17. MÓDULO DE GEOLOCALIZACIÓN
RF-066: Detección de Ubicación
•	El sistema debe solicitar permiso para acceder a ubicación
•	El sistema debe detectar región/departamento del usuario
•	El sistema debe filtrar candidatos regionales según ubicación
•	El sistema debe mostrar información electoral local: 
o	Oficina ONPE más cercana
o	Centro de votación (si está disponible en base de datos)
RF-067: Información de Local de Votación
•	El sistema debe permitir ingresar dirección manualmente
•	El sistema debe mostrar mapa con ubicación del local de votación
•	El sistema debe mostrar ruta desde ubicación actual (integración con Google Maps)
•	El sistema debe mostrar información del local: 
o	Nombre del local
o	Dirección completa
o	Número de mesa (si está disponible)
o	Horario de votación
•	El sistema debe permitir guardar local como favorito
________________________________________
18. MÓDULO DE GAMIFICACIÓN (OPCIONAL - VALOR AGREGADO)
RF-068: Sistema de Logros/Badges
•	El sistema debe otorgar insignias por: 
o	"Primer Evaluador": completar primeras 10 propuestas
o	"Ciudadano Informado": evaluar 50 propuestas
o	"Súper Analista": evaluar 100 propuestas
o	"Explorador": revisar 10 perfiles de candidatos
o	"Comparador Experto": hacer 5 comparaciones
o	"Influyente": compartir resultados 3 veces
•	El sistema debe mostrar insignias en perfil de usuario
•	El sistema debe notificar cuando se desbloquea nueva insignia
RF-069: Ranking de Usuarios (Anónimo)
•	El sistema debe generar ranking público basado en: 
o	Cantidad de propuestas evaluadas
o	Cantidad de perfiles visitados
o	Reportes útiles enviados
•	El sistema debe mostrar solo posición, no DNI ni nombre
•	El sistema debe permitir ocultar perfil del ranking (opt-out)
RF-070: Desafíos Semanales
•	El sistema debe proponer desafíos cada semana: 
o	"Evalúa 20 propuestas esta semana"
o	"Compara 3 candidatos"
o	"Revisa planes de gobierno de 5 sectores"
•	El sistema debe mostrar progreso del desafío
•	El sistema debe otorgar puntos por completar desafíos
•	El sistema debe resetear desafíos cada lunes
________________________________________
19. MÓDULO DE INTEGRACIÓN CON ENTIDADES OFICIALES
RF-071: Integración con JNE (Jurado Nacional de Elecciones)
•	El sistema debe consumir API oficial del JNE (si está disponible) para: 
o	Validar candidatos inscritos
o	Obtener hojas de vida actualizadas
o	Verificar antecedentes judiciales
o	Consultar declaraciones juradas
•	El sistema debe sincronizar datos cada 24 horas
•	El sistema debe mostrar sello "Verificado por JNE"
RF-072: Integración con ONPE (Oficina Nacional de Procesos Electorales)
•	El sistema debe consultar API de ONPE para: 
o	Locales de votación por DNI
o	Resultados preliminares (día de elecciones)
o	Estadísticas de participación
•	El sistema debe mostrar link directo a consulta oficial
RF-073: Integración con RENIEC
•	El sistema debe validar DNI al registrarse contra base RENIEC (si es posible)
•	El sistema debe verificar que el DNI sea válido y esté activo
•	El sistema debe obtener nombre completo del ciudadano (opcional)
________________________________________
20. MÓDULO DE RESULTADOS ELECTORALES (POST-ELECCIONES)
RF-074: Resultados en Vivo (Día de Elecciones)
•	El sistema debe mostrar sección "Resultados en Vivo" con: 
o	Porcentaje de escrutinio
o	Votos por candidato (actualización cada 5 minutos)
o	Tendencias (subiendo/bajando)
o	Gráfico de barras en tiempo real
•	El sistema debe integrar con conteo rápido de ONPE
•	El sistema debe mostrar disclaimer: "Resultados preliminares, no oficiales"
RF-075: Comparación: Tu Match vs Resultado Real
•	El sistema debe generar después de elecciones: 
o	Comparación entre tu top 3 y los ganadores reales
o	Porcentaje de coincidencia: "Tu match coincidió en 80% con el ganador"
o	Reflexión: "¿Qué hubiera pasado si todos votaran por compatibilidad?"
•	El sistema debe permitir compartir esta comparación
RF-076: Análisis Post-Electoral
•	El sistema debe generar reportes con: 
o	Propuestas más populares en la app vs promesas de campaña cumplidas
o	Seguimiento de promesas del candidato ganador
o	Recordatorios sobre propuestas específicas
•	El sistema debe mantener archivo histórico para futuras elecciones
RESUMEN EJECUTIVO DE REQUERIMIENTOS FUNCIONALES
Total de Requerimientos Funcionales: 76 RF
Módulo	Cantidad de RF	Prioridad
1. Autenticación y Usuario	4	🔴 ALTA
2. Onboarding y Personalización	3	🔴 ALTA
3. Evaluación de Propuestas (CORE)	6	🔴 ALTA
4. Resultados y Match Electoral	4	🔴 ALTA
5. Información de Candidatos	6	🔴 ALTA
6. Agrupaciones Políticas	4	🟡 MEDIA
7. Comparación	2	🟡 MEDIA
8. Búsqueda y Filtros	2	🟡 MEDIA
9. Funcionalidad Offline	3	🔴 ALTA
10. Notificaciones y Alertas	3	🟢 BAJA
11. Compartir y Socializar	3	🟡 MEDIA
12. Ayuda y Soporte	5	🟡 MEDIA
13. Configuración	3	🟡 MEDIA
14. Administración (Backend)	10	🔴 ALTA
15. Seguridad	4	🔴 ALTA
16. Accesibilidad	3	🟡 MEDIA
17. Geolocalización	2	🟢 BAJA
18. Gamificación (Opcional)	3	🟢 BAJA
19. Integración con Entidades	3	🟡 MEDIA
20. Resultados Electorales	3	🟢 BAJA
________________________________________
APARTADOS PRINCIPALES DEL SISTEMA (NAVEGACIÓN)
┌─────────────────────────────────────────┐
│         SISTEMA ELECTORAL 2026          │
└─────────────────────────────────────────┘

📱 NAVEGACIÓN PRINCIPAL:

1️⃣ 🏠 INICIO / DASHBOARD
   ├─ Resumen de tu match actual (%)
   ├─ Progreso de evaluación
   ├─ Próximos eventos importantes
   └─ Accesos rápidos a candidatos top

2️⃣ 🎯 EVALUAR PROPUESTAS ⭐ (CORE)
   ├─ Seleccionar tipo de candidatura (filtro inicial)
   ├─ Seleccionar temas de interés (filtro secundario)
   ├─ Cards de propuestas (swipe/like/dislike)
   ├─ Botón "Ver en lenguaje simple"
   ├─ Indicador de progreso
   └─ Botón "Deshacer"

3️⃣ 📊 MIS RESULTADOS
   ├─ Tu Match Electoral 2026 (ranking)
   ├─ Top 5 candidatos con % compatibilidad
   ├─ Propuestas en las que coincidimos
   ├─ Comparador de candidatos
   └─ Compartir resultados

4️⃣ 👤 CANDIDATOS
   ├─ Catálogo de candidatos (filtrado por tipo)
   ├─ Perfil completo del candidato
   │   ├─ Biografía
   │   ├─ Hoja de vida
   │   ├─ Plan de gobierno (10 sectores)
   │   ├─ Actividades y agenda
   │   └─ Noticias (últimas 3)
   └─ Búsqueda por nombre

5️⃣ 🎪 PARTIDOS POLÍTICOS
   ├─ Catálogo de partidos
   ├─ Información detallada del partido
   ├─ Plancha presidencial completa
   └─ Lista de candidatos por partido

6️⃣ 🔍 EXPLORAR Y COMPARAR
   ├─ Búsqueda general (candidatos/partidos/propuestas)
   ├─ Filtros avanzados
   ├─ Comparador de 2-3 candidatos
   └─ Comparador por sector específico

7️⃣ 👨‍💼 MI PERFIL
   ├─ Información personal (DNI, nombre)
   ├─ Tu Match Electoral (resumen visual)
   ├─ Temas de interés seleccionados
   ├─ Historial de evaluaciones
   ├─ Tipo de candidatura evaluada
   └─ Editar perfil

8️⃣ ⚙️ CONFIGURACIÓN
   ├─ Cuenta (cambiar contraseña, eliminar)
   ├─ Notificaciones (activar/desactivar)
   ├─ Privacidad y datos
   ├─ Tema visual (claro/oscuro)
   ├─ Caché y almacenamiento
   └─ Sincronización

9️⃣ ❓ AYUDA Y SOPORTE
   ├─ Preguntas frecuentes (FAQ)
   ├─ Tutorial interactivo
   ├─ Reportar problema
   ├─ Centro de ayuda
   └─ Acerca de la app

🔟 📍 LOCAL DE VOTACIÓN
   ├─ Buscar por DNI
   ├─ Ver mapa y ubicación
   ├─ Ruta desde mi ubicación
   └─ Información del local

1️⃣1️⃣ 🏆 LOGROS (Gamificación - Opcional)
   ├─ Insignias desbloqueadas
   ├─ Ranking anónimo
   └─ Desafíos semanales

1️⃣2️⃣ 📈 RESULTADOS EN VIVO (Día de Elecciones)
   ├─ Conteo en tiempo real
   ├─ Porcentaje de escrutinio
   ├─ Comparación: Tu match vs Real
   └─ Análisis post-electoral
________________________________________
FLUJO PRINCIPAL DEL USUARIO
REGISTRO/LOGIN (DNI + Contraseña)
         ↓
TUTORIAL (Primera vez)
         ↓
SELECCIONAR TIPO DE CANDIDATURA ⭐ (Filtro obligatorio)
├─ Diputados
├─ Senadores Nacional
├─ Senadores Regional
└─ Parlamento Andino
         ↓
SELECCIONAR TEMAS DE INTERÉS (Mínimo 3)
         ↓
EVALUAR PROPUESTAS (Cards con Like/Dislike)
├─ Ver en lenguaje simple (botón)
├─ Deshacer última acción
└─ Progreso: X de Y propuestas
         ↓
VER RESULTADOS (Después de mínimo 15 propuestas)
├─ Tu Match Electoral 2026
├─ Top 5 candidatos con %
└─ Propuestas coincidentes
         ↓
EXPLORAR CANDIDATOS
├─ Ver perfil completo
├─ Leer plan de gobierno
├─ Ver noticias (últimas 3)
└─ Comparar candidatos
         ↓
COMPARTIR RESULTADOS
├─ Redes sociales
├─ WhatsApp
└─ Descargar imagen
         ↓
SEGUIR EVALUANDO (Opcional)
├─ Agregar más temas
├─ Cambiar tipo de candidatura
└─ Actualizar match


# 7️⃣ ESTRUCTURA DE CARPETAS DEL PROYECTO
```
match-electoral-2026/
│
├── app/                          # Expo Router (File-based routing)
│   ├── index.js                  # Entry point → Splash o Onboarding
│   ├── (auth)/                   # Auth flow
│   │   ├── login.js
│   │   └── register.js
│   ├── (onboarding)/             # Onboarding flow
│   │   ├── welcome.js
│   │   ├── how-it-works.js
│   │   └── discover.js
│   ├── (tabs)/                   # Main app con Tab Navigation
│   │   ├── _layout.js            # Tab bar configuration
│   │   ├── home.js               # 🏠 Inicio
│   │   ├── compare.js            # 🎯 Evaluar propuestas
│   │   ├── candidates.js         # 👤 Candidatos
│   │   ├── results.js            # 📊 Resultados
│   │   └── more.js               # ⋯ Más opciones
│   ├── candidate/
│   │   └── [id].js               # Perfil dinámico del candidato
│   ├── partido/
│   │   └── [id].js               # Detalle del partido
│   ├── selector/
│   │   ├── tipo-candidatura.js   # Filtro tipo candidatura
│   │   └── sectores.js           # Filtro sectores
│   ├── calendar.js               # 📅 Calendario electoral
│   ├── elector-info.js           # 🗳️ Info del elector
│   ├── mesa-info.js              # 📋 Info miembro de mesa
│   ├── comparacion.js            # Comparador de candidatos
│   ├── settings.js               # ⚙️ Configuración
│   ├── help.js                   # ❓ Centro de ayuda
│   └── offline.js                # 📡 Pantalla offline
│
├── components/                   # Componentes reutilizables
│   ├── ui/                       # Componentes UI base
│   │   ├── Button.jsx
│   │   ├── Card.jsx
│   │   ├── Input.jsx
│   │   ├── Badge.jsx
│   │   ├── Modal.jsx
│   │   ├── Toast.jsx
│   │   └── Skeleton.jsx
│   ├── layout/                   # Layouts y containers
│   │   ├── Container.jsx
│   │   ├── Header.jsx
│   │   ├── TabBar.jsx
│   │   └── SafeView.jsx
│   ├── cards/                    # Cards específicas
│   │   ├── TinderCard.jsx        # Card swipeable principal
│   │   ├── CandidateCard.jsx     # Card de candidato
│   │   ├── NoticiaCard.jsx       # Card de noticia
│   │   └── EventoCard.jsx        # Card de evento
│   ├── sections/                 # Secciones complejas
│   │   ├── MatchRanking.jsx      # Ranking de compatibilidad
│   │   ├── PropuestasList.jsx    # Lista de propuestas
│   │   └── CalendarView.jsx      # Vista de calendario
│   ├── animations/               # Componentes animados
│   │   ├── ConfettiExplosion.jsx
│   │   ├── ShimmerLoader.jsx
│   │   └── SwipeOverlay.jsx
│   └── modals/                   # Modales específicos
│       ├── LenguajeSimpleModal.jsx
│       ├── CompartirModal.jsx
│       └── ConfirmacionModal.jsx
│
├── hooks/                        # Custom hooks
│   ├── usePropuestas.js          # Hook para propuestas
│   ├── useCandidatos.js          # Hook para candidatos
│   ├── useNoticias.js            # Hook para noticias
│   ├── useSwipe.js               # Lógica de swipe
│   ├── useOffline.js             # Detección y sync offline
│   ├── useGeolocation.js         # Geolocalización
│   ├── useAuth.js                # Autenticación
│   └── useHaptic.js              # Feedback háptico
│
├── store/                        # Zustand stores
│   ├── matchStore.js             # Estado de evaluaciones y match
│   ├── userStore.js              # Estado del usuario
│   ├── configStore.js            # Configuración de la app
│   └── offlineStore.js           # Cola de sincronización
│
├── data/                         # Datos estáticos (JSON)
│   ├── propuestas.json           # 📋 Base de propuestas
│   ├── candidatos.json           # 👤 Base de candidatos
│   ├── partidos.json             # 🎪 Base de partidos
│   ├── noticias.json             # 📰 Noticias mock
│   └── eventos.json              # 📅 Eventos electorales
│
├── services/                     # Servicios externos
│   ├── api.js                    # Cliente API base
│   ├── authService.js            # Autenticación
│   ├── newsService.js            # Integración con News API
│   ├── geoService.js             # Google Maps / geolocalización
│   └── storageService.js         # AsyncStorage helpers
│
├── utils/                        # Utilidades y helpers
│   ├── constants.js              # Constantes globales
│   ├── colors.js                 # Paleta de colores
│   ├── formatters.js             # Formateo de datos
│   ├── validators.js             # Validaciones (DNI, etc)
│   └── helpers.js                # Funciones auxiliares
│
├── lib/                          # Configuración de librerías
│   ├── supabase.js               # Cliente Supabase
│   └── analytics.js              # Analytics tracking
│
├── assets/                       # Assets estáticos
│   ├── fonts/                    # Fuentes personalizadas
│   │   ├── Inter-Regular.ttf
│   │   ├── Inter-Bold.ttf
│   │   └── Inter-SemiBold.ttf
│   ├── images/                   # Imágenes
│   │   ├── logo.png
│   │   ├── splash.png
│   │   └── onboarding/
│   │       ├── welcome.png
│   │       ├── swipe.png
│   │       └── results.png
│   ├── icons/                    # Iconos personalizados
│   │   └── custom-icons.svg
│   └── animations/               # Lottie files (opcional)
│       └── loading.json
│
├── styles/                       # Estilos globales
│   ├── theme.js                  # Tema de la app
│   └── global.css                # Estilos CSS globales
│
├── types/                        # TypeScript types (si se usa TS)
│   ├── propuesta.ts
│   ├── candidato.ts
│   └── usuario.ts
│
├── .env                          # Variables de entorno
├── .env.example                  # Ejemplo de variables
├── app.json                      # Configuración de Expo
├── babel.config.js               # Babel config
├── tailwind.config.js            # Tailwind config
├── package.json                  # Dependencies
└── README.md                     # Documentación
________________________________________
