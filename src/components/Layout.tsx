import { Outlet } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";
<<<<<<< Updated upstream
=======
import Services from "./Services";
>>>>>>> Stashed changes

const Layout = () => {
  return (
    <>
      <Header />

      <main className="min-h-screen">
<<<<<<< Updated upstream
=======
        
>>>>>>> Stashed changes
        <Outlet />
      </main>

      <Footer />
    </>
  );
};

export default Layout;