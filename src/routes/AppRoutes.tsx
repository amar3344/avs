import { createBrowserRouter } from "react-router-dom";
import Layout from "../components/Layout/Layout";

const Home = () => <h1 className="p-10 text-3xl">Home</h1>;
const About = () => <h1 className="p-10 text-3xl">About</h1>;

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "about",
        element: <About />,
      },
    ],
  },
]);