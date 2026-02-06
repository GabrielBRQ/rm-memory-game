function Hud({ score, highScore }) {
    return (
        <div className="header">
            <h1>MEMORY GAME</h1>
            <h3>Select each card only once, if you select the same card twice, you lose</h3>
            <div className="score-div">
                <p>Score: {score}</p>
                <p>High-Score: {highScore}</p>
            </div>
        </div>
    )
}

export default Hud