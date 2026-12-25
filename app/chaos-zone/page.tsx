"use client";

import Link from "next/link";
import { useState } from "react";
import ThemeToggle from "../ThemeToggle";

const members = [
    "S.Coups",
    "Jeonghan",
    "Joshua",
    "Jun",  
    "Hoshi",
    "Wonwoo",
    "Woozi",
    "DK",
    "Mingyu",
    "The8",
    "Seungkwan",
    "Vernon",
    "Dino",
];

const chaosMessages = [
  "You have officially entered the danger zone. 💀",
  "May your sanity rest in peace. 🥲",
  "Nobody knows what's about to happen. Not even them.",
  "Congratulations! You just unlocked a new problem. 😭",
  "This was fate. Don't blame the generator.",
  "Prepare yourself. It's going to be a long day.",
  "You wanted peace? Wrong website. 💀",
  "The chaos department has selected you.",
  "Stay calm. Actually, never mind.",
  "CARAT survival skills: ACTIVATED. 🫡",
  "Good luck. You're going to need it. 😭",
  "Brace yourself. The chaos is coming.",
  "Remember, it's all in good fun. Or is it? 😈",
  "Chaos is a ladder. And you're climbing it.",     
  "The chaos generator has spoken. Obey.",
  "You can't escape the chaos. It's everywhere.",
  "The chaos department has a special message for you: survive.",   
];

const caratChallenges = [
  "Watch one random Going Seventeen episode and try not to laugh. Impossible? Probably.",
  "Name all 13 members without looking them up. No cheating! 👀",
  "Pick a SEVENTEEN song and perform your best dance move.",
  "Choose a member and describe them using only three emojis.",
  "Watch a GoSe episode and guess the winner before the reveal.",
  "Find three SEVENTEEN songs that match your current mood.",
  "Try to identify a member using only their laugh.",
  "Choose your dream GoSe team of four members. Explain your choices!",
  "Name five SEVENTEEN songs in 30 seconds.",
  "Recreate your favourite SEVENTEEN meme.",
  "Pick a GoSe episode and give it a dramatic movie title.",
  "Describe SEVENTEEN using five words. Make them count.",
  "Choose a member to be your teammate in a zombie apocalypse.",
  "Find a SEVENTEEN performance you haven't watched before.",
  "Try to guess a song from its music video thumbnail.",
  "Choose one member and invent a ridiculous GoSe game for them.",
  "Make a ranking of your top five favourite GoSe moments.",
  "Pick a random SEVENTEEN song and explain why it deserves more appreciation.",
];

const quizQuestions = [
  {
    question: "How many members are there in SEVENTEEN?",
    options: ["11", "12", "13", "14"],
    answer: "13",
  },
  {
    question: "Which team does Hoshi lead?",
    options: ["Vocal Team", "Performance Team", "Hip-Hop Team", "Dance Unit"],
    answer: "Performance Team",
  },
  {
    question: "What is the name of SEVENTEEN's fandom?",
    options: ["CUBIC", "CARAT", "MOA", "ENGENE"],
    answer: "CARAT",
  },
  {
    question: "Which member is known as the group's leader?",
    options: ["DK", "S.Coups", "Mingyu", "Joshua"],
    answer: "S.Coups",
  },
  {
    question: "Which member is famously associated with tigers?",
    options: ["Jun", "Hoshi", "Vernon", "Dino"],
    answer: "Hoshi",
  },
];

const chaosScenarios = [
  "You're trapped in a GoSe escape room with Jeonghan. Do you trust him? Absolutely not. 😭",
  "Mingyu is cooking dinner, but DK is in charge of following the recipe. Pray for everyone.",
  "You have to survive 24 hours with Hoshi without hearing the word tiger. Impossible.",
  "Wonwoo challenges you to a game. You discover the rules are made up as you go.",
  "Seungkwan is your personal tour guide, but he keeps roasting you. 💀",
  "You're on a team with S.Coups, but everyone expects YOU to manage the other twelve.",
  "Joshua invites you to a peaceful picnic. Somehow, it becomes a competition.",
  "You must keep a straight face while DK and Seungkwan try to make you laugh.",
  "Jun is explaining the rules of a game. You understood nothing, but you're committed.",
  "Vernon asks you a question that makes you question reality.",
  "The8 invites you to meditate. The rest of the members arrive.",
  "Dino challenges you to a dance battle. Your confidence has left the building.",
  "You're playing Don't Lie, and Jeonghan says he is innocent. You know better.",
];

