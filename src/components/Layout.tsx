import { useLocation } from "react-router-dom";
import Navbar from "./Navbar";
import ConvocationPopup from "./ConvocationPopup";

const Layout = ({ children }: { children: React.ReactNode }) => {
  const location = useLocation();
  const isHome = location.pathname === "/";

  return (
    <>
      <Navbar />
      <main className="pt-12 lg:pt-[6.5rem]">{children}</main>
      {isHome && <ConvocationPopup />}
    </>
  );
};

export default Layout;
