import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [input, setInput] = useState("");

  const handleClick = (value) => {
  const lastChar = input.slice(-1);

  const operators = ["+", "-", "*", "/"];

  // prevent double operators
  if (
    operators.includes(lastChar) &&
    operators.includes(value)
  ) {
    return;
  }

  // prevent multiple dots in same number
  if (value === ".") {
    const parts = input.split(/[\+\-\*\/]/);
    const lastNumber = parts[parts.length - 1];
    if (lastNumber.includes(".")) return;
  }

  setInput((prev) => prev + value);
};

  const calculate = () => {
  try {
    const result = eval(input);
    setInput(Number.isFinite(result) ? result.toString() : "Error");
  } catch {
    setInput("Error");
  }
};

  const clear = () => {
    setInput("");
  };

  const backspace = () => {
    setInput((prev) => prev.slice(0, -1));
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (
        (e.key >= "0" && e.key <= "9") ||
        ["+", "-", "*", "/", "."].includes(e.key)
      ) {
        handleClick(e.key);
      }

      if (e.key === "Enter") {
        calculate();
      }

      if (e.key === "Backspace") {
        backspace();
      }

      if (e.key === "Escape") {
        clear();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [input]);

  return (
    <div className="container">
      <div className="calculator">
        <input
          type="text"
          value={input}
          readOnly
          className="display"
        />

        <div className="buttons">
          <button
  onClick={() => setInput((prev) => (eval(prev) / 100).toString())}
  className="operator"
>
  %
</button>
          <button onClick={clear} className="operator">
            C
          </button>

          <button onClick={backspace} className="operator">
            ⌫
          </button>

          <button
            onClick={() => handleClick("/")}
            className="operator"
          >
            ÷
          </button>

          <button
            onClick={() => handleClick("*")}
            className="operator"
          >
            ×
          </button>

          <button onClick={() => handleClick("7")}>7</button>
          <button onClick={() => handleClick("8")}>8</button>
          <button onClick={() => handleClick("9")}>9</button>

          <button
            onClick={() => handleClick("-")}
            className="operator"
          >
            −
          </button>

          <button onClick={() => handleClick("4")}>4</button>
          <button onClick={() => handleClick("5")}>5</button>
          <button onClick={() => handleClick("6")}>6</button>

          <button
            onClick={() => handleClick("+")}
            className="operator"
          >
            +
          </button>

          <button onClick={() => handleClick("1")}>1</button>
          <button onClick={() => handleClick("2")}>2</button>
          <button onClick={() => handleClick("3")}>3</button>

          <button
            onClick={calculate}
            className="equal"
          >
            =
          </button>

          <button
            onClick={() => handleClick("0")}
            className="zero"
          >
            0
          </button>

          <button onClick={() => handleClick(".")}>.</button>
        </div>
      </div>
    </div>
  );
}

export default App;