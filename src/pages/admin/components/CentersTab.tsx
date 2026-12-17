import React, { useState } from "react";
import { useCMS } from "@/context/CMSContext";
import { Center } from "@/data/centers";
import { uploadMediaToSupabase } from "@/lib/supabase";
import {
  MapPin,
  Plus,
  Edit2,
  Trash2,
  Phone,
  Mail,
  Clock,
  Check,
  UploadCloud,
  ExternalLink,
  Users,
  BookOpen,
  Target,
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

export const CentersTab: React.FC = () => {
  const { centers, addCenter, updateCenter, deleteCenter } = useCMS();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCenter, setEditingCenter] = useState<Center | null>(null);

  // Form State
  const [name, setName] = useState("");
  const [location, setLocation] = useState("");
  const [beneficiaries, setBeneficiaries] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState("");
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [isUploading, setIsUploading] = useState(false);

  const handleOpenAddModal = () => {
    setEditingCenter(null);
    setName("");
    setLocation("");
    setBeneficiaries("300+");
    setDescription("");
    setImage("https://images.unsplash.com/photo-1577896851231-70ef18881754?q=80&w=2070&auto=format&fit=crop");
    setAddress("");
    setPhone("+91 97327 34055");
    setEmail("contact@suhrid.org");
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (center: Center) => {
    setEditingCenter(center);
    setName(center.name);
    setLocation(center.location);
    setBeneficiaries(center.beneficiaries || "300+");
    setDescription(center.description);
    setImage(center.image);
    setAddress(center.contact?.address || "");
    setPhone(center.contact?.phone || "");
    setEmail(center.contact?.email || "");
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
      toast.success("Center photo uploaded successfully");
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

  const handleSaveCenter = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !location.trim() || !description.trim()) {
      toast.error("Please provide Center Name, Location, and Description");
      return;
    }

    if (editingCenter) {
      await updateCenter(editingCenter.id, {
        name: name.trim(),
        location: location.trim(),
        beneficiaries: beneficiaries.trim(),
        description: description.trim(),
        image: image.trim(),
        contact: {
          ...editingCenter.contact,
          address: address.trim() || editingCenter.contact?.address || location,
          phone: phone.trim() || editingCenter.contact?.phone || "",
          email: email.trim() || editingCenter.contact?.email || "",
        },
      });
    } else {
      const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
      const newCenter: Center = {
        id: slug || `center-${Date.now()}`,
        name: name.trim(),
        location: location.trim(),
        description: description.trim(),
        longDescription: [description.trim()],
        beneficiaries: beneficiaries.trim() || "100+",
        programs: [
          {
            title: "SUGYAN Coaching",
            description: "Free study coaching and academic mentorship.",
            icon: BookOpen,
            iconName: "BookOpen",
            timing: "Mon - Sat | 4 PM - 7 PM",
          },
        ],
        stats: [
          { label: "Direct Beneficiaries", value: beneficiaries.trim() || "100+", icon: Users, iconName: "Users" },
          { label: "Mentors Active", value: "8+", icon: Target, iconName: "Target" },
        ],
        gallery: [
          {
            src: image.trim(),
            caption: `${name.trim()} field activities`,
          },
        ],
        contact: {
          address: address.trim() || location.trim(),
          phone: phone.trim() || "+91 97327 34055",
          email: email.trim() || "contact@suhrid.org",
          hours: [{ days: "Monday - Saturday", time: "9:00 AM - 6:00 PM" }],
        },
        image: image.trim(),
        route: `/centers#${slug}`,
      };
      await addCenter(newCenter);
    }
    setIsModalOpen(false);
  };

  const handleDelete = async (id: string, centerName: string) => {
    if (window.confirm(`Are you sure you want to remove "${centerName}"?`)) {
      await deleteCenter(id);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header and Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-stone-200/80">
        <div>
          <h1 className="text-xl font-semibold tracking-tight text-stone-900">Learning Centers</h1>
          <p className="text-xs text-stone-500 mt-0.5">
            Manage regional centers, coordinator contacts, and student capacities
          </p>
        </div>

        <Button
          onClick={handleOpenAddModal}
          className="h-8 px-3 rounded-md bg-stone-900 hover:bg-stone-800 text-white font-medium text-xs shadow-2xs gap-1.5 shrink-0"
        >
          <Plus className="w-3.5 h-3.5 stroke-[1.8]" />
          <span>Add Center</span>
        </Button>
      </div>

      {/* Centers Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {centers.map((center) => (
          <div
            key={center.id}
            className="rounded-lg border border-stone-200/80 bg-white shadow-2xs hover:border-stone-300 transition-colors overflow-hidden flex flex-col justify-between"
          >
            <div>
              {/* Cover Image */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-stone-100">
                <img
                  src={center.image}
                  alt={center.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5">
                  <span className="px-2 py-0.5 rounded text-[11px] font-mono bg-white text-stone-800 border border-stone-200/80 flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-stone-500 stroke-[1.6]" />
                    {center.location.split(",")[0]}
                  </span>
                </div>
                {center.beneficiaries && (
                  <div className="absolute bottom-2.5 right-2.5">
                    <span className="px-2 py-0.5 rounded text-[11px] font-mono bg-stone-900/90 text-white flex items-center gap-1">
                      <Users className="w-3 h-3 stroke-[1.6]" />
                      {center.beneficiaries}
                    </span>
                  </div>
                )}
              </div>

              {/* Center Info */}
              <div className="p-4 space-y-2.5">
                <h3 className="text-sm font-semibold text-stone-900 leading-snug">
                  {center.name}
                </h3>
                <p className="text-xs text-stone-600 line-clamp-3 leading-relaxed">
                  {center.description}
                </p>

                <div className="pt-2.5 border-t border-stone-100 space-y-1 text-xs text-stone-600">
                  {center.contact?.phone && (
                    <div className="flex items-center gap-2 font-mono">
                      <Phone className="w-3.5 h-3.5 text-stone-400 shrink-0 stroke-[1.6]" />
                      <span>{center.contact.phone}</span>
                    </div>
                  )}
                  {center.contact?.email && (
                    <div className="flex items-center gap-2 font-mono">
                      <Mail className="w-3.5 h-3.5 text-stone-400 shrink-0 stroke-[1.6]" />
                      <span className="truncate">{center.contact.email}</span>
                    </div>
                  )}
                  {center.contact?.hours?.[0] && (
                    <div className="flex items-center gap-2">
                      <Clock className="w-3.5 h-3.5 text-stone-400 shrink-0 stroke-[1.6]" />
                      <span>{center.contact.hours[0].days}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="p-2.5 px-4 bg-stone-50/60 border-t border-stone-100 flex items-center justify-between">
              <Link
                to={center.route || "/centers"}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-medium text-stone-600 hover:text-stone-900 transition-colors"
              >
                <span>View Page</span>
                <ExternalLink className="w-3 h-3 text-stone-400 stroke-[1.6]" />
              </Link>

              <div className="flex items-center gap-1.5">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleOpenEditModal(center)}
                  className="h-7.5 px-2.5 rounded-md border-stone-200 bg-white hover:bg-stone-50 text-xs font-medium text-stone-700 gap-1.5 shadow-none"
                >
                  <Edit2 className="w-3 h-3 stroke-[1.6]" />
                  Edit
                </Button>
                <button
                  type="button"
                  onClick={() => handleDelete(center.id, center.name)}
                  className="w-7.5 h-7.5 rounded-md flex items-center justify-center text-stone-400 hover:text-rose-700 hover:bg-rose-50 transition-colors"
                  title="Delete Center"
                >
                  <Trash2 className="w-3.5 h-3.5 stroke-[1.6]" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Add / Edit Center Modal */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="max-w-lg bg-white border border-stone-200/80 text-stone-900 rounded-lg shadow-lg p-5 max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-base font-semibold text-stone-900">
              {editingCenter ? "Edit Center" : "Add Center"}
            </DialogTitle>
          </DialogHeader>

          <form onSubmit={handleSaveCenter} className="space-y-4 pt-2">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <Label className="text-xs font-medium text-stone-700 block mb-1.5">
                  Center Name <span className="text-rose-600">*</span>
                </Label>
                <Input
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Midnapore Center"
                  className="h-8.5 px-3 rounded-md border-stone-200 text-xs focus:border-stone-400 focus:ring-0 text-stone-900 bg-white placeholder:text-stone-400"
                />
              </div>

              <div>
                <Label className="text-xs font-medium text-stone-700 block mb-1.5">
                  District / Location <span className="text-rose-600">*</span>
                </Label>
                <Input
                  required
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Midnapore, Paschim Medinipur"
                  className="h-8.5 px-3 rounded-md border-stone-200 text-xs focus:border-stone-400 focus:ring-0 text-stone-900 bg-white placeholder:text-stone-400"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <Label className="text-xs font-medium text-stone-700 block mb-1.5">
                  Beneficiaries Metric
                </Label>
                <Input
                  value={beneficiaries}
                  onChange={(e) => setBeneficiaries(e.target.value)}
                  placeholder="e.g. 400+"
                  className="h-8.5 px-3 rounded-md border-stone-200 text-xs focus:border-stone-400 focus:ring-0 text-stone-900 bg-white placeholder:text-stone-400"
                />
              </div>

              <div>
                <Label className="text-xs font-medium text-stone-700 block mb-1.5">
                  Coordinator Phone
                </Label>
                <Input
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 97327 34055"
                  className="h-8.5 px-3 rounded-md border-stone-200 text-xs focus:border-stone-400 focus:ring-0 text-stone-900 bg-white placeholder:text-stone-400"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <Label className="text-xs font-medium text-stone-700">Cover Photo</Label>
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
                <Label className="text-xs font-medium text-stone-700 block mb-1.5">
                  Coordinator Email
                </Label>
                <Input
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="contact@suhrid.org"
                  className="h-8.5 px-3 rounded-md border-stone-200 text-xs focus:border-stone-400 focus:ring-0 text-stone-900 bg-white placeholder:text-stone-400"
                />
              </div>

              <div>
                <Label className="text-xs font-medium text-stone-700 block mb-1.5">
                  Address
                </Label>
                <Input
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Village / Block address"
                  className="h-8.5 px-3 rounded-md border-stone-200 text-xs focus:border-stone-400 focus:ring-0 text-stone-900 bg-white placeholder:text-stone-400"
                />
              </div>
            </div>

            <div>
              <Label className="text-xs font-medium text-stone-700 block mb-1.5">
                Description & Impact <span className="text-rose-600">*</span>
              </Label>
              <Textarea
                required
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe key programs, achievements, and communities served..."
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
                {editingCenter ? "Save Changes" : "Create Center"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
};