export default function ChaosPage() {
    const [selectedMember, setSelectedMember] = useState<string | null>(null);

    const [selectedMessage, setSelectedMessage] = useState("");

    const [selectedChallenge, setSelectedChallenge] = useState<string | null>(null);

    const [showMemberGenerator, setShowMemberGenerator] = useState(false);
    const [showChallengeGenerator, setShowChallengeGenerator] = useState(false);

    const [showQuiz, setShowQuiz] = useState(false);
    const [showScenario, setShowScenario] = useState(false);

    const [currentQuestion, setCurrentQuestion] = useState<number | null>(null);
    const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
    const [showAnswer, setShowAnswer] = useState(false);

    const [selectedScenario, setSelectedScenario] = useState<string | null>(null);
    
    const pickRandomMember = () => {
        const randomIndex = Math.floor(Math.random() * members.length);
        const randomMessageIndex = Math.floor(Math.random() * chaosMessages.length);
        
        setSelectedMember(members[randomIndex]);
        setSelectedMessage(chaosMessages[randomMessageIndex]);
    };

    const generateChallenge = () => {
    const randomIndex = Math.floor(Math.random() * caratChallenges.length);

    setSelectedChallenge(caratChallenges[randomIndex]);
    };
    
    const generateQuizQuestion = () => {
        let randomIndex = Math.floor(Math.random() * quizQuestions.length);

        if (quizQuestions.length > 1 && randomIndex === currentQuestion) {
            randomIndex = (randomIndex + 1) % quizQuestions.length;
        }

        setCurrentQuestion(randomIndex);
        setSelectedAnswer(null);
        setShowAnswer(false);
    };

    const checkAnswer = (option: string) => {
        if (showAnswer) return;

        setSelectedAnswer(option);
        setShowAnswer(true);
    };

    const generateScenario = () => {
        const randomIndex = Math.floor(Math.random() * chaosScenarios.length);
        setSelectedScenario(chaosScenarios[randomIndex]);
    };
    
    return (
    
    <main
        className="relative isolate min-h-screen overflow-hidden p-5 transition-colors duration-300 md:p-10"
        style={{
            background:
                "linear-gradient(to bottom right, var(--background), var(--card-background), var(--background))",
            color: "var(--foreground)",
        }}
    >
        <div className="mb-10 relative z-10">
            <div className="flex justify-end mb-6">
                <ThemeToggle />
            </div>

            <Link
              href="/"
              className="
              inline-block
              mb-8
              px-5
              py-2
              rounded-full
              theme-card
              border
              border-[#F7CAC9]/30
              text-[#F7CAC9]
              hover:scale-105
              hover:bg-[#F7CAC9]
              hover:text-black
              transition
              "
            >
              ← Return to Survival HQ
            </Link>

        </div>

        {/* Background Effects */}
    
        <div className="absolute inset-0 overflow-hidden z-0 pointer-events-none">

            <div className="
                absolute
                top-[-100px]
                left-[-100px]
                w-[350px]
                h-[350px]
                rounded-full
                bg-[#F7CAC9]/20
                blur-[120px]
            "/>

            <div className="
                absolute
                bottom-[-120px]
                right-[-80px]
                w-[400px]
                h-[400px]
                rounded-full
                bg-[#91A8D0]/20
                blur-[120px]
            "/>

            <div className="
                absolute
                top-[40%]
                left-[45%]
                w-[250px]
                h-[250px]
                rounded-full
                bg-purple-500/10
                blur-[100px]
            "/>

            <div className="absolute top-20 left-10 text-5xl opacity-10">
                💎
            </div>

            <div className="absolute top-[25%] right-[10%] text-6xl opacity-10">
                🍒
            </div>

            <div className="absolute bottom-[25%] left-[15%] text-6xl opacity-10">
                🐯
            </div>

            <div className="absolute bottom-20 right-[20%] text-5xl opacity-10">
                🍊
            </div>

            <div className="absolute top-[70%] left-[50%] text-5xl opacity-10">
                💎
            </div>

        </div>


        <h1 className="text-5xl text-center font-bold">
            💥 Chaos Zone
        </h1>

        <p className="text-center theme-muted mt-4">
            Survival probability: unknown 😭
        </p>

    <div className="relative z-10 mx-auto mt-12 grid w-full max-w-6xl grid-cols-1 items-start gap-6 md:grid-cols-2 lg:gap-8">
        
        {/* Random Member Generator */}
        
        <div
            className="rounded-3xl border border-[#F7CAC9]/40 p-6 md:p-8 shadow-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            style={{
                backgroundColor: "var(--card-background)",
                color: "var(--foreground)",
            }}
        >
            <h2 className="text-2xl md:text-3xl font-bold text-[#F7CAC9] text-center">
                🎲 Random Member Generator
            </h2>

            <p className="mt-3 text-center opacity-70">
                Let fate decide which SEVENTEEN member you're dealing with.
            </p>

            <button
                type="button"
                onClick={() => {
                    if (showMemberGenerator) {
                        setSelectedMember(null);
                        setSelectedMessage("");
                    }

                    setShowMemberGenerator(!showMemberGenerator);
                }}
                aria-expanded={showMemberGenerator}
                className="mt-6 w-full rounded-full border border-[#F7CAC9]/50 px-6 py-3 font-semibold transition-all duration-300 hover:scale-[1.02] hover:bg-[#F7CAC9]/15 active:scale-95"
            >
                {showMemberGenerator ? "Close Generator ↑" : "Open Generator ↓"}
            </button>

            {showMemberGenerator && (
                <div className="chaos-reveal mt-6 text-center">
                    
                    <button
                        type="button"
                        onClick={pickRandomMember}
                        className="rounded-full bg-gradient-to-r from-[#F7CAC9] to-[#91A8D0] px-8 py-3 font-bold text-black transition-all duration-300 hover:scale-105 active:scale-95"
                    >
                        Pick a Member! 😈
                    </button>

                    {selectedMember && (
                        <div
                            className="chaos-reveal relative mt-8 rounded-2xl border border-[#F7CAC9]/30 p-6"
                            style={{
                                backgroundColor: "var(--background)",
                                color: "var(--foreground)",
                            }}
                        >
                            <button
                                type="button"
                                onClick={() => {
                                    setSelectedMember(null);
                                    setSelectedMessage("");
                                }}
                                aria-label="Close selected member"
                                className="absolute right-4 top-3 rounded-full px-3 py-1 opacity-60 transition hover:bg-[#F7CAC9]/20 hover:opacity-100"
                            >
                                ✕
                            </button>

                            <p className="text-sm opacity-60">
                                YOUR CHAOS PARTNER IS...
                            </p>

                            <h3 className="mt-4 text-3xl md:text-4xl font-extrabold text-[#91A8D0]">
                                {selectedMember}
                            </h3>

                            <p className="mt-4 font-medium text-[#F7CAC9]">
                                {selectedMessage}
                            </p>
                        </div>
                    )}
                </div>
            )}
        </div>

        {/* CARAT Challenge Generator */}
        
        <div
            className="rounded-3xl border border-[#F7CAC9]/40 p-6 md:p-8 shadow-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            style={{
                backgroundColor: "var(--card-background)",
                color: "var(--foreground)",
            }}
        >
            <h2 className="text-2xl md:text-3xl font-bold text-[#91A8D0] text-center">
                🎯 CARAT Challenge Generator
            </h2>

            <p className="mt-3 text-center opacity-70">
                Think you can survive these challenges?
            </p>

            <button
                type="button"
                onClick={() => {
                    if (showChallengeGenerator) {
                        setSelectedChallenge(null);
                    }

                    setShowChallengeGenerator(!showChallengeGenerator);
                }}
                aria-expanded={showChallengeGenerator}
                className="mt-6 w-full rounded-full border border-[#91A8D0]/50 px-6 py-3 font-semibold transition-all duration-300 hover:scale-[1.02] hover:bg-[#91A8D0]/15 active:scale-95"
            >
                {showChallengeGenerator ? "Close Generator ↑" : "Open Generator ↓"}
            </button>

            {showChallengeGenerator && (
                <div className="chaos-reveal mt-6 text-center">

                    <button
                        type="button"
                        onClick={generateChallenge}
                        className="rounded-full bg-gradient-to-r from-[#F7CAC9] to-[#91A8D0] px-8 py-3 font-bold text-black transition-all duration-300 hover:scale-105 active:scale-95"
                    >
                        Give Me a Challenge! 🎲
                    </button>

                    {selectedChallenge && (
                        <div
                            className="chaos-reveal relative mt-8 rounded-2xl border border-[#91A8D0]/30 p-6"
                            style={{
                                backgroundColor: "var(--background)",
                                color: "var(--foreground)",
                            }}
                        >
                            <button
                                type="button"
                                onClick={() => setSelectedChallenge(null)}
                                aria-label="Close selected challenge"
                                className="absolute right-4 top-3 rounded-full px-3 py-1 opacity-60 transition hover:bg-[#91A8D0]/20 hover:opacity-100"
                            >
                                ✕
                            </button>

                            <p className="text-sm font-semibold text-[#91A8D0]">
                                YOUR CARAT MISSION
                            </p>

                            <p className="mt-5 text-lg font-medium">
                                {selectedChallenge}
                            </p>

                            <p className="mt-4 text-sm opacity-60">
                                No excuses. The CARAT committee is watching. 👀
                            </p>
                        </div>
                    )}
                </div>
            )}
        </div>

        {/* Survival Quiz */}

        <div
            className="rounded-3xl border border-[#91A8D0]/40 p-6 md:p-8 shadow-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            style={{
                backgroundColor: "var(--card-background)",
                color: "var(--foreground)",
            }}
        >
            <h2 className="text-2xl md:text-3xl font-bold text-[#91A8D0] text-center">
                🧠 CARAT Survival Quiz
            </h2>

            <p className="mt-3 text-center opacity-70">
                Let's see how well you know these thirteen humans!
            </p>

            <button
                type="button"
                onClick={() => {
                    if (showQuiz) {
                        setCurrentQuestion(null);
                        setSelectedAnswer(null);
                        setShowAnswer(false);
                    } else {
                        generateQuizQuestion();
                    }

                    setShowQuiz(!showQuiz);
                }}
                aria-expanded={showQuiz}
                className="mt-6 w-full rounded-full border border-[#91A8D0]/50 px-6 py-3 font-semibold transition-all duration-300 hover:scale-[1.02] hover:bg-[#91A8D0]/15 active:scale-95"
            >
                {showQuiz ? "Close Quiz ↑" : "Start Quiz ↓"}
            </button>

            {showQuiz && (
                <div className="chaos-reveal mt-6">

                    {currentQuestion !== null && (
                        <div
                            className="rounded-2xl border border-[#91A8D0]/30 p-5"
                            style={{
                                backgroundColor: "var(--background)",
                                color: "var(--foreground)",
                            }}
                        >
                            <p className="text-sm font-semibold text-[#91A8D0]">
                                QUESTION {currentQuestion + 1}
                            </p>

                            <h3 className="mt-4 text-lg font-bold">
                                {quizQuestions[currentQuestion].question}
                            </h3>

                            <div className="mt-5 flex flex-col gap-3">
                                {quizQuestions[currentQuestion].options.map((option) => (
                                    <button
                                        key={option}
                                        type="button"
                                        disabled={showAnswer}
                                        onClick={() => checkAnswer(option)}
                                        className={`rounded-xl border px-4 py-3 text-left transition-all duration-300 hover:scale-[1.02] disabled:cursor-default ${
                                            showAnswer && option === quizQuestions[currentQuestion].answer
                                                ? "border-green-500 bg-green-500/15"
                                                : showAnswer && option === selectedAnswer
                                                ? "border-red-500 bg-red-500/15"
                                                : "border-[#91A8D0]/30 hover:bg-[#91A8D0]/10"
                                        }`}
                                    >
                                        {option}
                                        {showAnswer && option === quizQuestions[currentQuestion].answer && " ✓"}
                                        {showAnswer && option === selectedAnswer && option !== quizQuestions[currentQuestion].answer && " ✕"}
                                    </button>
                                ))}
                            </div>

                            {showAnswer && (
                                <div className="chaos-reveal mt-5 text-center">
                                    <p className="font-semibold">
                                        {selectedAnswer === quizQuestions[currentQuestion].answer
                                            ? "Correct! You're a certified CARAT! 💎"
                                            : "Not quite! Time for another GoSe marathon. 😭"}
                                    </p>

                                    <button
                                        type="button"
                                        onClick={generateQuizQuestion}
                                        className="mt-5 rounded-full bg-gradient-to-r from-[#F7CAC9] to-[#91A8D0] px-6 py-3 font-bold text-black transition-all duration-300 hover:scale-105 active:scale-95"
                                    >
                                        Next Question →
                                    </button>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            )}
        </div>

        {/* Chaos Scenarios */}
        
        <div
            className="rounded-3xl border border-[#F7CAC9]/40 p-6 md:p-8 shadow-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            style={{
                backgroundColor: "var(--card-background)",
                color: "var(--foreground)",
            }}
        >
            <h2 className="text-2xl md:text-3xl font-bold text-[#F7CAC9] text-center">
                💥 Chaos Scenarios
            </h2>

            <p className="mt-3 text-center opacity-70">
                What would you do if SEVENTEEN dragged you into their chaos?
            </p>

            <button
                type="button"
                onClick={() => {
                    if (showScenario) {
                        setSelectedScenario(null);
                    }

                    setShowScenario(!showScenario);
                }}
                aria-expanded={showScenario}
                className="mt-6 w-full rounded-full border border-[#F7CAC9]/50 px-6 py-3 font-semibold transition-all duration-300 hover:scale-[1.02] hover:bg-[#F7CAC9]/15 active:scale-95"
            >
                {showScenario ? "Close Scenarios ↑" : "Enter the Chaos ↓"}
            </button> 

            {showScenario && (
                <div className="chaos-reveal mt-6 text-center">

                    <button
                        type="button"
                        onClick={generateScenario}
                        className="rounded-full bg-gradient-to-r from-[#F7CAC9] to-[#91A8D0] px-8 py-3 font-bold text-black transition-all duration-300 hover:scale-105 active:scale-95"
                    >
                        Give Me a Scenario! 💀
                    </button>

                    {selectedScenario && (
                        <div
                            className="chaos-reveal relative mt-8 rounded-2xl border border-[#F7CAC9]/30 p-6"
                            style={{
                                backgroundColor: "var(--background)",
                                color: "var(--foreground)",
                            }}
                        >
                            <button
                                type="button"
                                onClick={() => setSelectedScenario(null)}
                                aria-label="Close selected scenario"
                                className="absolute right-4 top-3 rounded-full px-3 py-1 opacity-60 transition hover:bg-[#F7CAC9]/20 hover:opacity-100"
                            >
                                ✕
                            </button>

                            <p className="text-sm font-semibold text-[#F7CAC9]">
                                YOUR CHAOS SITUATION
                            </p>

                            <p className="mt-5 text-lg font-medium">
                                {selectedScenario}
                            </p>

                            <p className="mt-4 text-sm opacity-60">
                                Choose your next move wisely. Or don't. 😭
                            </p>
                        </div>
                    )}
                </div>
            )}
        </div>
    </div>
    </main>
  );
}