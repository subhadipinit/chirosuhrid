import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Link } from "react-router-dom";
import { HeroSection } from "@/components/sections/HeroSection";
import { useCMS } from "@/context/CMSContext";
import { safeHref } from "@/lib/sanitize";

const Manifesto = () => {
  const { siteContent } = useCMS();
  const m = siteContent.manifesto;

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Header isLight={true} />

      <main className="flex-1">
        <HeroSection
          title={
            <>
              {m.hero.title}{" "}
              <span className="text-primary-dark">{m.hero.highlightWord}</span>
            </>
          }
          description={m.hero.description}
          image={m.hero.image}
          alt="Founding Manifesto"
          className="from-secondary/90 via-secondary/80 to-secondary/70"
        />

        <section className="py-20 md:py-40">
          <div className="container mx-auto px-6 md:px-10">
            <div className="max-w-4xl mx-auto">
              <div className="mb-20">
                <span className="text-[10px] font-black uppercase tracking-[0.4em] text-primary-dark mb-6 block">
                  {m.originEyebrow}
                </span>
                <h2 className="text-5xl md:text-8xl font-black tracking-tightest text-secondary uppercase leading-[1.1] mb-12">
                  {m.originHeadingTop} <br />
                  <span className="text-primary-dark">{m.originHeadingHighlight}</span>
                </h2>
                <div className="h-px w-20 bg-primary-dark mb-12" />
              </div>

              <div className="prose prose-xl prose-slate max-w-none">
                <p className="text-2xl md:text-3xl font-medium text-secondary leading-relaxed mb-12 italic border-l-4 border-primary-dark pl-8 py-2">
                  "{m.openingQuote}"
                </p>

                <div className="space-y-16 text-lg md:text-xl text-secondary/70 leading-relaxed font-medium">
                  {m.chapters.map((chapter, idx) => (
                    <div key={idx} className="space-y-6">
                      <h3 className="text-3xl font-black text-secondary tracking-tightest uppercase italic">
                        {chapter.heading}
                      </h3>
                      {chapter.paragraphs.map((p, pIdx) => (
                        <p key={pIdx}>{p}</p>
                      ))}
                      {chapter.bullets.length > 0 && (
                        <ul className="list-disc pl-6 space-y-4 marker:text-primary-dark">
                          {chapter.bullets.map((b, bIdx) => (
                            <li key={bIdx}>
                              <strong>{b.label}:</strong> {b.text}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </div>

                <div className="mt-32 p-12 bg-[#F9FAFB] rounded-huge border border-secondary/5 text-center">
                  <h4 className="text-2xl font-black tracking-tightest text-secondary mb-4 uppercase">
                    {m.ctaTitle}
                  </h4>
                  <p className="text-secondary/50 font-medium mb-10">{m.ctaDescription}</p>
                  <div className="flex flex-col sm:flex-row gap-6 justify-center">
                    <Link
                      to={safeHref(m.ctaPrimaryHref, { fallback: "/volunteer" })}
                      className="px-10 py-5 bg-secondary text-white rounded-full font-black uppercase tracking-widest text-[11px] hover:bg-primary-dark transition-all shadow-xl"
                    >
                      {m.ctaPrimaryText}
                    </Link>
                    <Link
                      to={safeHref(m.ctaSecondaryHref, { fallback: "/donate" })}
                      className="px-10 py-5 border-2 border-secondary/10 text-secondary rounded-full font-black uppercase tracking-widest text-[11px] hover:bg-secondary/5 transition-all"
                    >
                      {m.ctaSecondaryText}
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Manifesto;
