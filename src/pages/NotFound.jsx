import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import Footer from "./Footer";

// Shown for any address that is not a real page. Marked noindex so search engines
// do not keep such addresses.
export default function NotFound() {
  return (
    <main className="relative z-10 min-h-screen w-full bg-[#1c1c1c] font-sans text-white">
      <section className="mx-auto max-w-3xl px-6 pt-40 pb-24 text-center">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#D9A08B]">Error 404</p>
        <h1 className="mt-4 text-3xl sm:text-5xl font-extrabold tracking-tight">Page not found</h1>
        <p className="mt-6 font-serif text-lg text-white/90">
          The page you are looking for does not exist or has moved. These pages may help:
        </p>
        <ul className="mt-8 flex flex-wrap justify-center gap-3 font-mono text-sm uppercase tracking-wide">
          {[["/", "Home"], ["/services", "Services"], ["/projects", "Projects"], ["/contact", "Contact"]].map(([to, label]) => (
            <li key={to}>
              <Link to={to} className="inline-block border border-white/40 px-5 py-2.5 transition-colors hover:border-[#D9A08B] hover:text-[#D9A08B]">
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <Footer />
      <Helmet>
        <title>Page not found | Studio DNA</title>
        <meta name="robots" content="noindex, follow" />
      </Helmet>
    </main>
  );
}
