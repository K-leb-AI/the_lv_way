import Logo from "./Logo";
import Button from "./Button";
import { useState } from "react";
import useEmail from "../emailStore";

const Navbar = (props) => {
  const [isOpen, setIsOpen] = useState(false);

  const { setEmailMessage, setSubject } = useEmail();

  const handleMenuClick = () => {
    if (isOpen) setIsOpen(false);
    else if (!isOpen) setIsOpen(true);
  };
  const links = [
    {
      name: "Home",
      link: "#home",
    },
    {
      name: "About",
      link: "#about",
    },
    {
      name: "Services",
      link: "#services",
    },
    {
      name: "Testimonials",
      link: "#testimonials",
    },
    {
      name: "Network",
      link: "#network",
    },
    {
      name: "Contact",
      link: "#contact",
    },
  ];
  return (
    <nav className="flex justify-between items-center border bg-white/40 border-fg-2/20 backdrop-blur-sm mx-10 md:mx-70 sticky top-6 z-1000 px-10 py-5 rounded-full">
      <Logo />
      <div
        className="aspect-square flex flex-col gap-1.5 md:hidden relative"
        onClick={handleMenuClick}
      >
        <div
          className={`w-8 rounded-xl h-1 bg-fg-1  ${isOpen && "rotate-45 translate-y-2.5"} duration-300`}
        />
        <div
          className={`w-8 rounded-xl h-1 bg-fg-1  ${isOpen && "opacity-0"} duration-300`}
        />
        <div
          className={`w-8 rounded-xl h-1 bg-fg-1  ${isOpen && "-rotate-45 -translate-y-2.5"} duration-300`}
        />
      </div>
      <ul
        className={`flex flex-col md:flex-row items-center gap-8 absolute md:relative -top-105 md:top-0 ${isOpen && "top-20"} left-0 w-full md:w-fit bg-white md:bg-transparent duration-300 py-10 md:py-0 shadow-sm md:shadow-none rounded-3xl`}
      >
        {links.map((link) => (
          <li className="">
            <a href={link.link}>{link.name}</a>
          </li>
        ))}
      </ul>

      <a
        href="#contact"
        className="hidden md:block"
        onClick={() => {
          setEmailMessage("Hello, I am interested in your services.");
          setSubject("Inquiry about services");
        }}
      >
        <Button
          title="Let's Talk"
          style="bg-fg-1 text-white hover:bg-accent duration-300"
        />
      </a>
    </nav>
  );
};

export default Navbar;
