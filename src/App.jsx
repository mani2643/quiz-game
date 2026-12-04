import flashcards from "./data";
import { useState} from "react";
import AnswerOption from "./components/AnswerOption";

function App(){

    const [cardIndex,setCardIndex] = useState(0);
    const [selectedOption,setSelectedOption] = useState(null);

    const currentCard = flashcards[cardIndex];

    const [score,setScore] = useState(0);

    function handleAnswer(selectedAnswer){

        if(selectedOption !== null){
            return;
        }

        setSelectedOption(selectedAnswer);

        if(selectedAnswer === currentCard.back){
            setScore(score+1);
        }else{
            if((score-1)<0){
                setScore(0);
            }else{
                setScore(score-1);
            }
        }

        setTimeout(()=>{
            const randomIndex = Math.floor(Math.random() * flashcards.length);
            setCardIndex(randomIndex);
            setSelectedOption(null);
        },1500)
    }

    return (
        <main className="App">
            <header>
                <h1>Quizconst</h1>
                <span>Score <strong>{ score }</strong></span>
            </header>

            <div className="flashcard">
                <h4>{ currentCard.front }</h4>
            </div>

            <div className="answers">
                {currentCard.options.map(option=>(
                    <AnswerOption 
                        key={option}
                        option={option}
                        onAnswer={handleAnswer}
                        correctAnswer={currentCard.back}
                        selectedOption={selectedOption}
                    />
                ))}
            </div>

            <p className="game-hint">
                Every correct answer increases your score. One mistake reset it.
            </p>
        </main>
    )
}

export default App;