import logo from "../assets/logo.png";
const Logo = () => {
  return (
    <div className="flex items-center gap-4 text-2xl font-bold text-fg-1">
      <div className="overflow-hidden rounded-xl pt-1 aspect-square bg-white">
        <img src={logo} alt="Logo" className="h-10 w-10" />
      </div>
      <p className="">
        Liora <span className="text-accent">Vita</span>
      </p>
    </div>
  );
};

export default Logo;
