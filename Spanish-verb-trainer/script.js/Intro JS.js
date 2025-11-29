
const questions = [
    { spanish: "hablar", english: "to speak" },
    { spanish: "comer", english: "to eat" },
    { spanish: "vivir", english: "to live" }
  ];
  
  let current = 0;
  let score = 0;
  

  const questionEl = document.getElementById("question");
  const answerEl = document.getElementById("answer");
  const feedbackEl = document.getElementById("feedback");
  const scoreEl = document.getElementById("score");
  const submitBtn = document.getElementById("submit");
  

  function loadQuestion() {
    questionEl.textContent = `What is "${questions[current].spanish}" in English?`;
    answerEl.value = "";
    feedbackEl.textContent = "";
  }
  

  submitBtn.addEventListener("click", () => {
    const userAnswer = answerEl.value.trim().toLowerCase();
    const correctAnswer = questions[current].english.toLowerCase();
  
    if (userAnswer === correctAnswer) {
      feedbackEl.textContent = "✅ Correct!";
      score++;
    } else {
      feedbackEl.textContent = `❌ Wrong! Correct answer: "${questions[current].english}"`;
    }
  
    scoreEl.textContent = `Score: ${score} / ${current + 1}`;
  
    
    current = (current + 1) % questions.length;
    setTimeout(loadQuestion, 1500); // Wait 1.5 sec before next question
  });
  
  
  loadQuestion();

 
  
  