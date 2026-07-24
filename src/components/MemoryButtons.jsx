function MemoryButtons({

  onMemoryClick,

  memory

}) {

  const memoryButtons = [

    "MC",
    "MR",
    "MS",
    "M+",
    "M-"

  ];

  return (

    <div className="memory-buttons">

      {

        memoryButtons.map((button) => (

          <button

            key={button}

            className={`memory-btn ${
              memory !== 0 && button === "MR"
                ? "memory-active"
                : ""
            }`}

            onClick={() =>
              onMemoryClick(button)
            }

          >

            {button}

          </button>

        ))

      }

    </div>

  );

}

export default MemoryButtons;