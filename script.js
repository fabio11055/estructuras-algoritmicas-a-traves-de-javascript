// ============================================
// SECCIÓN 1: GENERADOR DE HORARIO SEMANAL
// ============================================

document.getElementById('formHorario').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Obtener valores del formulario (Entrada de datos)
    const horaInicio = document.getElementById('horaInicio').value;
    const duracionClase = parseInt(document.getElementById('duracionClase').value);
    const numClases = parseInt(document.getElementById('numClases').value);
    
    // Arreglo con los días de la semana (Estructura de datos: Array)
    const diasSemana = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'];
    
    let html = '<h3>📅 Horario Semanal Generado</h3>';
    
    // Ciclo FOR para iterar sobre cada día de la semana
    for (let i = 0; i < diasSemana.length; i++) {
        const dia = diasSemana[i];
        
        // Condicional IF: Verificar si es fin de semana
        if (dia === 'Sábado' || dia === 'Domingo') {
            html += `<div class="dia-libre">🏖️ ${dia}: Sin clases (Fin de semana)</div>`;
        } else {
            // Generar horario para días laborables
            html += `<div class="horario-item"><strong>${dia}</strong><br>`;
            
            // Convertir hora de inicio a minutos para cálculos
            const [horas, minutos] = horaInicio.split(':').map(Number);
            let minutosActuales = horas * 60 + minutos;
            
            // Ciclo FOR anidado para generar cada clase del día
            for (let j = 1; j <= numClases; j++) {
                const horaInicioClase = convertirMinutosAHora(minutosActuales);
                minutosActuales += duracionClase; // Operación aritmética
                const horaFinClase = convertirMinutosAHora(minutosActuales);
                
                html += `&nbsp;&nbsp;• Clase ${j}: ${horaInicioClase} - ${horaFinClase}<br>`;
                
                // Agregar receso después de la segunda clase (Condicional)
                if (j === 2) {
                    minutosActuales += 15;
                    html += `&nbsp;&nbsp;<em style="color: #6ee7b7;">☕ Receso: 15 minutos</em><br>`;
                }
            }
            
            html += '</div>';
        }
    }
    
    // Mostrar resultado
    const resultado = document.getElementById('resultadoHorario');
    resultado.innerHTML = html;
    resultado.classList.remove('oculto');
});

