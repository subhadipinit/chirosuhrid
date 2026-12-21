import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import QRCode from "qrcode";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { CounterDisplay } from "@/components/CounterDisplay";
import { safeAssetUrl } from "@/lib/sanitize";
import {
  Heart,
  GraduationCap,
  TrendingUp,
  CheckCircle2,
  IndianRupee,
  ArrowRight,
  Shield,
  Copy,
  Check,
  Building2,
  Smartphone,
  ExternalLink,
  ShieldCheck
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { toast } from "sonner";
import { HeroSection } from "@/components/sections/HeroSection";
import { useCMS } from "@/context/CMSContext";
import { resolveIcon } from "@/lib/icons";

const TONE_MAP: Record<"blue" | "rose" | "purple" | "emerald", { gradient: string; iconColor: string }> = {
  blue: { gradient: "from-blue-500/10 to-blue-500/5", iconColor: "text-blue-500" },
  rose: { gradient: "from-rose-500/10 to-rose-500/5", iconColor: "text-rose-500" },
  purple: { gradient: "from-purple-500/10 to-purple-500/5", iconColor: "text-purple-500" },
  emerald: { gradient: "from-emerald-500/10 to-emerald-500/5", iconColor: "text-emerald-600" },
};

const quickAmounts = ["500", "1000", "2500", "5000", "15000"];

const Donate = () => {
  const { siteSettings, siteContent } = useCMS();
  const d = siteContent.donatePage;
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedAmount, setSelectedAmount] = useState<string>("5000");
  const [customAmount, setCustomAmount] = useState<string>("5000");
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [paymentTab, setPaymentTab] = useState<"upi" | "bank">("upi");
  const [generatedQrUrl, setGeneratedQrUrl] = useState<string>("");

  const handleOpenModal = (amount?: string) => {
    if (amount) {
      setSelectedAmount(amount);
      setCustomAmount(amount);
    }
    setIsModalOpen(true);
  };

  const handleCopy = async (text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(label);
      toast.success(`${label} copied to clipboard!`);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      toast.error(`Could not copy ${label}. Please copy it manually.`);
    }
  };

  const handleCopyAllBank = () => {
    const fullText = [
      `${siteSettings.accountName} - Bank Contribution Details`,
      `Account Name: ${siteSettings.accountName}`,
      `Account Number: ${siteSettings.accountNumber}`,
      `Bank Name: ${siteSettings.bankName}`,
      `IFSC Code: ${siteSettings.ifscCode}`,
      `Branch: ${siteSettings.branch}`,
      `UPI ID: ${siteSettings.upiId}`,
      siteSettings.taxExemption ? `Tax Benefit: ${siteSettings.taxExemption}` : ""
    ].filter(Boolean).join("\n");
    void handleCopy(fullText, "All Bank Details");
  };

  const rawNumeric = Number(customAmount || selectedAmount);
  const activeAmount = Number.isFinite(rawNumeric) && rawNumeric >= 1 ? Math.floor(rawNumeric) : 1000;
  const isAmountValid = !customAmount || (Number.isFinite(Number(customAmount)) && Number(customAmount) >= 1);
  const upiDeepLink = `upi://pay?pa=${encodeURIComponent(siteSettings.upiId)}&pn=${encodeURIComponent(siteSettings.accountName)}&am=${activeAmount}&cu=INR&tn=Donation%20to%20Chirosuhrid%20Foundation`;

  const customUploadedQr =
    siteSettings.upiQrImage && !siteSettings.upiQrImage.includes("api.qrserver.com")
      ? safeAssetUrl(siteSettings.upiQrImage, { allowImageDataUrl: true })
      : "";

  useEffect(() => {
    if (customUploadedQr || !isModalOpen || !siteSettings.upiId) return;
    let active = true;
    QRCode.toDataURL(upiDeepLink, { width: 220, margin: 1 })
      .then((url) => {
        if (active) setGeneratedQrUrl(url);
      })
      .catch(() => {
        if (active) setGeneratedQrUrl("");
      });
    return () => {
      active = false;
    };
  }, [upiDeepLink, customUploadedQr, isModalOpen, siteSettings.upiId]);

  const activeQrSrc = customUploadedQr || generatedQrUrl;

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Header isLight={true} />

      <main className="flex-1">
        {/* Hero Section */}
        <HeroSection 
          title={<>{d.hero.title} <span className="text-primary-dark">{d.hero.highlightWord}</span></>}
          description={d.hero.description}
          image={d.hero.image}
          alt="Donate"
          className="from-primary/90 via-primary/80 to-primary-light/70"
        >
           <div className="mt-12 flex justify-center">
              <Button 
                onClick={() => handleOpenModal("5000")}
                size="huge" 
                className="bg-white text-secondary hover:bg-white/90 font-black uppercase tracking-widest text-[11px] px-16 py-6 h-auto rounded-full shadow-2xl transition-all scale-110"
              >
                {d.heroButtonText}
              </Button>
           </div>
        </HeroSection>

        {/* Quick Numbers */}
        <section className="py-20 md:py-32 border-b border-secondary/5">
          <div className="container mx-auto px-6 md:px-10">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
              {d.quickStats.map((stat, i) => (
                <div key={i} className="text-center group">
                   <CounterDisplay value={stat.value} className="text-5xl md:text-7xl font-black tracking-tightest text-secondary group-hover:text-primary transition-colors" />
                   <p className="text-[10px] font-black uppercase tracking-[0.3em] text-secondary/40 mt-4">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Donation Tiers */}
        <section className="py-20 md:py-40 bg-[#F9FAFB]">
          <div className="container mx-auto px-6 md:px-10">
            <div className="text-center mb-24">
               <span className="text-[10px] font-black uppercase tracking-[0.4em] text-primary mb-4 block">
                 {d.tiersEyebrow}
               </span>
               <h2 className="text-4xl md:text-8xl font-black tracking-tightest leading-[0.85] uppercase text-secondary">
                 {d.tiersTitle}
               </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto">
              {d.tiers.map((option, idx) => (
                <div 
                  key={idx} 
                  className={`relative p-12 rounded-huge transition-all duration-700 group hover:shadow-2xl overflow-hidden ${
                    option.featured 
                    ? "bg-secondary text-white scale-105 z-10" 
                    : "bg-white text-secondary border border-secondary/5"
                  }`}
                >
                  {option.featured && (
                    <div className="absolute top-0 right-0 p-6">
                       <TrendingUp className="text-primary" size={32} />
                    </div>
                  )}
                  
                  <div className="relative z-10">
                    <div className="flex items-center gap-2 mb-8">
                      <IndianRupee size={24} className="text-primary" />
                      <span className="text-5xl font-black tracking-tightest">{option.amount}</span>
                    </div>
                    
                    <h3 className="text-2xl font-black tracking-tightest uppercase mb-6">{option.title}</h3>
                    <p className={`font-medium mb-12 ${option.featured ? "text-white/60" : "text-secondary/50"}`}>
                      {option.impact}
                    </p>
                    
                    <Button 
                      onClick={() => handleOpenModal(option.amount)}
                      className={`w-full py-6 rounded-full font-black uppercase tracking-widest text-[11px] h-auto transition-all ${
                        option.featured 
                        ? "bg-primary text-white hover:bg-primary-dark shadow-xl" 
                        : "bg-secondary/5 text-secondary hover:bg-secondary hover:text-white"
                      }`}
                    >
                      Donate now
                    </Button>
                  </div>
                  
                  {option.featured && (
                    <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
                  )}
                </div>
              ))}
            </div>

            <div className="mt-20 text-center">
               <button 
                 onClick={() => handleOpenModal("")}
                 className="text-secondary/40 hover:text-secondary font-black uppercase tracking-widest text-[10px] transition-all flex items-center gap-4 mx-auto"
               >
                 {d.customAmountLabel} <ArrowRight size={14} />
               </button>
            </div>
          </div>
        </section>

        {/* Impact Areas */}
        <section className="py-20 md:py-40">
           <div className="container mx-auto px-6 md:px-10">
              <div className="grid lg:grid-cols-2 gap-24 items-center">
                 <div>
                    <span className="text-[10px] font-black uppercase tracking-[0.4em] text-primary mb-4 block">
                      {d.whereEyebrow}
                    </span>
                    <h2 className="text-5xl md:text-7xl font-black tracking-tightest text-secondary uppercase leading-[0.85] mb-12">
                      {d.whereTitle}
                    </h2>
                    <p className="text-xl text-secondary/50 font-medium leading-relaxed mb-12 max-w-xl">
                      {d.whereDescription}
                    </p>
                    <div className="grid grid-cols-3 gap-8">
                       {d.trustFactors.map((f, i) => {
                         const Icon = resolveIcon(undefined, f.iconName, Shield);
                         return (
                        <div key={i} className="space-y-4 flex flex-col items-center text-center">
                              <div className="w-12 h-12 rounded-2xl bg-secondary/5 flex items-center justify-center text-primary mx-auto">
                                 <Icon size={20} />
                              </div>
                              <h4 className="font-black text-secondary uppercase tracking-tight text-xs leading-none">{f.title}</h4>
                              <p className="text-[8px] md:text-[10px] text-secondary/40 font-medium">{f.desc}</p>
                           </div>
                         );
                       })}
                    </div>
                 </div>

                 <div className="space-y-8">
                    {d.impactAreas.map((area, idx) => {
                      const Icon = resolveIcon(undefined, area.iconName, GraduationCap);
                      const tone = TONE_MAP[area.tone] || TONE_MAP.blue;
                      return (
                        <div key={idx} className={`p-10 rounded-huge bg-gradient-to-br ${tone.gradient} border border-secondary/5 group hover:shadow-xl transition-all duration-700`}>
                           <div className="flex gap-8 items-start">
                              <div className={`p-4 rounded-[2rem] bg-white shadow-sm transition-transform group-hover:scale-110 ${tone.iconColor}`}>
                                 <Icon size={28} />
                              </div>
                              <div className="flex-1">
                                 <h3 className="text-2xl font-black tracking-tightest text-secondary uppercase mb-3">{area.title}</h3>
                                 <p className="text-sm text-secondary/50 font-medium mb-6">{area.description}</p>
                                 <div className="flex flex-wrap gap-4">
                                    {area.examples.map((ex, i) => (
                                      <div key={i} className="flex items-center gap-2 text-[9px] font-black uppercase tracking-widest text-primary">
                                         <CheckCircle2 size={12} />
                                         {ex}
                                      </div>
                                    ))}
                                 </div>
                              </div>
                           </div>
                        </div>
                      );
                    })}
                 </div>
              </div>
           </div>
        </section>

        {/* Ways to Make an Impact */}
        <section className="py-20 md:py-40 bg-white">
          <div className="container mx-auto px-6 md:px-10">
            <h2 className="text-4xl md:text-5xl font-black tracking-tightest text-secondary uppercase mb-16 px-4">
              {d.waysSectionTitle}
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
              {/* Corporate Partnerships */}
              <div className="md:col-span-8 group relative bg-white border border-secondary/5 rounded-huge overflow-hidden hover:shadow-2xl transition-all duration-700 flex flex-col md:flex-row">
                <div className="p-10 md:p-16 flex-1 flex flex-col justify-center">
                  <h3 className="text-3xl md:text-4xl font-black tracking-tightest text-secondary uppercase mb-6">
                    {d.corporateTitle}
                  </h3>
                  <p className="text-secondary/50 font-medium leading-relaxed mb-8 max-w-sm">
                    {d.corporateDescription}
                  </p>
                  <Link
                    to="/contact?topic=Corporate+Partnership"
                    className="inline-flex items-center gap-3 text-primary font-black uppercase tracking-widest text-[11px] group-hover:gap-5 transition-all"
                  >
                    {d.corporateButtonText} <ArrowRight size={16} />
                  </Link>
                </div>
                <div className="w-full md:w-1/2 h-64 md:h-full relative overflow-hidden">
                  <img 
                    src={d.corporateImage} 
                    alt={d.corporateTitle}
                    className="absolute inset-0 w-full h-full object-cover grayscale transition-all duration-1000 group-hover:scale-110 group-hover:grayscale-0"
                  />
                  <div className="absolute inset-0 bg-secondary/10" />
                </div>
              </div>

              {/* Advocacy */}
              <div className="md:col-span-4 bg-primary rounded-huge p-10 md:p-16 text-white flex flex-col justify-between group hover:shadow-2xl transition-all duration-700">
                <div className="space-y-6">
                  <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center">
                    <Heart size={24} fill="currentColor" />
                  </div>
                  <h3 className="text-3xl font-black tracking-tightest uppercase mb-4">{d.advocacyTitle}</h3>
                  <p className="text-white/80 font-medium leading-relaxed">
                    {d.advocacyDescription}
                  </p>
                </div>
                <Link
                  to="/volunteer"
                  className="block w-full py-5 border-t border-white/20 text-[10px] font-black uppercase tracking-widest mt-12 hover:bg-white/10 transition-all text-left"
                >
                  {d.advocacyButtonText}
                </Link>
              </div>

              {/* Skill-Based Volunteering */}
              <div className="md:col-span-4 bg-secondary/5 p-10 md:p-16 rounded-huge border border-secondary/5 group hover:shadow-2xl transition-all duration-700">
                <h3 className="text-2xl font-black tracking-tightest text-secondary uppercase mb-6">
                  {d.skillTitle}
                </h3>
                <p className="text-secondary/50 font-medium mb-12">
                  {d.skillDescription}
                </p>
                <div className="flex flex-wrap gap-2">
                  {d.skillTags.map(tag => (
                    <span key={tag} className="px-5 py-2 bg-white rounded-full text-[9px] font-black uppercase tracking-widest text-secondary/40 border border-secondary/5">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Monthly Giving Circle */}
              <div className="md:col-span-8 bg-[#F9FAFB] rounded-huge p-10 md:p-16 border border-secondary/5 flex flex-col md:flex-row group hover:shadow-2xl transition-all duration-700 gap-10">
                <div className="flex-1">
                  <h3 className="text-3xl md:text-4xl font-black tracking-tightest text-secondary uppercase mb-6">
                    {d.monthlyTitle}
                  </h3>
                  <p className="text-secondary/50 font-medium leading-relaxed mb-10 max-w-sm">
                    {d.monthlyDescription}
                  </p>
                  <Button 
                    onClick={() => handleOpenModal("1000")}
                    className="bg-primary hover:bg-primary-dark text-white font-black uppercase tracking-widest text-[11px] px-12 py-5 h-auto rounded-full shadow-lg transition-all"
                  >
                    {d.monthlyButtonText}
                  </Button>
                </div>
                
                <div className="grid grid-cols-2 gap-4 md:w-1/3 h-fit mt-auto md:mt-0">
                  <div className="bg-white p-6 rounded-huge shadow-sm border border-secondary/5">
                    <div className="text-2xl font-black text-secondary leading-none">{d.monthlyMembersValue}</div>
                    <div className="text-[8px] font-black uppercase tracking-widest text-secondary/30 mt-2 leading-tight">{d.monthlyMembersLabel}</div>
                  </div>
                  <div className="bg-white p-6 rounded-huge shadow-sm border border-secondary/5 translate-y-4">
                    <div className="text-2xl font-black text-secondary leading-none">{d.monthlyEfficiencyValue}</div>
                    <div className="text-[8px] font-black uppercase tracking-widest text-secondary/30 mt-2 leading-tight">{d.monthlyEfficiencyLabel}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-20 md:py-40 bg-secondary text-white relative overflow-hidden">
           <div className="absolute top-0 left-0 w-2/3 h-full bg-primary/5 -skew-x-12 -translate-x-1/2" />
           <div className="container mx-auto px-6 md:px-10 relative z-10 text-center">
              <Heart className="mx-auto mb-12 text-primary animate-pulse" size={64} />
              <h2 className="text-5xl md:text-8xl font-black tracking-tightest leading-[0.8] mb-12 uppercase">
                {d.finalCtaTitle}
              </h2>
              <div className="flex flex-col sm:flex-row gap-8 justify-center items-center">
                 <Button 
                   onClick={() => handleOpenModal("1000")}
                   size="huge" 
                   className="bg-primary hover:bg-primary-dark text-white font-black uppercase tracking-widest text-[11px] px-16 py-6 h-auto rounded-full shadow-2xl transition-all"
                 >
                    {d.finalPrimaryText}
                 </Button>
                 <Button 
                   onClick={() => handleOpenModal("5000")}
                   variant="outline" 
                   className="border-white/10 hover:bg-white/5 text-white font-black uppercase tracking-widest text-[11px] px-16 py-6 h-auto rounded-full transition-all"
                 >
                    {d.finalSecondaryText}
                 </Button>
              </div>
           </div>
        </section>

        {/* Mobile-Optimized Donation Modal */}
        <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
          <DialogContent className="w-[94vw] max-w-xl md:max-w-2xl max-h-[90vh] overflow-y-auto no-scrollbar p-4 sm:p-6 md:p-8 rounded-2xl md:rounded-3xl border border-secondary/10 bg-white shadow-2xl focus:outline-none">
            <DialogHeader className="mb-4 sm:mb-6 text-left">
              <div className="flex items-center gap-2 mb-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest bg-primary/10 text-primary">
                  <ShieldCheck size={12} />
                  80G Tax Exempt
                </span>
                <span className="text-[10px] font-black uppercase tracking-widest text-secondary/40">
                  Direct Donation
                </span>
              </div>
              <DialogTitle className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tightest uppercase text-secondary">
                {d.modalTitle}
              </DialogTitle>
              <DialogDescription className="text-xs sm:text-sm text-secondary/70 font-medium">
                {d.modalDescription}
              </DialogDescription>
            </DialogHeader>

            {/* Quick Amount Selector & Custom Input */}
            <div className="mb-5 p-4 sm:p-5 bg-[#F9FAFB] rounded-2xl border border-secondary/5">
              <label className="text-[10px] font-black uppercase tracking-widest text-secondary/50 block mb-2.5">
                Select or Enter Amount (INR)
              </label>

              {/* Preset Chips */}
              <div className="grid grid-cols-5 gap-1.5 sm:gap-2 mb-3">
                {quickAmounts.map((amt) => {
                  const isSelected = (customAmount || selectedAmount) === amt;
                  return (
                    <button
                      key={amt}
                      type="button"
                      onClick={() => {
                        setSelectedAmount(amt);
                        setCustomAmount(amt);
                      }}
                      className={`py-2 px-1 text-center rounded-xl text-xs sm:text-sm font-black transition-all ${
                        isSelected
                          ? "bg-primary text-white shadow-md shadow-primary/20 scale-[1.02]"
                          : "bg-white text-secondary/70 border border-secondary/10 hover:border-primary/30"
                      }`}
                    >
                      ₹{Number(amt).toLocaleString("en-IN")}
                    </button>
                  );
                })}
              </div>

              {/* Custom Input */}
              <div className="relative flex items-center">
                <span className="absolute left-4 text-xl font-black text-secondary/40 select-none">
                  ₹
                </span>
                <input
                  type="number"
                  min={1}
                  step={1}
                  value={customAmount}
                  onChange={(e) => {
                    const val = e.target.value;
                    if (val === "" || Number(val) >= 0) {
                      setCustomAmount(val);
                      setSelectedAmount(val);
                    }
                  }}
                  placeholder="Enter custom amount"
                  className="w-full bg-white pl-9 pr-4 py-3 rounded-xl border border-secondary/15 text-lg sm:text-xl font-bold text-secondary focus:outline-none focus:ring-2 focus:ring-primary/25"
                />
              </div>
              {!isAmountValid && (
                <p className="text-xs text-rose-600 mt-1.5 font-medium">
                  Please enter at least ₹1; defaulting QR &amp; UPI link to ₹1,000.
                </p>
              )}
            </div>

            {/* Payment Method Switcher Tabs */}
            <div className="grid grid-cols-2 p-1 bg-secondary/5 rounded-xl border border-secondary/10 mb-5">
              <button
                type="button"
                onClick={() => setPaymentTab("upi")}
                className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg text-xs md:text-sm font-black uppercase tracking-wider transition-all ${
                  paymentTab === "upi"
                    ? "bg-primary text-white shadow-md shadow-primary/20"
                    : "text-secondary/60 hover:text-secondary"
                }`}
              >
                <Smartphone size={15} />
                <span>UPI & QR Code</span>
              </button>
              <button
                type="button"
                onClick={() => setPaymentTab("bank")}
                className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg text-xs md:text-sm font-black uppercase tracking-wider transition-all ${
                  paymentTab === "bank"
                    ? "bg-primary text-white shadow-md shadow-primary/20"
                    : "text-secondary/60 hover:text-secondary"
                }`}
              >
                <Building2 size={15} />
                <span>Bank Transfer</span>
              </button>
            </div>

            {/* TAB 1: UPI & QR CODE */}
            {paymentTab === "upi" && (
              <div className="space-y-4 mb-5">
                {/* Mobile Direct Pay CTA */}
                <a
                  href={upiDeepLink}
                  className="w-full flex items-center justify-center gap-2.5 py-3.5 px-4 bg-primary hover:bg-primary-dark text-white rounded-xl font-black text-xs sm:text-sm uppercase tracking-wider shadow-lg shadow-primary/20 transition-all hover:scale-[1.01] active:scale-[0.99]"
                >
                  <Smartphone size={18} />
                  <span>Tap to Pay ₹{Number(activeAmount).toLocaleString("en-IN")} via UPI App</span>
                  <ExternalLink size={14} className="opacity-80" />
                </a>
                <p className="text-[10px] text-center text-secondary/50 font-medium">
                  Opens Google Pay, PhonePe, Paytm, or BHIM directly on mobile
                </p>

                {/* QR Code and Instructions Card */}
                <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-5 p-4 bg-[#F9FAFB] rounded-2xl border border-secondary/5">
                  <div className="relative p-2.5 bg-white rounded-2xl shadow-sm border border-secondary/10 shrink-0 w-36 h-36 sm:w-40 sm:h-40 flex items-center justify-center">
                    {activeQrSrc ? (
                      <img
                        src={activeQrSrc}
                        alt="Scan UPI QR Code to Contribute"
                        className="w-full h-full object-contain"
                      />
                    ) : (
                      <span className="text-[11px] font-medium text-secondary/50 text-center px-2">
                        Use UPI ID below
                      </span>
                    )}
                    <div className="absolute inset-0 border-2 border-primary/20 rounded-2xl pointer-events-none" />
                  </div>

                  <div className="flex-1 text-center sm:text-left space-y-2">
                    <span className="text-[9px] font-black uppercase tracking-[0.2em] text-primary block">
                      Scan with any UPI App
                    </span>
                    <p className="text-xs text-secondary/70 font-medium leading-relaxed">
                      Scan using Google Pay, PhonePe, Paytm, or BHIM on another device or screenshot to pay from your gallery.
                    </p>
                    <div className="flex flex-wrap items-center justify-center sm:justify-start gap-1.5 pt-1 text-[10px] font-bold text-secondary/60">
                      <span className="px-2 py-0.5 bg-white border border-secondary/10 rounded-md">GPay</span>
                      <span className="px-2 py-0.5 bg-white border border-secondary/10 rounded-md">PhonePe</span>
                      <span className="px-2 py-0.5 bg-white border border-secondary/10 rounded-md">Paytm</span>
                      <span className="px-2 py-0.5 bg-white border border-secondary/10 rounded-md">BHIM</span>
                    </div>
                  </div>
                </div>

                {/* Copy UPI VPA */}
                <div className="p-3 sm:p-3.5 bg-primary/5 rounded-xl border border-primary/15 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-8 h-8 rounded-lg bg-primary text-white flex items-center justify-center font-black text-[10px] shrink-0">
                      UPI
                    </div>
                    <div className="min-w-0">
                      <p className="text-[9px] font-black uppercase tracking-widest text-secondary/40 truncate">
                        Direct UPI VPA
                      </p>
                      <p className="font-bold text-xs sm:text-sm text-secondary font-mono truncate">
                        {siteSettings.upiId}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => handleCopy(siteSettings.upiId, "UPI ID")}
                    className="px-3 py-1.5 bg-white rounded-lg border border-secondary/10 text-xs font-bold text-primary flex items-center gap-1.5 hover:bg-primary hover:text-white transition-all shrink-0 shadow-sm"
                  >
                    {copiedField === "UPI ID" ? <Check size={13} className="text-emerald-600" /> : <Copy size={13} />}
                    <span>{copiedField === "UPI ID" ? "Copied" : "Copy UPI"}</span>
                  </button>
                </div>
              </div>
            )}

            {/* TAB 2: BANK TRANSFER (NEFT / RTGS / IMPS) */}
            {paymentTab === "bank" && (
              <div className="space-y-4 mb-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3 text-sm font-medium">
                  {/* Account Name */}
                  <div className="p-3 sm:p-3.5 bg-[#F9FAFB] rounded-xl border border-secondary/5 flex justify-between items-center">
                    <div className="min-w-0">
                      <p className="text-[9px] font-black uppercase text-secondary/40">Account Name</p>
                      <p className="font-bold text-xs sm:text-sm text-secondary truncate">{siteSettings.accountName}</p>
                    </div>
                    <button
                      onClick={() => handleCopy(siteSettings.accountName, "Account Name")}
                      className="p-1.5 text-primary hover:bg-primary/10 rounded-lg shrink-0"
                      title="Copy Account Name"
                    >
                      {copiedField === "Account Name" ? <Check size={15} /> : <Copy size={15} />}
                    </button>
                  </div>

                  {/* Account Number */}
                  <div className="p-3 sm:p-3.5 bg-[#F9FAFB] rounded-xl border border-secondary/5 flex justify-between items-center">
                    <div className="min-w-0">
                      <p className="text-[9px] font-black uppercase text-secondary/40">Account Number</p>
                      <p className="font-bold text-xs sm:text-sm text-secondary tracking-wider font-mono truncate">
                        {siteSettings.accountNumber}
                      </p>
                    </div>
                    <button
                      onClick={() => handleCopy(siteSettings.accountNumber, "Account Number")}
                      className="p-1.5 text-primary hover:bg-primary/10 rounded-lg shrink-0"
                      title="Copy Account Number"
                    >
                      {copiedField === "Account Number" ? <Check size={15} /> : <Copy size={15} />}
                    </button>
                  </div>

                  {/* Bank Name */}
                  <div className="p-3 sm:p-3.5 bg-[#F9FAFB] rounded-xl border border-secondary/5 flex justify-between items-center">
                    <div className="min-w-0">
                      <p className="text-[9px] font-black uppercase text-secondary/40">Bank Name</p>
                      <p className="font-bold text-xs sm:text-sm text-secondary truncate">{siteSettings.bankName}</p>
                    </div>
                    <button
                      onClick={() => handleCopy(siteSettings.bankName, "Bank Name")}
                      className="p-1.5 text-primary hover:bg-primary/10 rounded-lg shrink-0"
                      title="Copy Bank Name"
                    >
                      {copiedField === "Bank Name" ? <Check size={15} /> : <Copy size={15} />}
                    </button>
                  </div>

                  {/* IFSC Code */}
                  <div className="p-3 sm:p-3.5 bg-[#F9FAFB] rounded-xl border border-secondary/5 flex justify-between items-center">
                    <div className="min-w-0">
                      <p className="text-[9px] font-black uppercase text-secondary/40">IFSC Code</p>
                      <p className="font-bold text-xs sm:text-sm text-secondary tracking-wider font-mono truncate">
                        {siteSettings.ifscCode}
                      </p>
                    </div>
                    <button
                      onClick={() => handleCopy(siteSettings.ifscCode, "IFSC Code")}
                      className="p-1.5 text-primary hover:bg-primary/10 rounded-lg shrink-0"
                      title="Copy IFSC Code"
                    >
                      {copiedField === "IFSC Code" ? <Check size={15} /> : <Copy size={15} />}
                    </button>
                  </div>

                  {/* Branch */}
                  <div className="sm:col-span-2 p-3 sm:p-3.5 bg-[#F9FAFB] rounded-xl border border-secondary/5 flex justify-between items-center">
                    <div className="min-w-0">
                      <p className="text-[9px] font-black uppercase text-secondary/40">Branch</p>
                      <p className="font-bold text-xs sm:text-sm text-secondary">
                        {siteSettings.branch}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Copy All Details Button */}
                <button
                  type="button"
                  onClick={handleCopyAllBank}
                  className="w-full py-2.5 px-4 bg-white hover:bg-secondary/5 border border-secondary/15 rounded-xl text-xs font-bold text-secondary flex items-center justify-center gap-2 transition-all shadow-sm"
                >
                  {copiedField === "All Bank Details" ? (
                    <Check size={14} className="text-emerald-600" />
                  ) : (
                    <Copy size={14} />
                  )}
                  <span>
                    {copiedField === "All Bank Details"
                      ? "All Bank Details Copied!"
                      : "Copy All Bank Details to Clipboard"}
                  </span>
                </button>
              </div>
            )}

            {/* 80G Tax Exemption & Receipt Note */}
            <div className="p-3.5 bg-emerald-50/60 rounded-xl border border-emerald-500/20 text-xs text-secondary/70 flex items-start gap-2.5 mb-5">
              <ShieldCheck size={18} className="text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-emerald-950 text-[11px] uppercase tracking-wide">
                  {siteSettings.taxExemption || "Tax Exemption & Donation Receipt"}
                </p>
                <p className="text-[11px] leading-relaxed text-emerald-900/80 mt-0.5">
                  For donation receipt, share your transaction confirmation to WhatsApp at{" "}
                  <strong className="text-emerald-950">{siteSettings.whatsapp || "+91 97327 34055"}</strong>.
                </p>
              </div>
            </div>

            {/* Modal Bottom Actions */}
            <div className="flex justify-end gap-3 pt-2 border-t border-secondary/5">
              <Button
                onClick={() => setIsModalOpen(false)}
                className="w-full sm:w-auto bg-secondary text-white font-black uppercase tracking-widest text-[11px] px-8 py-3.5 h-auto rounded-full hover:bg-secondary/90 shadow-md transition-all"
              >
                Close Window
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </main>

      <Footer />
    </div>
  );
};

export default Donate;
