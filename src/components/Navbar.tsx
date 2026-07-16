import { Link } from "react-router-dom";

const menu = [
  "Home",
  "About",
  "Services",
  "Industries",
  "Solutions",
  "Careers",
  "Resources",
  "Contact"
];

const Navbar = () => {
  return (
    <nav className="navbar-styles">

      {menu.map((item) => (
        <Link
          key={item}
          to="/"
          className="text-gray-700 hover:text-sky-700 font-medium"
        >
          {item}
        </Link>
      ))}

    </nav>
  );
};

export default Navbar;