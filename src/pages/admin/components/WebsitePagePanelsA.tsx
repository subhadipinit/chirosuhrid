import React from "react";
import { SiteContent } from "@/data/site-content";
import { AdminImageUploadField, AdminPageLinkSelect } from "./AdminUI";
import {
  BannerEditor,
  EditorTextField,
  PageSectionCard,
  RepeatableListEditor,
  SectionHeadingEditor,
  StringListEditor,
} from "./PageEditorHelpers";

interface PanelProps {
  content: SiteContent;
  onUpdate: <K extends keyof SiteContent>(section: K, next: SiteContent[K]) => void;
}

export const HomePagePanel: React.FC<PanelProps> = ({ content, onUpdate }) => {
  const h = content.home;
  const setH = (patch: Partial<SiteContent["home"]>) =>
    onUpdate("home", { ...h, ...patch });

  return (
    <div className="space-y-4">
      <PageSectionCard
        title="1. Who We Are Section"
        description="The mission statement and three badges right under your Home Banner"
        defaultOpen
      >
        <SectionHeadingEditor
          eyebrow={h.aboutEyebrow}
          title={h.aboutTitle}
          highlightWord={h.aboutHighlightWord}
          onChange={(p) =>
            setH({
              ...(p.eyebrow !== undefined ? { aboutEyebrow: p.eyebrow } : {}),
              ...(p.title !== undefined ? { aboutTitle: p.title } : {}),
              ...(p.highlightWord !== undefined
                ? { aboutHighlightWord: p.highlightWord }
                : {}),
            })
          }
        />
        <EditorTextField
          label="Main Bold Sentence"
          value={h.aboutLead}
          onChange={(v) => setH({ aboutLead: v })}
          multiline
          rows={2}
        />
        <EditorTextField
          label="Second Paragraph"
          value={h.aboutDescription}
          onChange={(v) => setH({ aboutDescription: v })}
          multiline
          rows={3}
        />
        <StringListEditor
          label="Trust Badges"
          items={h.aboutBadges}
          onChange={(items) => setH({ aboutBadges: items })}
          addLabel="Add Badge"
        />
      </PageSectionCard>

      <PageSectionCard
        title="2. Section Headings (Programs, Impact, Centers, Stories, Events)"
        description="The headings and short descriptions shown above each section on the Home page"
      >
        <SectionHeadingEditor
          eyebrowLabel="Programs Section Label"
          titleLabel="Programs Title"
          subtitleLabel="Programs Subtitle"
          eyebrow={h.programsEyebrow}
          title={h.programsTitle}
          highlightWord={h.programsHighlightWord}
          subtitle={h.programsSubtitle}
          onChange={(p) =>
            setH({
              ...(p.eyebrow !== undefined ? { programsEyebrow: p.eyebrow } : {}),
              ...(p.title !== undefined ? { programsTitle: p.title } : {}),
              ...(p.highlightWord !== undefined
                ? { programsHighlightWord: p.highlightWord }
                : {}),
              ...(p.subtitle !== undefined ? { programsSubtitle: p.subtitle } : {}),
            })
          }
        />

        <SectionHeadingEditor
          eyebrowLabel="Impact Numbers Section Label"
          titleLabel="Impact Title"
          subtitleLabel="Impact Subtitle"
          eyebrow={h.impactEyebrow}
          title={h.impactTitle}
          highlightWord={h.impactHighlightWord}
          subtitle={h.impactSubtitle}
          onChange={(p) =>
            setH({
              ...(p.eyebrow !== undefined ? { impactEyebrow: p.eyebrow } : {}),
              ...(p.title !== undefined ? { impactTitle: p.title } : {}),
              ...(p.highlightWord !== undefined
                ? { impactHighlightWord: p.highlightWord }
                : {}),
              ...(p.subtitle !== undefined ? { impactSubtitle: p.subtitle } : {}),
            })
          }
        />

        <SectionHeadingEditor
          eyebrowLabel="Centers Section Label"
          titleLabel="Centers Title"
          subtitleLabel="Centers Subtitle"
          eyebrow={h.centersEyebrow}
          title={h.centersTitle}
          highlightWord={h.centersHighlightWord}
          subtitle={h.centersSubtitle}
          onChange={(p) =>
            setH({
              ...(p.eyebrow !== undefined ? { centersEyebrow: p.eyebrow } : {}),
              ...(p.title !== undefined ? { centersTitle: p.title } : {}),
              ...(p.highlightWord !== undefined
                ? { centersHighlightWord: p.highlightWord }
                : {}),
              ...(p.subtitle !== undefined ? { centersSubtitle: p.subtitle } : {}),
            })
          }
        />
        <EditorTextField
          label="Centers Section Button Text"
          value={h.centersButtonText}
          onChange={(v) => setH({ centersButtonText: v })}
        />

        <SectionHeadingEditor
          eyebrowLabel="Stories Section Label"
          titleLabel="Stories Title"
          subtitleLabel="Stories Subtitle"
          eyebrow={h.storiesEyebrow}
          title={h.storiesTitle}
          highlightWord={h.storiesHighlightWord}
          subtitle={h.storiesSubtitle}
          onChange={(p) =>
            setH({
              ...(p.eyebrow !== undefined ? { storiesEyebrow: p.eyebrow } : {}),
              ...(p.title !== undefined ? { storiesTitle: p.title } : {}),
              ...(p.highlightWord !== undefined
                ? { storiesHighlightWord: p.highlightWord }
                : {}),
              ...(p.subtitle !== undefined ? { storiesSubtitle: p.subtitle } : {}),
            })
          }
        />
        <EditorTextField
          label="Stories Section Button Text"
          value={h.storiesButtonText}
          onChange={(v) => setH({ storiesButtonText: v })}
        />

        <SectionHeadingEditor
          eyebrowLabel="Events Section Label"
          titleLabel="Events Title"
          subtitleLabel="Events Subtitle"
          eyebrow={h.eventsEyebrow}
          title={h.eventsTitle}
          highlightWord={h.eventsHighlightWord}
          subtitle={h.eventsSubtitle}
          onChange={(p) =>
            setH({
              ...(p.eyebrow !== undefined ? { eventsEyebrow: p.eyebrow } : {}),
              ...(p.title !== undefined ? { eventsTitle: p.title } : {}),
              ...(p.highlightWord !== undefined
                ? { eventsHighlightWord: p.highlightWord }
                : {}),
              ...(p.subtitle !== undefined ? { eventsSubtitle: p.subtitle } : {}),
            })
          }
        />
        <EditorTextField
          label="Events Section Button Text"
          value={h.eventsButtonText}
          onChange={(v) => setH({ eventsButtonText: v })}
        />
      </PageSectionCard>

      <PageSectionCard
        title="3. Bottom Invitation Banner"
        description="The warm paper invitation section above the footer on the Home page"
      >
        <SectionHeadingEditor
          eyebrow={h.ctaEyebrow}
          title={h.ctaTitle}
          highlightWord={h.ctaHighlightWord}
          subtitle={h.ctaDescription}
          onChange={(p) =>
            setH({
              ...(p.eyebrow !== undefined ? { ctaEyebrow: p.eyebrow } : {}),
              ...(p.title !== undefined ? { ctaTitle: p.title } : {}),
              ...(p.highlightWord !== undefined
                ? { ctaHighlightWord: p.highlightWord }
                : {}),
              ...(p.subtitle !== undefined ? { ctaDescription: p.subtitle } : {}),
            })
          }
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-3 p-4 rounded-xl bg-slate-50/70 border border-slate-200/80">
            <EditorTextField
              label="Primary Green Button Text"
              value={h.ctaPrimaryText}
              onChange={(v) => setH({ ctaPrimaryText: v })}
            />
            <AdminPageLinkSelect
              label="Primary Button Opens"
              value={h.ctaPrimaryHref}
              onChange={(v) => setH({ ctaPrimaryHref: v })}
            />
          </div>
          <div className="space-y-3 p-4 rounded-xl bg-slate-50/70 border border-slate-200/80">
            <EditorTextField
              label="Second Button Text"
              value={h.ctaSecondaryText}
              onChange={(v) => setH({ ctaSecondaryText: v })}
            />
            <AdminPageLinkSelect
              label="Second Button Opens"
              value={h.ctaSecondaryHref}
              onChange={(v) => setH({ ctaSecondaryHref: v })}
            />
          </div>
        </div>
        <AdminImageUploadField
          label="Invitation Section Photo"
          value={h.ctaImage}
          onChange={(v) => setH({ ctaImage: v })}
          helperText="Displayed softly blended on the right on desktop and below the buttons on mobile."
        />
      </PageSectionCard>
    </div>
  );
};

