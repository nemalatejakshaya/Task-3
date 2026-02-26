/* ========== IMAGE CAROUSEL ========== */
const images = [
    "https://picsum.photos/id/1015/900/400",
    "https://picsum.photos/id/1016/900/400",
    "https://picsum.photos/id/1018/900/400"
];

let currentIndex = 0;

function showImage() {
    document.getElementById("carouselImage").src = images[currentIndex];
}

function nextImage() {
    currentIndex = (currentIndex + 1) % images.length;
    showImage();
}

function prevImage() {
    currentIndex = (currentIndex - 1 + images.length) % images.length;
    showImage();
}

setInterval(nextImage, 3000);


/* ========== QUIZ WITH IMAGES ========== */
const quizData = [
    {
        question: "Which language is used for styling web pages?",
        image: "https://cdn-icons-png.flaticon.com/512/732/732190.png",
        answers: ["HTML", "JQuery", "CSS", "XML"],
        correct: 2
    },
    {
        question: "Which is not a JavaScript Framework?",
        image: "https://cdn-icons-png.flaticon.com/512/5968/5968292.png",
        answers: ["Python Script", "React", "Angular", "Vue"],
        correct: 0
    },
    {
        question: "Which function is used to fetch data from API?",
        image: "https://cdn-icons-png.flaticon.com/512/5968/5968350.png",
        answers: ["fetch()", "display()", "getData()", "apiCall()"],
        correct: 0
    }
];

let quizIndex = 0;
let score = 0;
let answered = false;

function loadQuestion() {
    answered = false;

    const q = quizData[quizIndex];
    document.getElementById("question").innerText = q.question;
    document.getElementById("quizImage").src = q.image;

    const answersDiv = document.getElementById("answers");
    answersDiv.innerHTML = "";

    q.answers.forEach((answer, index) => {
        const btn = document.createElement("button");
        btn.innerText = answer;
        btn.onclick = () => checkAnswer(index, btn);
        answersDiv.appendChild(btn);
    });

    updateProgress();
}

function checkAnswer(index, btn) {
    if (answered) return;
    answered = true;

    const correctIndex = quizData[quizIndex].correct;
    const buttons = document.querySelectorAll("#answers button");

    buttons.forEach((button, i) => {
        if (i === correctIndex) {
            button.classList.add("correct");
        } else {
            button.classList.add("wrong");
        }
        button.disabled = true;
    });

    if (index === correctIndex) {
        score++;
    }
}

function nextQuestion() {
    if (!answered) return alert("Please select an answer!");

    quizIndex++;
    if (quizIndex < quizData.length) {
        loadQuestion();
    } else {
        document.querySelector(".quiz-box").innerHTML =
            "<h3>Your Final Score: " + score + "/" + quizData.length + "</h3>";
    }
}

function updateProgress() {
    const progress = ((quizIndex) / quizData.length) * 100;
    document.getElementById("progressBar").style.width = progress + "%";
}

loadQuestion();


/* ========== FETCH API ========== */
function getJoke() {
    fetch("https://official-joke-api.appspot.com/random_joke")
        .then(res => res.json())
        .then(data => {
            document.getElementById("joke").innerHTML =
                data.setup + "<br><strong>" + data.punchline + "</strong>";
        })
        .catch(() => {
            document.getElementById("joke").innerText =
                "Failed to fetch joke.";
        });
}