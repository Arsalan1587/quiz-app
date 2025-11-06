 
// var firebaseConfig = {

//     apiKey: "AIzaSyCml1i4vVz1Lk_Cp5KBZZ3x7_zG3JLSuos",

//     authDomain: "quizapp-b71f8.firebaseapp.com",

//     projectId: "quizapp-b71f8",

//     storageBucket: "quizapp-b71f8.firebasestorage.app",

//     messagingSenderId: "861061009822",

//     appId: "1:861061009822:web:bc4c295f3300d33b06068f"

//   };


//   // Initialize Firebase

// var app = initializeApp(firebaseConfig);

 var questions = [
      {question: "What does HTML stand for?", options: ["Hyper Text Markup Language", "High Text Machine Language", "Hyper Transfer Makeup Language", "None of these"], correct: 0},
      {question: "Which language is used for web apps?", options: ["Python", "PHP", "JavaScript", "All"], correct: 3},
      {question: "CSS stands for?", options: ["Creative Style System", "Cascading Style Sheets", "Colorful Style Syntax", "Computer Style System"], correct: 1},
      {question: "Which tag is used for line break?", options: ["<br>", "<hr>", "<p>", "<lb>"], correct: 0},
      {question: "Which HTML attribute is used to define inline styles?", options: ["class", "style", "font", "styles"], correct: 1},
      {question: "Which symbol is used for comments in JavaScript?", options: ["//", "/*", "#", "<!-- -->"], correct: 0},
      {question: "Which of these is not a JavaScript data type?", options: ["String", "Number", "Boolean", "Character"], correct: 3},
      {question: "How can you make a numbered list in HTML?", options: ["<ul>", "<ol>", "<list>", "<dl>"], correct: 1},
      {question: "Which CSS property changes text color?", options: ["font-color", "color", "text-color", "background-color"], correct: 1},
      {question: "Which of these is used for arrays in JS?", options: ["{}", "[]", "()", "<>"], correct: 1},
      {question: "How do you write 'Hello World' in an alert box?", options: ["alert('Hello World')", "msg('Hello World')", "prompt('Hello World')", "display('Hello World')"], correct: 0},
      {question: "Which keyword declares a variable in JS?", options: ["var", "let", "const", "All of these"], correct: 3},
      {question: "Which tag displays the largest heading?", options: ["<h1>", "<h2>", "<heading>", "<head>"], correct: 0},
      {question: "Which company developed JavaScript?", options: ["Google", "Netscape", "Microsoft", "Apple"], correct: 1},
      {question: "Which event runs when a user clicks on HTML element?", options: ["onmouseclick", "onchange", "onclick", "onmouseover"], correct: 2}
    ];

    var index = 0;
    var score = 0;
    var totalQuestions = questions.length;
    var selectedOption = null;

    var questionEl = document.getElementById("question");
    var optionsEl = document.getElementById("options");
    var nextBtn = document.getElementById("nextBtn");
    var timerEl = document.getElementById("timer");

    var totalTime = 5 * 60;
    var timer = setInterval(function() {
      var minutes = Math.floor(totalTime / 60);
      var seconds = totalTime % 60;
      seconds = seconds < 10 ? "0" + seconds : seconds;
      timerEl.innerText = "Time Left: " + minutes + ":" + seconds;
      totalTime--;

      if (totalTime < 0) {
        clearInterval(timer);
        showResult();
      }
    }, 1000);

    function showQuestion() {
      var q = questions[index];
      questionEl.innerText = "Q" + (index + 1) + ". " + q.question;
      optionsEl.innerHTML = "";

      for (var i = 0; i < q.options.length; i++) {
        var optionDiv = document.createElement("div");
        optionDiv.classList.add("option");
        optionDiv.innerHTML = `
          <label>
            <input type="radio" name="option" value="${i}">
            ${q.options[i]}
          </label>
        `;
        optionsEl.appendChild(optionDiv);
      }
    }

    function nextQuestion() {
      var selected = document.querySelector('input[name="option"]:checked');
      if (!selected) {
        alert("Please select an answer!");
        return;
      }
      if (parseInt(selected.value) === questions[index].correct) {
        score++;
      }
      index++;
      if (index < totalQuestions) {
        showQuestion();
      } else {
        clearInterval(timer);
        showResult();
      }

  //       var selectedAnswerIndex = parseInt(selected.value);
  // var selectedAnswerText = questions[index].options[selectedAnswerIndex];
  // var correctAnswerText = questions[index].options[questions[index].correct];

  // var answerData = {
  //   question: questions[index].question,
  //   selectedAnswer: selectedAnswerText,
  //   correctAnswer: correctAnswerText,
  //   isCorrect: selectedAnswerIndex === questions[index].correct
  // };
  // database.ref("QuizResponses").push(answerData);

  // if (selectedAnswerIndex === questions[index].correct) {
  //   score++;
  // }

  // index++;

  // if (index < totalQuestions) {
  //   showQuestion();
  // } else {
  //   clearInterval(timer);
  //   showResult();
  // }

    }

    function showResult() {
      questionEl.innerText = "Quiz Completed!";
      optionsEl.innerHTML = `
        <h3>Your Score: ${score} / ${totalQuestions}</h3>
        <p>${score >= 10 ? "🎉 Great job!" : "😅 Keep practicing!"}</p>
      `;
      nextBtn.style.display = "none";
      timerEl.style.display = "none";
    }

    showQuestion();