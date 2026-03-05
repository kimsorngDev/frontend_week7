import React from "react";
import { useState } from "react";

function App() {
  /* You will need to use many state to keep the inut values and other needs */
  const [valueA, setvalueA] = useState("");
  const [valueB, setvalueB] = useState("");
  const [result, setResult] = useState("");

  /* You will need some function to handle the key pressed and button events */
  function onA(e){
    setvalueA(e.target.value);
  }
   function onB(e){
    setvalueB(e.target.value);
  }
  function onCompute(){
    if(isNaN(valueA) || isNaN(valueB)){
      setResult("A and B should be number");
    }else {
      const sum = parseFloat(valueA) + parseFloat(valueB);
      setResult(sum);
    }
  }

  return (
    <main>
      <h1>Calculator</h1>

      <label>A =</label>
      <input onKeyUp={onA} onChange={onA} />

      <label>B =</label>
      <input onKeyUp={onB} onChange={onB} />

      <label>A + B =</label>

      {/* When Compute buton is clicked, this input display the sum of the 2 numbers, or the error message in RED */}
      <input value={result} disabled />
      <button onClick={onCompute}>Compute</button>
    </main>
  );
}

export default App;
