import React from "react";
import { SiteContent } from "@/data/site-content";
import { ADMIN_SELECT_CLS } from "./adminStyles";
import { AdminImageUploadField, AdminPageLinkSelect } from "./AdminUI";
import {
  BannerEditor,
  EditorTextField,
  PageSectionCard,
  RepeatableListEditor,
  SectionHeadingEditor,
  StringListEditor,
} from "./PageEditorHelpers";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";

interface PanelProps {
  content: SiteContent;
  onUpdate: <K extends keyof SiteContent>(section: K, next: SiteContent[K]) => void;
}

export const CentersPagePanel: React.FC<PanelProps> = ({ content, onUpdate }) => {
  const cp = content.centersPage;
  const setCp = (patch: Partial<SiteContent["centersPage"]>) =>
    onUpdate("centersPage", { ...cp, ...patch });

  return (
    <div className="space-y-4">
      <PageSectionCard
        title="1. Centers Main Page Top Banner"
        description="Title, subtitle, and cover photo on the Learning Centers page"
        defaultOpen
      >
        <BannerEditor value={cp.hero} onChange={(hero) => setCp({ hero })} />
      </PageSectionCard>

      <PageSectionCard
        title="2. Introduction & Summary Numbers"
        description="Community Hubs section and the two highlight numbers"
      >
        <SectionHeadingEditor
          eyebrow={cp.introEyebrow}
          title={cp.introTitle}
          subtitle={cp.introDescription}
          onChange={(p) =>
            setCp({
              ...(p.eyebrow !== undefined ? { introEyebrow: p.eyebrow } : {}),
              ...(p.title !== undefined ? { introTitle: p.title } : {}),
              ...(p.subtitle !== undefined ? { introDescription: p.subtitle } : {}),
            })
          }
        />
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
          <EditorTextField
            label="Active Centers Label"
            value={cp.activeCentersLabel}
            onChange={(v) => setCp({ activeCentersLabel: v })}
          />
          <EditorTextField
            label="Total Impact Number"
            value={cp.directImpactValue}
            onChange={(v) => setCp({ directImpactValue: v })}
          />
          <EditorTextField
            label="Total Impact Label"
            value={cp.directImpactLabel}
            onChange={(v) => setCp({ directImpactLabel: v })}
          />
        </div>
      </PageSectionCard>

      <PageSectionCard
        title="3. Bottom Invitation Section"
        description="Closing section and action buttons on the Centers page"
      >
        <EditorTextField
          label="Headline"
          value={cp.ctaTitle}
          onChange={(v) => setCp({ ctaTitle: v })}
        />
        <EditorTextField
          label="Description"
          value={cp.ctaDescription}
          onChange={(v) => setCp({ ctaDescription: v })}
          multiline
          rows={2}
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-3 p-4 rounded-xl bg-slate-50/70 border border-slate-200/80">
            <EditorTextField
              label="First Button Text"
              value={cp.ctaPrimaryText}
              onChange={(v) => setCp({ ctaPrimaryText: v })}
            />
            <AdminPageLinkSelect
              label="First Button Opens"
              value={cp.ctaPrimaryHref}
              onChange={(v) => setCp({ ctaPrimaryHref: v })}
            />
          </div>
          <div className="space-y-3 p-4 rounded-xl bg-slate-50/70 border border-slate-200/80">
            <EditorTextField
              label="Second Button Text"
              value={cp.ctaSecondaryText}
              onChange={(v) => setCp({ ctaSecondaryText: v })}
            />
            <AdminPageLinkSelect
              label="Second Button Opens"
              value={cp.ctaSecondaryHref}
              onChange={(v) => setCp({ ctaSecondaryHref: v })}
            />
          </div>
        </div>
      </PageSectionCard>

      <PageSectionCard
        title="4. Individual Center Page Headings"
        description="Hero subtitles and section headings on the Midnapore, Narsa, and Gama center pages"
      >
        <EditorTextField
          label="Midnapore Page Subtitle"
          value={cp.detailHeroDescriptions.midnapore}
          onChange={(v) =>
            setCp({
              detailHeroDescriptions: { ...cp.detailHeroDescriptions, midnapore: v },
            })
          }
        />
        <EditorTextField
          label="Narsa Page Subtitle"
          value={cp.detailHeroDescriptions.narsa}
          onChange={(v) =>
            setCp({
              detailHeroDescriptions: { ...cp.detailHeroDescriptions, narsa: v },
            })
          }
        />
        <EditorTextField
          label="Gama Page Subtitle"
          value={cp.detailHeroDescriptions.gama}
          onChange={(v) =>
            setCp({
              detailHeroDescriptions: { ...cp.detailHeroDescriptions, gama: v },
            })
          }
        />
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-2">
          <EditorTextField
            label="About Section Title"
            value={cp.detailSectionLabels.aboutHeading}
            onChange={(v) =>
              setCp({
                detailSectionLabels: { ...cp.detailSectionLabels, aboutHeading: v },
              })
            }
          />
          <EditorTextField
            label="Programs Section Title"
            value={cp.detailSectionLabels.programsHeading}
            onChange={(v) =>
              setCp({
                detailSectionLabels: { ...cp.detailSectionLabels, programsHeading: v },
              })
            }
          />
          <EditorTextField
            label="Visit Section Title"
            value={cp.detailSectionLabels.visitTitle}
            onChange={(v) =>
              setCp({
                detailSectionLabels: { ...cp.detailSectionLabels, visitTitle: v },
              })
            }
          />
        </div>

        <div className="pt-3 border-t border-slate-100 space-y-3.5">
          <p className="text-xs font-semibold text-slate-600 uppercase tracking-wider">
            Center Moments / Gallery Headings
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <EditorTextField
              label="Narsa Gallery Title (Center Moments)"
              value={cp.detailSectionLabels.galleryTitleNarsa}
              onChange={(v) =>
                setCp({
                  detailSectionLabels: { ...cp.detailSectionLabels, galleryTitleNarsa: v },
                })
              }
            />
            <EditorTextField
              label="Narsa Gallery Subtitle"
              value={cp.detailSectionLabels.gallerySubtitleNarsa}
              onChange={(v) =>
                setCp({
                  detailSectionLabels: { ...cp.detailSectionLabels, gallerySubtitleNarsa: v },
                })
              }
            />
            <EditorTextField
              label="Midnapore Gallery Title"
              value={cp.detailSectionLabels.galleryTitleMidnapore}
              onChange={(v) =>
                setCp({
                  detailSectionLabels: {
                    ...cp.detailSectionLabels,
                    galleryTitleMidnapore: v,
                  },
                })
              }
            />
            <EditorTextField
              label="Midnapore Gallery Subtitle"
              value={cp.detailSectionLabels.gallerySubtitleMidnapore}
              onChange={(v) =>
                setCp({
                  detailSectionLabels: {
                    ...cp.detailSectionLabels,
                    gallerySubtitleMidnapore: v,
                  },
                })
              }
            />
            <EditorTextField
              label="Gama Gallery Title"
              value={cp.detailSectionLabels.galleryTitleGama}
              onChange={(v) =>
                setCp({
                  detailSectionLabels: { ...cp.detailSectionLabels, galleryTitleGama: v },
                })
              }
            />
            <EditorTextField
              label="Gama Gallery Subtitle"
              value={cp.detailSectionLabels.gallerySubtitleGama}
              onChange={(v) =>
                setCp({
                  detailSectionLabels: {
                    ...cp.detailSectionLabels,
                    gallerySubtitleGama: v,
                  },
                })
              }
            />
          </div>
        </div>
      </PageSectionCard>
    </div>
  );
};

