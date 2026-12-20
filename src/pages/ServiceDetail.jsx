import { Link, useParams } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { projects } from "../data/ProjectsData";
import { serviceBySlug, serviceGroups } from "../data/servicesData";
import { serviceSeo, servicePath } from "../seo/serviceSeo";
import SeoHead from "../seo/SeoHead";
import CTASection from "./CTA";
import Footer from "./Footer";
import NotFound from "./NotFound";

const pill =
  "inline-block border border-white/40 px-4 py-2 font-mono text-xs sm:text-sm uppercase tracking-wide transition-colors hover:border-[#D9A08B] hover:text-[#D9A08B]";

export default function ServiceDetail() {
  const { slug } = useParams();
  const service = serviceBySlug[slug];
  if (!service) return <NotFound />;

  const group = serviceGroups.find((g) => g.id === service.group);
  const seo = serviceSeo(service);
  const related = service.related.map((s) => serviceBySlug[s]).filter(Boolean);
  const relatedProjects = service.projects.map((id) => projects.find((p) => p.id === id)).filter(Boolean);

  return (
    <main className="relative z-10 min-h-screen w-full bg-[#1c1c1c] font-sans text-white">
      <article className="mx-auto max-w-5xl px-5 pt-28 pb-20 sm:px-8 sm:pt-36 lg:px-12">
        <nav aria-label="Breadcrumb" className="font-mono text-[11px] uppercase tracking-[0.18em] text-gray-400 sm:text-xs">
          <ol className="flex flex-wrap items-center gap-2">
            <li><Link to="/" className="hover:text-[#D9A08B]">Home</Link></li>
            <li aria-hidden="true">/</li>
            <li><Link to="/services" className="hover:text-[#D9A08B]">Services</Link></li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-white">{service.name}</li>
          </ol>
        </nav>

        <p className="mt-10 font-mono text-xs uppercase tracking-[0.2em] text-[#D9A08B]">{group?.name}</p>
        <h1 className="mt-3 text-3xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">{service.h1}</h1>
        <p className="mt-6 max-w-3xl font-serif text-lg leading-relaxed text-white/90 sm:text-xl">{service.lead}</p>

        {service.sections.map((section) => (
          <section key={section.h2} className="mt-14 border-t border-white/20 pt-8 sm:mt-20">
            <h2 className="text-2xl font-bold tracking-tight text-[#D9A08B] sm:text-3xl">{section.h2}</h2>
            {section.paragraphs?.map((text) => (
              <p key={text.slice(0, 40)} className="mt-5 max-w-3xl font-serif text-base leading-relaxed text-white/90 sm:text-lg">
                {text}
              </p>
            ))}
            {section.items && (
              <div className="mt-8 grid gap-x-12 gap-y-8 sm:grid-cols-2">
                {section.items.map((item) => (
                  <div key={item.h3}>
                    <h3 className="font-mono text-sm font-semibold uppercase tracking-wide text-white sm:text-base">{item.h3}</h3>
                    <p className="mt-2 font-serif text-base leading-relaxed text-white/85 sm:text-lg">{item.text}</p>
                  </div>
                ))}
              </div>
            )}
          </section>
        ))}

        {relatedProjects.length > 0 && (
          <section className="mt-14 border-t border-white/20 pt-8 sm:mt-20">
            <h2 className="text-2xl font-bold tracking-tight text-[#D9A08B] sm:text-3xl">Related projects</h2>
            <ul className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {relatedProjects.map((p) => (
                <li key={p.id}>
                  <Link to={`/projects/${p.id}`} className="group block">
                    <div className="aspect-[4/3] w-full overflow-hidden bg-[#2a2a2a]">
                      <img
                        src={p.image}
                        alt={`${String(p.title).trim()}, ${String(p.location).trim()} — ${service.name.toLowerCase()} by Studio DNA`}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      />
                    </div>
                    <h3 className="mt-3 flex items-center gap-2 font-mono text-base font-semibold group-hover:text-[#D9A08B]">
                      {String(p.title).trim()}
                      <ArrowUpRight size={16} className="shrink-0" />
                    </h3>
                    <p className="mt-1 font-mono text-xs uppercase tracking-wide text-gray-400">{String(p.location).trim()}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section className="mt-14 border-t border-white/20 pt-8 sm:mt-20">
          <h2 className="text-2xl font-bold tracking-tight text-[#D9A08B] sm:text-3xl">Related services</h2>
          <ul className="mt-6 flex flex-wrap gap-3">
            {related.map((s) => (
              <li key={s.slug}><Link to={servicePath(s.slug)} className={pill}>{s.name}</Link></li>
            ))}
            <li><Link to="/services" className={pill}>All services</Link></li>
            <li><Link to="/projects" className={pill}>All projects</Link></li>
            <li><Link to="/contact" className={pill}>Contact Studio DNA</Link></li>
          </ul>
        </section>
      </article>

      <CTASection />
      <Footer />
      <SeoHead seo={seo} />
    </main>
  );
}
