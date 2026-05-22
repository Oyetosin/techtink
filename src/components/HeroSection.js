const HeroSection = () => {
  return (
    <section className="h-screen flex items-center justify-between px-10 pt-24 bg-white">
      
      {/* Left Text */}
      <div className="max-w-xl">
        <h1 className="text-6xl font-bold leading-tight">
          We Don&apos;t <span className="text-orange-500">Think</span><br />
          Like Others
        </h1>
      </div>

      {/* Right Image */}
      <div className="w-1/2 flex justify-end">
        <img
          src="/hero-graphic.png"
          alt="hero"
          className="w-[80%]"
        />
      </div>

    </section>
  );
};
export default HeroSection;