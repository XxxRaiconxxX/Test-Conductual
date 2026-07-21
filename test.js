const questions = [
    { id: 'q1', trait: 'responsabilidad', text: 'Entrego mis tareas, proyectos o informes en la fecha límite establecida o antes.' },
    { id: 'q2', trait: 'responsabilidad', text: 'Planifico mi rutina diaria anotando tareas en listas, agendas o aplicaciones.' },
    { id: 'q3', trait: 'responsabilidad', text: 'Reviso sistemáticamente mi trabajo en busca de errores antes de darlo por terminado.' },
    { id: 'q4', trait: 'responsabilidad', text: 'Guardo cada documento o herramienta en su lugar inmediatamente después de usarlo.' },
    { id: 'q5', trait: 'responsabilidad', text: 'Configuro alarmas o recordatorios para evitar retrasos en mis compromisos.' },
    { id: 'q6', trait: 'responsabilidad', text: 'Sigo las instrucciones escritas cuando realizo una tarea.' },
    { id: 'q7', trait: 'responsabilidad', text: 'Completo una tarea asignada antes de iniciar una actividad recreativa o secundaria.' },
    { id: 'q8', trait: 'responsabilidad', text: 'Registro el tiempo invertido en mis actividades diarias.' },
    { id: 'q9', trait: 'extraversion', text: 'Inicio una conversación cuando me encuentro con personas desconocidas en un entorno social.' },
    { id: 'q10', trait: 'extraversion', text: 'Participo activamente dando opiniones en reuniones de grupo.' },
    { id: 'q11', trait: 'extraversion', text: 'Asisto a reuniones sociales, fiestas o eventos masivos al menos una vez a la semana.' },
    { id: 'q12', trait: 'extraversion', text: 'Respondo de inmediato a llamadas o mensajes directos de otras personas.' },
    { id: 'q13', trait: 'extraversion', text: 'Realizo preguntas frente a un grupo cuando una instrucción no me queda clara.' },
    { id: 'q14', trait: 'extraversion', text: 'Me acerco a saludar y dialogar con grupos ya formados en un espacio público.' },
    { id: 'q15', trait: 'extraversion', text: 'Utilizo gestos amplios y expresivos al interactuar con otras personas.' },
    { id: 'q16', trait: 'extraversion', text: 'Organizo o propongo encuentros grupales o salidas recreativas.' },
    { id: 'q17', trait: 'estabilidad', text: 'Ante un problema inesperado, mi respiración se mantiene constante y mi tono de voz no se altera.' },
    { id: 'q18', trait: 'estabilidad', text: 'Retomo mi tarea inmediatamente después de recibir una corrección o crítica.' },
    { id: 'q19', trait: 'estabilidad', text: 'Mis manos y mi pulso se mantienen firmes al presentar frente a un público o bajo presión.' },
    { id: 'q20', trait: 'estabilidad', text: 'Mantengo mi ritmo de trabajo sin pausas prolongadas ante situaciones de alta exigencia.' },
    { id: 'q21', trait: 'estabilidad', text: 'Respondo con un volumen de voz neutro y controlado cuando recibo reclamos.' },
    { id: 'q22', trait: 'estabilidad', text: 'Permanezco en mi lugar de trabajo o estudio durante periodos de crisis o caos.' },
    { id: 'q23', trait: 'estabilidad', text: 'Evito conductas repetitivas de escape ante estímulos estresantes.' },
    { id: 'q24', trait: 'estabilidad', text: 'Mantengo la velocidad habitual de mis tareas a pesar de cambios repentinos en el entorno.' }
];

const sections = [
    { key: 'responsabilidad', title: 'Responsabilidad' },
    { key: 'extraversion', title: 'Extraversión' },
    { key: 'estabilidad', title: 'Estabilidad emocional' }
];

function calculateScores(answers) {
    return sections.map(section => {
        const values = questions.filter(question => question.trait === section.key).map(question => Number(answers[question.id]));
        const total = values.reduce((sum, value) => sum + value, 0);
        const percentage = Math.round((total / (values.length * 5)) * 100);
        return { ...section, total, percentage };
    });
}

function interpretation(percentage) {
    if (percentage >= 80) return 'Frecuencia alta en tu repertorio actual.';
    if (percentage >= 50) return 'Frecuencia moderada en tu repertorio actual.';
    return 'Frecuencia baja en tu repertorio actual.';
}

if (typeof module !== 'undefined') module.exports = { calculateScores, interpretation };

