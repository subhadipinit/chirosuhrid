import { useParams, Link } from "react-router-dom";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { MapPin, Phone, Mail, Clock, ArrowRight, Heart, Quote, BookOpen } from "lucide-react";
import { resolveIcon } from "@/lib/icons";
import { sanitizeEmailAddress, sanitizeTel } from "@/lib/sanitize";
import { HeroSection } from "@/components/sections/HeroSection";
import { StatsSection } from "@/components/sections/StatsSection";
import { GallerySection } from "@/components/sections/GallerySection";
import { centersData } from "@/data/centers";
import { useCMS } from "@/context/CMSContext";
import NotFound from "./NotFound";

interface CenterDetailProps {
  centerId?: string;
}

const CenterDetail = ({ centerId }: CenterDetailProps) => {
  const params = useParams<{ id?: string }>();
  const targetId = (centerId || params.id || "").toLowerCase();
  const { centers, siteContent } = useCMS();
  const cp = siteContent.centersPage;

  const findCenter = (list: typeof centers) =>
    list.find((c) => {
      const cid = c.id.toLowerCase();
      if (cid === targetId) return true;
      if ((targetId === "narsa" || targetId === "nasra") && (cid === "narsa" || cid === "nasra")) {
        return true;
      }
      return false;
    });

  const center = findCenter(centers) || findCenter(centersData);

  if (!center) {
    return <NotFound />;
  }

  const normalizedKey =
    center.id.toLowerCase() === "nasra" || center.id.toLowerCase() === "narsa"
      ? "narsa"
      : center.id.toLowerCase() === "midnapore"
      ? "midnapore"
      : center.id.toLowerCase() === "gama"
      ? "gama"
      : "custom";

  const heroDescription =
    normalizedKey === "midnapore"
      ? cp.detailHeroDescriptions.midnapore
      : normalizedKey === "narsa"
      ? cp.detailHeroDescriptions.narsa
      : normalizedKey === "gama"
      ? cp.detailHeroDescriptions.gama
      : center.description;

  const aboutEyebrow =
    normalizedKey === "midnapore"
      ? cp.detailSectionLabels.aboutEyebrowMidnapore
      : normalizedKey === "narsa"
      ? cp.detailSectionLabels.aboutEyebrowNarsa
      : normalizedKey === "gama"
      ? cp.detailSectionLabels.aboutEyebrowGama
      : center.location.toUpperCase();

  const galleryTitle =
    normalizedKey === "midnapore"
      ? cp.detailSectionLabels.galleryTitleMidnapore
      : normalizedKey === "narsa"
      ? cp.detailSectionLabels.galleryTitleNarsa
      : normalizedKey === "gama"
      ? cp.detailSectionLabels.galleryTitleGama
      : `${center.name} Gallery`;

  const gallerySubtitle =
    normalizedKey === "midnapore"
      ? cp.detailSectionLabels.gallerySubtitleMidnapore
      : normalizedKey === "narsa"
      ? cp.detailSectionLabels.gallerySubtitleNarsa
      : normalizedKey === "gama"
      ? cp.detailSectionLabels.gallerySubtitleGama
      : `Moments and community highlights from ${center.name}`;

  const safePhone = sanitizeTel(center.contact?.phone);
  const safeEmail = sanitizeEmailAddress(center.contact?.email);

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Header isLight={true} />

      <main className="flex-1">
        {/* Hero Section */}
        <HeroSection
          title={center.name}
          description={heroDescription}
          image={center.image}
          alt={center.name}
          className="from-primary/90 via-primary/80 to-primary-light/70"
        />

        {/* Stats Section */}
        {center.stats && center.stats.length > 0 && <StatsSection stats={center.stats} />}

        {/* About Center */}
        <section className="py-20 md:py-32">
          <div className="container mx-auto px-6 md:px-10">
            <div className="grid lg:grid-cols-12 gap-16 items-start">
              <div className="lg:col-span-5">
                <span className="text-[10px] font-black uppercase tracking-[0.4em] text-primary-dark mb-4 block">
                  {aboutEyebrow}
                </span>
                <h2 className="text-5xl md:text-7xl font-black tracking-tightest text-secondary uppercase leading-[0.85] mb-8">
                  {cp.detailSectionLabels.aboutHeading}
                </h2>
              </div>
              <div className="lg:col-span-7">
                <div className="space-y-8">
                  {center.longDescription.map((p, idx) => (
                    <p key={idx} className="text-xl text-secondary/60 font-medium leading-relaxed">
                      {p}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Center Programs */}
        {center.programs && center.programs.length > 0 && (
          <section className="py-20 md:py-32 bg-[#F9FAFB]">
            <div className="container mx-auto px-6 md:px-10">
              <div className="mb-20">
                <span className="text-[10px] font-black uppercase tracking-[0.4em] text-primary-dark mb-4 block text-center">
                  {cp.detailSectionLabels.programsEyebrow}
                </span>
                <h2 className="text-5xl md:text-8xl font-black tracking-tightest text-secondary uppercase leading-[0.85] text-center">
                  {cp.detailSectionLabels.programsHeading}
                </h2>
              </div>

              <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
                {center.programs.map((program, idx) => {
                  const Icon = resolveIcon(program.icon, program.iconName, BookOpen);
                  return (
                    <div
                      key={idx}
                      className="bg-white p-10 rounded-huge border border-secondary/5 group hover:shadow-2xl transition-all duration-700"
                    >
                      <div className="flex items-start gap-6">
                        <div className="p-4 rounded-2xl bg-primary/5 text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-500">
                          <Icon size={24} />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-2xl font-black tracking-tightest text-secondary mb-4 uppercase">
                            {program.title}
                          </h3>
                          <p className="text-secondary/60 font-medium leading-relaxed mb-8">
                            {program.description}
                          </p>
                          {program.timing && (
                            <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-primary">
                              <Clock size={14} />
                              <span>{program.timing}</span>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        )}

        {/* Success Story Section */}
        {center.successStory && (
          <section className="py-20 md:py-40">
            <div className="container mx-auto px-6 md:px-10">
              <div className="max-w-4xl mx-auto text-center">
                <div className="relative inline-block mb-12">
                  <Quote className="text-primary/10 absolute -top-8 -left-12 w-24 h-24 -z-10" />
                  <h2 className="text-4xl md:text-6xl font-black tracking-tightest text-secondary uppercase leading-[0.9] relative z-10">
                    Impact <br /> Story
                  </h2>
                </div>
                <blockquote className="text-2xl md:text-3xl font-medium text-secondary/60 leading-relaxed mb-12 italic">
                  "{center.successStory.quote}"
                </blockquote>
                <div className="flex items-center justify-center gap-6">
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                    <Heart size={32} />
                  </div>
                  <div className="text-left">
                    <p className="text-xl font-black text-secondary leading-none mb-1">
                      {center.successStory.author}
                    </p>
                    {center.successStory.role && (
                      <p className="text-[10px] font-black uppercase tracking-widest text-secondary/40">
                        {center.successStory.role}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Gallery Section */}
        {center.gallery && center.gallery.length > 0 && (
          <GallerySection
            title={galleryTitle}
            subtitle={gallerySubtitle}
            images={center.gallery}
          />
        )}

        {/* Visit Us Section */}
        <section className="py-20 md:py-32">
          <div className="container mx-auto px-6 md:px-10">
            <div className="bg-secondary rounded-huge p-12 md:p-24 text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 w-1/2 h-full bg-primary/5 -skew-x-12 translate-x-1/4" />

              <div className="relative z-10 grid lg:grid-cols-2 gap-20 items-center">
                <div>
                  <h2 className="text-4xl md:text-6xl font-black tracking-tightest leading-[0.9] mb-12 uppercase">
                    {cp.detailSectionLabels.visitTitle}
                  </h2>

                  <div className="space-y-8">
                    <div className="flex gap-6">
                      <div className="p-3 rounded-xl bg-white/5 h-fit">
                        <MapPin size={20} className="text-primary" />
                      </div>
                      <div>
                        <p className="text-[10px] font-black uppercase tracking-widest text-white/30 mb-1">
                          Address
                        </p>
                        <p className="text-xl font-medium">
                          {center.contact?.address || center.location}
                        </p>
                      </div>
                    </div>

                    {center.contact?.phone && (
                      <div className="flex gap-6">
                        <div className="p-3 rounded-xl bg-white/5 h-fit">
                          <Phone size={20} className="text-primary" />
                        </div>
                        <div>
                          <p className="text-[10px] font-black uppercase tracking-widest text-white/30 mb-1">
                            Inquiries
                          </p>
                          {safePhone ? (
                            <a
                              href={`tel:${safePhone}`}
                              className="text-xl font-medium hover:text-primary-light transition-colors"
                            >
                              {center.contact.phone}
                            </a>
                          ) : (
                            <p className="text-xl font-medium">{center.contact.phone}</p>
                          )}
                        </div>
                      </div>
                    )}

                    {center.contact?.email && (
                      <div className="flex gap-6">
                        <div className="p-3 rounded-xl bg-white/5 h-fit">
                          <Mail size={20} className="text-primary" />
                        </div>
                        <div>
                          <p className="text-[10px] font-black uppercase tracking-widest text-white/30 mb-1">
                            Support Email
                          </p>
                          {safeEmail ? (
                            <a
                              href={`mailto:${safeEmail}`}
                              className="text-xl font-medium hover:text-primary-light transition-colors"
                            >
                              {center.contact.email}
                            </a>
                          ) : (
                            <p className="text-xl font-medium">{center.contact.email}</p>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                <div className="bg-white/5 backdrop-blur-md p-10 rounded-huge border border-white/10">
                  <h3 className="text-2xl font-black tracking-tightest uppercase mb-8 flex items-center gap-3">
                    <Clock size={20} className="text-primary" /> Center Hours
                  </h3>
                  <div className="space-y-6">
                    {(center.contact?.hours || []).map((h, i) => (
                      <div
                        key={i}
                        className="flex justify-between items-center border-b border-white/5 pb-4"
                      >
                        <span className="text-white/40 font-black uppercase tracking-widest text-[10px]">
                          {h.days}
                        </span>
                        <span className="font-medium">{h.time}</span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-12 space-y-4">
                    <Button
                      asChild
                      className="w-full bg-primary hover:bg-primary-dark text-white font-black uppercase tracking-widest text-[11px] py-6 h-auto rounded-full shadow-xl transition-all"
                    >
                      <Link to="/volunteer" className="inline-flex items-center justify-center gap-3">
                        Join This Center <ArrowRight size={16} />
                      </Link>
                    </Button>
                    <Button
                      asChild
                      variant="outline"
                      className="w-full border-white/10 hover:bg-white/5 text-white font-black uppercase tracking-widest text-[11px] py-6 h-auto rounded-full transition-all"
                    >
                      <Link to="/contact">Partner with us</Link>
                    </Button>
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

export default CenterDetail;
