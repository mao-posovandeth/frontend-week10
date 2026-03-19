import React, { useState } from "react";

// ----------------------------------------------------------------------------------------------------------
// HELPER FUNCTIONS
// ----------------------------------------------------------------------------------------------------------

function getRandomValue(min, max) {
  return Math.floor(Math.random() * (max - min)) + min;
}

function createLogAttack(isPlayer, damage) {
  return {
    isPlayer: isPlayer,
    isDamage: true,
    text: ` takes ${damage} damages`,
  };
}

function createLogHeal(healing) {
  return {
    isPlayer: true,
    isDamage: false,
    text: ` heal ${healing} life points`,
  };
}

function Game() {
  // ----------------------------------------------------------------------------------------------------------
  // STATES & VARIABLES
  // ----------------------------------------------------------------------------------------------------------
  const [playerHealth, setPlayerHealth] = useState(100);
  const [monsterHealth, setMonsterHealth] = useState(100);
  const [currentRound, setCurrentRound] = useState(0);
  const [logMessages, setLogMessages] = useState([]);

  const specialAvailable = currentRound > 0 && currentRound % 3 === 0;

  // ----------------------------------------------------------------------------------------------------------
  // BUTTONS EVENT FUNCTIONS
  // ----------------------------------------------------------------------------------------------------------
  const attackMonster = () => {
    const pDmg = getRandomValue(5, 12);
    const mDmg = getRandomValue(8, 15);
    setMonsterHealth((v) => Math.max(v - pDmg, 0));
    setPlayerHealth((v) => Math.max(v - mDmg, 0));
    setLogMessages((prev) => [createLogAttack(false, pDmg), createLogAttack(true, mDmg), ...prev]);
    setCurrentRound((r) => r + 1);
  };

  const specialAttack = () => {
    const pDmg = getRandomValue(10, 25);
    const mDmg = getRandomValue(8, 15);
    setMonsterHealth((v) => Math.max(v - pDmg, 0));
    setPlayerHealth((v) => Math.max(v - mDmg, 0));
    setLogMessages((prev) => [createLogAttack(false, pDmg), createLogAttack(true, mDmg), ...prev]);
    setCurrentRound((r) => r + 1);
  };

  const healPlayer = () => {
    const healValue = getRandomValue(8, 20);
    const mDmg = getRandomValue(8, 15);
    setPlayerHealth((v) => Math.min(Math.max(v + healValue - mDmg, 0), 100));
    setLogMessages((prev) => [createLogHeal(healValue), createLogAttack(true, mDmg), ...prev]);
    setCurrentRound((r) => r + 1);
  };

  // ----------------------------------------------------------------------------------------------------------
  // JSX FUNCTIONS
  // ----------------------------------------------------------------------------------------------------------
  const HealthCard = (title, val) => (
    <div style={{ background: 'white', borderRadius: '12px', padding: '20px', margin: '20px auto', width: '80%', maxWidth: '600px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
      <h2 style={{ margin: '0 0 10px 0' }}>{title}</h2>
      <div style={{ width: '100%', height: '35px', border: '1px solid #ccc', background: '#f0f0f0' }}>
        <div style={{ width: `${val}%`, height: '100%', background: '#00a876', transition: 'width 0.3s ease' }} />
      </div>
    </div>
  );

  const btnStyle = (disabled) => ({
    width: '180px', padding: '15px', margin: '10px', border: 'none', borderRadius: '8px', fontWeight: 'bold', cursor: disabled ? 'not-allowed' : 'pointer',
    background: disabled ? '#ccc' : '#88005b', color: disabled ? '#888' : 'white', boxShadow: '0 2px 4px rgba(0,0,0,0.2)'
  });

  // ----------------------------------------------------------------------------------------------------------
  // MAIN TEMPLATE
  // ----------------------------------------------------------------------------------------------------------
  return (
    <div>

      {HealthCard("Your Health", playerHealth)}
      {HealthCard("Monster Health", monsterHealth)}

      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', maxWidth: '450px', margin: '0 auto' }}>
        <button style={btnStyle(false)} onClick={attackMonster}>ATTACK</button>
        <button style={btnStyle(!specialAvailable)} onClick={specialAttack} disabled={!specialAvailable}>SPECIAL !</button>
        <button style={btnStyle(false)} onClick={healPlayer}>HEAL</button>
        <button style={btnStyle(false)} onClick={() => setPlayerHealth(0)}>KILL YOURSELF</button>
      </div>

      <div style={{ background: 'white', borderRadius: '12px', padding: '20px', margin: '30px auto', width: '80%', maxWidth: '600px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
        <h2 style={{ borderBottom: '2px solid #eee', paddingBottom: '10px' }}>Battle Log</h2>
        <div style={{ textAlign: 'left', maxHeight: '200px', overflowY: 'auto' }}>
          {logMessages.map((m, i) => (
            <p key={i} style={{ color: m.isPlayer ? '#770038' : '#333', borderBottom: '1px solid #f0f0f0', padding: '5px 0' }}>
              <strong>{m.isPlayer ? 'Player' : 'Monster'}</strong> {m.text}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Game;