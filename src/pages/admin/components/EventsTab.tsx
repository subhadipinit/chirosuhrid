import React, { useState } from "react";
import { useCMS, CommunityEvent } from "@/context/CMSContext";
import { uploadMediaToSupabase } from "@/lib/supabase";
import {
  Calendar,
  Plus,
  Edit2,
  Trash2,
  MapPin,
  Clock,
  User,
  Phone,
  Check,
  UploadCloud,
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

export const EventsTab: React.FC = () => {
  const { events, addEvent, updateEvent, deleteEvent } = useCMS();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState<CommunityEvent | null>(null);

  // Form State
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
  const [isUploading, setIsUploading] = useState(false);

  const handleOpenAddModal = () => {
    setEditingEvent(null);
    setTitle("");
    setCategory("Health Camp");
    setDate("Upcoming Sunday, 9:00 AM");
    setTime("09:00 AM - 04:00 PM");
    setLocation("Midnapore Center, Paschim Medinipur");
    setCenterName("Midnapore Center");
    setDescription("");
    setImage("https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?q=80&w=2070&auto=format&fit=crop");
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

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    const uploadedUrl = await uploadMediaToSupabase(file);
    setIsUploading(false);

    if (uploadedUrl) {
      setImage(uploadedUrl);
      toast.success("Event banner uploaded successfully");
    } else {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === "string") {
          setImage(reader.result);
          toast.info("Image loaded locally");
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !date.trim() || !location.trim()) {
      toast.error("Please provide Event Title, Date, and Location");
      return;
    }

    if (editingEvent) {
      await updateEvent(editingEvent.id, {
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
    } else {
      await addEvent({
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
    }
    setIsModalOpen(false);
  };

  const handleDelete = async (id: string, eventTitle: string) => {
    if (window.confirm(`Are you sure you want to delete "${eventTitle}"?`)) {
      await deleteEvent(id);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-stone-200/80">
        <div>
          <h1 className="text-xl font-semibold tracking-tight text-stone-900">Camps & Outreach Events</h1>
          <p className="text-xs text-stone-500 mt-0.5">
            Free health clinics, eye camps, distribution drives, and youth seminars
          </p>
        </div>

        <Button
          onClick={handleOpenAddModal}
          className="h-8 px-3 rounded-md bg-stone-900 hover:bg-stone-800 text-white font-medium text-xs shadow-2xs gap-1.5 shrink-0"
        >
          <Plus className="w-3.5 h-3.5 stroke-[1.8]" />
          <span>Add Event</span>
        </Button>
      </div>

      {/* Events Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {events.map((evt) => (
          <div
            key={evt.id}
            className="rounded-lg border border-stone-200/80 bg-white shadow-2xs hover:border-stone-300 transition-colors overflow-hidden flex flex-col justify-between"
          >
            <div>
              {/* Image banner with status tag */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-stone-100">
                {evt.image ? (
                  <img
                    src={evt.image}
                    alt={evt.title}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-stone-100 text-stone-400">
                    <Activity className="w-8 h-8 stroke-[1.6]" />
                  </div>
                )}

                <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5">
                  <span className="px-2 py-0.5 rounded text-[11px] font-mono bg-white text-stone-800 border border-stone-200/80">
                    {evt.category}
                  </span>
                  <span
                    className={`px-2 py-0.5 rounded text-[11px] font-mono border ${
                      evt.status === "upcoming"
                        ? "bg-emerald-50 text-emerald-900 border-emerald-200"
                        : "bg-stone-100 text-stone-700 border-stone-200"
                    }`}
                  >
                    {evt.status === "upcoming" ? "Upcoming" : "Completed"}
                  </span>
                </div>
              </div>

              {/* Event Content */}
              <div className="p-4 space-y-2.5">
                <div className="text-xs font-medium text-stone-700 font-mono flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-stone-400 stroke-[1.6]" />
                  <span>{evt.date}</span>
                </div>

                <h3 className="text-sm font-semibold text-stone-900 leading-snug">
                  {evt.title}
                </h3>
                <p className="text-xs text-stone-600 line-clamp-3 leading-relaxed">
                  {evt.description}
                </p>

                <div className="pt-2.5 border-t border-stone-100 space-y-1 text-xs text-stone-600">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-3.5 h-3.5 text-stone-400 shrink-0 stroke-[1.6]" />
                    <span className="truncate">{evt.location}</span>
                  </div>
                  {evt.time && (
                    <div className="flex items-center gap-2 font-mono text-[11px]">
                      <Clock className="w-3.5 h-3.5 text-stone-400 shrink-0 stroke-[1.6]" />
                      <span>{evt.time}</span>
                    </div>
                  )}
                  {evt.coordinatorName && (
                    <div className="flex items-center gap-2">
                      <User className="w-3.5 h-3.5 text-stone-400 shrink-0 stroke-[1.6]" />
                      <span>Coordinator: {evt.coordinatorName}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="p-2.5 px-4 bg-stone-50/60 border-t border-stone-100 flex items-center justify-end gap-1.5">
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleOpenEditModal(evt)}
                className="h-7.5 px-2.5 rounded-md border-stone-200 bg-white hover:bg-stone-50 text-xs font-medium text-stone-700 shadow-none gap-1.5"
              >
                <Edit2 className="w-3 h-3 stroke-[1.6]" />
                Edit
              </Button>
              <button
                type="button"
                onClick={() => handleDelete(evt.id, evt.title)}
                className="w-7.5 h-7.5 rounded-md flex items-center justify-center text-stone-400 hover:text-rose-700 hover:bg-rose-50 transition-colors"
                title="Delete Event"
              >
                <Trash2 className="w-3.5 h-3.5 stroke-[1.6]" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Add / Edit Event Modal */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="max-w-lg bg-white border border-stone-200/80 text-stone-900 rounded-lg shadow-lg p-5 max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-base font-semibold text-stone-900">
              {editingEvent ? "Edit Event" : "Add Event / Camp"}
            </DialogTitle>
          </DialogHeader>

          <form onSubmit={handleSave} className="space-y-4 pt-2">
            <div>
              <Label className="text-xs font-medium text-stone-700 block mb-1.5">
                Event Title <span className="text-rose-600">*</span>
              </Label>
              <Input
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Free Eye Screening & General Health Camp"
                className="h-8.5 px-3 rounded-md border-stone-200 text-xs focus:border-stone-400 focus:ring-0 text-stone-900 bg-white placeholder:text-stone-400"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <Label className="text-xs font-medium text-stone-700 block mb-1.5">Category</Label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as CommunityEvent["category"])}
                  className="w-full h-8.5 px-2.5 rounded-md border border-stone-200 bg-white text-xs text-stone-900 focus:outline-none focus:border-stone-400"
                >
                  <option value="Health Camp">Health Camp</option>
                  <option value="Education Drive">Education Drive</option>
                  <option value="Relief & Food">Relief & Food</option>
                  <option value="Artisan Fair">Artisan Fair</option>
                  <option value="Community Meet">Community Meet</option>
                </select>
              </div>

              <div>
                <Label className="text-xs font-medium text-stone-700 block mb-1.5">Status</Label>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value as CommunityEvent["status"])}
                  className="w-full h-8.5 px-2.5 rounded-md border border-stone-200 bg-white text-xs text-stone-900 focus:outline-none focus:border-stone-400"
                >
                  <option value="upcoming">Upcoming</option>
                  <option value="completed">Completed</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <Label className="text-xs font-medium text-stone-700 block mb-1.5">
                  Date / Schedule <span className="text-rose-600">*</span>
                </Label>
                <Input
                  required
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  placeholder="e.g. Sunday, Oct 26, 2024"
                  className="h-8.5 px-3 rounded-md border-stone-200 text-xs focus:border-stone-400 focus:ring-0 text-stone-900 bg-white placeholder:text-stone-400"
                />
              </div>

              <div>
                <Label className="text-xs font-medium text-stone-700 block mb-1.5">Timings</Label>
                <Input
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  placeholder="e.g. 09:00 AM - 04:00 PM"
                  className="h-8.5 px-3 rounded-md border-stone-200 text-xs focus:border-stone-400 focus:ring-0 text-stone-900 bg-white placeholder:text-stone-400"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <Label className="text-xs font-medium text-stone-700 block mb-1.5">
                  Location / Venue <span className="text-rose-600">*</span>
                </Label>
                <Input
                  required
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="e.g. Midnapore Rural Center"
                  className="h-8.5 px-3 rounded-md border-stone-200 text-xs focus:border-stone-400 focus:ring-0 text-stone-900 bg-white placeholder:text-stone-400"
                />
              </div>

              <div>
                <Label className="text-xs font-medium text-stone-700 block mb-1.5">Associated Center</Label>
                <Input
                  value={centerName}
                  onChange={(e) => setCenterName(e.target.value)}
                  placeholder="Midnapore Center"
                  className="h-8.5 px-3 rounded-md border-stone-200 text-xs focus:border-stone-400 focus:ring-0 text-stone-900 bg-white placeholder:text-stone-400"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <Label className="text-xs font-medium text-stone-700">Banner Photo</Label>
                <label className="text-xs font-medium text-stone-600 hover:text-stone-900 cursor-pointer flex items-center gap-1">
                  <UploadCloud className="w-3.5 h-3.5 stroke-[1.6]" />
                  {isUploading ? "Uploading..." : "Upload photo"}
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileUpload}
                    className="hidden"
                    disabled={isUploading}
                  />
                </label>
              </div>
              <Input
                value={image}
                onChange={(e) => setImage(e.target.value)}
                placeholder="https://..."
                className="h-8.5 px-3 rounded-md border-stone-200 text-xs font-mono focus:border-stone-400 focus:ring-0 text-stone-900 bg-white placeholder:text-stone-400"
              />
              {image && (
                <div className="mt-2 h-24 rounded-md overflow-hidden bg-stone-100 border border-stone-200/80">
                  <img src={image} alt="Preview" className="w-full h-full object-cover" />
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <Label className="text-xs font-medium text-stone-700 block mb-1.5">Coordinator Name</Label>
                <Input
                  value={coordinatorName}
                  onChange={(e) => setCoordinatorName(e.target.value)}
                  placeholder="e.g. Arun Tarai"
                  className="h-8.5 px-3 rounded-md border-stone-200 text-xs focus:border-stone-400 focus:ring-0 text-stone-900 bg-white placeholder:text-stone-400"
                />
              </div>

              <div>
                <Label className="text-xs font-medium text-stone-700 block mb-1.5">Coordinator Phone</Label>
                <Input
                  value={coordinatorContact}
                  onChange={(e) => setCoordinatorContact(e.target.value)}
                  placeholder="+91 97327 34055"
                  className="h-8.5 px-3 rounded-md border-stone-200 text-xs focus:border-stone-400 focus:ring-0 text-stone-900 bg-white placeholder:text-stone-400"
                />
              </div>
            </div>

            <div>
              <Label className="text-xs font-medium text-stone-700 block mb-1.5">Description</Label>
              <Textarea
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Event agenda, requirements, and target audience..."
                className="rounded-md border-stone-200 text-xs p-2.5 focus:border-stone-400 focus:ring-0 text-stone-900 bg-white placeholder:text-stone-400"
              />
            </div>

            <DialogFooter className="pt-3 border-t border-stone-100 gap-2 sm:gap-0">
              <Button
                type="button"
                variant="outline"
                onClick={() => setIsModalOpen(false)}
                className="h-8 px-3 rounded-md border border-stone-200 text-xs font-medium text-stone-700 hover:bg-stone-50 shadow-none"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                className="h-8 px-3.5 rounded-md bg-stone-900 hover:bg-stone-800 text-white text-xs font-medium gap-1.5 shadow-2xs"
              >
                <Check className="w-3.5 h-3.5 stroke-[1.8]" />
                {editingEvent ? "Save Changes" : "Create Event"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
};
