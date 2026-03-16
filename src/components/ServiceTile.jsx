import { useState } from "react";
import { useMediaQuery } from "react-responsive";

const ServiceTile = ({ title, description, image }) => {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [active, setActive] = useState(false);
  const isMobile = useMediaQuery({
    query: "(max-width: 768px)",
  });

  const handleMouse = (e) => {
    if (isMobile) return;
    const rect = e.currentTarget.getBoundingClientRect();
    setPos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <li
      className="service-tile relative w-full px-8 py-8 border-b border-fg-2/30 flex flex-col md:flex-row justify-between group cursor-pointer hover:bg-bg-2/30 hover:outline outline-fg-2/10 duration-300"
      onMouseMove={handleMouse}
      onMouseEnter={() => {
        if (isMobile) return;
        else setActive(true);
      }}
      onMouseLeave={() => {
        if (isMobile) return;
        setActive(false);
      }}
    >
      <p className="text-2xl font-bold md:leading-12 leading-8">{title}</p>
      <p className="mt-4 md:mt-0 text-fg-2 w-full md:w-1/2 translate-y-0 md:translate-y-10 opacity-100 md:opacity-0 group-hover:translate-y-0 group-hover:opacity-100 duration-500 ease-in-out">
        {description}
      </p>
      <div
        className="pointer-events-none absolute w-100 aspect-video bg-cover bg-center bg-no-repeat transition-opacity duration-300"
        style={{
          transform: `translate(calc(${pos.x}px + 10%), calc(${pos.y}px + 10%))`,
          top: 0,
          left: 0,
          opacity: active ? 1 : 0,
          backgroundImage: `url(${image})`,
        }}
      />
    </li>
  );
};

export default ServiceTile;
