import { FaPhoneAlt, FaEnvelope } from "react-icons/fa";
import "./Styles.css";

const AnnouncementBar = () => {
  return (
    <div className="announcement-bar">
      <div className="container mx-auto px-5 py-2 flex justify-between items-center">

        <div className="flex gap-6 contact-info">

          <div className="flex items-center gap-2 icon">
            <FaPhoneAlt size={12}/>
            <span>+91 9876543210</span>
          </div>

          <div className="flex items-center gap-2 icon">
            <FaEnvelope size={12}/>
            <span>info@avsalliedservices.com</span>
          </div>

        </div>

        <div className="flex items-center gap-5">

          <span>Serving Businesses Across India</span>

          <button className="bg-cyan-500 hover:bg-cyan-600 px-4 py-2 rounded-md">
            Book Free Consultation
          </button>

        </div>

      </div>
    </div>
  );
};

export default AnnouncementBar;