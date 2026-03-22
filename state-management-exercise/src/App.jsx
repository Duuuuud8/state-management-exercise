import { useState } from 'react'
import './App.css'
import HealthDisplay from './Components/HealthPanel';
import BattleControls from './Components/BattleControls';
import HealthPanel from './Components/HealthPanel';

function App({minDamage = 1, maxDamage = 20}) {
  const [playerHealth, setPlayerHealth] = useState(100);
  const [enemyHealth, setEnemyHealth] = useState(100);
  const [gameStatus, setGameStatus] = useState("active");

  function randomAttackDamage() {
    return Math.floor(Math.random() * (maxDamage - minDamage + 1)) + minDamage;
  }

  function fireWeapons() {
    const playerDamage = randomAttackDamage();
    const enemyDamage = randomAttackDamage();

    const newPlayerHealth = Math.max(playerHealth - enemyDamage, 0);
    const newEnemyHealth = Math.max(enemyHealth - playerDamage, 0);

    setPlayerHealth(newPlayerHealth);
    setEnemyHealth(newEnemyHealth);

    if(newPlayerHealth === 0 && newEnemyHealth === 0) {
      setGameStatus("draw");
    } else if (newEnemyHealth === 0) {
      setGameStatus("win");
    } else if (newPlayerHealth === 0) {
      setGameStatus("lose");
    }
  }

  function restartHandler () {
    setPlayerHealth(100);
    setEnemyHealth(100);
    setGameStatus("active");
  }

  
  return (
    <div className="container">
      <h1>🚀 Space Battle Simulator 👨‍🚀👩‍🚀</h1>

      <div className="panels">
        <HealthPanel 
          label="Player Ship" 
          health={playerHealth}
        />

        <HealthPanel 
          label="Enemy Ship" 
          health={enemyHealth}
        />
      </div>

      <BattleControls 
        gameStatus={gameStatus}
        fireWeapons={fireWeapons}
        restartHandler={restartHandler}
      />
    </div>
  );
}

export default App;
