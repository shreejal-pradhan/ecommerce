import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";

const footerSections = [
  {
    title: "Shop",
    links: ["Men", "Women", "Kids", "Accessories"],
  },
  {
    title: "Customer Care",
    links: ["Contact Us", "FAQ", "Shipping", "Returns"],
  },
  {
    title: "Company",
    links: ["About Us", "Careers", "Blog", "Press"],
  },
  {
    title: "Legal",
    links: ["Privacy Policy", "Terms of Service", "Cookies Policy", "License"],
  },
];

const Footer = () => {
  const handleSubmit = (event) => {
    event.preventDefault();
  };

  return (
    <footer className="border-t border-slate-200 bg-white">
      <section className="mx-auto w-[90%] max-w-4xl py-14 text-center">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-yellow-600">
          Newsletter
        </p>
        <h2 className="mt-3 text-3xl font-black text-slate-950">
          Stay in the loop
        </h2>
        <p className="mx-auto mt-3 max-w-2xl leading-7 text-slate-500">
          Subscribe to our newsletter for exclusive offers, new arrivals, and
          style inspiration.
        </p>

        <form
          className="mx-auto mt-7 flex max-w-xl flex-col gap-3 sm:flex-row"
          onSubmit={handleSubmit}
        >
          <input
            type="email"
            className="min-h-12 flex-1 rounded-md border border-slate-200 bg-slate-50 px-4 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-yellow-500 focus:bg-white"
            placeholder="Enter your email"
          />
          <button
            type="submit"
            className="flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-md bg-slate-950 px-5 text-sm font-bold text-white transition hover:bg-yellow-500 hover:text-slate-950"
          >
            Subscribe <FaArrowRight />
          </button>
        </form>
      </section>

      <section className="mx-auto grid w-[90%] max-w-7xl grid-cols-1 gap-10 border-t border-slate-200 py-12 sm:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-1">
          <Link to="/" className="text-3xl font-black tracking-wide">
            BLOOM<span className="text-yellow-500">SHOP</span>
          </Link>

          <p className="mt-4 text-sm leading-6 text-slate-500">
            Discover unique products that inspire your lifestyle. Quality
            craftsmanship meets modern design.
          </p>
        </div>

        {footerSections.map((section) => (
          <div key={section.title}>
            <h3 className="mb-4 text-sm font-black uppercase tracking-wide text-slate-950">
              {section.title}
            </h3>

            <ul className="space-y-3 text-sm text-slate-500">
              {section.links.map((link) => (
                <li key={link}>
                  <a href="#" className="transition hover:text-yellow-600">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      <div className="border-t border-slate-200 py-6">
        <p className="mx-auto w-[90%] max-w-7xl text-center text-sm text-slate-500 sm:text-left">
          © 2026 BLOOMSHOP. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
