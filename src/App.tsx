import TetrisGame from "tetris-game-m2n";

function App() {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',        
        justifyContent: 'center',    
        width: '100vw',           
        height: '100vh',          
        margin: 0,
        padding: 0,
        boxSizing: 'border-box',
        overflow: 'hidden',       
        background: '#0f172a',
        color: '#fff'
      }}
    >
      <TetrisGame
        width={500}
        height={500}
        setting="on"
        onScoreChange={(score, level) => console.log('Score:', score, 'Level:', level)}
      />
    </div>
  );
}

export default App;