export const EventsStoriesGalleryPanel: React.FC<PanelProps> = ({
  content,
  onUpdate,
}) => {
  const ev = content.eventsPage;
  const st = content.storiesPage;
  const gl = content.galleryPage;

  return (
    <div className="space-y-4">
      <PageSectionCard
        title="1. Events & Camps Page Headings"
        description="Hero text, buttons, and bottom camp request banner on the Events page"
        defaultOpen
      >
        <EditorTextField
          label="Top Pill Label"
          value={ev.heroBadge}
          onChange={(v) => onUpdate("eventsPage", { ...ev, heroBadge: v })}
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <EditorTextField
            label="Main Headline"
            value={ev.heroTitle}
            onChange={(v) => onUpdate("eventsPage", { ...ev, heroTitle: v })}
          />
          <EditorTextField
            label="Highlighted Part (Green)"
            value={ev.heroHighlightWord}
            onChange={(v) => onUpdate("eventsPage", { ...ev, heroHighlightWord: v })}
          />
        </div>
        <EditorTextField
          label="Hero Description"
          value={ev.heroDescription}
          onChange={(v) => onUpdate("eventsPage", { ...ev, heroDescription: v })}
          multiline
          rows={2}
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <EditorTextField
            label="Primary Button Text"
            value={ev.primaryBtnText}
            onChange={(v) => onUpdate("eventsPage", { ...ev, primaryBtnText: v })}
          />
          <EditorTextField
            label="Secondary Button Text"
            value={ev.secondaryBtnText}
            onChange={(v) => onUpdate("eventsPage", { ...ev, secondaryBtnText: v })}
          />
        </div>
        <SectionHeadingEditor
          eyebrowLabel="Bottom Banner Small Label"
          titleLabel="Bottom Banner Headline"
          subtitleLabel="Bottom Banner Description"
          eyebrow={ev.ctaEyebrow}
          title={ev.ctaTitle}
          subtitle={ev.ctaDescription}
          onChange={(p) =>
            onUpdate("eventsPage", {
              ...ev,
              ...(p.eyebrow !== undefined ? { ctaEyebrow: p.eyebrow } : {}),
              ...(p.title !== undefined ? { ctaTitle: p.title } : {}),
              ...(p.subtitle !== undefined ? { ctaDescription: p.subtitle } : {}),
            })
          }
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <EditorTextField
            label="Bottom First Button"
            value={ev.ctaPrimaryText}
            onChange={(v) => onUpdate("eventsPage", { ...ev, ctaPrimaryText: v })}
          />
          <EditorTextField
            label="Bottom Second Button"
            value={ev.ctaSecondaryText}
            onChange={(v) => onUpdate("eventsPage", { ...ev, ctaSecondaryText: v })}
          />
        </div>
      </PageSectionCard>

      <PageSectionCard
        title="2. Stories Page & Story Reading Page"
        description="Hero banner, section titles, and donation prompt shown below every story"
      >
        <BannerEditor
          value={st.hero}
          onChange={(hero) => onUpdate("storiesPage", { ...st, hero })}
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <EditorTextField
            label="Featured Story Small Label"
            value={st.featuredEyebrow}
            onChange={(v) => onUpdate("storiesPage", { ...st, featuredEyebrow: v })}
          />
          <EditorTextField
            label="Grid Section Title"
            value={st.moreTitle}
            onChange={(v) => onUpdate("storiesPage", { ...st, moreTitle: v })}
          />
          <EditorTextField
            label="Testimonials Small Label"
            value={st.voicesEyebrow}
            onChange={(v) => onUpdate("storiesPage", { ...st, voicesEyebrow: v })}
          />
          <EditorTextField
            label="Testimonials Heading"
            value={st.voicesTitle}
            onChange={(v) => onUpdate("storiesPage", { ...st, voicesTitle: v })}
          />
        </div>
        <EditorTextField
          label="Story Detail Bottom CTA Title"
          value={st.detailCtaTitle}
          onChange={(v) => onUpdate("storiesPage", { ...st, detailCtaTitle: v })}
        />
        <EditorTextField
          label="Story Detail Bottom CTA Text"
          value={st.detailCtaDescription}
          onChange={(v) => onUpdate("storiesPage", { ...st, detailCtaDescription: v })}
          multiline
          rows={2}
        />
      </PageSectionCard>

      <PageSectionCard
        title="3. Photo Gallery Page Banner"
        description="Hero title, description, fallback banner photo, and archive caption on the Photo Gallery page (pick custom header slideshow photos in Photo Gallery)"
      >
        <BannerEditor
          value={gl.hero}
          onChange={(hero) => onUpdate("galleryPage", { ...gl, hero })}
        />
        <EditorTextField
          label="Photo Popup Caption"
          value={gl.lightboxSubtitle}
          onChange={(v) => onUpdate("galleryPage", { ...gl, lightboxSubtitle: v })}
        />
      </PageSectionCard>
    </div>
  );
};

