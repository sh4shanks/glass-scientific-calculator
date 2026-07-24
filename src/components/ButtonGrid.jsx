import Button from "./Button";
import buttons from "../data/buttons";

function ButtonGrid({ onButtonClick }) {

  return (
    <div className="button-grid">

      {buttons.map((button) => (

        <Button
          key={button.value}
          value={button.value}
          type={button.type}
          onButtonClick={onButtonClick}
        />

      ))}

    </div>
  );

}

export default ButtonGrid;