import { FaFacebook, FaLinkedin, FaTwitter } from "react-icons/fa";
import "./Styles.css";

const Footer = () => {
  return (
    <footer className="announcement-bar">

      <div className="container mx-auto px-5 py-16 grid md:grid-cols-4 gap-10">

        <div>

          <h2 className="text-2xl font-bold mb-4">
            AVS
          </h2>

          <p className="text-gray-300">
            Delivering innovative IT and Business solutions for organizations worldwide.
          </p>

        </div>

        <div>

          <h3 className="font-semibold mb-4">
            Quick Links
          </h3>

          <ul className="space-y-2">

            <li>About</li>
            <li>Services</li>
            <li>Industries</li>
            <li>Careers</li>
            <li>Contact</li>

          </ul>

        </div>

        <div>

          <h3 className="font-semibold mb-4">
            Services
          </h3>

          <ul className="space-y-2">

            <li>Software Development</li>
            <li>Cloud</li>
            <li>Cyber Security</li>
            <li>Staffing</li>

          </ul>

        </div>

        <div>

          <h3 className="font-semibold mb-4">
            Follow Us
          </h3>

          <div className="flex gap-4 text-2xl">

            <FaFacebook />
            <FaLinkedin />
            <FaTwitter />

          </div>

        </div>

      </div>

      <div className="border-t border-slate-700 py-6 text-center text-sm">

        © 2026 AVS Allied Services Pvt Ltd. All Rights Reserved.

      </div>

    </footer>
  );
};

export default Footer;