export const VolunteerPagePanel: React.FC<PanelProps> = ({ content, onUpdate }) => {
  const v = content.volunteerPage;
  const setV = (patch: Partial<SiteContent["volunteerPage"]>) =>
    onUpdate("volunteerPage", { ...v, ...patch });

  return (
    <div className="space-y-4">
      <PageSectionCard
        title="1. Top Banner"
        description="Headline, description, and cover photo on the Volunteer page"
        defaultOpen
      >
        <BannerEditor value={v.hero} onChange={(hero) => setV({ hero })} />
      </PageSectionCard>

      <PageSectionCard
        title="2. Culture of Service & 4 Benefit Cards"
        description="Introductory message and the four volunteer benefit tiles"
      >
        <SectionHeadingEditor
          eyebrow={v.introEyebrow}
          title={v.introTitle}
          highlightWord={v.introHighlightWord}
          subtitle={v.introDescription}
          onChange={(p) =>
            setV({
              ...(p.eyebrow !== undefined ? { introEyebrow: p.eyebrow } : {}),
              ...(p.title !== undefined ? { introTitle: p.title } : {}),
              ...(p.highlightWord !== undefined
                ? { introHighlightWord: p.highlightWord }
                : {}),
              ...(p.subtitle !== undefined ? { introDescription: p.subtitle } : {}),
            })
          }
        />
        <RepeatableListEditor
          title="Volunteer Benefits"
          items={v.benefits}
          onChange={(benefits) => setV({ benefits })}
          createEmpty={() => ({ title: "New Benefit", desc: "" })}
          addLabel="Add Benefit"
          renderItem={(item, update) => (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <EditorTextField
                label="Title"
                value={item.title}
                onChange={(val) => update({ ...item, title: val })}
              />
              <EditorTextField
                label="Short Text"
                value={item.desc}
                onChange={(val) => update({ ...item, desc: val })}
              />
            </div>
          )}
        />
      </PageSectionCard>

      <PageSectionCard
        title="3. Ways to Help (Volunteer Roles)"
        description="Role cards showing how people can volunteer"
      >
        <SectionHeadingEditor
          eyebrow={v.waysEyebrow}
          title={v.waysTitle}
          highlightWord={v.waysHighlightWord}
          onChange={(p) =>
            setV({
              ...(p.eyebrow !== undefined ? { waysEyebrow: p.eyebrow } : {}),
              ...(p.title !== undefined ? { waysTitle: p.title } : {}),
              ...(p.highlightWord !== undefined
                ? { waysHighlightWord: p.highlightWord }
                : {}),
            })
          }
        />
        <RepeatableListEditor
          title="Volunteer Roles"
          items={v.opportunities}
          onChange={(opportunities) => setV({ opportunities })}
          createEmpty={() => ({
            title: "New Role",
            program: "SUHRID",
            description: "",
            commitment: "Flexible",
            iconName: "Users",
            image: v.hero.image,
          })}
          addLabel="Add Role"
          renderItem={(opp, updateOpp) => (
            <div className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <EditorTextField
                  label="Role Title"
                  value={opp.title}
                  onChange={(val) => updateOpp({ ...opp, title: val })}
                />
                <EditorTextField
                  label="Program Name"
                  value={opp.program}
                  onChange={(val) => updateOpp({ ...opp, program: val })}
                />
                <EditorTextField
                  label="Time Needed"
                  value={opp.commitment}
                  onChange={(val) => updateOpp({ ...opp, commitment: val })}
                />
              </div>
              <EditorTextField
                label="Description"
                value={opp.description}
                onChange={(val) => updateOpp({ ...opp, description: val })}
                multiline
                rows={2}
              />
              <AdminImageUploadField
                label="Role Photo"
                value={opp.image}
                onChange={(val) => updateOpp({ ...opp, image: val })}
              />
            </div>
          )}
        />
      </PageSectionCard>

      <PageSectionCard
        title="4. Sign-Up Form Intro & Email"
        description="Text shown next to the volunteer sign-up form"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <EditorTextField
            label="Heading"
            value={v.applyTitle}
            onChange={(val) => setV({ applyTitle: val })}
          />
          <EditorTextField
            label="Highlighted Word (Green)"
            value={v.applyHighlightWord}
            onChange={(val) => setV({ applyHighlightWord: val })}
          />
        </div>
        <EditorTextField
          label="Description"
          value={v.applyDescription}
          onChange={(val) => setV({ applyDescription: val })}
          multiline
          rows={2}
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <EditorTextField
            label="Encouragement Note"
            value={v.applyNote}
            onChange={(val) => setV({ applyNote: val })}
          />
          <EditorTextField
            label="Volunteer Contact Email"
            value={v.volunteerEmail}
            onChange={(val) => setV({ volunteerEmail: val })}
          />
        </div>
      </PageSectionCard>
    </div>
  );
};

