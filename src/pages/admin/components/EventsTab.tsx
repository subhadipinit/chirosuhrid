import React, { useState } from "react";
import { useCMS, CommunityEvent } from "@/context/CMSContext";
import {
  Calendar,
  Plus,
  Edit2,
  Trash2,
  MapPin,
  Clock,
  User,
  Check,
  Activity,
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
import {
  ADMIN_BTN_PRIMARY,
  ADMIN_BTN_SECONDARY,
  ADMIN_CARD_CLS,
  ADMIN_INPUT_CLS,
  ADMIN_SELECT_CLS,
  ADMIN_TEXTAREA_CLS,
} from "./adminStyles";
import {
  AdminConfirmDialog,
  AdminImageUploadField,
  AdminPageHeader,
} from "./AdminUI";

export const EventsTab: React.FC = () => {
  const { events, addEvent, updateEvent, deleteEvent } = useCMS();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState<CommunityEvent | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<{ id: string; title: string } | null>(null);

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState<CommunityEvent["category"]>("Health Camp");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [location, setLocation] = useState("");
  const [centerName, setCenterName] = useState("Midnapore Center");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState("");
  const [status, setStatus] = useState<CommunityEvent["status"]>("upcoming");
  const [coordinatorName, setCoordinatorName] = useState("");
  const [coordinatorContact, setCoordinatorContact] = useState("+91 97327 34055");

  const handleOpenAddModal = () => {
    setEditingEvent(null);
    setTitle("");
    setCategory("Health Camp");
    setDate("Upcoming Sunday, 9:00 AM");
    setTime("09:00 AM - 04:00 PM");
    setLocation("Midnapore Center, Paschim Medinipur");
    setCenterName("Midnapore Center");
    setDescription("");
    setImage(
      "https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?q=80&w=2070&auto=format&fit=crop"
    );
    setStatus("upcoming");
    setCoordinatorName("Arun Tarai");
    setCoordinatorContact("+91 97327 34055");
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (event: CommunityEvent) => {
    setEditingEvent(event);
    setTitle(event.title);
    setCategory(event.category);
    setDate(event.date);
    setTime(event.time || "");
    setLocation(event.location);
    setCenterName(event.centerName || "Midnapore Center");
    setDescription(event.description);
    setImage(event.image || "");
    setStatus(event.status);
    setCoordinatorName(event.coordinatorName || "");
    setCoordinatorContact(event.coordinatorContact || "");
    setIsModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !date.trim() || !location.trim()) {
      toast.error("Please fill in Event Name, Date, and Place");
      return;
    }

    const ok = editingEvent
      ? await updateEvent(editingEvent.id, {
          title: title.trim(),
          category,
          date: date.trim(),
          time: time.trim(),
          location: location.trim(),
          centerName: centerName.trim(),
          description: description.trim(),
          image: image.trim(),
          status,
          coordinatorName: coordinatorName.trim(),
          coordinatorContact: coordinatorContact.trim(),
        })
      : await addEvent({
          title: title.trim(),
          category,
          date: date.trim(),
          time: time.trim(),
          location: location.trim(),
          centerName: centerName.trim(),
          description: description.trim(),
          image: image.trim(),
          status,
          coordinatorName: coordinatorName.trim(),
          coordinatorContact: coordinatorContact.trim(),
        });
    if (ok) {
      setIsModalOpen(false);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    await deleteEvent(deleteTarget.id);
    setDeleteTarget(null);
  };

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Events & Camps"
        countLabel={`${events.length} events`}
        description="Post upcoming health camps, eye clinics, winter drives, and youth events"
        actions={
          <Button onClick={handleOpenAddModal} className={ADMIN_BTN_PRIMARY}>
            <Plus className="w-4 h-4 stroke-[2]" />
            <span>Add Event or Camp</span>
          </Button>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {events.map((evt) => (
          <div
            key={evt.id}
            className={`${ADMIN_CARD_CLS} hover:border-primary/40 transition-colors overflow-hidden flex flex-col justify-between`}
          >
            <div>
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
                {evt.image ? (
                  <img src={evt.image} alt={evt.title} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-emerald-50/40 text-primary">
                    <Activity className="w-9 h-9 stroke-[1.6]" />
                  </div>
                )}

                <div className="absolute top-3 left-3 flex items-center gap-1.5 flex-wrap">
                  <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-white/95 text-secondary border border-slate-200/80">
                    {evt.category}
                  </span>
                  <span
                    className={`px-2.5 py-1 rounded-full text-xs font-medium border ${
                      evt.status === "upcoming" || evt.status === "active"
                        ? "bg-primary text-white border-primary"
                        : "bg-slate-100 text-slate-700 border-slate-200"
                    }`}
                  >
                    {evt.status === "completed" ? "Completed" : "Upcoming"}
                  </span>
                </div>
              </div>

              <div className="p-5 space-y-3">
                <div className="text-xs font-medium text-primary-dark flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 stroke-[1.8]" />
                  <span>{evt.date}</span>
                </div>

                <h3 className="text-base font-poppins font-semibold text-secondary leading-snug">
                  {evt.title}
                </h3>
                <p className="text-xs sm:text-[13px] text-slate-600 line-clamp-3 leading-relaxed">
                  {evt.description}
                </p>

                <div className="pt-3 border-t border-slate-100 space-y-1.5 text-xs text-slate-600">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-3.5 h-3.5 text-primary shrink-0 stroke-[1.7]" />
                    <span className="truncate">{evt.location}</span>
                  </div>
                  {evt.time && (
                    <div className="flex items-center gap-2">
                      <Clock className="w-3.5 h-3.5 text-slate-400 shrink-0 stroke-[1.7]" />
                      <span>{evt.time}</span>
                    </div>
                  )}
                  {evt.coordinatorName && (
                    <div className="flex items-center gap-2">
                      <User className="w-3.5 h-3.5 text-slate-400 shrink-0 stroke-[1.7]" />
                      <span>In charge: {evt.coordinatorName}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="p-3.5 px-5 bg-slate-50/70 border-t border-slate-100 flex items-center justify-end gap-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => handleOpenEditModal(evt)}
                className="h-8 px-3 rounded-lg border border-slate-200 bg-white hover:border-primary/40 hover:bg-emerald-50/40 text-xs font-medium text-secondary normal-case tracking-normal shadow-none gap-1.5"
              >
                <Edit2 className="w-3.5 h-3.5 text-primary stroke-[1.7]" />
                <span>Edit</span>
              </Button>
              <button
                type="button"
                onClick={() => setDeleteTarget({ id: evt.id, title: evt.title })}
                className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-rose-700 hover:bg-rose-50 transition-colors"
                title="Delete Event"
                aria-label={`Delete ${evt.title}`}
              >
                <Trash2 className="w-4 h-4 stroke-[1.7]" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Add / Edit Event Modal */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="max-w-lg bg-white border border-slate-200 text-secondary rounded-2xl shadow-xl p-6 max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-lg font-poppins font-semibold text-secondary">
              {editingEvent ? "Edit Event or Camp" : "Add Event or Camp"}
            </DialogTitle>
          </DialogHeader>

          <form onSubmit={handleSave} className="space-y-4 pt-2">
            <div>
              <Label className="text-sm font-medium text-secondary block mb-1.5">
                Event / Camp Title <span className="text-rose-600">*</span>
              </Label>
              <Input
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Free Eye Screening & Health Camp"
                className={ADMIN_INPUT_CLS}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <Label className="text-sm font-medium text-secondary block mb-1.5">
                  Event Type
                </Label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as CommunityEvent["category"])}
                  className={ADMIN_SELECT_CLS}
                >
                  <option value="Health Camp">Health Camp</option>
                  <option value="Education Drive">Education Drive</option>
                  <option value="Youth Summit">Youth Summit</option>
                  <option value="Elderly Care">Elderly Care</option>
                  <option value="Community Welfare">Community Welfare</option>
                </select>
              </div>

              <div>
                <Label className="text-sm font-medium text-secondary block mb-1.5">
                  Status
                </Label>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value as CommunityEvent["status"])}
                  className={ADMIN_SELECT_CLS}
                >
                  <option value="upcoming">Upcoming</option>
                  <option value="active">Happening Now</option>
                  <option value="completed">Completed</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <Label className="text-sm font-medium text-secondary block mb-1.5">
                  Date <span className="text-rose-600">*</span>
                </Label>
                <Input
                  required
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  placeholder="e.g. Sunday, Dec 20, 2026"
                  className={ADMIN_INPUT_CLS}
                />
              </div>

              <div>
                <Label className="text-sm font-medium text-secondary block mb-1.5">
                  Time
                </Label>
                <Input
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  placeholder="e.g. 09:00 AM - 04:00 PM"
                  className={ADMIN_INPUT_CLS}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <Label className="text-sm font-medium text-secondary block mb-1.5">
                  Place / Venue <span className="text-rose-600">*</span>
                </Label>
                <Input
                  required
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="e.g. Midnapore Rural Center"
                  className={ADMIN_INPUT_CLS}
                />
              </div>

              <div>
                <Label className="text-sm font-medium text-secondary block mb-1.5">
                  Learning Center
                </Label>
                <Input
                  value={centerName}
                  onChange={(e) => setCenterName(e.target.value)}
                  placeholder="Midnapore Center"
                  className={ADMIN_INPUT_CLS}
                />
              </div>
            </div>

            <AdminImageUploadField label="Event Photo" value={image} onChange={setImage} />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <Label className="text-sm font-medium text-secondary block mb-1.5">
                  Person in Charge
                </Label>
                <Input
                  value={coordinatorName}
                  onChange={(e) => setCoordinatorName(e.target.value)}
                  placeholder="e.g. Arun Tarai"
                  className={ADMIN_INPUT_CLS}
                />
              </div>

              <div>
                <Label className="text-sm font-medium text-secondary block mb-1.5">
                  Contact Phone
                </Label>
                <Input
                  value={coordinatorContact}
                  onChange={(e) => setCoordinatorContact(e.target.value)}
                  placeholder="+91 97327 34055"
                  className={ADMIN_INPUT_CLS}
                />
              </div>
            </div>

            <div>
              <Label className="text-sm font-medium text-secondary block mb-1.5">
                Details
              </Label>
              <Textarea
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Write what happens at this event and who can attend..."
                className={ADMIN_TEXTAREA_CLS}
              />
            </div>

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
                <span>{editingEvent ? "Save Changes" : "Publish Event"}</span>
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <AdminConfirmDialog
        open={!!deleteTarget}
        onOpenChange={(open) => !open && setDeleteTarget(null)}
        title="Delete This Event?"
        description={
          <p>
            Are you sure you want to remove <strong>"{deleteTarget?.title}"</strong>?
          </p>
        }
        confirmLabel="Delete Event"
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
};
