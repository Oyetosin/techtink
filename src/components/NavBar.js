const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 w-full flex justify-between items-center px-10 py-6 bg-white z-50">
      <div className="text-2xl font-bold">
        tech<span className="text-orange-500">tink</span>
      </div>

      <ul className="flex gap-8 text-gray-700">
        <li className="text-orange-500">Home</li>
        <li>About Us</li>
        <li>Our Work</li>
        <li>Our Services</li>
        <li>Contact Us</li>
      </ul>
    </nav>
  );
};
export default Navbar;