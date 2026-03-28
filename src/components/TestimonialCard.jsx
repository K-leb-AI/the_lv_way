const TestimonialCard = (props) => {
  return (
    <div className="px-10 py-8 rounded-3xl bg-card relative mx-5 flex flex-col justify-between">
      <div className="flex gap-5 items-center relative z-10">
        <div className="aspect-square w-20 rounded-3xl bg-accent"></div>
        <div className="flex flex-col">
          <p className="text-3xl font-bold">{props.name}</p>
          <p className="text-fg-2">{props.title}</p>
        </div>
      </div>
      <p className="italic text-fg-2 mt-8 text-lg min-h-28">
        {props.description}
      </p>

      <div className="absolute -top-40 right-10 font-biz text-[160px] rotate-180 text-[#D9D9D9]/50 z-0"></div>
    </div>
  );
};

export default TestimonialCard;