if (typeof document !== 'undefined') document.addEventListener('DOMContentLoaded', () => {
    const installButton = document.getElementById('btn-install');
    const introSection = document.getElementById('intro-section');
    const testSection = document.getElementById('test-section');
    const resultsSection = document.getElementById('results-section');
    const form = document.getElementById('behavioral-test');
    const wrapper = document.getElementById('questions-wrapper');
    const formError = document.getElementById('form-error');
    const btnBack = document.getElementById('btn-back');
    const btnNext = document.getElementById('btn-next');
    const btnSubmit = document.getElementById('btn-submit');
    let currentSection = 0;
    let installPrompt;

    questions.forEach((question, index) => {
        const block = document.createElement('fieldset');
        block.className = 'question-block';
        block.dataset.trait = question.trait;
        block.innerHTML = `
            <legend class="sr-only">Pregunta ${index + 1}: ${question.text}</legend>
            <p class="question-number">Pregunta ${index + 1}</p>
            <p class="question-text" aria-hidden="true">${question.text}</p>
            <div class="scale-options" aria-label="Escala de 1 a 5">
                ${[1, 2, 3, 4, 5].map(value => `<label class="scale-option"><input type="radio" name="${question.id}" value="${value}"><span>${value}</span></label>`).join('')}
            </div>`;
        wrapper.appendChild(block);
    });

    function answeredQuestions() {
        return Object.fromEntries(new FormData(form).entries());
    }

    function updateProgress() {
        const count = Object.keys(answeredQuestions()).length;
        document.getElementById('progress-count').textContent = `${count} / ${questions.length}`;
        const progress = document.querySelector('.progress-track');
        progress.setAttribute('aria-valuenow', count);
        document.getElementById('progress-bar').style.transform = `scaleX(${count / questions.length})`;
    }

    function renderSection() {
        const section = sections[currentSection];
        document.getElementById('section-kicker').textContent = `Dimensión ${currentSection + 1} de ${sections.length}`;
        document.getElementById('section-title').textContent = section.title;
        document.querySelectorAll('.question-block').forEach(block => block.classList.toggle('hidden', block.dataset.trait !== section.key));
        btnBack.disabled = currentSection === 0;
        btnNext.classList.toggle('hidden', currentSection === sections.length - 1);
        btnSubmit.classList.toggle('hidden', currentSection !== sections.length - 1);
        formError.classList.add('hidden');
        testSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    function sectionComplete() {
        const answers = answeredQuestions();
        return questions.filter(question => question.trait === sections[currentSection].key).every(question => answers[question.id]);
    }

    function requireCurrentSection() {
        const complete = sectionComplete();
        formError.classList.toggle('hidden', complete);
        if (!complete) {
            const unanswered = questions.find(question => question.trait === sections[currentSection].key && !answeredQuestions()[question.id]);
            form.elements[unanswered.id][0].focus();
        }
        return complete;
    }

    document.getElementById('btn-start').addEventListener('click', () => {
        introSection.classList.add('hidden');
        testSection.classList.remove('hidden');
        renderSection();
    });

    form.addEventListener('change', updateProgress);
    btnNext.addEventListener('click', () => {
        if (!requireCurrentSection()) return;
        currentSection += 1;
        renderSection();
    });
    btnBack.addEventListener('click', () => {
        currentSection -= 1;
        renderSection();
    });

    form.addEventListener('submit', event => {
        event.preventDefault();
        if (!requireCurrentSection()) return;
        const scores = calculateScores(answeredQuestions());
        const strongest = scores.reduce((best, score) => score.percentage > best.percentage ? score : best);
        document.getElementById('results-summary').textContent = `${strongest.title} aparece como tu dimensión más presente. Explora el detalle de las tres áreas a continuación.`;
        document.getElementById('results-content').innerHTML = scores.map(score => `
            <article class="result-card">
                <div><h3 class="result-title">${score.title}</h3><p class="result-description">${interpretation(score.percentage)}</p></div>
                <div class="score-track" aria-hidden="true"><span style="width: ${score.percentage}%"></span></div>
                <span class="result-score">${score.percentage}<small>%</small></span>
            </article>`).join('');
        testSection.classList.add('hidden');
        resultsSection.classList.remove('hidden');
        resultsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    document.getElementById('btn-restart').addEventListener('click', () => {
        form.reset();
        currentSection = 0;
        updateProgress();
        resultsSection.classList.add('hidden');
        introSection.classList.remove('hidden');
        introSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    window.addEventListener('beforeinstallprompt', event => {
        event.preventDefault();
        installPrompt = event;
        installButton.classList.remove('hidden');
    });

    installButton.addEventListener('click', async () => {
        if (!installPrompt) return;
        installPrompt.prompt();
        await installPrompt.userChoice;
        installPrompt = null;
        installButton.classList.add('hidden');
    });

    window.addEventListener('appinstalled', () => {
        installPrompt = null;
        installButton.classList.add('hidden');
    });

    if ('serviceWorker' in navigator) navigator.serviceWorker.register('service-worker.js');
});
