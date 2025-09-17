import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer.tsx";
import { SocialComponent } from "./components/SocialComponent.tsx";

//import dei css
import "./index.css";
import "./components/Navbar.css";
import "./components/Footer.css";
import "./components/SocialComponent.css";

//import assets loghi ecc
import logo from "./assets/logo.png";
import facebook from "./assets/facebook.svg";
import instagrma from "./assets/instagram.svg";
import linkedin from "./assets/linkedin.svg";
import App from "./App.tsx";
import { BrowserRouter } from "react-router-dom";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <Navbar
        logo={logo}
        labels={["Home", "Personaggi"]}
        paths={["/", "/personaggi"]}
      ></Navbar>
      <App />
      <Footer location={""} episodes={""}>
        <SocialComponent imagesSocial={[facebook, instagrma, linkedin]} />
      </Footer>
    </BrowserRouter>
  </StrictMode>
);