export const AboutPagePanel: React.FC<PanelProps> = ({ content, onUpdate }) => {
  const a = content.about;
  const setA = (patch: Partial<SiteContent["about"]>) =>
    onUpdate("about", { ...a, ...patch });

  return (
    <div className="space-y-4">
      <PageSectionCard
        title="1. Top Heading & Intro"
        description="The main headline and description at the top of the About Us page"
        defaultOpen
      >
        <SectionHeadingEditor
          eyebrow={a.heroEyebrow}
          title={a.heroTitle}
          highlightWord={a.heroHighlightWord}
          subtitle={a.heroDescription}
          onChange={(p) =>
            setA({
              ...(p.eyebrow !== undefined ? { heroEyebrow: p.eyebrow } : {}),
              ...(p.title !== undefined ? { heroTitle: p.title } : {}),
              ...(p.highlightWord !== undefined
                ? { heroHighlightWord: p.highlightWord }
                : {}),
              ...(p.subtitle !== undefined ? { heroDescription: p.subtitle } : {}),
            })
          }
        />
      </PageSectionCard>

      <PageSectionCard
        title="2. The Genesis (Origin Story & Photo)"
        description="How SUHRID started, the 2016 badge, photo, and manifesto link"
      >
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
          <EditorTextField
            label="Section Title"
            value={a.genesisTitle}
            onChange={(v) => setA({ genesisTitle: v })}
          />
          <EditorTextField
            label="Year Highlight"
            value={a.genesisYear}
            onChange={(v) => setA({ genesisYear: v })}
          />
          <EditorTextField
            label="Badge Caption"
            value={a.genesisLabel}
            onChange={(v) => setA({ genesisLabel: v })}
          />
        </div>
        <EditorTextField
          label="Origin Story Paragraph"
          value={a.genesisStory}
          onChange={(v) => setA({ genesisStory: v })}
          multiline
          rows={4}
        />
        <EditorTextField
          label="Manifesto Link Text"
          value={a.genesisLinkText}
          onChange={(v) => setA({ genesisLinkText: v })}
        />
        <AdminImageUploadField
          label="Genesis Photo"
          value={a.genesisImage}
          onChange={(v) => setA({ genesisImage: v })}
        />
      </PageSectionCard>

      <PageSectionCard
        title="3. Our Journey Timeline"
        description="Milestones showing how the NGO grew from 2016 to today"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <EditorTextField
            label="Journey Title"
            value={a.journeyTitle}
            onChange={(v) => setA({ journeyTitle: v })}
          />
          <EditorTextField
            label="Subtitle Above Title"
            value={a.journeyEyebrow}
            onChange={(v) => setA({ journeyEyebrow: v })}
          />
        </div>

        <RepeatableListEditor
          title="Timeline Milestones"
          items={a.milestones}
          onChange={(milestones) => setA({ milestones })}
          createEmpty={() => ({
            year: "2025",
            label: "New Milestone",
            title: "Milestone Title",
            description: "",
          })}
          addLabel="Add Milestone"
          renderItem={(item, update) => (
            <div className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <EditorTextField
                  label="Year / Period"
                  value={item.year}
                  onChange={(v) => update({ ...item, year: v })}
                />
                <EditorTextField
                  label="Small Label"
                  value={item.label}
                  onChange={(v) => update({ ...item, label: v })}
                />
                <EditorTextField
                  label="Headline"
                  value={item.title}
                  onChange={(v) => update({ ...item, title: v })}
                />
              </div>
              <EditorTextField
                label="Description"
                value={item.description}
                onChange={(v) => update({ ...item, description: v })}
                multiline
                rows={2}
              />
            </div>
          )}
        />
      </PageSectionCard>

      <PageSectionCard
        title="4. Team Section & Core Philosophy Card"
        description="Headings above the team grid, the philosophy quote card, and the mentor count tile"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <EditorTextField
            label="Team Small Label"
            value={a.teamEyebrow}
            onChange={(v) => setA({ teamEyebrow: v })}
          />
          <EditorTextField
            label="Team Section Title"
            value={a.teamTitle}
            onChange={(v) => setA({ teamTitle: v })}
          />
          <EditorTextField
            label="Philosophy Quote"
            value={a.philosophyQuote}
            onChange={(v) => setA({ philosophyQuote: v })}
          />
          <EditorTextField
            label="Philosophy Label"
            value={a.philosophyLabel}
            onChange={(v) => setA({ philosophyLabel: v })}
          />
          <EditorTextField
            label="Mentor Highlight Number"
            value={a.mentorCountValue}
            onChange={(v) => setA({ mentorCountValue: v })}
          />
          <EditorTextField
            label="Mentor Highlight Caption"
            value={a.mentorCountLabel}
            onChange={(v) => setA({ mentorCountLabel: v })}
          />
        </div>
      </PageSectionCard>

      <PageSectionCard
        title="5. Core Values"
        description="The three guiding value columns at the bottom of the About Us page"
      >
        <RepeatableListEditor
          title="Value Pillars"
          items={a.values}
          onChange={(values) => setA({ values })}
          createEmpty={() => ({ title: "New Value", description: "" })}
          addLabel="Add Value"
          renderItem={(item, update) => (
            <div className="space-y-3">
              <EditorTextField
                label="Value Title"
                value={item.title}
                onChange={(v) => update({ ...item, title: v })}
              />
              <EditorTextField
                label="Description"
                value={item.description}
                onChange={(v) => update({ ...item, description: v })}
                multiline
                rows={2}
              />
            </div>
          )}
        />
      </PageSectionCard>
    </div>
  );
};

