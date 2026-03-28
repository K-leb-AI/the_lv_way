import React from "react";

const AboutCard = (props) => {
  return (
    <div
      className={`h-60 col-span-1 rounded-3xl px-8 py-8 flex flex-col justify-between about-card`}
      style={{
        backgroundColor: props.color2,
        color: props.color1,
      }}
    >
      <div className="">
        <div className="flex items-center gap-4">
          <h1 className="font-bold text-4xl">{props.title}</h1>
          {props.icon ?? props.icon}
        </div>
        {props.subtitle ?? (
          <p className="font-medium text-sm">{props.subtitle}</p>
        )}
      </div>
      <div
        className="text-sm md:text-xs text-justify opacity-60"
        style={{ color: props.color1 }}
      >
        {props.description}
      </div>
    </div>
  );
};

export default AboutCard;
