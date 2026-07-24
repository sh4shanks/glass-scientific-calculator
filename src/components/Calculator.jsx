import { useState, useEffect } from "react";

import Header from "./Header";
import Display from "./Display";
import ButtonGrid from "./ButtonGrid";
import ScientificPanel from "./ScientificPanel";
import MemoryButtons from "./MemoryButtons";

import {
  square,
  cube,
  squareRoot,
  reciprocal,
  factorial,
  absolute,
  percent,
  pi,
  euler,
  sin,
  cos,
  tan,
  sec,
  cosec,
  cot,
  asin,
  acos,
  atan,
  log10,
  ln,
  power10,
  exp,
  randomNumber
} from "../utils/scientific";

function Calculator() {

  // ==========================================
  // DISPLAY
  // ==========================================

  const [display, setDisplay] = useState("0");

  // ==========================================
  // BASIC CALCULATOR
  // ==========================================

  const [firstNumber, setFirstNumber] = useState(null);

  const [operator, setOperator] = useState("");

  const [waitingForSecondNumber, setWaitingForSecondNumber] =
    useState(false);

  // ==========================================
  // MODES
  // ==========================================

  const [scientificMode, setScientificMode] =
    useState(false);

  const [isDegree, setIsDegree] =
    useState(true);

  const [darkMode, setDarkMode] =
    useState(true);

  // ==========================================
  // MEMORY
  // ==========================================

  const [memory, setMemory] =
    useState(0);

  // ==========================================
  // HISTORY
  // ==========================================

  const [history, setHistory] =
    useState([]);

  const [showHistory, setShowHistory] =
    useState(false);

  // ==========================================
  // BASIC CALCULATIONS
  // ==========================================

  function calculate(a, b, op) {

    switch (op) {

      case "+":
        return a + b;

      case "-":
        return a - b;

      case "×":
        return a * b;

      case "÷":
        return b === 0
          ? "Error"
          : a / b;

      default:
        return b;

    }

  }

  // ==========================================
  // HISTORY
  // ==========================================

  function addHistory(text) {

    setHistory((prev) => [

      text,

      ...prev.slice(0, 24)

    ]);

  }

  // ==========================================
  // KEYBOARD SUPPORT
  // ==========================================

  useEffect(() => {

    function handleKeyDown(e) {

      const key = e.key;

      // Numbers

      if (/^[0-9]$/.test(key)) {

        handleButtonClick(key, "number");

        return;

      }

      // Decimal

      if (key === ".") {

        handleButtonClick(".", "decimal");

        return;

      }

      // Operators

      if (key === "+") {

        handleButtonClick("+", "operator");

        return;

      }

      if (key === "-") {

        handleButtonClick("-", "operator");

        return;

      }

      if (key === "*") {

        handleButtonClick("×", "operator");

        return;

      }

      if (key === "/") {

        e.preventDefault();

        handleButtonClick("÷", "operator");

        return;

      }

      // Equals

      if (key === "Enter" || key === "=") {

        e.preventDefault();

        handleButtonClick("=", "equal");

        return;

      }

      // Delete

      if (key === "Escape") {

        handleButtonClick("C", "clear");

        return;

      }

      // Backspace

      if (key === "Backspace") {

        handleButtonClick("⌫", "backspace");

        return;

      }

    }

    window.addEventListener(

      "keydown",

      handleKeyDown

    );

    return () =>

      window.removeEventListener(

        "keydown",

        handleKeyDown

      );

  }, [
    display,
    firstNumber,
    operator,
    waitingForSecondNumber
  ]);
    // ==========================================
  // BASIC BUTTONS
  // ==========================================

  function handleButtonClick(value, type) {

    // -------------------------
    // NUMBER
    // -------------------------

    if (type === "number") {

      if (waitingForSecondNumber) {

        setDisplay(value);

        setWaitingForSecondNumber(false);

      } else {

        setDisplay(

          display === "0"

            ? value

            : display + value

        );

      }

      return;

    }

    // -------------------------
    // DECIMAL
    // -------------------------

    if (type === "decimal") {

      if (waitingForSecondNumber) {

        setDisplay("0.");

        setWaitingForSecondNumber(false);

        return;

      }

      if (!display.includes(".")) {

        setDisplay(display + ".");

      }

      return;

    }

    // -------------------------
    // CLEAR
    // -------------------------

    if (type === "clear") {

      setDisplay("0");

      setFirstNumber(null);

      setOperator("");

      setWaitingForSecondNumber(false);

      return;

    }

    // -------------------------
    // BACKSPACE
    // -------------------------

    if (type === "backspace") {

      if (display === "Error") {

        setDisplay("0");

        return;

      }

      if (display.length <= 1) {

        setDisplay("0");

      } else {

        setDisplay(

          display.slice(0, -1)

        );

      }

      return;

    }

    // -------------------------
    // SIGN (+/-)
    // -------------------------

    if (type === "sign") {

      if (display !== "0") {

        if (display.startsWith("-")) {

          setDisplay(

            display.substring(1)

          );

        } else {

          setDisplay("-" + display);

        }

      }

      return;

    }

    // -------------------------
    // PERCENT
    // -------------------------

    if (type === "percent") {

      setDisplay(

        String(

          percent(Number(display))

        )

      );

      return;

    }

    // -------------------------
    // OPERATOR
    // -------------------------

    if (type === "operator") {

      if (firstNumber === null) {

        setFirstNumber(

          Number(display)

        );

      }

      else if (!waitingForSecondNumber) {

        const result = calculate(

          firstNumber,

          Number(display),

          operator

        );

        setDisplay(String(result));

        setFirstNumber(result);

      }

      setOperator(value);

      setWaitingForSecondNumber(true);

      return;

    }

    // -------------------------
    // EQUAL
    // -------------------------

    if (type === "equal") {

      if (

        firstNumber === null ||

        operator === ""

      ) return;

      const secondNumber =

        Number(display);

      const result = calculate(

        firstNumber,

        secondNumber,

        operator

      );

      addHistory(

        `${firstNumber} ${operator} ${secondNumber} = ${result}`

      );

      setDisplay(

        String(result)

      );

      setFirstNumber(null);

      setOperator("");

      setWaitingForSecondNumber(false);

      return;

    }

  }
    // ==========================================
  // SCIENTIFIC BUTTONS
  // ==========================================

  function handleScientificClick(value) {

    const current = Number(display);

    let result;

    switch (value) {

      // -------------------------
      // ROOTS & POWERS
      // -------------------------

      case "√":
        result = squareRoot(current);
        break;

      case "x²":
        result = square(current);
        break;

      case "x³":
        result = cube(current);
        break;

      case "1/x":
        result = reciprocal(current);
        break;

      case "!":
        result = factorial(current);
        break;

      case "|x|":
        result = absolute(current);
        break;

      // -------------------------
      // CONSTANTS
      // -------------------------

      case "π":
        result = pi();
        break;

      case "e":
        result = euler();
        break;

      // -------------------------
      // TRIGONOMETRY
      // -------------------------

      case "sin":
        result = sin(current, isDegree);
        break;

      case "cos":
        result = cos(current, isDegree);
        break;

      case "tan":
        result = tan(current, isDegree);
        break;

      case "sec":
        result = sec(current, isDegree);
        break;

      case "cosec":
        result = cosec(current, isDegree);
        break;

      case "cot":
        result = cot(current, isDegree);
        break;

      // -------------------------
      // INVERSE TRIG
      // -------------------------

      case "asin":
        result = asin(current, isDegree);
        break;

      case "acos":
        result = acos(current, isDegree);
        break;

      case "atan":
        result = atan(current, isDegree);
        break;

      // -------------------------
      // LOGARITHMS
      // -------------------------

      case "log":
        result = log10(current);
        break;

      case "ln":
        result = ln(current);
        break;

      // -------------------------
      // EXPONENTIAL
      // -------------------------

      case "10ˣ":
        result = power10(current);
        break;

      case "eˣ":
        result = exp(current);
        break;

      // -------------------------
      // RANDOM
      // -------------------------

      case "Rand":
        result = randomNumber();
        break;

      // -------------------------
      // PARENTHESES
      // (Coming in next version)
      // -------------------------

      case "(":
      case ")":
        return;

      default:
        return;

    }

    if (result === undefined || Number.isNaN(result)) {

      setDisplay("Error");

      return;

    }

    setDisplay(String(result));

  }

  // ==========================================
  // MEMORY BUTTONS
  // ==========================================

  function handleMemoryClick(action) {

    const current = Number(display);

    switch (action) {

      case "MC":

        setMemory(0);

        break;

      case "MR":

        setDisplay(String(memory));

        break;

      case "MS":

        setMemory(current);

        break;

      case "M+":

        setMemory(prev => prev + current);

        break;

      case "M-":

        setMemory(prev => prev - current);

        break;

      default:

        break;

    }

  }
    // ==========================================
  // UI
  // ==========================================

  return (

    <div
      className={`calculator ${
        scientificMode ? "scientific" : ""
      } ${darkMode ? "dark" : "light"}`}
    >

      <Header   
        scientificMode={scientificMode}
        setScientificMode={setScientificMode}

        darkMode={darkMode}
        setDarkMode={setDarkMode}

        showHistory={showHistory}
        setShowHistory={setShowHistory}
      />

      <button
        className="mode-btn"
        onClick={() =>
          setIsDegree(!isDegree)
        }
      >

        {isDegree ? "DEG" : "RAD"}

      </button>

      <Display
        display={display}
        operator={operator}
        memory={memory}
        isDegree={isDegree}
      />

      <div className="calculator-body">

        {scientificMode && (

          <div className="left-panel">

            <ScientificPanel
              onScientificClick={
                handleScientificClick
              }
            />

            <MemoryButtons
              memory={memory}
              onMemoryClick={
                handleMemoryClick
              }
            />

          </div>

        )}

        <div className="right-panel">

          <ButtonGrid
            onButtonClick={
              handleButtonClick
            }
          />

        </div>

      </div>

      {showHistory && (

        <div className="history-panel">

          <h3 className="history-title">

            History

          </h3>

          {

            history.length === 0

            ? (

              <div className="history-item">

                No calculations yet

              </div>

            )

            : (

              history.map((item,index)=>(

                <div
                  key={index}
                  className="history-item"
                >

                  {item}

                </div>

              ))

            )

          }

        </div>

      )}

    </div>

  );

}

export default Calculator;