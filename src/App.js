import React from "react";
import PlayersList from "./PlayersList";
import "./App.css";

function App() {
  return (
    <div className="App">
      <header className="app-header">
        <h1 className="app-title">FIFA Player Cards</h1>
        <p className="app-subtitle">Build your dream squad</p>
      </header>
      <PlayersList />
    </div>
  );
}

export default App;
