function createQuestionHTML(q){
    const container = document.createElement('div');
    container.className = 'question';
    container.id = 'q-' + q.id;

    const title = document.createElement('div');
    title.className = 'q-title';
    title.textContent = q.id + '. ' + q.question;
    container.appendChild(title);

    if(q.type === 'mcq'){
        const ul = document.createElement('ul');
        ul.className = 'options';
        q.options.forEach(opt => {
            const li = document.createElement('li');
            li.innerHTML = `
                <label>
                    <input type="radio" name="q${q.id}" value="${opt}">
                    ${opt}
                </label>
            `;
            ul.appendChild(li);
        });
        container.appendChild(ul);
    } else if(q.type === 'text'){
        const input = document.createElement('input');
        input.type = 'text';
        input.name = 'q' + q.id;
        input.placeholder = 'Escribe la palabra correcta';
        input.style.padding = '6px';
        input.style.width = '60%';
        container.appendChild(input);
    }

    // explicación (oculta)
    const exp = document.createElement('div');
    exp.className = 'explanation';
    exp.style.display = 'none';
    exp.innerHTML = `
        <strong>Frase:</strong> ${q.full}<br>
        <strong>Traducción:</strong> ${q.translation}<br>
        <strong>Explicación:</strong> ${q.explanation}
    `;
    container.appendChild(exp);

    return container;
}


function renderQuestions(){
    const root = document.getElementById('questions');
    root.innerHTML = '';
    questions.forEach(q => root.appendChild(createQuestionHTML(q)));
}


function normalizeAnswer(a){
    return String(a || '').trim().toLowerCase();
}


function grade(){
    let correct = 0;

    questions.forEach(q => {
        const container = document.getElementById('q-' + q.id);

        // limpiar estilos previos
        container.querySelectorAll('label').forEach(lab => {
            lab.style.color = '';
            lab.style.fontWeight = '';
        });

        let userAns = null;

        if(q.type === 'mcq'){
            const selected = container.querySelector(`input[name=q${q.id}]:checked`);
            userAns = selected ? selected.value : '';

            // si seleccionó algo, marcarlo
            if(selected){
                const lbl = selected.parentElement;

                if(normalizeAnswer(userAns) === normalizeAnswer(q.answer)){
                    lbl.style.color = 'green';
                    lbl.style.fontWeight = 'bold';
                    correct++;
                } else {
                    lbl.style.color = 'red';
                    lbl.style.fontWeight = 'bold';
                }
            }

            // siempre marcar la correcta en verde
            container.querySelectorAll(`input[name=q${q.id}]`).forEach(opt => {
                if(normalizeAnswer(opt.value) === normalizeAnswer(q.answer)){
                    const lbl = opt.parentElement;
                    lbl.style.color = 'green';
                    lbl.style.fontWeight = 'bold';
                }
            });

        } else {
            const input = container.querySelector('input[type=text]');
            userAns = input ? input.value : '';

            if(normalizeAnswer(userAns) === normalizeAnswer(q.answer)){
                input.style.border = '2px solid green';
                correct++;
            } else {
                input.style.border = '2px solid red';
            }
        }
    });

    document.getElementById('score').textContent =
        `Has acertado ${correct} de ${questions.length}`;
}


function toggleExplanations(){
    document.querySelectorAll('.explanation').forEach(exp => {
        exp.style.display = exp.style.display === 'none' ? 'block' : 'none';
    });
}


function resetExam(){
    renderQuestions();
    document.getElementById('score').textContent = '';
}


// eventos de botones
document.getElementById('gradeBtn').addEventListener('click', grade);
document.getElementById('explainBtn').addEventListener('click', toggleExplanations);
document.getElementById('resetBtn').addEventListener('click', resetExam);

renderQuestions();
