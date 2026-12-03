
/*
  Project: Prompt Quizzer - A Quiz Game
  Student: Aditi Jindal
  University: K. R. Mangalam University
  Course: B.Tech CSE (AI & ML)
  Semester: 1
  Year: 1
  Roll Number: 2601730004
  Section: A
  Faculty: Hemanth Billa
  Assignment: Web Development I - Lab Assignment 4
*/

// Quiz questions array
const quizQuestions = [
    {
        question: "What is the capital of India?",
        answer: "new delhi"
    },
    {
        question: "Which language is used for web development?",
        answer: "javascript"
    },
    {
        question: "What does HTML stand for?",
        answer: "hypertext markup language"
    },
    {
        question: "Which company originally developed JavaScript?",
        answer: "netscape"
    },
    {
        question: "Which keyword is used to declare a constant in JavaScript?",
        answer: "const"
    },
    {
        question: "Which symbol is used for a single-line comment in JavaScript?",
        answer: "//"
    },
    {
        question: "Which method converts a string into lowercase?",
        answer: "tolowercase"
    }
];

// Function to run the quiz
function runQuiz() {

    let score = 0;

    alert("Welcome to Aditi Jindal's Prompt Quizzer!");

    // Loop through all questions
    for (let i = 0; i < quizQuestions.length; i++) {

        // Get user input
        const userAnswer = prompt(
            `Question ${i + 1} of ${quizQuestions.length}\n\n${quizQuestions[i].question}`
        );

        // Handle quiz cancellation
        if (userAnswer === null) {
            alert("Quiz cancelled. Thank you for participating!");
            return;
        }

        // Normalize user input
        const normalizedAnswer = userAnswer.toLowerCase().trim();

        // Check the answer
        if (normalizedAnswer === quizQuestions[i].answer.toLowerCase().trim()) {

            score++;

            alert("Correct! Great job!");

        } else {

            alert(
                `Incorrect!\nCorrect answer: ${quizQuestions[i].answer}`
            );
        }
    }

    // Calculate final percentage
    const percentage = Math.round(
        (score / quizQuestions.length) * 100
    );

    // Display final score
    alert(
        `Quiz Completed!\n\n` +
        `Student: Aditi Jindal\n` +
        `Your Score: ${score}/${quizQuestions.length}\n` +
        `Percentage: ${percentage}%`
    );
}

// Start the quiz
runQuiz();
