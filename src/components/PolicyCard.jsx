import React from "react";

const PolicyCard = (props) => {
  return (
    <div className="w-full bg-card px-8 py-6 flex flex-col justify-between rounded-3xl min-h-60 policy-card">
      <div className="flex justify-between items-center">
        <p className="text-dark-accent text-3xl font-bold">{props.title}</p>
        {props.period && (
          <p className="text-white bg-accent rounded-full px-5 py-1 font-medium text-sm">
            {props.period}
          </p>
        )}
      </div>
      <p className="text-fg-2 text-justify text-sm">{props.description}</p>
    </div>
  );
};

export default PolicyCard;
