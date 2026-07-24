function Button({

  value,
  type,
  onButtonClick,

}) {

  return (

    <button
      className={`calc-btn ${type}`}
      onClick={() => onButtonClick(value, type)}
    >
      {value}
    </button>

  );

}

export default Button;