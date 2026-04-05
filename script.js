let questions = [

{
question: "Which irrigation method saves water?",
options: ["Drip irrigation", "Flood irrigation", "Rain flooding"],
answer: 0
},
{
question: "Organic farming avoids using?",
options: ["Natural manure", "Chemical fertilizers", "Compost"],
answer: 1
},
{
question: "Crop rotation helps improve?",
options: ["Soil fertility", "Plastic waste", "Air pollution"],
answer: 0
},
{
question: "Which farming method conserves soil moisture?",
options: ["Mulching", "Burning", "Overgrazing"],
answer: 0
},
{
question: "Which irrigation method is most efficient?",
options: ["Sprinkler irrigation", "Drip irrigation", "Flood irrigation"],
answer: 1
},
{
question: "What does composting produce?",
options: ["Plastic waste", "Organic fertilizer", "Chemical toxins"],
answer: 1
},
{
question: "Which practice reduces soil erosion?",
options: ["Deforestation", "Contour plowing", "Over-irrigation"],
answer: 1
},
{
question: "Green manure is used to improve?",
options: ["Water pollution", "Soil fertility", "Air quality"],
answer: 1
},
{
question: "Which farming avoids synthetic chemicals?",
options: ["Organic farming", "Industrial farming", "Factory farming"],
answer: 0
},
{
question: "Agroforestry involves?",
options: ["Growing only crops", "Mixing trees with crops", "Only livestock"],
answer: 1
},
{
question: "Rainwater harvesting helps in?",
options: ["Water wastage", "Water conservation", "Soil pollution"],
answer: 1
},
{
question: "Which practice increases biodiversity?",
options: ["Monocropping", "Crop rotation", "Deforestation"],
answer: 1
},
{
question: "Which gas is reduced by sustainable farming?",
options: ["Oxygen", "Carbon dioxide", "Nitrogen"],
answer: 1
},
{
question: "Which method uses natural pest control?",
options: ["Chemical spraying", "Biological control", "Burning fields"],
answer: 1
},
{
question: "Which practice saves water in farming?",
options: ["Drip irrigation", "Flood irrigation", "Overwatering"],
answer: 0
},
{
question: "What is vermicomposting?",
options: ["Using chemicals", "Using earthworms", "Burning waste"],
answer: 1
},
{
question: "Which improves soil structure?",
options: ["Organic matter", "Plastic waste", "Chemicals"],
answer: 0
},
{
question: "Which crop practice prevents pests naturally?",
options: ["Monoculture", "Crop rotation", "Deforestation"],
answer: 1
},
{
question: "Which farming practice reduces pollution?",
options: ["Organic farming", "Chemical farming", "Overuse of fertilizers"],
answer: 0
},
{
question: "Which farming method protects the environment?",
options: ["Sustainable farming", "Intensive farming", "Slash and burn"],
answer: 0
}
];
let currentQuestion = 0;
let score = 0;
let timer;
let timeLeft = 60;

function startTimer()
{
clearInterval(timer);
timeLeft = 60;

document.getElementById("timer").innerHTML =
timeLeft ;
timer = setInterval(function()
{

timeLeft--;

document.getElementById("timer").innerHTML =
timeLeft ;
if(timeLeft <= 10)
{
document.querySelector(".timer-circle").style.background =
"#dc2626";
}

if(timeLeft <= 0)
{

clearInterval(timer);

nextQuestion();

}

}, 1000);

}
function loadQuestion()

{
questions[currentQuestion].options.sort(() => Math.random() - 0.5);

document.getElementById("question").innerHTML =
questions[currentQuestion].question;

document.getElementById("opt1").innerHTML =
questions[currentQuestion].options[0];

document.getElementById("opt2").innerHTML =
questions[currentQuestion].options[1];

document.getElementById("opt3").innerHTML =
questions[currentQuestion].options[2];
startTimer();
}

function checkAnswer(option)
{
clearInterval(timer);

if(option == questions[currentQuestion].answer)
{

score += 10;

}

currentQuestion++;

if(currentQuestion < questions.length)
{
shuffleQuestions();
loadQuestion();
startTimer();

}

else
{

document.body.innerHTML =
"<h2>Quiz Completed 🎉</h2>" +
"<h3>Your Score: " + score + "</h3>" +
"<a href='dashboard.html'>Go to Dashboard</a>";


localStorage.setItem("score", score);

window.location.href = "dashboard.html";
if (!score || score === 0) {
    document.querySelector(".progress-bar").style.display = "none";
    document.querySelector(".chart").style.display = "none";
}

}}
shuffleQuestions();
loadQuestion();
startTimer();
function nextQuestion()
{

if(currentQuestion < questions.length - 1)
{
currentQuestion++;
shuffleQuestions();
loadQuestion();

}
}
function previousQuestion()
{
if(currentQuestion > 0)
{
currentQuestion--;
loadQuestion();
startTimer();
}
}
function shuffleQuestions()
{

for(let i = questions.length - 1; i > 0; i--)
{

let j = Math.floor(Math.random() * (i + 1));

[questions[i], questions[j]] =
[questions[j], questions[i]];

}

}