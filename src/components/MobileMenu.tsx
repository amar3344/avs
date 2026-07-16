import { Link } from "react-router-dom";

interface Props {
  open: boolean;
}

const MobileMenu = ({ open }: Props) => {

  if (!open) return null;
  
  return (
    <div className="lg:hidden bg-white shadow-lg">

      <div className="flex flex-col">

        {[
          "Home",
          "About",
          "Services",
          "Industries",
          "Solutions",
          "Careers",
          "Resources",
          "Contact"
        ].map((item) => (
          <Link
            key={item}
            to="/"
            className="border-b px-5 py-4 hover:bg-gray-100"
          >
            {item}
          </Link>
        ))}

      </div>

    </div>
  );
};

export default MobileMenu;