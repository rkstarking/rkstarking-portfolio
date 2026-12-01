function Navbar() {
  return (
    <ul className="w-4/5 mx-auto flex justify-around items-center bg-cream h-19 shadow-xl shadow-espresso/10 text-espresso font-bold rounded-b-2xl">
      <li>
        <a href="/">Home</a>
      </li>
      <li>
        <a href="/about">About Me</a>
      </li>
      <li>
        <a href="/projects">Projects</a>
      </li>
      <li>
        <a href="/contact">Contact Me</a>
      </li>
    </ul>
  );
}

export default Navbar;
