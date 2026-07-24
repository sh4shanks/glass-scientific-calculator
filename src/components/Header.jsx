import {
  FaCalculator,
  FaHistory,
} from "react-icons/fa";

function Header({

  scientificMode,
  setScientificMode,

  showHistory,
  setShowHistory,

}) {

  return (

    <header className="header">

      {/* Left */}

      <div className="header-left">

        <FaCalculator className="logo-icon" />

        <h2>Glass Calculator</h2>

      </div>

      {/* Right */}

      <div className="header-right">

        {/* History */}

        <button

          className={`header-btn ${
            showHistory ? "active" : ""
          }`}

          onClick={() =>
            setShowHistory(!showHistory)
          }

          title="History"

        >

          <FaHistory />

        </button>




        {/* Scientific Toggle */}

        <button

          className="mode-toggle"

          onClick={() =>
            setScientificMode(
              !scientificMode
            )
          }

        >

          {

            scientificMode

              ? "Basic"

              : "Scientific"

          }

        </button>

      </div>

    </header>

  );

}

export default Header;