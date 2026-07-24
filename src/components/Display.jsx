import { useEffect, useRef } from "react";

function Display({ display, isDegree }) {

  const valueRef = useRef(null);

  useEffect(() => {

    if (valueRef.current) {

      valueRef.current.scrollLeft =
        valueRef.current.scrollWidth;

    }

  }, [display]);

  return (

    <div className="display">

      <div
        ref={valueRef}
        className="display-value"
      >

        {display}

      </div>

    </div>

  );

}

export default Display;