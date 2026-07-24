const scientificButtons = [

  "sin", "cos", "tan", "log", "ln",

  "asin", "acos", "atan", "π", "e",

  "√", "x²", "x³", "1/x", "%",

  "sec", "cosec", "cot", "10ˣ", "eˣ",

  "!", "|x|", "(", ")", "Rand"

];

function ScientificPanel({

  onScientificClick

}) {

  return (

    <div className="scientific-panel">

      {

        scientificButtons.map((button) => (

          <button

            key={button}

            className="scientific-btn"

            onClick={() =>

              onScientificClick(button)

            }

          >

            {button}

          </button>

        ))

      }

    </div>

  );

}

export default ScientificPanel;