import { useState } from 'react'
import './App.css'

function App() {
  const [text, setText] = useState("hii");

  function endTheworld() {
    if (text === "hello world") {
      setText("end the world");
    } else {
      setText("hello world");
    }
  }

  return (
    <>
      <h1>{text}</h1>
      <button onClick={endTheworld}>click</button>
    </>
  );
}

export default App;