export const ManifestoPagePanel: React.FC<PanelProps> = ({ content, onUpdate }) => {
  const m = content.manifesto;
  const setM = (patch: Partial<SiteContent["manifesto"]>) =>
    onUpdate("manifesto", { ...m, ...patch });

  return (
    <div className="space-y-4">
      <PageSectionCard
        title="1. Top Banner"
        description="Title, intro line, and cover photo on the Founding Manifesto page"
        defaultOpen
      >
        <BannerEditor value={m.hero} onChange={(hero) => setM({ hero })} />
      </PageSectionCard>

      <PageSectionCard
        title="2. Opening Quote & Heading"
        description="The origin heading and opening quote at the top of the manifesto"
      >
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
          <EditorTextField
            label="Small Label"
            value={m.originEyebrow}
            onChange={(v) => setM({ originEyebrow: v })}
          />
          <EditorTextField
            label="Heading Line 1"
            value={m.originHeadingTop}
            onChange={(v) => setM({ originHeadingTop: v })}
          />
          <EditorTextField
            label="Heading Line 2 (Green)"
            value={m.originHeadingHighlight}
            onChange={(v) => setM({ originHeadingHighlight: v })}
          />
        </div>
        <EditorTextField
          label="Opening Quote"
          value={m.openingQuote}
          onChange={(v) => setM({ openingQuote: v })}
          multiline
          rows={2}
        />
      </PageSectionCard>

      <PageSectionCard
        title="3. Manifesto Chapters & Pillars"
        description="Edit the sections, paragraphs, and bullet list items of the Founding Manifesto"
      >
        <RepeatableListEditor
          title="Chapters"
          items={m.chapters}
          onChange={(chapters) => setM({ chapters })}
          createEmpty={() => ({
            heading: "New Chapter",
            paragraphs: [""],
            bullets: [],
          })}
          addLabel="Add Chapter"
          renderItem={(ch, updateCh) => (
            <div className="space-y-4">
              <EditorTextField
                label="Chapter Heading"
                value={ch.heading}
                onChange={(v) => updateCh({ ...ch, heading: v })}
              />
              <StringListEditor
                label="Paragraphs"
                items={ch.paragraphs}
                onChange={(paragraphs) => updateCh({ ...ch, paragraphs })}
                addLabel="Add Paragraph"
                placeholder="Write a paragraph..."
              />
              <RepeatableListEditor
                title="Bullet Points (Optional)"
                items={ch.bullets}
                onChange={(bullets) => updateCh({ ...ch, bullets })}
                createEmpty={() => ({ label: "Pillar Name", text: "" })}
                addLabel="Add Bullet Point"
                renderItem={(b, updateB) => (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <EditorTextField
                      label="Bold Title"
                      value={b.label}
                      onChange={(v) => updateB({ ...b, label: v })}
                    />
                    <EditorTextField
                      label="Description"
                      value={b.text}
                      onChange={(v) => updateB({ ...b, text: v })}
                    />
                  </div>
                )}
              />
            </div>
          )}
        />
      </PageSectionCard>

      <PageSectionCard
        title="4. Bottom Call-to-Action"
        description="The closing box and action buttons at the end of the Manifesto page"
      >
        <EditorTextField
          label="Heading"
          value={m.ctaTitle}
          onChange={(v) => setM({ ctaTitle: v })}
        />
        <EditorTextField
          label="Short Description"
          value={m.ctaDescription}
          onChange={(v) => setM({ ctaDescription: v })}
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-3 p-4 rounded-xl bg-slate-50/70 border border-slate-200/80">
            <EditorTextField
              label="First Button Text"
              value={m.ctaPrimaryText}
              onChange={(v) => setM({ ctaPrimaryText: v })}
            />
            <AdminPageLinkSelect
              label="First Button Opens"
              value={m.ctaPrimaryHref}
              onChange={(v) => setM({ ctaPrimaryHref: v })}
            />
          </div>
          <div className="space-y-3 p-4 rounded-xl bg-slate-50/70 border border-slate-200/80">
            <EditorTextField
              label="Second Button Text"
              value={m.ctaSecondaryText}
              onChange={(v) => setM({ ctaSecondaryText: v })}
            />
            <AdminPageLinkSelect
              label="Second Button Opens"
              value={m.ctaSecondaryHref}
              onChange={(v) => setM({ ctaSecondaryHref: v })}
            />
          </div>
        </div>
      </PageSectionCard>
    </div>
  );
};

