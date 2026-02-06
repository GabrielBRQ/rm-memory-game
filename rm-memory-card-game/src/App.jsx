import { useState, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Hud from './components/Hud'
import Game from './components/Game'

function App() {
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [cardList, setCardList] = useState([]);
  const [clickedCardList, setClickedCardList] = useState([]);

  const fetchCharacters = async () => {
    const newIds = new Set();

    while (newIds.size < 10) {
      const randomId = Math.floor(Math.random() * 826) + 1;
      newIds.add(randomId);
    }

    const idsArray = Array.from(newIds); // Precisa fazer isso pq o Set não é um array
    const response = await fetch(`https://rickandmortyapi.com/api/character/${idsArray.join(',')}`);
    const data = await response.json();

    setCardList(data);
  };

  useEffect(() => {
    fetchCharacters();
  }, []);

  const handleScore = () => {
    setScore(score + 1);
    if (score + 1 > highScore) {
      setHighScore(score + 1);
    }
  }

  const handleCardList = (value) => {
    setCardList([...cardList, value]);
  }

  const handleClickedCardList = (value) => {
    setClickedCardList([...clickedCardList, value]);
  }

  const resetClickedCardList = () => {
    setClickedCardList([]);
  }

  const resetCardList = () => {
    setCardList([]);
    fetchCharacters();
  }

  const resetScore = () => {
    setScore(0);
  }

  return (
    <>
      <Hud
        score={score}
        highScore={highScore}
      />
      <Game
        handleScore={handleScore}
        resetScore={resetScore}
        clickedCardList={clickedCardList}
        resetClickedCardList={resetClickedCardList}
        cardList={cardList}
        handleClickedCardList={handleClickedCardList}
        score={score}
        resetCardList={resetCardList}
      />
    </>
  )
}

export default App
