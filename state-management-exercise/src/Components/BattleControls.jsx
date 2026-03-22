function BattleControls({gameStatus, fireWeapons, restartHandler}) {
    return(
        <div className="controls">
            <div className="button-area">
                {gameStatus === "active" && <button onClick={fireWeapons}>Fire</button>}

                {gameStatus !== "active" && <button onClick={restartHandler}>Restart</button>}
            </div>

            <div className="message-area">
                {gameStatus === "win" && <p className="result-message">You won this round!</p>}
                {gameStatus === "lose" && <p className="result-message">You have been defeated this round!</p>}
                {gameStatus === "draw" && <p className="result-message">Draw! Come back stronger to best your opponent!</p>}
            </div>
        </div>
    );
}

export default BattleControls;