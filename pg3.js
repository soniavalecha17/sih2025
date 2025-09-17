document.addEventListener("DOMContentLoaded", () => {
    const splashScreen = document.createElement('div');
    splashScreen.id = 'splash-screen';
    splashScreen.innerHTML = '<h1>Disaster Awareness</h1><p>Science Explained Simply</p>';   
    document.body.prepend(splashScreen);

    setTimeout(() => {
        splashScreen.style.opacity = '0';
        setTimeout(() => splashScreen.remove(), 1000); // Remove splash screen after fade-out
    }, 3000); // Display for 3 seconds

    const disasterButtons = document.querySelectorAll("nav button");
    const disasterSections = document.querySelectorAll(".disaster-section");
    const quizSection = document.getElementById("quiz");
    const quizForm = document.getElementById("quiz-form");
    const resultDiv = document.getElementById("quiz-result");

    disasterSections.forEach(section => {
        section.style.display = 'none';
    });

    disasterButtons.forEach(button => {
        button.addEventListener("click", () => {
            disasterSections.forEach(section => section.style.display = 'none');
            quizSection.style.display = 'none';

            const target = button.getAttribute("data-tab");
            const targetSection = document.getElementById(target);

            if (targetSection) {
                targetSection.style.display = 'block';
            }
        });
    });

    quizForm.addEventListener("submit", (e) => {
        e.preventDefault();

        // Reset previous feedback colors
        document.querySelectorAll('.quiz-question label').forEach(label => {
            label.classList.remove('correct-answer', 'incorrect-answer');
        });

        const allQuestionsAnswered = quizForm.querySelector('input[name="q1"]:checked') &&
                                     quizForm.querySelector('input[name="q2"]:checked') &&
                                     quizForm.querySelector('input[name="q3"]:checked');

        if (!allQuestionsAnswered) {
            resultDiv.textContent = "Please answer all questions before submitting.";
            resultDiv.style.color = "red";
            return;
        }

        let score = 0;
        const answers = {
            q1: "b",
            q2: "a",
            q3: "b"
        };

        Object.keys(answers).forEach(q => {
            const selected = quizForm.querySelector(`input[name="${q}"]:checked`);
            const parentLabel = selected.closest('label');
            if (selected && selected.value === answers[q]) {
                score++;
                parentLabel.classList.add('correct-answer');
            } else if (selected) {
                parentLabel.classList.add('incorrect-answer');
                // Also highlight the correct answer
                const correctAnswerLabel = quizForm.querySelector(`input[name="${q}"][value="${answers[q]}"]`).closest('label');
                if(correctAnswerLabel) {
                    correctAnswerLabel.classList.add('correct-answer');
                }
            }
        });
        
        resultDiv.textContent = `You scored ${score}/3! You will be redirected to the Earthquake page in 3 seconds.`;
        resultDiv.style.color = score === 3 ? "green" : "red";
        
        setTimeout(() => {
            const earthquakeButton = document.querySelector('nav button[data-tab="earthquake"]');
            if (earthquakeButton) {
                earthquakeButton.click();
            }
        }, 3000);
    });
});