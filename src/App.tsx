import React from 'react';
import GeminiTest from './GeminiTest' 
import NanoTest from './NanoTest';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <p>Gemini Developer API Test made by Zachary Rahimi for SL</p>
      </header>
      <GeminiTest />
      <NanoTest />
      <p>next step: create a image and prompt to new image</p>
    </div>
  );
}

export default App;
