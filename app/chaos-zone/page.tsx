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

export default function ChaosPage() {
    const [selectedMember, setSelectedMember] = useState<string | null>(null);

    const [selectedMessage, setSelectedMessage] = useState("");

    const [selectedChallenge, setSelectedChallenge] = useState<string | null>(null);
    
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

        {/* Random Member Generator */}
        
        <div className="relative z-10 mt-12 mx-auto max-w-xl rounded-3xl border border-[#F7CAC9]/30 theme-card p-8 text-center shadow-xl">
        
        <h2 className="text-3xl font-bold text-[#F7CAC9]">
            🎲 Who's Causing Chaos Today?
        </h2>
        
        <p className="mt-3 theme-muted">
            Let fate decide which SEVENTEEN member you're dealing with.
        </p>
        
        <button
        onClick={pickRandomMember}
        className="mt-8 rounded-full bg-gradient-to-r from-[#F7CAC9] to-[#91A8D0] px-8 py-3 font-bold text-black transition hover:scale-105"
        >
            Pick a Member! 😈
        </button>
        
        {selectedMember && (
            <div className="mt-8 rounded-2xl theme-card p-6">
                <p className="text-sm theme-muted">
                    YOUR CHAOS PARTNER IS...
                </p>
                
                <h3 className="mt-3 text-4xl font-extrabold text-[#91A8D0]">
                    {selectedMember}
                </h3>
                
                <p className="mt-3 theme-muted">
                    {selectedMessage}
                </p>
            </div>
        )}

        </div>

        {/* CARAT Challenge Generator */}
        
        <div 
        className="relative z-10 mt-10 mx-auto max-w-xl rounded-3xl border border-[#91A8D0]/40 p-8 text-center shadow-xl"
        style={{
            backgroundColor: "var(--card-background)",
        color: "var(--foreground)",
        }}
        >
            <h2 className="text-3xl font-bold text-[#91A8D0]">
                🎯 CARAT Challenge Generator
            </h2>
            
            <p className="mt-3 opacity-70">
                Think you can survive these challenges?
            </p>
            
            <button
                onClick={generateChallenge} 
                className="mt-8 rounded-full bg-gradient-to-r from-[#F7CAC9] to-[#91A8D0] px-8 py-3 font-bold text-black transition hover:scale-105"
            >
                Give Me a Challenge! 🎲
            </button>
            
            {selectedChallenge && (
                <div
                    className="mt-8 rounded-2xl border border-[#91A8D0]/30 p-6"
                    style={{
                        backgroundColor: "var(--background)",
                        color: "var(--foreground)",
                    }}
                >
                    <p className="text-sm font-semibold text-[#91A8D0]">
                        YOUR CARAT MISSION
                    </p>

                    <p className="mt-4 text-lg font-medium">
                        {selectedChallenge}
                    </p>

                    <p className="mt-4 text-sm opacity-60">
                        No excuses. The CARAT committee is watching. 👀
                    </p>
                </div>
            )}
        </div>

    </main>
  );
}