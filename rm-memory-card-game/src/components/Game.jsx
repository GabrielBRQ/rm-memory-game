import { useState, useEffect } from 'react'

function Game({
    handleScore,
    resetScore,
    clickedCardList,
    resetClickedCardList,
    cardList,
    handleClickedCardList,
    score,
    resetCardList
}) {
    const [shuffledList, setShuffledList] = useState([])

    useEffect(() => {
        setShuffledList(cardList);
    }, [cardList]);

    const shuffle = () => {
        setShuffledList([...cardList].sort(() => Math.random() - 0.5));
    }

    const verifyCardList = (id) => {
        if (clickedCardList.includes(id)) {
            resetScore();
            resetClickedCardList();
        } else {
            handleClickedCardList(id);
            handleScore();
        }
        shuffle();
    }

    const restarGame = () => {
        resetCardList();
        resetScore();
        resetClickedCardList();
    }

    if (score === 10) {
        return (
            <div className="win-screen">
                <h1>YOU WIN!</h1>
                <button onClick={restarGame}>Play Again</button>
            </div>
        )
    }

    return (
        <div className="card-container">
            {shuffledList.map((card) => (
                <div
                    className="card-img"
                    key={card.id}
                    onClick={() => verifyCardList(card.id)}
                >
                    <img src={card.image} alt={card.name} />
                    <p>{card.name}</p>
                </div>
            ))}
        </div>
    )
}

export default Game;