export const ProgramsPagePanel: React.FC<PanelProps> = ({ content, onUpdate }) => {
  const p = content.programsPage;
  const setP = (patch: Partial<SiteContent["programsPage"]>) =>
    onUpdate("programsPage", { ...p, ...patch });

  return (
    <div className="space-y-4">
      <PageSectionCard
        title="1. Top Heading"
        description="The main headline and paragraph at the top of the Programs page"
        defaultOpen
      >
        <SectionHeadingEditor
          eyebrow={p.heroEyebrow}
          title={p.heroTitle}
          highlightWord={p.heroHighlightWord}
          subtitle={p.heroDescription}
          onChange={(patch) =>
            setP({
              ...(patch.eyebrow !== undefined ? { heroEyebrow: patch.eyebrow } : {}),
              ...(patch.title !== undefined ? { heroTitle: patch.title } : {}),
              ...(patch.highlightWord !== undefined
                ? { heroHighlightWord: patch.highlightWord }
                : {}),
              ...(patch.subtitle !== undefined
                ? { heroDescription: patch.subtitle }
                : {}),
            })
          }
        />
      </PageSectionCard>

      <PageSectionCard
        title="2. Foundation Programs (3 Cards)"
        description="Youth, study circles, and cultural programs shown below the main showcase"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <EditorTextField
            label="Small Label"
            value={p.secondaryEyebrow}
            onChange={(v) => setP({ secondaryEyebrow: v })}
          />
          <EditorTextField
            label="Section Title"
            value={p.secondaryTitle}
            onChange={(v) => setP({ secondaryTitle: v })}
          />
        </div>
        <RepeatableListEditor
          title="Foundation Program Cards"
          items={p.secondaryPrograms}
          onChange={(secondaryPrograms) => setP({ secondaryPrograms })}
          createEmpty={() => ({ title: "New Program", tag: "Community", description: "" })}
          addLabel="Add Card"
          renderItem={(item, update) => (
            <div className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <EditorTextField
                  label="Program Name"
                  value={item.title}
                  onChange={(v) => update({ ...item, title: v })}
                />
                <EditorTextField
                  label="Tag"
                  value={item.tag}
                  onChange={(v) => update({ ...item, tag: v })}
                />
              </div>
              <EditorTextField
                label="Description"
                value={item.description}
                onChange={(v) => update({ ...item, description: v })}
                multiline
                rows={2}
              />
            </div>
          )}
        />
      </PageSectionCard>

      <PageSectionCard
        title="3. Events Heading & Impact Bubbles"
        description="Section heading for community camps and the 4 circular impact numbers"
      >
        <SectionHeadingEditor
          eyebrow={p.eventsEyebrow}
          title={p.eventsTitle}
          subtitle={p.eventsDescription}
          onChange={(patch) =>
            setP({
              ...(patch.eyebrow !== undefined ? { eventsEyebrow: patch.eyebrow } : {}),
              ...(patch.title !== undefined ? { eventsTitle: patch.title } : {}),
              ...(patch.subtitle !== undefined
                ? { eventsDescription: patch.subtitle }
                : {}),
            })
          }
        />
        <EditorTextField
          label="Scale Section Label"
          value={p.scaleEyebrow}
          onChange={(v) => setP({ scaleEyebrow: v })}
        />
        <RepeatableListEditor
          title="Scale Numbers (4 Bubbles)"
          items={p.scaleStats}
          onChange={(scaleStats) => setP({ scaleStats })}
          createEmpty={() => ({ value: "100+", label: "NEW STAT" })}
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
        title="4. Bottom Green Banner"
        description="The closing call-to-action card on the Programs page"
      >
        <EditorTextField
          label="Headline"
          value={p.ctaTitle}
          onChange={(v) => setP({ ctaTitle: v })}
        />
        <EditorTextField
          label="Description"
          value={p.ctaDescription}
          onChange={(v) => setP({ ctaDescription: v })}
          multiline
          rows={2}
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-3 p-4 rounded-xl bg-slate-50/70 border border-slate-200/80">
            <EditorTextField
              label="First Button Text"
              value={p.ctaPrimaryText}
              onChange={(v) => setP({ ctaPrimaryText: v })}
            />
            <AdminPageLinkSelect
              label="First Button Opens"
              value={p.ctaPrimaryHref}
              onChange={(v) => setP({ ctaPrimaryHref: v })}
            />
          </div>
          <div className="space-y-3 p-4 rounded-xl bg-slate-50/70 border border-slate-200/80">
            <EditorTextField
              label="Second Button Text"
              value={p.ctaSecondaryText}
              onChange={(v) => setP({ ctaSecondaryText: v })}
            />
            <AdminPageLinkSelect
              label="Second Button Opens"
              value={p.ctaSecondaryHref}
              onChange={(v) => setP({ ctaSecondaryHref: v })}
            />
          </div>
        </div>
      </PageSectionCard>
    </div>
  );
};

