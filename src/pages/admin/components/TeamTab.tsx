import React, { useState } from "react";
import { useCMS, DynamicTeamMember } from "@/context/CMSContext";
import { uploadMediaToSupabase } from "@/lib/supabase";
import {
  Users,
  Plus,
  Edit2,
  Trash2,
  Check,
  UploadCloud,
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

export const TeamTab: React.FC = () => {
  const { teamMembers, addTeamMember, updateTeamMember, deleteTeamMember } = useCMS();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingMember, setEditingMember] = useState<DynamicTeamMember | null>(null);

  // Form State
  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [category, setCategory] = useState("Leadership");
  const [image, setImage] = useState("");
  const [bio, setBio] = useState("");
  const [isUploading, setIsUploading] = useState(false);

  const handleOpenAddModal = () => {
    setEditingMember(null);
    setName("");
    setRole("Director / Mentor");
    setCategory("Leadership");
    setImage("https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1064&auto=format&fit=crop");
    setBio("");
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (member: DynamicTeamMember) => {
    setEditingMember(member);
    setName(member.name);
    setRole(member.role);
    setCategory(member.category || "Leadership");
    setImage(member.image);
    setBio(member.bio);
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
      toast.success("Profile photo uploaded successfully");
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
    if (!name.trim() || !bio.trim()) {
      toast.error("Please enter Name and Bio");
      return;
    }

    if (editingMember) {
      await updateTeamMember(editingMember.id, {
        name: name.trim(),
        role: role.trim(),
        category,
        image: image.trim(),
        bio: bio.trim(),
      });
    } else {
      await addTeamMember({
        name: name.trim(),
        role: role.trim(),
        category,
        image: image.trim(),
        bio: bio.trim(),
      });
    }
    setIsModalOpen(false);
  };

  const handleDelete = async (id: string, memberName: string) => {
    if (window.confirm(`Are you sure you want to remove "${memberName}"?`)) {
      await deleteTeamMember(id);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-stone-200/80">
        <div>
          <h1 className="text-xl font-semibold tracking-tight text-stone-900">Leadership & Team Mentors</h1>
          <p className="text-xs text-stone-500 mt-0.5">
            Directors, advisors, coordinators, and mentor collective profiles
          </p>
        </div>

        <Button
          onClick={handleOpenAddModal}
          className="h-8 px-3 rounded-md bg-stone-900 hover:bg-stone-800 text-white font-medium text-xs shadow-2xs gap-1.5 shrink-0"
        >
          <Plus className="w-3.5 h-3.5 stroke-[1.8]" />
          <span>Add Member</span>
        </Button>
      </div>

      {/* Team Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {teamMembers.map((member) => (
          <div
            key={member.id}
            className="rounded-lg border border-stone-200/80 bg-white shadow-2xs hover:border-stone-300 transition-colors overflow-hidden flex flex-col justify-between"
          >
            <div className="p-4">
              <div className="flex items-start gap-3.5 mb-3">
                <div className="w-14 h-14 rounded-md overflow-hidden bg-stone-100 shrink-0 border border-stone-200">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="px-1.5 py-0.5 rounded text-[10px] font-mono bg-stone-50 text-stone-600 border border-stone-200/80">
                      {member.category || "Team"}
                    </span>
                  </div>
                  <h3 className="text-sm font-semibold text-stone-900 leading-snug truncate">
                    {member.name}
                  </h3>
                  <p className="text-xs text-stone-600 font-medium truncate mt-0.5">
                    {member.role}
                  </p>
                </div>
              </div>

              <p className="text-xs text-stone-600 line-clamp-3 leading-relaxed">
                {member.bio}
              </p>
            </div>

            {/* Bottom Actions */}
            <div className="p-2.5 px-4 bg-stone-50/60 border-t border-stone-100 flex items-center justify-end gap-1.5">
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleOpenEditModal(member)}
                className="h-7.5 px-2.5 rounded-md border-stone-200 bg-white hover:bg-stone-50 text-xs font-medium text-stone-700 shadow-none gap-1.5"
              >
                <Edit2 className="w-3 h-3 stroke-[1.6]" />
                Edit
              </Button>
              <button
                type="button"
                onClick={() => handleDelete(member.id, member.name)}
                className="w-7.5 h-7.5 rounded-md flex items-center justify-center text-stone-400 hover:text-rose-700 hover:bg-rose-50 transition-colors"
                title="Remove Member"
              >
                <Trash2 className="w-3.5 h-3.5 stroke-[1.6]" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Add / Edit Member Modal */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="max-w-lg bg-white border border-stone-200/80 text-stone-900 rounded-lg shadow-lg p-5 max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-base font-semibold text-stone-900">
              {editingMember ? "Edit Team Member" : "Add Team Member"}
            </DialogTitle>
          </DialogHeader>

          <form onSubmit={handleSave} className="space-y-4 pt-2">
            <div>
              <Label className="text-xs font-medium text-stone-700 block mb-1.5">
                Full Name <span className="text-rose-600">*</span>
              </Label>
              <Input
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Dr. Anirban Mukherjee"
                className="h-8.5 px-3 rounded-md border-stone-200 text-xs focus:border-stone-400 focus:ring-0 text-stone-900 bg-white placeholder:text-stone-400"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <Label className="text-xs font-medium text-stone-700 block mb-1.5">
                  Designation / Role
                </Label>
                <Input
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  placeholder="e.g. Managing Trustee & Founder"
                  className="h-8.5 px-3 rounded-md border-stone-200 text-xs focus:border-stone-400 focus:ring-0 text-stone-900 bg-white placeholder:text-stone-400"
                />
              </div>

              <div>
                <Label className="text-xs font-medium text-stone-700 block mb-1.5">Category</Label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full h-8.5 px-2.5 rounded-md border border-stone-200 bg-white text-xs text-stone-900 focus:outline-none focus:border-stone-400"
                >
                  <option value="Leadership">Leadership</option>
                  <option value="Advisory Board">Advisory Board</option>
                  <option value="Mentors">Mentors</option>
                  <option value="Field Coordinators">Field Coordinators</option>
                </select>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <Label className="text-xs font-medium text-stone-700">Photo URL</Label>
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
                <div className="mt-2 w-16 h-16 rounded-md overflow-hidden bg-stone-100 border border-stone-200/80">
                  <img src={image} alt="Preview" className="w-full h-full object-cover" />
                </div>
              )}
            </div>

            <div>
              <Label className="text-xs font-medium text-stone-700 block mb-1.5">
                Biography & Background <span className="text-rose-600">*</span>
              </Label>
              <Textarea
                required
                rows={4}
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                placeholder="Brief summary of experience, qualifications, and role at the Foundation..."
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
                {editingMember ? "Save Changes" : "Save Member"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
};
