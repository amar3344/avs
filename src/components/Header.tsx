import { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";

import AnnouncementBar from "./AnnouncementBar";
import Navbar from "./Navbar";
import MobileMenu from "./MobileMenu";

const Header = () => {

  const [open, setOpen] = useState(false);

  return (
    <header className="">

      <AnnouncementBar />

      <div className="">

        <div className="">

          <h2 className="">
            AVS
          </h2>

          <Navbar />

          <button
            className="hidden lg:block bg-sky-700 text-white px-5 py-3 rounded-lg hover:bg-sky-800"
          >
            Get Started
          </button>

          <button
            className="lg:hidden"
            onClick={() => setOpen(!open)}
          >
            {open ? <FaTimes size={25}/> : <FaBars size={25}/>}
          </button>

        </div>

      </div>

      <MobileMenu open={open}/>

    </header>
  );
};

export default Header;