export const DonatePagePanel: React.FC<PanelProps> = ({ content, onUpdate }) => {
  const d = content.donatePage;
  const setD = (patch: Partial<SiteContent["donatePage"]>) =>
    onUpdate("donatePage", { ...d, ...patch });

  return (
    <div className="space-y-4">
      <PageSectionCard
        title="1. Top Banner & Quick Numbers"
        description="Hero photo, headline, Give Now button, and the 4 numbers below it"
        defaultOpen
      >
        <BannerEditor value={d.hero} onChange={(hero) => setD({ hero })} />
        <EditorTextField
          label="Hero Button Text"
          value={d.heroButtonText}
          onChange={(v) => setD({ heroButtonText: v })}
        />
        <RepeatableListEditor
          title="Quick Impact Numbers"
          items={d.quickStats}
          onChange={(quickStats) => setD({ quickStats })}
          createEmpty={() => ({ value: "50+", label: "New Stat" })}
          addLabel="Add Stat"
          renderItem={(item, update) => (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <EditorTextField
                label="Number"
                value={item.value}
                onChange={(v) => update({ ...item, value: v })}
              />
              <EditorTextField
                label="Label"
                value={item.label}
                onChange={(v) => update({ ...item, label: v })}
              />
            </div>
          )}
        />
      </PageSectionCard>

      <PageSectionCard
        title="2. Donation Amount Cards"
        description="Suggested donation amounts (₹1,000, ₹5,000, ₹15,000) and their impact notes"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <EditorTextField
            label="Small Label"
            value={d.tiersEyebrow}
            onChange={(v) => setD({ tiersEyebrow: v })}
          />
          <EditorTextField
            label="Section Title"
            value={d.tiersTitle}
            onChange={(v) => setD({ tiersTitle: v })}
          />
        </div>
        <RepeatableListEditor
          title="Donation Tiers"
          items={d.tiers}
          onChange={(tiers) => setD({ tiers })}
          createEmpty={() => ({
            amount: "2500",
            title: "Friend",
            impact: "Support community programs",
            featured: false,
          })}
          addLabel="Add Tier"
          renderItem={(tier, updateTier) => (
            <div className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <EditorTextField
                  label="Amount (₹)"
                  value={tier.amount}
                  onChange={(v) => updateTier({ ...tier, amount: v })}
                />
                <EditorTextField
                  label="Card Title"
                  value={tier.title}
                  onChange={(v) => updateTier({ ...tier, title: v })}
                />
              </div>
              <EditorTextField
                label="What This Helps With"
                value={tier.impact}
                onChange={(v) => updateTier({ ...tier, impact: v })}
              />
              <div className="flex items-center justify-between pt-1">
                <Label className="text-xs font-medium text-secondary">
                  Highlight Dark Card
                </Label>
                <Switch
                  checked={tier.featured}
                  onCheckedChange={(checked) => updateTier({ ...tier, featured: checked })}
                  className="data-[state=checked]:bg-primary"
                />
              </div>
            </div>
          )}
        />
        <EditorTextField
          label="Custom Amount Link Text"
          value={d.customAmountLabel}
          onChange={(v) => setD({ customAmountLabel: v })}
        />
      </PageSectionCard>

      <PageSectionCard
        title="3. Where Your Money Goes"
        description="Cause areas, cost examples, and trust highlights"
      >
        <SectionHeadingEditor
          eyebrow={d.whereEyebrow}
          title={d.whereTitle}
          subtitle={d.whereDescription}
          onChange={(p) =>
            setD({
              ...(p.eyebrow !== undefined ? { whereEyebrow: p.eyebrow } : {}),
              ...(p.title !== undefined ? { whereTitle: p.title } : {}),
              ...(p.subtitle !== undefined ? { whereDescription: p.subtitle } : {}),
            })
          }
        />
        <RepeatableListEditor
          title="Trust Highlights"
          items={d.trustFactors}
          onChange={(trustFactors) => setD({ trustFactors })}
          createEmpty={() => ({ iconName: "Shield", title: "Trusted", desc: "" })}
          addLabel="Add Trust Badge"
          renderItem={(tf, updateTf) => (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <EditorTextField
                label="Title"
                value={tf.title}
                onChange={(v) => updateTf({ ...tf, title: v })}
              />
              <EditorTextField
                label="Short Note"
                value={tf.desc}
                onChange={(v) => updateTf({ ...tf, desc: v })}
              />
            </div>
          )}
        />
        <RepeatableListEditor
          title="Cause Areas"
          items={d.impactAreas}
          onChange={(impactAreas) => setD({ impactAreas })}
          createEmpty={() => ({
            title: "Education",
            description: "",
            iconName: "GraduationCap",
            examples: ["₹1,000 - Books"],
            tone: "emerald" as const,
          })}
          addLabel="Add Cause Area"
          renderItem={(area, updateArea) => (
            <div className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <EditorTextField
                  label="Cause Title"
                  value={area.title}
                  onChange={(v) => updateArea({ ...area, title: v })}
                />
                <div className="space-y-1.5">
                  <Label className="text-sm font-medium text-secondary block">
                    Card Color Tint
                  </Label>
                  <select
                    value={area.tone}
                    onChange={(e) =>
                      updateArea({
                        ...area,
                        tone: e.target.value as "blue" | "rose" | "purple" | "emerald",
                      })
                    }
                    className={ADMIN_SELECT_CLS}
                  >
                    <option value="blue">Soft Blue</option>
                    <option value="rose">Soft Rose</option>
                    <option value="purple">Soft Purple</option>
                    <option value="emerald">Soft Emerald</option>
                  </select>
                </div>
              </div>
              <EditorTextField
                label="Description"
                value={area.description}
                onChange={(v) => updateArea({ ...area, description: v })}
              />
              <StringListEditor
                label="Example Gifts"
                items={area.examples}
                onChange={(examples) => updateArea({ ...area, examples })}
                addLabel="Add Example"
              />
            </div>
          )}
        />
      </PageSectionCard>

      <PageSectionCard
        title="4. Ways to Make an Impact & Payment Popup"
        description="Corporate Partnerships, Advocacy, Skill Volunteering, Monthly Circle, and Bottom CTA"
      >
        <EditorTextField
          label="Section Title"
          value={d.waysSectionTitle}
          onChange={(v) => setD({ waysSectionTitle: v })}
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <EditorTextField
            label="Corporate Card Title"
            value={d.corporateTitle}
            onChange={(v) => setD({ corporateTitle: v })}
          />
          <EditorTextField
            label="Corporate Link Text"
            value={d.corporateButtonText}
            onChange={(v) => setD({ corporateButtonText: v })}
          />
        </div>
        <EditorTextField
          label="Corporate Card Description"
          value={d.corporateDescription}
          onChange={(v) => setD({ corporateDescription: v })}
          multiline
          rows={2}
        />
        <AdminImageUploadField
          label="Corporate Card Photo"
          value={d.corporateImage}
          onChange={(v) => setD({ corporateImage: v })}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <EditorTextField
            label="Advocacy Card Title"
            value={d.advocacyTitle}
            onChange={(v) => setD({ advocacyTitle: v })}
          />
          <EditorTextField
            label="Advocacy Button Text"
            value={d.advocacyButtonText}
            onChange={(v) => setD({ advocacyButtonText: v })}
          />
        </div>
        <EditorTextField
          label="Advocacy Description"
          value={d.advocacyDescription}
          onChange={(v) => setD({ advocacyDescription: v })}
        />

        <EditorTextField
          label="Skill Volunteering Title"
          value={d.skillTitle}
          onChange={(v) => setD({ skillTitle: v })}
        />
        <EditorTextField
          label="Skill Volunteering Description"
          value={d.skillDescription}
          onChange={(v) => setD({ skillDescription: v })}
        />
        <StringListEditor
          label="Skill Tags"
          items={d.skillTags}
          onChange={(skillTags) => setD({ skillTags })}
          addLabel="Add Tag"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <EditorTextField
            label="Monthly Circle Title"
            value={d.monthlyTitle}
            onChange={(v) => setD({ monthlyTitle: v })}
          />
          <EditorTextField
            label="Monthly Circle Button"
            value={d.monthlyButtonText}
            onChange={(v) => setD({ monthlyButtonText: v })}
          />
          <EditorTextField
            label="Members Count"
            value={d.monthlyMembersValue}
            onChange={(v) => setD({ monthlyMembersValue: v })}
          />
          <EditorTextField
            label="Members Label"
            value={d.monthlyMembersLabel}
            onChange={(v) => setD({ monthlyMembersLabel: v })}
          />
          <EditorTextField
            label="Efficiency Number"
            value={d.monthlyEfficiencyValue}
            onChange={(v) => setD({ monthlyEfficiencyValue: v })}
          />
          <EditorTextField
            label="Efficiency Label"
            value={d.monthlyEfficiencyLabel}
            onChange={(v) => setD({ monthlyEfficiencyLabel: v })}
          />
        </div>
        <EditorTextField
          label="Monthly Circle Description"
          value={d.monthlyDescription}
          onChange={(v) => setD({ monthlyDescription: v })}
        />

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
          <EditorTextField
            label="Bottom CTA Title"
            value={d.finalCtaTitle}
            onChange={(v) => setD({ finalCtaTitle: v })}
          />
          <EditorTextField
            label="Bottom First Button"
            value={d.finalPrimaryText}
            onChange={(v) => setD({ finalPrimaryText: v })}
          />
          <EditorTextField
            label="Bottom Second Button"
            value={d.finalSecondaryText}
            onChange={(v) => setD({ finalSecondaryText: v })}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <EditorTextField
            label="Payment Popup Title"
            value={d.modalTitle}
            onChange={(v) => setD({ modalTitle: v })}
          />
          <EditorTextField
            label="Payment Popup Description"
            value={d.modalDescription}
            onChange={(v) => setD({ modalDescription: v })}
          />
        </div>
      </PageSectionCard>
    </div>
  );
};

