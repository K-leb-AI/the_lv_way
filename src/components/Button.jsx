import React from "react";

const Button = (props) => {
  return (
    <button
      className={`rounded-4xl flex items-center justify-center px-10 py-2 ${props.style} cursor-pointer duration-300`}
    >
      {props.title}
    </button>
  );
};

export default Button;
