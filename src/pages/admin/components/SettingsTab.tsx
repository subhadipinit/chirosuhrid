import React, { useState, useEffect } from "react";
import { useCMS } from "@/context/CMSContext";
import {
  Save,
  Building2,
  QrCode,
  Phone,
  Megaphone,
  UploadCloud,
  Check,
  Globe,
  Trash2,
  Share2,
  Facebook,
  Instagram,
  Linkedin,
  ExternalLink,
} from "lucide-react";
import { XLogo } from "@/components/icons/XLogo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  ADMIN_BTN_PRIMARY,
  ADMIN_CARD_CLS,
  ADMIN_INPUT_CLS,
  uploadAdminFile,
} from "./adminStyles";
import { AdminPageHeader, AdminPageLinkSelect } from "./AdminUI";
import { BrandLogo } from "@/components/BrandLogo";
import { resolveBrandDisplayName, resolveCustomLogoOverride } from "@/lib/brand";
import { safeAssetUrl, safeHref } from "@/lib/sanitize";

export const SettingsTab: React.FC = () => {
  const { siteSettings, updateSiteSettings, siteContent, updateSiteContent } = useCMS();

  const [formData, setFormData] = useState({ ...siteSettings });
  const [socialLinks, setSocialLinks] = useState({ ...siteContent.chrome.socialLinks });
  const [isDirty, setIsDirty] = useState(false);
  const [isSocialDirty, setIsSocialDirty] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [isUploadingLogo, setIsUploadingLogo] = useState(false);
  const [isUploadingFavicon, setIsUploadingFavicon] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [faviconError, setFaviconError] = useState(false);

  useEffect(() => {
    if (!isDirty) {
      setFormData(siteSettings);
    }
  }, [siteSettings, isDirty]);

  useEffect(() => {
    if (!isSocialDirty) {
      setSocialLinks(siteContent.chrome.socialLinks);
    }
  }, [siteContent.chrome.socialLinks, isSocialDirty]);

  const handleChange = (field: string, value: unknown) => {
    setIsDirty(true);
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSocialChange = (
    network: keyof typeof socialLinks,
    value: string
  ) => {
    setIsSocialDirty(true);
    setSocialLinks((prev) => ({ ...prev, [network]: value }));
  };

  const handleLogoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    setIsUploadingLogo(true);
    const res = await uploadAdminFile(file, "image");
    setIsUploadingLogo(false);
    if (res?.url) handleChange("siteLogo", res.url);
  };

  const handleFaviconUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    setIsUploadingFavicon(true);
    const res = await uploadAdminFile(file, "image");
    setIsUploadingFavicon(false);
    if (res?.url) {
      setFaviconError(false);
      handleChange("siteFavicon", res.url);
    }
  };

  const handleQrUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    setIsUploading(true);
    const res = await uploadAdminFile(file, "image");
    setIsUploading(false);
    if (res?.url) handleChange("upiQrImage", res.url);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      const settingsOk = await updateSiteSettings(formData);
      let socialOk = true;
      if (isSocialDirty) {
        socialOk = await updateSiteContent({
          ...siteContent,
          chrome: {
            ...siteContent.chrome,
            socialLinks: {
              facebook: safeHref(socialLinks.facebook, { allowHash: false, fallback: "" }),
              instagram: safeHref(socialLinks.instagram, { allowHash: false, fallback: "" }),
              linkedin: safeHref(socialLinks.linkedin, { allowHash: false, fallback: "" }),
              twitter: safeHref(socialLinks.twitter, { allowHash: false, fallback: "" }),
            },
          },
        });
      }
      if (settingsOk) setIsDirty(false);
      if (socialOk) setIsSocialDirty(false);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <form onSubmit={handleSave} className="space-y-6">
      <AdminPageHeader
        title="Website & Bank Info"
        description="Update your organization name, logo, donation bank details, contact numbers, and social media links"
        actions={
          <Button type="submit" disabled={isSaving} className={ADMIN_BTN_PRIMARY}>
            {isSaving ? (
              <span>Saving...</span>
            ) : (
              <>
                <Save className="w-4 h-4 stroke-[1.8]" />
                <span>Save All Settings</span>
              </>
            )}
          </Button>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* 1. Organization Name & Logo */}
        <div className={`lg:col-span-2 ${ADMIN_CARD_CLS} p-6`}>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-100 mb-6 gap-2">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 text-primary-dark border border-emerald-200/80 flex items-center justify-center">
                <Globe className="w-5 h-5 stroke-[1.7]" />
              </div>
              <div>
                <h3 className="text-base font-poppins font-semibold text-secondary">
                  Organization Name & Logo
                </h3>
                <p className="text-xs text-slate-500">
                  Shown in the top menu, website bottom bar, and browser tab
                </p>
              </div>
            </div>
            {isDirty || isSocialDirty ? (
              <span className="self-start sm:self-auto px-3 py-1 rounded-full text-xs font-medium bg-amber-50 text-amber-800 border border-amber-200">
                Unsaved changes
              </span>
            ) : (
              <span className="self-start sm:self-auto inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-emerald-50 text-primary-dark border border-emerald-200">
                <Check className="w-3.5 h-3.5 stroke-[2]" />
                Up to date
              </span>
            )}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Left Column */}
            <div className="space-y-4">
              <div>
                <Label className="text-sm font-medium text-secondary block mb-1.5">
                  Organization Name
                </Label>
                <Input
                  value={formData.siteName || ""}
                  onChange={(e) => handleChange("siteName", e.target.value)}
                  placeholder="e.g. Chirosuhrid Foundation"
                  className={ADMIN_INPUT_CLS}
                />
              </div>

              <div>
                <Label className="text-sm font-medium text-secondary block mb-1.5">
                  Short Mission Motto
                </Label>
                <Input
                  value={formData.siteTagline || ""}
                  onChange={(e) => handleChange("siteTagline", e.target.value)}
                  placeholder="e.g. Sharing happiness to create an empowered rural world."
                  className={ADMIN_INPUT_CLS}
                />
              </div>

              {/* Browser Tab Preview */}
              <div className="pt-1">
                <Label className="text-xs font-medium text-slate-500 block mb-2">
                  How it looks in a browser tab
                </Label>
                <div className="p-3.5 bg-slate-100 rounded-xl border border-slate-200">
                  <div className="inline-flex items-center gap-2 px-3.5 py-2 bg-white rounded-lg border border-slate-200 shadow-sm max-w-full">
                    {formData.siteFavicon && !faviconError ? (
                      <img
                        src={safeAssetUrl(formData.siteFavicon, { allowImageDataUrl: true, fallback: "/logo.png" })}
                        alt="Website icon"
                        className="w-4 h-4 object-contain shrink-0"
                        onError={() => setFaviconError(true)}
                      />
                    ) : (
                      <Globe className="w-3.5 h-3.5 text-primary shrink-0" />
                    )}
                    <span className="text-xs font-medium text-secondary truncate max-w-[210px] sm:max-w-[280px]">
                      {resolveBrandDisplayName(formData.siteName)} —{" "}
                      {formData.siteTagline || "Rural Empowerment"}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Logo & Small Website Icon */}
            <div className="space-y-4">
              {/* Logo */}
              <div className="p-4 rounded-xl bg-slate-50/80 border border-slate-200/80 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <Label className="text-sm font-semibold text-secondary block">
                      Organization Logo
                    </Label>
                    <span className="text-xs text-slate-500">
                      Shown at the top and bottom of the website
                    </span>
                  </div>
                  {formData.siteLogo && (
                    <button
                      type="button"
                      onClick={() => handleChange("siteLogo", "")}
                      className="text-xs text-rose-600 hover:text-rose-700 inline-flex items-center gap-1 font-medium"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      Remove
                    </button>
                  )}
                </div>

                <label className="w-full h-10 px-4 rounded-xl border border-dashed border-emerald-300 bg-white hover:bg-emerald-50 text-primary-dark font-medium text-xs sm:text-sm flex items-center justify-center gap-2 cursor-pointer transition-colors">
                  <UploadCloud
                    className={`w-4 h-4 stroke-[1.8] ${isUploadingLogo ? "animate-bounce" : ""}`}
                  />
                  <span>{isUploadingLogo ? "Uploading logo..." : "Upload Logo Image"}</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleLogoUpload}
                    disabled={isUploadingLogo}
                    className="hidden"
                  />
                </label>

                <div className="grid grid-cols-2 gap-3 pt-1">
                  <div>
                    <span className="text-xs font-medium text-slate-500 block mb-1">
                      On White Background
                    </span>
                    <div className="p-3 rounded-lg bg-white border border-slate-200 flex items-center justify-center min-h-[60px]">
                      {resolveCustomLogoOverride(formData.siteLogo) ? (
                        <img
                          src={resolveCustomLogoOverride(formData.siteLogo)}
                          alt="Logo on white"
                          className="max-h-9 max-w-full object-contain"
                        />
                      ) : (
                        <BrandLogo variant="dark" size="sm" siteName={formData.siteName} />
                      )}
                    </div>
                  </div>

                  <div>
                    <span className="text-xs font-medium text-slate-500 block mb-1">
                      On Dark Footer
                    </span>
                    <div className="p-3 rounded-lg bg-secondary border border-secondary flex items-center justify-center min-h-[60px]">
                      {resolveCustomLogoOverride(formData.siteLogo) ? (
                        <img
                          src={resolveCustomLogoOverride(formData.siteLogo)}
                          alt="Logo on dark"
                          className="max-h-9 max-w-full object-contain brightness-0 invert"
                        />
                      ) : (
                        <BrandLogo variant="light" size="sm" siteName={formData.siteName} />
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Small Website Tab Icon */}
              <div className="p-4 rounded-xl bg-slate-50/80 border border-slate-200/80 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <Label className="text-sm font-semibold text-secondary block">
                      Small Browser Tab Icon
                    </Label>
                    <span className="text-xs text-slate-500">
                      Tiny square icon next to your website name in tabs
                    </span>
                  </div>
                  {formData.siteFavicon && formData.siteFavicon !== "/favicon.ico" && (
                    <button
                      type="button"
                      onClick={() => handleChange("siteFavicon", "/favicon.ico")}
                      className="text-xs text-slate-600 hover:text-secondary font-medium"
                    >
                      Use default
                    </button>
                  )}
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-xl bg-white border border-slate-200 flex items-center justify-center shrink-0">
                    {formData.siteFavicon && !faviconError ? (
                      <img
                        src={safeAssetUrl(formData.siteFavicon, { allowImageDataUrl: true, fallback: "/logo.png" })}
                        alt="Tab icon preview"
                        className="w-6 h-6 object-contain"
                        onError={() => setFaviconError(true)}
                      />
                    ) : (
                      <Globe className="w-4 h-4 text-slate-400" />
                    )}
                  </div>

                  <label className="flex-1 h-10 px-4 rounded-xl border border-dashed border-emerald-300 bg-white hover:bg-emerald-50 text-primary-dark font-medium text-xs sm:text-sm flex items-center justify-center gap-2 cursor-pointer transition-colors">
                    <UploadCloud
                      className={`w-4 h-4 stroke-[1.8] ${
                        isUploadingFavicon ? "animate-bounce" : ""
                      }`}
                    />
                    <span>
                      {isUploadingFavicon ? "Uploading..." : "Upload Square Icon (PNG)"}
                    </span>
                    <input
                      type="file"
                      accept="image/*,.ico"
                      onChange={handleFaviconUpload}
                      disabled={isUploadingFavicon}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 2. Bank Account Details */}
        <div className={`${ADMIN_CARD_CLS} p-6 flex flex-col justify-between`}>
          <div>
            <div className="flex items-center gap-3 pb-4 border-b border-slate-100 mb-5">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 text-primary-dark border border-emerald-200/80 flex items-center justify-center">
                <Building2 className="w-5 h-5 stroke-[1.7]" />
              </div>
              <div>
                <h3 className="text-base font-poppins font-semibold text-secondary">
                  Donation Bank Account
                </h3>
                <p className="text-xs text-slate-500">
                  Shown on your Donate page for bank transfers
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <Label className="text-sm font-medium text-secondary block mb-1.5">
                  Account Holder Name
                </Label>
                <Input
                  value={formData.accountName}
                  onChange={(e) => handleChange("accountName", e.target.value)}
                  className={ADMIN_INPUT_CLS}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <Label className="text-sm font-medium text-secondary block mb-1.5">
                    Bank Name
                  </Label>
                  <Input
                    value={formData.bankName}
                    onChange={(e) => handleChange("bankName", e.target.value)}
                    className={ADMIN_INPUT_CLS}
                  />
                </div>

                <div>
                  <Label className="text-sm font-medium text-secondary block mb-1.5">
                    Branch Name
                  </Label>
                  <Input
                    value={formData.branch}
                    onChange={(e) => handleChange("branch", e.target.value)}
                    className={ADMIN_INPUT_CLS}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <Label className="text-sm font-medium text-secondary block mb-1.5">
                    Account Number
                  </Label>
                  <Input
                    value={formData.accountNumber}
                    onChange={(e) => handleChange("accountNumber", e.target.value)}
                    className={`${ADMIN_INPUT_CLS} tabular-nums`}
                  />
                </div>

                <div>
                  <Label className="text-sm font-medium text-secondary block mb-1.5">
                    IFSC Code
                  </Label>
                  <Input
                    value={formData.ifscCode}
                    onChange={(e) => handleChange("ifscCode", e.target.value)}
                    className={`${ADMIN_INPUT_CLS} uppercase`}
                  />
                </div>
              </div>

              <div>
                <Label className="text-sm font-medium text-secondary block mb-1.5">
                  Tax Exemption Note (80G)
                </Label>
                <Input
                  value={formData.taxExemption}
                  onChange={(e) => handleChange("taxExemption", e.target.value)}
                  className={ADMIN_INPUT_CLS}
                />
              </div>
            </div>
          </div>
        </div>

        {/* 3. UPI & QR Code */}
        <div className={`${ADMIN_CARD_CLS} p-6 flex flex-col justify-between`}>
          <div>
            <div className="flex items-center gap-3 pb-4 border-b border-slate-100 mb-5">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 text-primary-dark border border-emerald-200/80 flex items-center justify-center">
                <QrCode className="w-5 h-5 stroke-[1.7]" />
              </div>
              <div>
                <h3 className="text-base font-poppins font-semibold text-secondary">
                  UPI & Donation QR Code
                </h3>
                <p className="text-xs text-slate-500">
                  For donors paying with GPay, PhonePe, Paytm, or BHIM
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <Label className="text-sm font-medium text-secondary block mb-1.5">
                  UPI ID
                </Label>
                <Input
                  value={formData.upiId}
                  onChange={(e) => handleChange("upiId", e.target.value)}
                  placeholder="suhrid@sbi"
                  className={ADMIN_INPUT_CLS}
                />
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <Label className="text-sm font-medium text-secondary block">
                    Custom QR Code Image (Optional)
                  </Label>
                  {formData.upiQrImage && (
                    <button
                      type="button"
                      onClick={() => handleChange("upiQrImage", "")}
                      className="text-xs text-rose-600 hover:text-rose-700 inline-flex items-center gap-1 font-medium"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      Use Auto QR
                    </button>
                  )}
                </div>
                <label className="w-full h-10 px-4 rounded-xl border border-dashed border-emerald-300 bg-emerald-50/50 hover:bg-emerald-50 text-primary-dark font-medium text-xs sm:text-sm flex items-center justify-center gap-2 cursor-pointer transition-colors">
                  <UploadCloud
                    className={`w-4 h-4 stroke-[1.8] ${isUploading ? "animate-bounce" : ""}`}
                  />
                  <span>{isUploading ? "Uploading QR..." : "Upload Custom QR Photo"}</span>
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    onChange={handleQrUpload}
                    className="hidden"
                    disabled={isUploading}
                  />
                </label>
                {!formData.upiQrImage && (
                  <p className="text-xs text-slate-500">
                    When no custom QR image is uploaded, the Donate page automatically generates a dynamic UPI QR code from your UPI ID and chosen amount.
                  </p>
                )}
              </div>

              {formData.upiQrImage && (
                <div className="flex items-center gap-4 p-4 rounded-xl bg-slate-50 border border-slate-200/80">
                  <div className="w-16 h-16 bg-white p-1.5 rounded-xl border border-slate-200 shrink-0 flex items-center justify-center">
                    <img
                      src={formData.upiQrImage}
                      alt="Donation QR Code"
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-secondary">Donation QR Ready</p>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Donors can scan this directly on the Donate page.
                    </p>
                    <span className="text-xs text-primary-dark font-medium inline-flex items-center gap-1 mt-1">
                      <Check className="w-3.5 h-3.5 stroke-[2]" /> Shown on Donate page
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* 4. Contact & Helpline Details */}
        <div className={`${ADMIN_CARD_CLS} p-6 flex flex-col justify-between`}>
          <div>
            <div className="flex items-center gap-3 pb-4 border-b border-slate-100 mb-5">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 text-primary-dark border border-emerald-200/80 flex items-center justify-center">
                <Phone className="w-5 h-5 stroke-[1.7]" />
              </div>
              <div>
                <h3 className="text-base font-poppins font-semibold text-secondary">
                  Contact & Helpline Info
                </h3>
                <p className="text-xs text-slate-500">
                  Shown in the website footer and Contact Us page
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <Label className="text-sm font-medium text-secondary block mb-1.5">
                    Official Email
                  </Label>
                  <Input
                    type="email"
                    value={formData.contactEmail}
                    onChange={(e) => handleChange("contactEmail", e.target.value)}
                    className={ADMIN_INPUT_CLS}
                  />
                </div>

                <div>
                  <Label className="text-sm font-medium text-secondary block mb-1.5">
                    Phone Number
                  </Label>
                  <Input
                    value={formData.contactPhone}
                    onChange={(e) => handleChange("contactPhone", e.target.value)}
                    className={ADMIN_INPUT_CLS}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <Label className="text-sm font-medium text-secondary block mb-1.5">
                    WhatsApp Number
                  </Label>
                  <Input
                    value={formData.whatsapp}
                    onChange={(e) => handleChange("whatsapp", e.target.value)}
                    className={ADMIN_INPUT_CLS}
                  />
                </div>

                <div>
                  <Label className="text-sm font-medium text-secondary block mb-1.5">
                    Main Office Address
                  </Label>
                  <Input
                    value={formData.address}
                    onChange={(e) => handleChange("address", e.target.value)}
                    className={ADMIN_INPUT_CLS}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 5. Top Notice Bar */}
        <div className={`${ADMIN_CARD_CLS} p-6 flex flex-col justify-between`}>
          <div>
            <div className="flex items-center gap-3 pb-4 border-b border-slate-100 mb-5">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 text-primary-dark border border-emerald-200/80 flex items-center justify-center">
                <Megaphone className="w-5 h-5 stroke-[1.7]" />
              </div>
              <div>
                <h3 className="text-base font-poppins font-semibold text-secondary">
                  Top Website Notice Bar
                </h3>
                <p className="text-xs text-slate-500">
                  Show an important announcement across the top of the whole website
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 rounded-xl bg-emerald-50/60 border border-emerald-200/80">
                <div className="pr-3">
                  <Label
                    htmlFor="notice-toggle"
                    className="text-sm font-medium text-secondary cursor-pointer block"
                  >
                    Show Notice Bar on Website
                  </Label>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Turn on during special relief drives or urgent announcements
                  </p>
                </div>
                <Switch
                  id="notice-toggle"
                  checked={formData.announcementEnabled}
                  onCheckedChange={(checked) => handleChange("announcementEnabled", checked)}
                  className="data-[state=checked]:bg-primary"
                />
              </div>

              <div>
                <Label className="text-sm font-medium text-secondary block mb-1.5">
                  Notice Message
                </Label>
                <Input
                  value={formData.announcementMessage}
                  onChange={(e) => handleChange("announcementMessage", e.target.value)}
                  placeholder="e.g. Winter Clothing Drive: Support 500 rural elders this month"
                  className={ADMIN_INPUT_CLS}
                />
              </div>

              <AdminPageLinkSelect
                label="Page Opened When Visitors Click 'Learn More'"
                value={formData.announcementLink}
                onChange={(val) => handleChange("announcementLink", val)}
                allowEmpty
              />
            </div>
          </div>
        </div>

        {/* 6. Social Media Links */}
        <div className={`lg:col-span-2 ${ADMIN_CARD_CLS} p-6`}>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-100 mb-5 gap-2">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 text-primary-dark border border-emerald-200/80 flex items-center justify-center">
                <Share2 className="w-5 h-5 stroke-[1.7]" />
              </div>
              <div>
                <h3 className="text-base font-poppins font-semibold text-secondary">
                  Social Media Links
                </h3>
                <p className="text-xs text-slate-500">
                  Shown in the website footer and mobile menu — leave any field blank to hide its icon
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label className="text-sm font-medium text-secondary mb-1.5 flex items-center gap-2">
                <Facebook className="w-4 h-4 text-primary stroke-[1.7]" />
                <span>Facebook Page URL</span>
              </Label>
              <div className="flex items-center gap-2">
                <Input
                  type="url"
                  value={socialLinks.facebook || ""}
                  onChange={(e) => handleSocialChange("facebook", e.target.value)}
                  placeholder="https://facebook.com/yourpage"
                  className={ADMIN_INPUT_CLS}
                />
                {socialLinks.facebook && (
                  <a
                    href={safeHref(socialLinks.facebook, { allowHash: false })}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="Open Facebook link"
                    className="h-10 w-10 shrink-0 rounded-xl border border-slate-200 bg-white hover:border-primary/40 flex items-center justify-center text-slate-500 hover:text-primary transition-colors"
                  >
                    <ExternalLink className="w-4 h-4 stroke-[1.7]" />
                  </a>
                )}
              </div>
            </div>

            <div>
              <Label className="text-sm font-medium text-secondary mb-1.5 flex items-center gap-2">
                <Instagram className="w-4 h-4 text-primary stroke-[1.7]" />
                <span>Instagram Profile URL</span>
              </Label>
              <div className="flex items-center gap-2">
                <Input
                  type="url"
                  value={socialLinks.instagram || ""}
                  onChange={(e) => handleSocialChange("instagram", e.target.value)}
                  placeholder="https://instagram.com/yourhandle"
                  className={ADMIN_INPUT_CLS}
                />
                {socialLinks.instagram && (
                  <a
                    href={safeHref(socialLinks.instagram, { allowHash: false })}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="Open Instagram link"
                    className="h-10 w-10 shrink-0 rounded-xl border border-slate-200 bg-white hover:border-primary/40 flex items-center justify-center text-slate-500 hover:text-primary transition-colors"
                  >
                    <ExternalLink className="w-4 h-4 stroke-[1.7]" />
                  </a>
                )}
              </div>
            </div>

            <div>
              <Label className="text-sm font-medium text-secondary mb-1.5 flex items-center gap-2">
                <Linkedin className="w-4 h-4 text-primary stroke-[1.7]" />
                <span>LinkedIn Page URL</span>
              </Label>
              <div className="flex items-center gap-2">
                <Input
                  type="url"
                  value={socialLinks.linkedin || ""}
                  onChange={(e) => handleSocialChange("linkedin", e.target.value)}
                  placeholder="https://linkedin.com/company/yourorg"
                  className={ADMIN_INPUT_CLS}
                />
                {socialLinks.linkedin && (
                  <a
                    href={safeHref(socialLinks.linkedin, { allowHash: false })}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="Open LinkedIn link"
                    className="h-10 w-10 shrink-0 rounded-xl border border-slate-200 bg-white hover:border-primary/40 flex items-center justify-center text-slate-500 hover:text-primary transition-colors"
                  >
                    <ExternalLink className="w-4 h-4 stroke-[1.7]" />
                  </a>
                )}
              </div>
            </div>

            <div>
              <Label className="text-sm font-medium text-secondary mb-1.5 flex items-center gap-2">
                <XLogo className="w-3.5 h-3.5 text-primary" />
                <span>X (formerly Twitter) URL</span>
              </Label>
              <div className="flex items-center gap-2">
                <Input
                  type="url"
                  value={socialLinks.twitter || ""}
                  onChange={(e) => handleSocialChange("twitter", e.target.value)}
                  placeholder="https://x.com/yourhandle"
                  className={ADMIN_INPUT_CLS}
                />
                {socialLinks.twitter && (
                  <a
                    href={safeHref(socialLinks.twitter, { allowHash: false })}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="Open X link"
                    className="h-10 w-10 shrink-0 rounded-xl border border-slate-200 bg-white hover:border-primary/40 flex items-center justify-center text-slate-500 hover:text-primary transition-colors"
                  >
                    <ExternalLink className="w-4 h-4 stroke-[1.7]" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </form>
  );
};