export const ContactPagePanel: React.FC<PanelProps> = ({ content, onUpdate }) => {
  const c = content.contactPage;
  const setC = (patch: Partial<SiteContent["contactPage"]>) =>
    onUpdate("contactPage", { ...c, ...patch });

  return (
    <div className="space-y-4">
      <PageSectionCard
        title="1. Top Banner & Form Heading"
        description="Banner photo, headline, and wording above the message form"
        defaultOpen
      >
        <BannerEditor value={c.hero} onChange={(hero) => setC({ hero })} />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <EditorTextField
            label="Form Small Label"
            value={c.formEyebrow}
            onChange={(v) => setC({ formEyebrow: v })}
          />
          <EditorTextField
            label="Form Heading"
            value={c.formTitle}
            onChange={(v) => setC({ formTitle: v })}
          />
        </div>
        <StringListEditor
          label="Office Hours"
          items={c.officeHours}
          onChange={(officeHours) => setC({ officeHours })}
          addLabel="Add Hours Line"
        />
      </PageSectionCard>

      <PageSectionCard
        title="2. Regional Offices & Map"
        description="Regional office cards and Google Map embed link"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <EditorTextField
            label="Small Label"
            value={c.regionalEyebrow}
            onChange={(v) => setC({ regionalEyebrow: v })}
          />
          <EditorTextField
            label="Section Title"
            value={c.regionalTitle}
            onChange={(v) => setC({ regionalTitle: v })}
          />
        </div>
        <RepeatableListEditor
          title="Regional Offices"
          items={c.offices}
          onChange={(offices) => setC({ offices })}
          createEmpty={() => ({ city: "New Office", address: "", phone: "" })}
          addLabel="Add Office"
          renderItem={(office, update) => (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <EditorTextField
                label="City / Town"
                value={office.city}
                onChange={(v) => update({ ...office, city: v })}
              />
              <EditorTextField
                label="Address"
                value={office.address}
                onChange={(v) => update({ ...office, address: v })}
              />
              <EditorTextField
                label="Phone"
                value={office.phone}
                onChange={(v) => update({ ...office, phone: v })}
              />
            </div>
          )}
        />
        <EditorTextField
          label="Google Maps Embed Link"
          value={c.mapEmbedUrl}
          onChange={(v) => setC({ mapEmbedUrl: v })}
          helper="Paste the 'src' URL from Google Maps Share > Embed a map"
        />
      </PageSectionCard>
    </div>
  );
};

