import { useState } from "react";
import { Link } from "react-router-dom";
import Search from "./Search";
import { FaSearch } from "react-icons/fa";
import { FaBars, FaCartShopping } from "react-icons/fa6";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const cartCount = 0;

  const toggleSearch = () => {
    setSearchOpen((isOpen) => !isOpen);
    setMenuOpen(false);
  };

  const toggleMenu = () => {
    setMenuOpen((isOpen) => !isOpen);
    setSearchOpen(false);
  };

  return (
    <nav className="fixed top-0 z-50 w-full border-b border-slate-200 bg-white/95 px-5 py-4 shadow-sm backdrop-blur md:px-16 lg:px-24 xl:px-32">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
        <Link to="/" className="text-3xl font-black tracking-wide sm:text-4xl">
          BLOOM<span className="text-yellow-500">SHOP</span>
        </Link>

        <div className="hidden items-center gap-8 sm:flex">
          <a
            href="#"
            className="text-base font-medium text-slate-700 transition hover:text-yellow-600"
          >
            Contact
          </a>
        </div>

        <div className="hidden items-center gap-8 sm:flex">
          <Search />
        </div>

        <div className="hidden items-center gap-8 sm:flex">
          <button className="relative cursor-pointer" aria-label="Cart">
            <FaCartShopping
              className="text-2xl text-yellow-500"
              aria-hidden="true"
            />

            <span className="absolute -right-3 -top-2 flex h-4.5 w-4.5 items-center justify-center rounded-full bg-yellow-900 text-xs text-white">
              {cartCount}
            </span>
          </button>

          <button className="cursor-pointer rounded-full px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-yellow-100 hover:text-yellow-700">
            Signup
          </button>

          <button className="cursor-pointer rounded-full bg-yellow-400 px-5 py-2 text-sm font-bold text-slate-950 transition hover:bg-yellow-500">
            SignIn
          </button>
        </div>

        <div className="flex items-center gap-5 sm:hidden">
          <button onClick={toggleSearch} aria-label="Search">
            <FaSearch />
          </button>

          <button onClick={toggleMenu} aria-label="Menu" className="text-xl">
            <FaBars />
          </button>

          <button className="relative cursor-pointer" aria-label="Cart">
            <FaCartShopping className="text-2xl text-yellow-500" />

            <span className="absolute -right-3 -top-2 flex h-4.5 w-4.5 items-center justify-center rounded-full bg-yellow-900 text-xs text-white">
              {cartCount}
            </span>
          </button>
        </div>

        <div
          className={`${
            searchOpen ? "flex" : "hidden"
          } absolute left-0 top-full w-full flex-col justify-center gap-2 bg-white px-5 py-4 text-sm shadow-md sm:hidden`}
        >
          <Search />
        </div>

        <div
          className={`${
            menuOpen ? "flex" : "hidden"
          } absolute left-0 top-full w-full flex-col items-start gap-3 bg-white px-5 py-4 text-sm shadow-md sm:hidden`}
        >
          <a href="#" className="font-semibold text-slate-700">
            Contact
          </a>
          <button className="cursor-pointer rounded-full px-4 py-2 font-semibold text-slate-700 transition hover:bg-yellow-100 hover:text-yellow-700">
            Signup
          </button>

          <button className="cursor-pointer rounded-full bg-yellow-400 px-5 py-2 font-bold text-slate-950 transition hover:bg-yellow-500">
            SignIn
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
