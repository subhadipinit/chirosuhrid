import React, { useState } from "react";
import { useCMS, DynamicTeamMember } from "@/context/CMSContext";
import { Plus, Edit2, Trash2, Check } from "lucide-react";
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
import { safeAssetUrl } from "@/lib/sanitize";

export const TeamTab: React.FC = () => {
  const { teamMembers, addTeamMember, updateTeamMember, deleteTeamMember } = useCMS();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingMember, setEditingMember] = useState<DynamicTeamMember | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<{ id: string; name: string } | null>(null);

  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [category, setCategory] = useState("Leadership");
  const [image, setImage] = useState("");
  const [bio, setBio] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  const handleOpenAddModal = () => {
    setEditingMember(null);
    setName("");
    setRole("Director / Mentor");
    setCategory("Leadership");
    setImage("");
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

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !bio.trim()) {
      toast.error("Please enter the person's Name and short Bio");
      return;
    }

    setIsSaving(true);
    try {
      const ok = editingMember
        ? await updateTeamMember(editingMember.id, {
            name: name.trim(),
            role: role.trim(),
            category,
            image: image.trim(),
            bio: bio.trim(),
          })
        : await addTeamMember({
            name: name.trim(),
            role: role.trim(),
            category,
            image: image.trim(),
            bio: bio.trim(),
          });
      if (ok) {
        setIsModalOpen(false);
      }
    } finally {
      setIsSaving(false);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    await deleteTeamMember(deleteTarget.id);
    setDeleteTarget(null);
  };

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Team & Mentors"
        countLabel={`${teamMembers.length} members`}
        description="Manage trustees, directors, advisors, and field coordinators shown on the About page"
        actions={
          <Button onClick={handleOpenAddModal} className={ADMIN_BTN_PRIMARY}>
            <Plus className="w-4 h-4 stroke-[2]" />
            <span>Add Team Member</span>
          </Button>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {teamMembers.map((member) => (
          <div
            key={member.id}
            className={`${ADMIN_CARD_CLS} hover:border-primary/40 transition-colors overflow-hidden flex flex-col justify-between`}
          >
            <div className="p-5">
              <div className="flex items-start gap-3.5 mb-3.5">
                <div className="w-16 h-16 rounded-xl overflow-hidden bg-slate-100 shrink-0 border border-slate-200 flex items-center justify-center">
                  {safeAssetUrl(member.image, { allowImageDataUrl: true }) ? (
                    <img
                      src={safeAssetUrl(member.image, { allowImageDataUrl: true })}
                      alt={member.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span className="text-sm font-semibold text-slate-500">
                      {member.name.slice(0, 2).toUpperCase()}
                    </span>
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <span className="inline-block px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-50 text-primary-dark border border-emerald-200/80 mb-1.5">
                    {member.category || "Team"}
                  </span>
                  <h3 className="text-base font-poppins font-semibold text-secondary leading-snug truncate">
                    {member.name}
                  </h3>
                  <p className="text-xs font-medium text-slate-500 truncate mt-0.5">
                    {member.role}
                  </p>
                </div>
              </div>

              <p className="text-xs sm:text-[13px] text-slate-600 line-clamp-3 leading-relaxed">
                {member.bio}
              </p>
            </div>

            <div className="p-3.5 px-5 bg-slate-50/70 border-t border-slate-100 flex items-center justify-end gap-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => handleOpenEditModal(member)}
                className="h-8 px-3 rounded-lg border border-slate-200 bg-white hover:border-primary/40 hover:bg-emerald-50/40 text-xs font-medium text-secondary normal-case tracking-normal shadow-none gap-1.5"
              >
                <Edit2 className="w-3.5 h-3.5 text-primary stroke-[1.7]" />
                <span>Edit</span>
              </Button>
              <button
                type="button"
                onClick={() => setDeleteTarget({ id: member.id, name: member.name })}
                className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-rose-700 hover:bg-rose-50 transition-colors"
                title="Remove Member"
                aria-label={`Remove ${member.name}`}
              >
                <Trash2 className="w-4 h-4 stroke-[1.7]" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Add / Edit Member Modal */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="max-w-lg bg-white border border-slate-200 text-secondary rounded-2xl shadow-xl p-6 max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-lg font-poppins font-semibold text-secondary">
              {editingMember ? "Edit Team Member" : "Add Team Member"}
            </DialogTitle>
          </DialogHeader>

          <form onSubmit={handleSave} className="space-y-4 pt-2">
            <div>
              <Label className="text-sm font-medium text-secondary block mb-1.5">
                Full Name <span className="text-rose-600">*</span>
              </Label>
              <Input
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Dr. Anirban Mukherjee"
                className={ADMIN_INPUT_CLS}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <Label className="text-sm font-medium text-secondary block mb-1.5">
                  Position / Title
                </Label>
                <Input
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  placeholder="e.g. Managing Trustee"
                  className={ADMIN_INPUT_CLS}
                />
              </div>

              <div>
                <Label className="text-sm font-medium text-secondary block mb-1.5">
                  Group
                </Label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className={ADMIN_SELECT_CLS}
                >
                  <option value="Leadership">Leadership</option>
                  <option value="Director">Director</option>
                  <option value="Advisory Board">Advisory Board</option>
                  <option value="Mentors">Mentors</option>
                  <option value="Field Coordinators">Field Coordinators</option>
                </select>
              </div>
            </div>

            <AdminImageUploadField
              label="Profile Photo"
              value={image}
              onChange={setImage}
              previewAspect="square"
            />

            <div>
              <Label className="text-sm font-medium text-secondary block mb-1.5">
                Short Bio <span className="text-rose-600">*</span>
              </Label>
              <Textarea
                required
                rows={4}
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                placeholder="Write a short introduction about their background and work..."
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
              <Button type="submit" disabled={isSaving} className={ADMIN_BTN_PRIMARY}>
                <Check className="w-4 h-4 stroke-[2]" />
                <span>{isSaving ? "Saving..." : editingMember ? "Save Changes" : "Add Member"}</span>
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <AdminConfirmDialog
        open={!!deleteTarget}
        onOpenChange={(open) => !open && setDeleteTarget(null)}
        title="Remove Team Member?"
        description={
          <p>
            Are you sure you want to remove <strong>{deleteTarget?.name}</strong> from the team list?
          </p>
        }
        confirmLabel="Remove Member"
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
};
