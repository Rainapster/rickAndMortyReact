import { NavLink } from "react-router-dom";
import type { NavbarProps } from "../models/navbar.model";

export const Navbar = ({ logo, labels, paths }: NavbarProps) => (
  <div className="navBar">
    <NavLink to="/" aria-label="Home">
        <img className="navbarLogo" src={logo} alt="" />
    </NavLink>

    {labels.map((label, index) => {
      return (
        <NavLink key={label} to={paths[index]} className={({ isActive }: { isActive: boolean }) => (isActive ? 'text-red' : 'text-white')}>
          {label}
        </NavLink>
      );
    })}
  </div>
);
