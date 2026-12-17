import React, { useState } from "react";
import { useCMS } from "@/context/CMSContext";
import { Center } from "@/data/centers";
import {
  MapPin,
  Plus,
  Edit2,
  Trash2,
  Phone,
  Mail,
  Clock,
  Check,
  ExternalLink,
  Users,
  BookOpen,
  Target,
  Images,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { toast } from "sonner";
import { Link } from "react-router-dom";
import {
  ADMIN_BTN_PRIMARY,
  ADMIN_BTN_SECONDARY,
  ADMIN_CARD_CLS,
  ADMIN_INPUT_CLS,
  ADMIN_TEXTAREA_CLS,
} from "./adminStyles";
import {
  AdminConfirmDialog,
  AdminImageUploadField,
  AdminPageHeader,
} from "./AdminUI";
import {
  EditorTextField,
  RepeatableListEditor,
  StringListEditor,
} from "./PageEditorHelpers";

type CenterModalTab = "basic" | "story" | "activities" | "stats" | "gallery";

interface EditableProgramItem {
  title: string;
  description: string;
  timing: string;
  iconName: string;
}

interface EditableStatItem {
  label: string;
  value: string;
  iconName: string;
}

interface EditableGalleryItem {
  src: string;
  caption: string;
}

export const CentersTab: React.FC = () => {
  const { centers, addCenter, updateCenter, deleteCenter } = useCMS();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCenter, setEditingCenter] = useState<Center | null>(null);
  const [modalTab, setModalTab] = useState<CenterModalTab>("basic");
  const [deleteTarget, setDeleteTarget] = useState<{ id: string; name: string } | null>(null);

  const [name, setName] = useState("");
  const [location, setLocation] = useState("");
  const [beneficiaries, setBeneficiaries] = useState("");
  const [description, setDescription] = useState("");
  const [longDescription, setLongDescription] = useState<string[]>([]);
  const [image, setImage] = useState("");
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [hours, setHours] = useState<{ days: string; time: string }[]>([]);
  const [centerPrograms, setCenterPrograms] = useState<EditableProgramItem[]>([]);
  const [centerStats, setCenterStats] = useState<EditableStatItem[]>([]);
  const [centerGallery, setCenterGallery] = useState<EditableGalleryItem[]>([]);
  const [quoteText, setQuoteText] = useState("");
  const [quoteAuthor, setQuoteAuthor] = useState("");
  const [quoteRole, setQuoteRole] = useState("");

  const handleOpenAddModal = () => {
    setEditingCenter(null);
    setModalTab("basic");
    setName("");
    setLocation("");
    setBeneficiaries("300+");
    setDescription("");
    setLongDescription([""]);
    const defaultImg =
      "https://images.unsplash.com/photo-1577896851231-70ef18881754?q=80&w=2070&auto=format&fit=crop";
    setImage(defaultImg);
    setAddress("");
    setPhone("+91 97327 34055");
    setEmail("contact@suhrid.org");
    setHours([{ days: "Monday - Saturday", time: "9:00 AM - 6:00 PM" }]);
    setCenterPrograms([
      {
        title: "SUGYAN Coaching",
        description: "Free study coaching and academic mentorship.",
        timing: "Mon - Sat | 4 PM - 7 PM",
        iconName: "BookOpen",
      },
    ]);
    setCenterStats([
      { label: "Direct Beneficiaries", value: "300+", iconName: "Users" },
      { label: "Mentors Active", value: "8+", iconName: "Target" },
    ]);
    setCenterGallery([{ src: defaultImg, caption: "Center classroom activities" }]);
    setQuoteText("");
    setQuoteAuthor("");
    setQuoteRole("");
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (center: Center) => {
    setEditingCenter(center);
    setModalTab("basic");
    setName(center.name);
    setLocation(center.location);
    setBeneficiaries(center.beneficiaries || "300+");
    setDescription(center.description);
    setLongDescription(
      center.longDescription && center.longDescription.length > 0
        ? center.longDescription
        : [center.description]
    );
    setImage(center.image);
    setAddress(center.contact?.address || "");
    setPhone(center.contact?.phone || "");
    setEmail(center.contact?.email || "");
    setHours(
      center.contact?.hours && center.contact.hours.length > 0
        ? center.contact.hours
        : [{ days: "Monday - Saturday", time: "9:00 AM - 6:00 PM" }]
    );
    setCenterPrograms(
      (center.programs || []).map((p) => ({
        title: p.title,
        description: p.description,
        timing: p.timing,
        iconName: p.iconName || "BookOpen",
      }))
    );
    setCenterStats(
      (center.stats || []).map((s) => ({
        label: s.label,
        value: s.value,
        iconName: s.iconName || "Users",
      }))
    );
    setCenterGallery(
      (center.gallery || []).map((g) => ({
        src: g.src || "",
        caption: g.caption || "",
      }))
    );
    setQuoteText(center.successStory?.quote || "");
    setQuoteAuthor(center.successStory?.author || "");
    setQuoteRole(center.successStory?.role || "");
    setIsModalOpen(true);
  };

  const handleSaveCenter = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !location.trim() || !description.trim()) {
      toast.error("Please fill in Center Name, Town/District, and About This Center");
      setModalTab("basic");
      return;
    }

    const cleanedLong = longDescription.map((p) => p.trim()).filter(Boolean);
    const cleanedHours = hours
      .filter((h) => h.days.trim() || h.time.trim())
      .map((h) => ({ days: h.days.trim(), time: h.time.trim() }));

    const builtPrograms = centerPrograms
      .filter((p) => p.title.trim())
      .map((p) => ({
        title: p.title.trim(),
        description: p.description.trim(),
        timing: p.timing.trim(),
        icon: BookOpen,
        iconName: p.iconName || "BookOpen",
      }));

    const builtStats = centerStats
      .filter((s) => s.label.trim() || s.value.trim())
      .map((s) => ({
        label: s.label.trim(),
        value: s.value.trim(),
        icon: Users,
        iconName: s.iconName || "Users",
      }));

    const cleanedGallery = centerGallery
      .filter((g) => g.src.trim())
      .map((g) => ({
        src: g.src.trim(),
        caption: g.caption.trim() || `${name.trim()} moment`,
      }));

    const successStory = quoteText.trim()
      ? {
          quote: quoteText.trim(),
          author: quoteAuthor.trim() || "Community Member",
          role: quoteRole.trim(),
        }
      : undefined;

    if (editingCenter) {
      await updateCenter(editingCenter.id, {
        name: name.trim(),
        location: location.trim(),
        beneficiaries: beneficiaries.trim(),
        description: description.trim(),
        longDescription: cleanedLong.length > 0 ? cleanedLong : [description.trim()],
        image: image.trim(),
        programs: builtPrograms.length > 0 ? builtPrograms : editingCenter.programs,
        stats: builtStats.length > 0 ? builtStats : editingCenter.stats,
        gallery: cleanedGallery,
        contact: {
          ...editingCenter.contact,
          address: address.trim() || editingCenter.contact?.address || location,
          phone: phone.trim() || editingCenter.contact?.phone || "",
          email: email.trim() || editingCenter.contact?.email || "",
          hours: cleanedHours.length > 0 ? cleanedHours : editingCenter.contact?.hours || [],
        },
        ...(successStory ? { successStory } : { successStory: undefined }),
      });
    } else {
      const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
      const newCenter: Center = {
        id: slug || `center-${Date.now()}`,
        name: name.trim(),
        location: location.trim(),
        description: description.trim(),
        longDescription: cleanedLong.length > 0 ? cleanedLong : [description.trim()],
        beneficiaries: beneficiaries.trim() || "100+",
        programs:
          builtPrograms.length > 0
            ? builtPrograms
            : [
                {
                  title: "SUGYAN Coaching",
                  description: "Free study coaching and academic mentorship.",
                  icon: BookOpen,
                  iconName: "BookOpen",
                  timing: "Mon - Sat | 4 PM - 7 PM",
                },
              ],
        stats:
          builtStats.length > 0
            ? builtStats
            : [
                {
                  label: "Direct Beneficiaries",
                  value: beneficiaries.trim() || "100+",
                  icon: Users,
                  iconName: "Users",
                },
                { label: "Mentors Active", value: "8+", icon: Target, iconName: "Target" },
              ],
        gallery:
          cleanedGallery.length > 0
            ? cleanedGallery
            : [
                {
                  src: image.trim(),
                  caption: `${name.trim()} field activities`,
                },
              ],
        contact: {
          address: address.trim() || location.trim(),
          phone: phone.trim() || "+91 97327 34055",
          email: email.trim() || "contact@suhrid.org",
          hours:
            cleanedHours.length > 0
              ? cleanedHours
              : [{ days: "Monday - Saturday", time: "9:00 AM - 6:00 PM" }],
        },
        image: image.trim(),
        route: `/centers#${slug}`,
        ...(successStory ? { successStory } : {}),
      };
      await addCenter(newCenter);
    }
    setIsModalOpen(false);
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    await deleteCenter(deleteTarget.id);
    setDeleteTarget(null);
  };

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Learning Centers"
        countLabel={`${centers.length} centers`}
        description="Manage your community centers, stories, class timings, numbers, and phone contacts"
        actions={
          <Button onClick={handleOpenAddModal} className={ADMIN_BTN_PRIMARY}>
            <Plus className="w-4 h-4 stroke-[2]" />
            <span>Add Center</span>
          </Button>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {centers.map((center) => (
          <div
            key={center.id}
            className={`${ADMIN_CARD_CLS} hover:border-primary/40 transition-colors overflow-hidden flex flex-col justify-between`}
          >
            <div>
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
                <img
                  src={center.image}
                  alt={center.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3 left-3">
                  <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-white/95 text-secondary border border-slate-200/80 inline-flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-primary stroke-[1.7]" />
                    {center.location.split(",")[0]}
                  </span>
                </div>
                {center.beneficiaries && (
                  <div className="absolute bottom-3 right-3">
                    <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-primary text-white shadow-sm inline-flex items-center gap-1 tabular-nums">
                      <Users className="w-3.5 h-3.5 stroke-[1.7]" />
                      {center.beneficiaries} helped
                    </span>
                  </div>
                )}
              </div>

              <div className="p-5 space-y-3">
                <h3 className="text-base font-poppins font-semibold text-secondary leading-snug">
                  {center.name}
                </h3>
                <p className="text-xs sm:text-[13px] text-slate-600 line-clamp-3 leading-relaxed">
                  {center.description}
                </p>

                <div className="pt-3 border-t border-slate-100 space-y-1.5 text-xs text-slate-600">
                  {center.contact?.phone && (
                    <div className="flex items-center gap-2">
                      <Phone className="w-3.5 h-3.5 text-primary shrink-0 stroke-[1.7]" />
                      <span>{center.contact.phone}</span>
                    </div>
                  )}
                  {center.contact?.email && (
                    <div className="flex items-center gap-2">
                      <Mail className="w-3.5 h-3.5 text-primary shrink-0 stroke-[1.7]" />
                      <span className="truncate">{center.contact.email}</span>
                    </div>
                  )}
                  {center.contact?.hours?.[0] && (
                    <div className="flex items-center gap-2">
                      <Clock className="w-3.5 h-3.5 text-slate-400 shrink-0 stroke-[1.7]" />
                      <span>{center.contact.hours[0].days}</span>
                    </div>
                  )}
                  <div className="flex items-center gap-2">
                    <Images className="w-3.5 h-3.5 text-primary shrink-0 stroke-[1.7]" />
                    <span>{center.gallery?.length || 0} moments photos</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-3.5 px-5 bg-slate-50/70 border-t border-slate-100 flex items-center justify-between gap-2">
              <Link
                to={center.route || "/centers"}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-primary-dark hover:text-primary transition-colors"
              >
                <span>Open Page</span>
                <ExternalLink className="w-3.5 h-3.5 stroke-[1.7]" />
              </Link>

              <div className="flex items-center gap-1.5">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => handleOpenEditModal(center)}
                  className="h-8 px-3 rounded-lg border border-slate-200 bg-white hover:border-primary/40 hover:bg-emerald-50/40 text-xs font-medium text-secondary normal-case tracking-normal shadow-none gap-1.5"
                >
                  <Edit2 className="w-3.5 h-3.5 text-primary stroke-[1.7]" />
                  <span>Edit</span>
                </Button>
                <button
                  type="button"
                  onClick={() => setDeleteTarget({ id: center.id, name: center.name })}
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-rose-700 hover:bg-rose-50 transition-colors"
                  title="Remove Center"
                  aria-label={`Remove ${center.name}`}
                >
                  <Trash2 className="w-4 h-4 stroke-[1.7]" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Add / Edit Center Modal */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="max-w-2xl bg-white border border-slate-200 text-secondary rounded-2xl shadow-xl p-6 max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-lg font-poppins font-semibold text-secondary">
              {editingCenter ? `Edit ${editingCenter.name}` : "Add Learning Center"}
            </DialogTitle>
          </DialogHeader>

          {/* Modal Section Switcher */}
          <div className="flex flex-wrap gap-1.5 pt-1 pb-2 border-b border-slate-100">
            {[
              { id: "basic" as const, label: "Basic Info" },
              { id: "story" as const, label: "Full Story & Quote" },
              { id: "activities" as const, label: "Activities & Hours" },
              { id: "stats" as const, label: "Center Numbers" },
              { id: "gallery" as const, label: `Moments Gallery (${centerGallery.length})` },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setModalTab(tab.id)}
                className={`h-8 px-3 rounded-xl text-xs font-medium transition-colors ${
                  modalTab === tab.id
                    ? "bg-primary text-white"
                    : "bg-slate-100 text-slate-600 hover:text-secondary"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <form onSubmit={handleSaveCenter} className="space-y-4 pt-2">
            {modalTab === "basic" && (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <Label className="text-sm font-medium text-secondary block mb-1.5">
                      Center Name <span className="text-rose-600">*</span>
                    </Label>
                    <Input
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Midnapore Center"
                      className={ADMIN_INPUT_CLS}
                    />
                  </div>

                  <div>
                    <Label className="text-sm font-medium text-secondary block mb-1.5">
                      Town / District <span className="text-rose-600">*</span>
                    </Label>
                    <Input
                      required
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder="Midnapore, Paschim Medinipur"
                      className={ADMIN_INPUT_CLS}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <Label className="text-sm font-medium text-secondary block mb-1.5">
                      People Helped
                    </Label>
                    <Input
                      value={beneficiaries}
                      onChange={(e) => setBeneficiaries(e.target.value)}
                      placeholder="e.g. 400+"
                      className={ADMIN_INPUT_CLS}
                    />
                  </div>

                  <div>
                    <Label className="text-sm font-medium text-secondary block mb-1.5">
                      Center Phone Number
                    </Label>
                    <Input
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 97327 34055"
                      className={ADMIN_INPUT_CLS}
                    />
                  </div>
                </div>

                <AdminImageUploadField label="Center Photo" value={image} onChange={setImage} />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <Label className="text-sm font-medium text-secondary block mb-1.5">
                      Contact Email
                    </Label>
                    <Input
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="contact@suhrid.org"
                      className={ADMIN_INPUT_CLS}
                    />
                  </div>

                  <div>
                    <Label className="text-sm font-medium text-secondary block mb-1.5">
                      Full Address
                    </Label>
                    <Input
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="Village / Block address"
                      className={ADMIN_INPUT_CLS}
                    />
                  </div>
                </div>

                <div>
                  <Label className="text-sm font-medium text-secondary block mb-1.5">
                    Short Summary <span className="text-rose-600">*</span>
                  </Label>
                  <Textarea
                    required
                    rows={3}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Write a short overview shown on the Centers list..."
                    className={ADMIN_TEXTAREA_CLS}
                  />
                </div>
              </>
            )}

            {modalTab === "story" && (
              <div className="space-y-5">
                <StringListEditor
                  label="About This Center (Paragraphs shown on the Center Page)"
                  items={longDescription}
                  onChange={setLongDescription}
                  addLabel="Add Paragraph"
                  placeholder="Write a paragraph about this center..."
                />

                <div className="p-4 rounded-xl bg-slate-50/80 border border-slate-200/80 space-y-3">
                  <span className="text-sm font-semibold text-secondary block">
                    Featured Quote (Optional)
                  </span>
                  <EditorTextField
                    label="Quote"
                    value={quoteText}
                    onChange={setQuoteText}
                    multiline
                    rows={2}
                    placeholder="A story or quote from someone helped at this center..."
                  />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <EditorTextField
                      label="Person's Name"
                      value={quoteAuthor}
                      onChange={setQuoteAuthor}
                    />
                    <EditorTextField
                      label="Role / Program"
                      value={quoteRole}
                      onChange={setQuoteRole}
                    />
                  </div>
                </div>
              </div>
            )}

            {modalTab === "activities" && (
              <div className="space-y-5">
                <RepeatableListEditor
                  title="Programs & Classes at This Center"
                  items={centerPrograms}
                  onChange={setCenterPrograms}
                  createEmpty={() => ({
                    title: "New Activity",
                    description: "",
                    timing: "Mon - Sat, 4:00 PM - 6:00 PM",
                    iconName: "BookOpen",
                  })}
                  addLabel="Add Activity"
                  renderItem={(prog, updateProg) => (
                    <div className="space-y-3">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <EditorTextField
                          label="Activity Name"
                          value={prog.title}
                          onChange={(v) => updateProg({ ...prog, title: v })}
                        />
                        <EditorTextField
                          label="Days & Timings"
                          value={prog.timing}
                          onChange={(v) => updateProg({ ...prog, timing: v })}
                        />
                      </div>
                      <EditorTextField
                        label="Description"
                        value={prog.description}
                        onChange={(v) => updateProg({ ...prog, description: v })}
                        multiline
                        rows={2}
                      />
                    </div>
                  )}
                />

                <RepeatableListEditor
                  title="Center Opening Hours"
                  items={hours}
                  onChange={setHours}
                  createEmpty={() => ({ days: "Monday - Saturday", time: "10:00 AM - 6:00 PM" })}
                  addLabel="Add Schedule"
                  renderItem={(h, updateH) => (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <EditorTextField
                        label="Days"
                        value={h.days}
                        onChange={(v) => updateH({ ...h, days: v })}
                      />
                      <EditorTextField
                        label="Hours"
                        value={h.time}
                        onChange={(v) => updateH({ ...h, time: v })}
                      />
                    </div>
                  )}
                />
              </div>
            )}

            {modalTab === "stats" && (
              <RepeatableListEditor
                title="Numbers Shown on This Center's Page"
                items={centerStats}
                onChange={setCenterStats}
                createEmpty={() => ({ label: "Students", value: "100+", iconName: "Users" })}
                addLabel="Add Number"
                renderItem={(st, updateSt) => (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <EditorTextField
                      label="Number / Value"
                      value={st.value}
                      onChange={(v) => updateSt({ ...st, value: v })}
                    />
                    <EditorTextField
                      label="Label"
                      value={st.label}
                      onChange={(v) => updateSt({ ...st, label: v })}
                    />
                  </div>
                )}
              />
            )}

            {modalTab === "gallery" && (
              <div className="space-y-4">
                <p className="text-xs text-slate-600 bg-slate-50 border border-slate-200/80 rounded-xl px-3.5 py-2.5 leading-relaxed">
                  These photos appear in the{" "}
                  <strong>Center Moments / Regional Impacts / Center Gallery</strong>{" "}
                  section on this center&apos;s page. Upload a new photo or replace any caption below.
                </p>
                <RepeatableListEditor
                  title="Center Moments Photos"
                  items={centerGallery}
                  onChange={setCenterGallery}
                  createEmpty={() => ({ src: "", caption: "" })}
                  addLabel="Add Moment Photo"
                  renderItem={(item, updateItem) => (
                    <div className="space-y-3">
                      <AdminImageUploadField
                        label="Photo"
                        value={item.src}
                        onChange={(v) => updateItem({ ...item, src: v })}
                      />
                      <EditorTextField
                        label="Photo Caption"
                        value={item.caption}
                        onChange={(v) => updateItem({ ...item, caption: v })}
                        placeholder="e.g. Health checkup camp or Students learning together"
                      />
                    </div>
                  )}
                />
              </div>
            )}

            <DialogFooter className="pt-4 border-t border-slate-100 flex items-center justify-end gap-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => setIsModalOpen(false)}
                className={ADMIN_BTN_SECONDARY}
              >
                Cancel
              </Button>
              <Button type="submit" className={ADMIN_BTN_PRIMARY}>
                <Check className="w-4 h-4 stroke-[2]" />
                <span>{editingCenter ? "Save Changes" : "Add Center"}</span>
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <AdminConfirmDialog
        open={!!deleteTarget}
        onOpenChange={(open) => !open && setDeleteTarget(null)}
        title="Remove This Learning Center?"
        description={
          <p>
            Are you sure you want to remove <strong>"{deleteTarget?.name}"</strong> from the website?
          </p>
        }
        confirmLabel="Remove Center"
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
};
