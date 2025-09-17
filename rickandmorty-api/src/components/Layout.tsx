import { Outlet } from "react-router-dom";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { SocialComponent } from "./SocialComponent";
import logo from "../assets/logo.png";
import facebook from "../assets/facebook.svg";
import instagram from "../assets/instagram.svg";
import linkedin from "../assets/linkedin.svg";

const Layout = () => 
  <>
    <Navbar
      logo={logo}
      labels={["Home", "Personaggi"]}
      paths={["/", "/personaggi"]}
    />
    <main>
      <Outlet></Outlet>
    </main>
    <Footer location={""} episodes={""}>
      <SocialComponent imagesSocial={[facebook, instagram, linkedin]} />
    </Footer>
  </>;
;
export default Layout