// Función para convertir minutos a formato de hora (Modularización)
function convertirMinutosAHora(minutos) {
    const h = Math.floor(minutos / 60);
    const m = minutos % 60;
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}`;
}

// ============================================
// SECCIÓN 2: PLANIFICADOR DE CLASE INDIVIDUAL
// ============================================

document.getElementById('formPlanificacion').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Obtener valores del formulario
    const materia = document.getElementById('materia').value;
    const tema = document.getElementById('tema').value;
    const duracionTotal = parseInt(document.getElementById('duracionTotal').value);
    const nivel = document.getElementById('nivel').value;
    
    // Generar planificación
    const planificacion = generarPlanificacion(materia, tema, duracionTotal, nivel);
    
    // Mostrar resultado
    mostrarPlanificacion(planificacion);
});

// Función principal que estructura la planificación (Función con parámetros)
function generarPlanificacion(materia, tema, duracionTotal, nivel) {
    // Objeto que define la estructura de una clase (Estructura de datos: Object)
    const estructura = {
        introduccion: 0,
        desarrollo: 0,
        practica: 0,
        cierre: 0
    };
    
    // Estructura condicional SWITCH para ajustar porcentajes según nivel
    switch(nivel) {
        case 'primaria':
            estructura.introduccion = 15;
            estructura.desarrollo = 35;
            estructura.practica = 40;
            estructura.cierre = 10;
            break;
        case 'secundaria':
            estructura.introduccion = 10;
            estructura.desarrollo = 40;
            estructura.practica = 35;
            estructura.cierre = 15;
            break;
        case 'preparatoria':
            estructura.introduccion = 10;
            estructura.desarrollo = 45;
            estructura.practica = 30;
            estructura.cierre = 15;
            break;
        case 'universidad':
            estructura.introduccion = 5;
            estructura.desarrollo = 50;
            estructura.practica = 30;
            estructura.cierre = 15;
            break;
    }
    
    // Calcular minutos para cada sección (Operaciones matemáticas)
    const minutos = {
        introduccion: Math.round(duracionTotal * estructura.introduccion / 100),
        desarrollo: Math.round(duracionTotal * estructura.desarrollo / 100),
        practica: Math.round(duracionTotal * estructura.practica / 100),
        cierre: Math.round(duracionTotal * estructura.cierre / 100)
    };
    
    // Generar contenido sugerido (Llamadas a funciones)
    const contenido = {
        introduccion: generarContenidoIntroduccion(tema, nivel),
        desarrollo: generarContenidoDesarrollo(tema, materia, nivel),
        practica: generarContenidoPractica(tema, materia, nivel),
        cierre: generarContenidoCierre(tema, nivel)
    };
    
    // Retornar objeto con toda la planificación
    return {
        materia,
        tema,
        duracionTotal,
        nivel,
        minutos,
        contenido
    };
}

// Funciones auxiliares para generar contenido (Modularización del código)
function generarContenidoIntroduccion(tema, nivel) {
    const actividades = [
        `Presentar el tema: "${tema}"`,
        'Realizar preguntas diagnósticas para conocer conocimientos previos',
        'Compartir los objetivos de aprendizaje de la sesión',
        'Conectar el tema con situaciones de la vida cotidiana'
    ];
    return actividades;
}

function generarContenidoDesarrollo(tema, materia, nivel) {
    const actividades = [
        `Explicar los conceptos fundamentales de ${tema}`,
        'Presentar ejemplos ilustrativos con casos concretos',
        'Utilizar recursos visuales (diagramas, gráficos, videos)',
        'Resolver ejemplos guiados paso a paso',
        'Fomentar la participación mediante preguntas intercaladas'
    ];
    return actividades;
}

function generarContenidoPractica(tema, materia, nivel) {
    let actividades;
    
    // Condicional IF-ELSE para ajustar actividades según nivel
    if (nivel === 'primaria') {
        actividades = [
            'Realizar ejercicios en parejas con supervisión',
            'Actividades lúdicas relacionadas con el tema',
            'Trabajo con material manipulativo'
        ];
    } else if (nivel === 'secundaria') {
        actividades = [
            'Resolver ejercicios prácticos individualmente',
            'Trabajo en equipo para resolver problemas',
            'Discusión de resultados en plenaria'
        ];
    } else {
        actividades = [
            'Resolver problemas de aplicación compleja',
            'Análisis de casos de estudio',
            'Desarrollo de proyectos o investigaciones breves',
            'Debate o presentación de soluciones'
        ];
    }
    
    return actividades;
}

function generarContenidoCierre(tema, nivel) {
    const actividades = [
        'Realizar síntesis de los puntos clave aprendidos',
        'Resolver dudas finales de los estudiantes',
        'Asignar tarea o actividad de refuerzo',
        'Realizar evaluación formativa rápida (quiz, preguntas)',
        'Conectar con el tema de la próxima sesión'
    ];
    return actividades;
}

// Función para mostrar la planificación en HTML (Manipulación del DOM)
function mostrarPlanificacion(plan) {
    let html = `
        <h3>📋 Planificación de Clase</h3>
        <div style="margin-bottom: 20px; padding: 15px; background: rgba(168, 85, 247, 0.1); border-radius: 10px;">
            <strong style="color: #c084fc;">Materia:</strong> ${plan.materia}<br>
            <strong style="color: #c084fc;">Tema:</strong> ${plan.tema}<br>
            <strong style="color: #c084fc;">Nivel:</strong> ${capitalize(plan.nivel)}<br>
            <strong style="color: #c084fc;">Duración total:</strong> ${plan.duracionTotal} minutos
        </div>
    `;
    
    // Arreglo con las secciones de la clase
    const secciones = [
        { nombre: 'Introducción', key: 'introduccion', emoji: '🎯' },
        { nombre: 'Desarrollo', key: 'desarrollo', emoji: '📚' },
        { nombre: 'Práctica', key: 'practica', emoji: '✏️' },
        { nombre: 'Cierre', key: 'cierre', emoji: '🎓' }
    ];
    
    // Ciclo forEach para iterar sobre las secciones (Método de arrays)
    secciones.forEach(seccion => {
        html += `
            <div class="seccion-clase">
                <h4>${seccion.emoji} ${seccion.nombre}</h4>
                <span class="tiempo">${plan.minutos[seccion.key]} minutos</span>
                <ul style="margin-top: 10px;">
        `;
        
        // Ciclo forEach anidado para las actividades
        plan.contenido[seccion.key].forEach(actividad => {
            html += `<li>${actividad}</li>`;
        });
        
        html += `</ul></div>`;
    });
    
    // Mostrar en el DOM
    const resultado = document.getElementById('resultadoPlanificacion');
    resultado.innerHTML = html;
    resultado.classList.remove('oculto');
}

// Función auxiliar para capitalizar texto
function capitalize(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}