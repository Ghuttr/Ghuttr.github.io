/* Контейнер для снега */
const snowContainer = document.getElementById('snowContainer');

// Создание снежинки
function createSnowflake() {
    const snowflake = document.createElement('div');
    snowflake.className = 'snowflake';
    snowflake.textContent = '❄';

    // Случайная горизонтальная позиция внутри контейнера
    const x = Math.random() * window.innerWidth;
    snowflake.style.left = `${x}px`;

    // Случайная длительность падения (5–15 секунд)
    const duration = Math.random() * 10 + 5;
    snowflake.style.animationDuration = `${duration}s`;

    // Случайное горизонтальное смещение (-50 до +50px)
    const tx = Math.random() * 100 - 50;
    snowflake.style.setProperty('--tx', `${tx}px`);

    // Добавляем в контейнер снега
    snowContainer.appendChild(snowflake);

    // Удаление снежинки после завершения анимации
    setTimeout(() => {
        snowflake.remove();
    }, duration * 1000);
}

// Запуск снегопада каждые 300 мс
setInterval(createSnowflake, 300);

// Логика викторины
const quiz = document.getElementById('quiz');
const startQuizBtn = document.getElementById('startQuiz');
const checkAnswersBtn = document.getElementById('checkAnswers');
const result = document.getElementById('result');
const restartBtn = document.getElementById('restartBtn');

let userAnswers = {};

// Показ викторины
startQuizBtn.addEventListener('click', () => {
    quiz.style.display = 'block';
    startQuizBtn.style.display = 'none';

    quiz.style.opacity = 0;
    quiz.style.transform = 'translateY(20px)';
    setTimeout(() => {
        quiz.style.transition = 'all 0.5s ease';
        quiz.style.opacity = 1;
        quiz.style.transform = 'translateY(0)';
    }, 10);
});

// Обработка выбора ответа
document.querySelectorAll('.option').forEach(btn => {
    btn.addEventListener('click', (e) => {
        const q = e.target.dataset.q;
        userAnswers[q] = e.target.dataset.ans;

        // Снимаем выделение со всех вариантов этого вопроса
        e.target.parentNode.querySelectorAll('.option').forEach(opt => {
            opt.classList.remove('selected');
        });
        // Выделяем выбранный вариант
        e.target.classList.add('selected');
    });
});

// Проверка ответов
checkAnswersBtn.addEventListener('click', () => {
    const correctAnswers = { '1': 'b', '2': 'a', '3': 'a', '4': 'b', '5': 'b' };
    let score = 0;

    // Снимаем все предыдущие стили (кроме selected)
    document.querySelectorAll('.option').forEach(opt => {
        opt.classList.remove('correct', 'incorrect');
    });

    // Проверяем каждый ответ
    for (let q in correctAnswers) {
        const selectedBtn = document.querySelector(`.option[data-q="${q}"][data-ans="${userAnswers[q]}"]`);
        
        if (userAnswers[q] === correctAnswers[q]) {
            score++;
            if (selectedBtn) {
                selectedBtn.classList.add('correct');
            }
        } else if (selectedBtn) {
            selectedBtn.classList.add('incorrect');
        }
    }

    if (score === 5) {
        result.innerHTML = `
            <p>Поздравляю! Вы ответили правильно на все вопросы! 🎉</p>
            <p>Желаю хорошего Нового года, полного чудес, радости и исполнения самых заветных желаний!</p>
        `;
        launchFireworks();
        restartBtn.style.display = 'none';
    } else {
        result.textContent = `Вы ответили правильно на ${score} из 5 вопросов.`;
        restartBtn.style.display = 'inline-block';
    }
    result.style.display = 'block';
});

// Эффект фейерверка при победе
function launchFireworks() {
    const colors = ['#e74c3c', '#f39c12', '#2ecc71', '#3498db', '#9b59b6', '#e91e63', '#673ab7'];

    // Создаём 50 фейерверков
    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            const firework = document.createElement('div');
            firework.className = 'firework';

            // Случайная позиция по экрану
            firework.style.left = `${Math.random() * 100}vw`;
            firework.style.top = `${Math.random() * 100}vh`;

            // Случайный цвет
            firework.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];

            document.body.appendChild(firework);

            // Удаление через 2 секунды (после завершения анимации)
            setTimeout(() => {
                firework.remove();
            }, 2000);
        }, i * 50); // Фейерверки появляются с интервалом 50 мс
    }
}

// Кнопка «Начать заново»
restartBtn.addEventListener('click', () => {
    userAnswers = {};

    // Сбрасываем стили кнопок
    document.querySelectorAll('.option').forEach(opt => {
        opt.classList.remove('selected', 'correct', 'incorrect');
        opt.style.border = '';
        opt.style.boxShadow = '';
    });

    result.style.display = 'none';
    restartBtn.style.display = 'none';

    startQuizBtn.style.display = 'inline-block';
    quiz.style.opacity = 0;
    quiz.style.transform = 'translateY(20px)';
    setTimeout(() => {
        quiz.style.display = 'none';
    }, 500);
});