export const ChromePanel: React.FC<PanelProps> = ({ content, onUpdate }) => {
  const ch = content.chrome;
  const setCh = (patch: Partial<SiteContent["chrome"]>) =>
    onUpdate("chrome", { ...ch, ...patch });

  return (
    <div className="space-y-4">
      <PageSectionCard
        title="1. Top Navigation Menu & Donate Button"
        description="Menu labels and the Donate button shown at the top of every page"
        defaultOpen
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <EditorTextField
            label="Top Button Text"
            value={ch.headerDonateText}
            onChange={(v) => setCh({ headerDonateText: v })}
          />
          <AdminPageLinkSelect
            label="Top Button Opens"
            value={ch.headerDonateHref}
            onChange={(v) => setCh({ headerDonateHref: v })}
          />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
          <EditorTextField
            label="Menu Item 1"
            value={ch.navAboutLabel}
            onChange={(v) => setCh({ navAboutLabel: v })}
          />
          <EditorTextField
            label="Menu Item 2 (Dropdown)"
            value={ch.navWorkLabel}
            onChange={(v) => setCh({ navWorkLabel: v })}
          />
          <EditorTextField
            label="Menu Item 3"
            value={ch.navStoriesLabel}
            onChange={(v) => setCh({ navStoriesLabel: v })}
          />
          <EditorTextField
            label="Menu Item 4"
            value={ch.navGalleryLabel}
            onChange={(v) => setCh({ navGalleryLabel: v })}
          />
          <EditorTextField
            label="Menu Item 5"
            value={ch.navContactLabel}
            onChange={(v) => setCh({ navContactLabel: v })}
          />
        </div>
        <div className="p-4 rounded-xl bg-slate-50/70 border border-slate-200/80 space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <EditorTextField
              label="Dropdown Label"
              value={ch.dropdownEyebrow}
              onChange={(v) => setCh({ dropdownEyebrow: v })}
            />
            <EditorTextField
              label="Dropdown Heading"
              value={ch.dropdownTitle}
              onChange={(v) => setCh({ dropdownTitle: v })}
            />
            <EditorTextField
              label="Dropdown Link Text"
              value={ch.dropdownFooterText}
              onChange={(v) => setCh({ dropdownFooterText: v })}
            />
          </div>
          <EditorTextField
            label="Dropdown Summary"
            value={ch.dropdownDescription}
            onChange={(v) => setCh({ dropdownDescription: v })}
          />
        </div>
      </PageSectionCard>

      <PageSectionCard
        title="2. Website Footer & Social Media Links"
        description="Registration line, column titles, and social media URLs"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <EditorTextField
            label="NGO Registration Line"
            value={ch.footerRegdLine}
            onChange={(v) => setCh({ footerRegdLine: v })}
          />
          <EditorTextField
            label="Support Link Label"
            value={ch.footerSupportLinkText}
            onChange={(v) => setCh({ footerSupportLinkText: v })}
          />
          <EditorTextField
            label="Column 1 Title"
            value={ch.footerCol1Title}
            onChange={(v) => setCh({ footerCol1Title: v })}
          />
          <EditorTextField
            label="Column 2 Title"
            value={ch.footerCol2Title}
            onChange={(v) => setCh({ footerCol2Title: v })}
          />
          <EditorTextField
            label="Column 3 Title"
            value={ch.footerCol3Title}
            onChange={(v) => setCh({ footerCol3Title: v })}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
          <EditorTextField
            label="Facebook Page Link"
            value={ch.socialLinks.facebook}
            onChange={(v) =>
              setCh({ socialLinks: { ...ch.socialLinks, facebook: v } })
            }
          />
          <EditorTextField
            label="Instagram Profile Link"
            value={ch.socialLinks.instagram}
            onChange={(v) =>
              setCh({ socialLinks: { ...ch.socialLinks, instagram: v } })
            }
          />
          <EditorTextField
            label="LinkedIn Page Link"
            value={ch.socialLinks.linkedin}
            onChange={(v) =>
              setCh({ socialLinks: { ...ch.socialLinks, linkedin: v } })
            }
          />
          <EditorTextField
            label="X (formerly Twitter) Link"
            value={ch.socialLinks.twitter}
            onChange={(v) =>
              setCh({ socialLinks: { ...ch.socialLinks, twitter: v } })
            }
          />
        </div>
      </PageSectionCard>
    </div>
  );
};
