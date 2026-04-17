        const questions = [
            {
                question: "ما هو العمل الذي تقوم به 'إن وأخواتها' عند دخولها على الجملة الاسمية؟",
                options: [
                    "ترفع المبتدأ وتنصب الخبر",
                    "تنصب المبتدأ وترفع الخبر",
                    "ترفع المبتدأ والخبر",
                    "تجزم المبتدأ والخبر"
                ],
                correct: 1
            },
            {
                question: "أي من الحروف التالية يفيد 'التشبيه'؟",
                options: ["ليت", "لعل", "كأنّ", "لكنّ"],
                correct: 2
            },
            {
                question: "في جملة 'ليت الربيعَ مستمرٌ'، ما إعراب كلمة 'الربيعَ'؟",
                options: [
                    "خبر ليت مرفوع",
                    "مبتدأ مرفوع",
                    "اسم ليت منصوب",
                    "مفعول به"
                ],
                correct: 2
            },
            {
                question: "اختر الضبط الصحيح للجملة التالية: 'إنَّ المواطن... مخلص...'",
                options: [
                    "المواطنُ مخلصاً",
                    "المواطنَ مخلصٌ",
                    "المواطنِ مخلصٍ",
                    "المواطنَ مخلصاً"
                ],
                correct: 1
            },
            {
                question: "ما المعنى الذي يفيده الحرف الناسخ 'لعل'؟",
                options: ["التمني", "الاستدراك", "التأكيد", "الترجي"],
                correct: 3
            },
            {
                question: "أكمل الجملة بحرف ناسخ يفيد الاستدراك: 'الصدقُ فضيلةٌ ... الكذبَ فجورٌ'.",
                options: ["ليت", "لكنّ", "لعل", "كأنّ"],
                correct: 1
            }
        ];

        let currentQuestionIndex = 0;
        let score = 0;
        let canAnswer = true;

        const questionText = document.getElementById('question-text');
        const optionsContainer = document.getElementById('options-container');
        const scoreDisplay = document.getElementById('score-display');
        const currentQuestionNum = document.getElementById('current-question-num');
        const totalQuestionsNum = document.getElementById('total-questions-num');
        const gameScreen = document.getElementById('game-screen');
        const resultScreen = document.getElementById('result-screen');
        const finalPoints = document.getElementById('final-points');
        const feedbackText = document.getElementById('feedback-text');

        function initQuiz() {
            totalQuestionsNum.textContent = questions.length;
            showQuestion();
        }

        function showQuestion() {
            canAnswer = true;
            const currentQuestion = questions[currentQuestionIndex];
            
            // تحديث رقم السؤال
            currentQuestionNum.textContent = currentQuestionIndex + 1;
            
            // تحديث نص السؤال
            questionText.textContent = currentQuestion.question;
            
            // مسح الخيارات السابقة
            optionsContainer.innerHTML = '';
            
            // إضافة الخيارات الجديدة
            currentQuestion.options.forEach((option, index) => {
                const button = document.createElement('button');
                button.className = 'option-btn';
                button.textContent = option;
                button.onclick = () => checkAnswer(index, button);
                optionsContainer.appendChild(button);
            });
        }

        function checkAnswer(selectedIndex, clickedButton) {
            if (!canAnswer) return;
            canAnswer = false;

            const correctIndex = questions[currentQuestionIndex].correct;
            const buttons = optionsContainer.getElementsByClassName('option-btn');

            if (selectedIndex === correctIndex) {
                // إجابة صحيحة
                clickedButton.classList.add('correct');
                score += 10; // إضافة 10 نقاط لكل إجابة صحيحة
                scoreDisplay.textContent = `النقاط: ${score}`;
            } else {
                // إجابة خاطئة
                clickedButton.classList.add('wrong');
                buttons[correctIndex].classList.add('correct'); // إظهار الإجابة الصحيحة
            }

            // الانتقال للسؤال التالي بعد ثانية ونصف
            setTimeout(() => {
                currentQuestionIndex++;
                if (currentQuestionIndex < questions.length) {
                    showQuestion();
                } else {
                    showResults();
                }
            }, 1500);
        }

        function showResults() {
            gameScreen.style.display = 'none';
            resultScreen.style.display = 'block';
            finalPoints.textContent = `${score} نقطة`;
            
            let feedback = "";
            const percentage = (score / (questions.length * 10)) * 100;

            if (percentage === 100) feedback = "ممتاز! أنت عبقري في القواعد!";
            else if (percentage >= 70) feedback = "أحسنت! أداؤك رائع جداً.";
            else if (percentage >= 50) feedback = "جيد، ولكن تحتاج لمراجعة الصور التعليمية مرة أخرى.";
            else feedback = "لا بأس، حاول مرة أخرى لتتقن الحروف الناسخة.";

            feedbackText.textContent = feedback;
        }

        function resetGame() {
            currentQuestionIndex = 0;
            score = 0;
            scoreDisplay.textContent = `النقاط: 0`;
            gameScreen.style.display = 'block';
            resultScreen.style.display = 'none';
            showQuestion();
        }

        // بدء المسابقة عند تحميل الصفحة
        window.onload = initQuiz;