export const ImpactPagePanel: React.FC<PanelProps> = ({ content, onUpdate }) => {
  const imp = content.impactPage;
  const setImp = (patch: Partial<SiteContent["impactPage"]>) =>
    onUpdate("impactPage", { ...imp, ...patch });

  return (
    <div className="space-y-4">
      <PageSectionCard
        title="1. Top Banner"
        description="Main headline, subtitle, and cover photo on the Our Impact page"
        defaultOpen
      >
        <BannerEditor value={imp.hero} onChange={(hero) => setImp({ hero })} />
        <EditorTextField
          label="Top Numbers Heading"
          value={imp.metricsTitle}
          onChange={(v) => setImp({ metricsTitle: v })}
        />
      </PageSectionCard>

      <PageSectionCard
        title="2. Program Breakdown Cards"
        description="Detailed metrics cards for Education, Elderly Care, Youth, and Livelihoods"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <EditorTextField
            label="Small Label"
            value={imp.breakdownEyebrow}
            onChange={(v) => setImp({ breakdownEyebrow: v })}
          />
          <EditorTextField
            label="Section Title"
            value={imp.breakdownTitle}
            onChange={(v) => setImp({ breakdownTitle: v })}
          />
        </div>

        <RepeatableListEditor
          title="Impact Breakdown Cards"
          items={imp.programImpacts}
          onChange={(programImpacts) => setImp({ programImpacts })}
          createEmpty={() => ({
            title: "New Focus Area",
            program: "PROGRAM NAME",
            iconName: "Heart",
            image: imp.hero.image,
            stats: [{ label: "People Reached", value: "50+", description: "Direct support" }],
          })}
          addLabel="Add Breakdown Card"
          renderItem={(card, updateCard) => (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <EditorTextField
                  label="Card Title"
                  value={card.title}
                  onChange={(v) => updateCard({ ...card, title: v })}
                />
                <EditorTextField
                  label="Program Tag"
                  value={card.program}
                  onChange={(v) => updateCard({ ...card, program: v })}
                />
              </div>
              <AdminImageUploadField
                label="Card Photo"
                value={card.image}
                onChange={(v) => updateCard({ ...card, image: v })}
              />
              <RepeatableListEditor
                title="Metrics inside this card"
                items={card.stats}
                onChange={(stats) => updateCard({ ...card, stats })}
                createEmpty={() => ({ label: "Stat Label", value: "10+", description: "" })}
                addLabel="Add Stat Row"
                renderItem={(st, updateSt) => (
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    <EditorTextField
                      label="Label"
                      value={st.label}
                      onChange={(v) => updateSt({ ...st, label: v })}
                    />
                    <EditorTextField
                      label="Number / Value"
                      value={st.value}
                      onChange={(v) => updateSt({ ...st, value: v })}
                    />
                    <EditorTextField
                      label="Short Note"
                      value={st.description}
                      onChange={(v) => updateSt({ ...st, description: v })}
                    />
                  </div>
                )}
              />
            </div>
          )}
        />
      </PageSectionCard>

      <PageSectionCard
        title="3. Annual Reports & Transparency Section"
        description="Headings above the downloadable audit & annual reports box"
      >
        <EditorTextField
          label="Small Label"
          value={imp.transparencyEyebrow}
          onChange={(v) => setImp({ transparencyEyebrow: v })}
        />
        <EditorTextField
          label="Section Title"
          value={imp.transparencyTitle}
          onChange={(v) => setImp({ transparencyTitle: v })}
        />
        <EditorTextField
          label="Description"
          value={imp.transparencyDescription}
          onChange={(v) => setImp({ transparencyDescription: v })}
          multiline
          rows={2}
        />
      </PageSectionCard>
    </div>
  );
};
