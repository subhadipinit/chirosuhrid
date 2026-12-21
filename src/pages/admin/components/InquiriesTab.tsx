import React, { useState } from "react";
import { useCMS, Inquiry } from "@/context/CMSContext";
import {
  Inbox,
  Mail,
  Phone,
  Trash2,
  CheckCircle2,
  Clock,
  Eye,
  Filter,
  MapPin,
  GraduationCap,
  HeartHandshake,
  Edit3,
  Save,
  X,
  Search,
  MessageSquare,
  AlertCircle,
  RotateCcw,
  Send,
  ChevronDown,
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
import {
  ADMIN_BTN_PRIMARY,
  ADMIN_BTN_SECONDARY,
  ADMIN_CARD_CLS,
  ADMIN_INPUT_CLS,
  ADMIN_SELECT_CLS,
  ADMIN_TEXTAREA_CLS,
} from "./adminStyles";
import { AdminConfirmDialog, AdminPageHeader } from "./AdminUI";
import { sanitizeEmailAddress, sanitizeTel } from "@/lib/sanitize";

const ROLE_LABELS: Record<string, string> = {
  education: "Education Support",
  health: "Health Camps",
  livelihood: "Livelihood Support",
  events: "Events & Outreach",
};

const AVAILABILITY_LABELS: Record<string, string> = {
  weekends: "Weekends only",
  flexible: "Flexible hours",
  occasional: "Occasional Events",
};

interface ParsedInquiry {
  displayType: string;
  isVolunteer: boolean;
  isContact: boolean;
  city: string;
  roleInterest: string;
  roleLabel: string;
  availability: string;
  availabilityLabel: string;
  note: string;
  subject: string;
  cleanMessage: string;
}

export function parseInquiry(inq: Inquiry): ParsedInquiry {
  const data = inq.data || {};
  const isVolunteer = inq.type === "volunteer";
  const isContact = inq.type === "contact";

  let city = String(data.city || data.location || "").trim();
  let roleInterest = String(data.interest || data.role || "").trim();
  let availability = String(data.availability || "").trim();
  let note = String(data.note || "").trim();
  let subject = String(data.subject || "").trim();
  let cleanMessage = String(inq.message || "").trim();

  if (cleanMessage.startsWith("[Volunteer Application]")) {
    const locMatch = cleanMessage.match(/Location:\s*([^|]+)/i);
    const intMatch = cleanMessage.match(/Role Interest:\s*([^|]+)/i);
    const avMatch = cleanMessage.match(/Availability:\s*([^|]+)/i);
    const noteMatch = cleanMessage.match(/Note:\s*([\s\S]+)$/i);

    if (!city && locMatch) city = locMatch[1].trim();
    if (!roleInterest && intMatch) roleInterest = intMatch[1].trim();
    if (!availability && avMatch) availability = avMatch[1].trim();
    if (!note && noteMatch) {
      const extracted = noteMatch[1].trim();
      if (extracted.toLowerCase() !== "none") {
        note = extracted;
      }
    }
  } else if (cleanMessage.startsWith("[Subject:")) {
    const subMatch = cleanMessage.match(/\[Subject:\s*([^\]]+)\]/i);
    if (!subject && subMatch) subject = subMatch[1].trim();
    cleanMessage = cleanMessage.replace(/^\[Subject:\s*[^\]]+\]\s*/i, "").trim();
  }

  const roleKey = roleInterest.toLowerCase();
  const roleLabel =
    ROLE_LABELS[roleKey] ||
    (roleInterest
      ? roleInterest.charAt(0).toUpperCase() + roleInterest.slice(1)
      : "Community Service");

  const avKey = availability.toLowerCase();
  const availabilityLabel =
    AVAILABILITY_LABELS[avKey] ||
    (availability
      ? availability.charAt(0).toUpperCase() + availability.slice(1)
      : "Flexible");

  if (isVolunteer) {
    cleanMessage =
      note || cleanMessage.replace(/^\[Volunteer Application\].*?Note:\s*/is, "").trim();
    if (!cleanMessage || cleanMessage.toLowerCase() === "none") {
      cleanMessage = `Volunteer Sign-up for ${roleLabel}`;
    }
  }

  const displayType = isVolunteer
    ? "Volunteer Sign-up"
    : inq.type === "donation_pledge"
    ? "Donation Pledge"
    : isContact
    ? "Contact Message"
    : "General Message";

  return {
    displayType,
    isVolunteer,
    isContact,
    city,
    roleInterest,
    roleLabel,
    availability,
    availabilityLabel,
    note,
    subject: subject || (isContact ? "General Question" : ""),
    cleanMessage: cleanMessage || "No message written",
  };
}

export const InquiriesTab: React.FC = () => {
  const { inquiries, updateInquiry, updateInquiryStatus, deleteInquiry } = useCMS();

  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [typeFilter, setTypeFilter] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [activeInquiry, setActiveInquiry] = useState<Inquiry | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<{ id: string; name: string } | null>(null);

  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [editFormData, setEditFormData] = useState({
    name: "",
    email: "",
    phone: "",
    city: "",
    interest: "education",
    availability: "occasional",
    note: "",
    subject: "",
    status: "new" as Inquiry["status"],
  });

  const filteredInquiries = inquiries.filter((inq) => {
    const matchesStatus = statusFilter === "all" || inq.status === statusFilter;
    const matchesType = typeFilter === "all" || inq.type === typeFilter;

    if (!matchesStatus || !matchesType) return false;
    if (!searchQuery.trim()) return true;

    const parsed = parseInquiry(inq);
    const q = searchQuery.toLowerCase();
    return (
      inq.name.toLowerCase().includes(q) ||
      (inq.email && inq.email.toLowerCase().includes(q)) ||
      (inq.phone && inq.phone.toLowerCase().includes(q)) ||
      parsed.city.toLowerCase().includes(q) ||
      parsed.cleanMessage.toLowerCase().includes(q) ||
      parsed.roleLabel.toLowerCase().includes(q)
    );
  });

  const handleOpenDetail = (inq: Inquiry) => {
    setActiveInquiry(inq);
    setIsEditing(false);
    const parsed = parseInquiry(inq);
    setEditFormData({
      name: inq.name,
      email: inq.email || "",
      phone: inq.phone || "",
      city: parsed.city,
      interest: parsed.roleInterest || "education",
      availability: parsed.availability || "occasional",
      note: parsed.note || parsed.cleanMessage,
      subject: parsed.subject,
      status: inq.status,
    });
  };

  const handleSaveEdit = async () => {
    if (!activeInquiry) return;
    try {
      const isVolunteer = activeInquiry.type === "volunteer";
      const cleanNote = editFormData.note.trim();
      const roleTitle = ROLE_LABELS[editFormData.interest] || editFormData.interest;

      const updatedPayload: Partial<Inquiry> = {
        name: editFormData.name.trim(),
        email: editFormData.email.trim(),
        phone: editFormData.phone.trim(),
        status: editFormData.status,
        message: isVolunteer
          ? cleanNote || `Volunteer sign-up for ${roleTitle}`
          : cleanNote || editFormData.subject,
        data: {
          ...activeInquiry.data,
          city: editFormData.city.trim(),
          location: editFormData.city.trim(),
          interest: editFormData.interest,
          interestTitle: roleTitle,
          availability: editFormData.availability,
          note: cleanNote,
          subject: editFormData.subject.trim(),
        },
      };

      await updateInquiry(activeInquiry.id, updatedPayload);
      setActiveInquiry({
        ...activeInquiry,
        ...updatedPayload,
      } as Inquiry);
      setIsEditing(false);
    } catch (err) {
      console.error("Failed to update inquiry:", err);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    await deleteInquiry(deleteTarget.id);
    if (activeInquiry?.id === deleteTarget.id) setActiveInquiry(null);
    setDeleteTarget(null);
  };

  const newCount = inquiries.filter((i) => i.status === "new").length;
  const inProgressCount = inquiries.filter((i) => i.status === "in_progress").length;
  const resolvedCount = inquiries.filter((i) => i.status === "resolved").length;

  const parsedActive = activeInquiry ? parseInquiry(activeInquiry) : null;

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Messages & Volunteer Requests"
        countLabel={`${inquiries.length} total`}
        description="Read messages and volunteer sign-ups sent from your public website"
        actions={
          newCount > 0 ? (
            <span className="px-3 py-1.5 rounded-full text-xs font-medium tabular-nums bg-amber-50 text-amber-800 border border-amber-200 inline-flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-amber-500" />
              {newCount} waiting for reply
            </span>
          ) : undefined
        }
      />

      {/* Search & Filters */}
      <div className={`${ADMIN_CARD_CLS} p-4 space-y-3`}>
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 stroke-[1.7]" />
          <Input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by person's name, phone, email, or city..."
            className={`${ADMIN_INPUT_CLS} pl-10 pr-9`}
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-secondary p-1"
              aria-label="Clear search"
            >
              <X className="w-4 h-4 stroke-[1.7]" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100">
          {/* Status Filters */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-xs font-medium text-slate-500 mr-1 inline-flex items-center gap-1">
              <Filter className="w-3.5 h-3.5 stroke-[1.7]" />
              Status:
            </span>
            {[
              { id: "all", label: "All", count: inquiries.length },
              { id: "new", label: "Needs Reply", count: newCount },
              { id: "in_progress", label: "In Progress", count: inProgressCount },
              { id: "resolved", label: "Replied", count: resolvedCount },
            ].map((st) => (
              <button
                key={st.id}
                type="button"
                onClick={() => setStatusFilter(st.id)}
                className={`h-8 px-3 rounded-xl text-xs font-medium transition-colors inline-flex items-center gap-1.5 ${
                  statusFilter === st.id
                    ? "bg-primary text-white shadow-sm"
                    : "bg-slate-50 text-slate-600 hover:bg-emerald-50/60 hover:text-primary-dark border border-slate-200/80"
                }`}
              >
                <span>{st.label}</span>
                <span
                  className={`text-xs tabular-nums px-1.5 py-0.5 rounded-full ${
                    statusFilter === st.id
                      ? "bg-white/20 text-white"
                      : "bg-slate-200/70 text-slate-600"
                  }`}
                >
                  {st.count}
                </span>
              </button>
            ))}
          </div>

          {/* Type Filters */}
          <div className="flex items-center gap-1.5">
            <span className="text-xs font-medium text-slate-500 mr-1">Type:</span>
            {[
              { id: "all", label: "All" },
              { id: "volunteer", label: "Volunteers" },
              { id: "contact", label: "Messages" },
            ].map((tp) => (
              <button
                key={tp.id}
                type="button"
                onClick={() => setTypeFilter(tp.id)}
                className={`h-8 px-3 rounded-xl text-xs font-medium transition-colors ${
                  typeFilter === tp.id
                    ? "bg-primary text-white shadow-sm"
                    : "bg-slate-50 text-slate-600 hover:bg-emerald-50/60 hover:text-primary-dark border border-slate-200/80"
                }`}
              >
                {tp.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Inquiries List */}
      <div className="space-y-3.5">
        {filteredInquiries.map((inq) => {
          const parsed = parseInquiry(inq);
          return (
            <div
              key={inq.id}
              className={`${ADMIN_CARD_CLS} p-5 hover:border-primary/40 transition-colors flex flex-col md:flex-row md:items-start justify-between gap-4`}
            >
              <div className="space-y-3 min-w-0 flex-1">
                {/* Header Row */}
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-base font-poppins font-semibold text-secondary">
                    {inq.name}
                  </span>

                  <span
                    className={`inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-0.5 rounded-full border ${
                      parsed.isVolunteer
                        ? "bg-emerald-50 text-primary-dark border-emerald-200"
                        : "bg-slate-100 text-slate-700 border-slate-200"
                    }`}
                  >
                    {parsed.isVolunteer ? (
                      <HeartHandshake className="w-3.5 h-3.5 text-primary stroke-[1.7]" />
                    ) : (
                      <Mail className="w-3.5 h-3.5 text-slate-600 stroke-[1.7]" />
                    )}
                    {parsed.displayType}
                  </span>

                  {/* Status Selector */}
                  <div className="relative inline-flex items-center">
                    <select
                      value={inq.status}
                      onChange={(e) =>
                        updateInquiryStatus(inq.id, e.target.value as Inquiry["status"])
                      }
                      aria-label={`Change status for ${inq.name}`}
                      className={`text-xs font-medium pl-2.5 pr-7 py-1 rounded-full border appearance-none cursor-pointer transition-colors focus:outline-none focus:ring-2 focus:ring-primary/20 ${
                        inq.status === "new"
                          ? "bg-amber-50 text-amber-800 border-amber-200 hover:bg-amber-100/70"
                          : inq.status === "in_progress"
                          ? "bg-slate-100 text-slate-800 border-slate-200 hover:bg-slate-200/70"
                          : "bg-emerald-50 text-primary-dark border-emerald-200 hover:bg-emerald-100/70"
                      }`}
                    >
                      <option value="new">Needs Reply</option>
                      <option value="in_progress">In Progress</option>
                      <option value="resolved">Replied</option>
                    </select>
                    <ChevronDown className="w-3.5 h-3.5 text-slate-500 absolute right-2 pointer-events-none" />
                  </div>

                  <span className="text-xs text-slate-400 tabular-nums flex items-center gap-1 ml-auto md:ml-1">
                    <Clock className="w-3.5 h-3.5 text-slate-400 stroke-[1.6]" />
                    {new Date(inq.createdAt).toLocaleDateString(undefined, {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </span>
                </div>

                {/* Contact Row */}
                <div className="flex flex-wrap items-center gap-4 text-xs sm:text-[13px] text-slate-600">
                  {inq.email && sanitizeEmailAddress(inq.email) && (
                    <a
                      href={`mailto:${sanitizeEmailAddress(inq.email)}?subject=${encodeURIComponent(
                        parsed.isVolunteer
                          ? "SUHRID Volunteer Application"
                          : "Regarding your message to SUHRID"
                      )}`}
                      className="flex items-center gap-1.5 text-slate-600 hover:text-primary-dark transition-colors"
                    >
                      <Mail className="w-3.5 h-3.5 text-primary stroke-[1.7]" />
                      <span>{inq.email}</span>
                    </a>
                  )}
                  {inq.phone && sanitizeTel(inq.phone) && (
                    <a
                      href={`tel:${sanitizeTel(inq.phone)}`}
                      className="flex items-center gap-1.5 text-slate-600 hover:text-primary-dark transition-colors"
                    >
                      <Phone className="w-3.5 h-3.5 text-primary stroke-[1.7]" />
                      <span>{inq.phone}</span>
                    </a>
                  )}
                </div>

                {/* Structured Highlights */}
                {parsed.isVolunteer ? (
                  <div className="flex flex-wrap items-center gap-2">
                    {parsed.city && (
                      <span className="inline-flex items-center gap-1 text-xs bg-slate-50 border border-slate-200 text-slate-700 px-2.5 py-0.5 rounded-full">
                        <MapPin className="w-3 h-3 text-slate-400 stroke-[1.7]" />
                        <span>{parsed.city}</span>
                      </span>
                    )}
                    {parsed.roleLabel && (
                      <span className="inline-flex items-center gap-1 text-xs bg-emerald-50 text-primary-dark px-2.5 py-0.5 rounded-full border border-emerald-200">
                        <GraduationCap className="w-3 h-3 text-primary stroke-[1.7]" />
                        <span>{parsed.roleLabel}</span>
                      </span>
                    )}
                    {parsed.availabilityLabel && (
                      <span className="inline-flex items-center gap-1 text-xs bg-slate-50 border border-slate-200 text-slate-700 px-2.5 py-0.5 rounded-full">
                        <Clock className="w-3 h-3 text-slate-400 stroke-[1.7]" />
                        <span>{parsed.availabilityLabel}</span>
                      </span>
                    )}
                  </div>
                ) : (
                  parsed.subject && (
                    <div className="flex items-center gap-1.5 text-xs font-medium text-secondary">
                      <MessageSquare className="w-3.5 h-3.5 text-primary stroke-[1.7]" />
                      <span>Topic: {parsed.subject}</span>
                    </div>
                  )
                )}

                {parsed.cleanMessage && (
                  <p className="text-xs sm:text-[13px] text-slate-600 bg-slate-50/80 p-3 rounded-xl border border-slate-200/70 leading-relaxed">
                    {parsed.cleanMessage}
                  </p>
                )}
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-2 shrink-0 self-end md:self-center">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => handleOpenDetail(inq)}
                  className={ADMIN_BTN_SECONDARY}
                >
                  <Eye className="w-4 h-4 text-primary stroke-[1.7]" />
                  <span>Open</span>
                </Button>

                <button
                  type="button"
                  onClick={() => setDeleteTarget({ id: inq.id, name: inq.name })}
                  className="w-9 h-9 rounded-xl flex items-center justify-center text-slate-400 hover:text-rose-700 hover:bg-rose-50 border border-slate-200/80 transition-colors"
                  title="Delete Message"
                  aria-label={`Delete message from ${inq.name}`}
                >
                  <Trash2 className="w-4 h-4 stroke-[1.7]" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {filteredInquiries.length === 0 && (
        <div className="text-center py-16 border border-dashed border-slate-300 rounded-2xl bg-white p-6">
          <Inbox className="w-10 h-10 text-slate-300 mx-auto mb-3" />
          <p className="text-sm font-semibold text-secondary">No messages found</p>
          <p className="text-xs text-slate-500 mt-1">
            {searchQuery
              ? "Try clearing the search box or selecting All above."
              : "Messages and volunteer sign-ups from your website will appear here."}
          </p>
        </div>
      )}

      {/* Detail & Reply Dialog */}
      <Dialog open={!!activeInquiry} onOpenChange={(open) => !open && setActiveInquiry(null)}>
        <DialogContent className="max-w-2xl bg-white border border-slate-200 text-secondary rounded-2xl shadow-xl p-0 overflow-hidden">
          {activeInquiry && parsedActive && (
            <div>
              <div className="p-6 bg-slate-50/80 border-b border-slate-200/80">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                  <div className="flex items-center gap-2.5 flex-wrap">
                    <span
                      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium border ${
                        parsedActive.isVolunteer
                          ? "bg-emerald-50 text-primary-dark border-emerald-200"
                          : "bg-slate-100 text-slate-700 border-slate-200"
                      }`}
                    >
                      {parsedActive.isVolunteer ? (
                        <HeartHandshake className="w-3.5 h-3.5 text-primary stroke-[1.7]" />
                      ) : (
                        <Mail className="w-3.5 h-3.5 text-slate-600 stroke-[1.7]" />
                      )}
                      {parsedActive.displayType}
                    </span>

                    <span className="text-xs text-slate-500 tabular-nums flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 stroke-[1.6]" />
                      Sent{" "}
                      {new Date(activeInquiry.createdAt).toLocaleString(undefined, {
                        dateStyle: "medium",
                        timeStyle: "short",
                      })}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-xs font-medium text-slate-500">Status:</span>
                    <select
                      value={activeInquiry.status}
                      onChange={(e) => {
                        const newStatus = e.target.value as Inquiry["status"];
                        updateInquiryStatus(activeInquiry.id, newStatus);
                        setActiveInquiry({ ...activeInquiry, status: newStatus });
                      }}
                      className={`text-xs font-medium px-3 py-1 rounded-full border cursor-pointer focus:outline-none ${
                        activeInquiry.status === "new"
                          ? "bg-amber-50 text-amber-800 border-amber-200"
                          : activeInquiry.status === "in_progress"
                          ? "bg-slate-100 text-slate-800 border-slate-200"
                          : "bg-emerald-50 text-primary-dark border-emerald-200"
                      }`}
                    >
                      <option value="new">Needs Reply</option>
                      <option value="in_progress">In Progress</option>
                      <option value="resolved">Replied</option>
                    </select>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-4">
                  <DialogTitle className="text-xl font-poppins font-semibold tracking-tight text-secondary">
                    {activeInquiry.name}
                  </DialogTitle>

                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setIsEditing(!isEditing)}
                    className={ADMIN_BTN_SECONDARY}
                  >
                    <Edit3 className="w-3.5 h-3.5 text-primary stroke-[1.7]" />
                    <span>{isEditing ? "Cancel Edit" : "Edit Details"}</span>
                  </Button>
                </div>
              </div>

              <div className="p-6 space-y-5 max-h-[65vh] overflow-y-auto">
                {isEditing ? (
                  <div className="space-y-4">
                    <div className="p-3.5 bg-amber-50 rounded-xl border border-amber-200 text-xs text-amber-800 flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" />
                      <span>Update any contact details or notes below and click Save.</span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <Label className="text-xs font-medium text-secondary">Full Name</Label>
                        <Input
                          value={editFormData.name}
                          onChange={(e) =>
                            setEditFormData({ ...editFormData, name: e.target.value })
                          }
                          className={ADMIN_INPUT_CLS}
                        />
                      </div>

                      <div className="space-y-1.5">
                        <Label className="text-xs font-medium text-secondary">Email</Label>
                        <Input
                          type="email"
                          value={editFormData.email}
                          onChange={(e) =>
                            setEditFormData({ ...editFormData, email: e.target.value })
                          }
                          className={ADMIN_INPUT_CLS}
                        />
                      </div>

                      <div className="space-y-1.5">
                        <Label className="text-xs font-medium text-secondary">Phone Number</Label>
                        <Input
                          value={editFormData.phone}
                          onChange={(e) =>
                            setEditFormData({ ...editFormData, phone: e.target.value })
                          }
                          className={ADMIN_INPUT_CLS}
                        />
                      </div>

                      <div className="space-y-1.5">
                        <Label className="text-xs font-medium text-secondary">
                          City / Town
                        </Label>
                        <Input
                          value={editFormData.city}
                          onChange={(e) =>
                            setEditFormData({ ...editFormData, city: e.target.value })
                          }
                          placeholder="e.g. Kolkata, Midnapore"
                          className={ADMIN_INPUT_CLS}
                        />
                      </div>

                      {parsedActive.isVolunteer && (
                        <>
                          <div className="space-y-1.5">
                            <Label className="text-xs font-medium text-secondary">
                              Area of Interest
                            </Label>
                            <select
                              value={editFormData.interest}
                              onChange={(e) =>
                                setEditFormData({ ...editFormData, interest: e.target.value })
                              }
                              className={ADMIN_SELECT_CLS}
                            >
                              <option value="education">Education Support</option>
                              <option value="health">Health Camps</option>
                              <option value="livelihood">Livelihood Support</option>
                              <option value="events">Events & Outreach</option>
                            </select>
                          </div>

                          <div className="space-y-1.5">
                            <Label className="text-xs font-medium text-secondary">
                              Availability
                            </Label>
                            <select
                              value={editFormData.availability}
                              onChange={(e) =>
                                setEditFormData({
                                  ...editFormData,
                                  availability: e.target.value,
                                })
                              }
                              className={ADMIN_SELECT_CLS}
                            >
                              <option value="weekends">Weekends only</option>
                              <option value="flexible">Flexible hours</option>
                              <option value="occasional">Occasional Events</option>
                            </select>
                          </div>
                        </>
                      )}

                      {parsedActive.isContact && (
                        <div className="space-y-1.5 md:col-span-2">
                          <Label className="text-xs font-medium text-secondary">Topic</Label>
                          <Input
                            value={editFormData.subject}
                            onChange={(e) =>
                              setEditFormData({ ...editFormData, subject: e.target.value })
                            }
                            className={ADMIN_INPUT_CLS}
                          />
                        </div>
                      )}

                      <div className="space-y-1.5 md:col-span-2">
                        <Label className="text-xs font-medium text-secondary">
                          {parsedActive.isVolunteer ? "Notes" : "Message"}
                        </Label>
                        <Textarea
                          value={editFormData.note}
                          onChange={(e) =>
                            setEditFormData({ ...editFormData, note: e.target.value })
                          }
                          rows={4}
                          className={ADMIN_TEXTAREA_CLS}
                        />
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center justify-between gap-3">
                        <div className="min-w-0">
                          <span className="text-xs text-slate-500 block">Email</span>
                          <span className="text-sm font-medium text-secondary truncate block">
                            {activeInquiry.email || "Not given"}
                          </span>
                        </div>
                        {activeInquiry.email && sanitizeEmailAddress(activeInquiry.email) && (
                          <a
                            href={`mailto:${sanitizeEmailAddress(activeInquiry.email)}?subject=${encodeURIComponent(
                              parsedActive.isVolunteer
                                ? "Regarding your SUHRID Volunteer Sign-up"
                                : "SUHRID - Reply to your message"
                            )}`}
                            className="inline-flex items-center gap-1.5 h-8 px-3 rounded-lg bg-primary hover:bg-primary-dark text-white text-xs font-medium shrink-0 transition-colors"
                          >
                            <Send className="w-3.5 h-3.5 stroke-[1.7]" />
                            <span>Reply</span>
                          </a>
                        )}
                      </div>

                      <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center justify-between gap-3">
                        <div className="min-w-0">
                          <span className="text-xs text-slate-500 block">Phone</span>
                          <span className="text-sm font-medium text-secondary truncate block">
                            {activeInquiry.phone || "Not given"}
                          </span>
                        </div>
                        {activeInquiry.phone && sanitizeTel(activeInquiry.phone) && (
                          <a
                            href={`tel:${sanitizeTel(activeInquiry.phone)}`}
                            className="inline-flex items-center gap-1.5 h-8 px-3 rounded-lg border border-slate-200 bg-white hover:border-primary/40 hover:bg-emerald-50/40 text-secondary text-xs font-medium shrink-0 transition-colors"
                          >
                            <Phone className="w-3.5 h-3.5 text-primary stroke-[1.7]" />
                            <span>Call</span>
                          </a>
                        )}
                      </div>
                    </div>

                    {parsedActive.isVolunteer && (
                      <div className="space-y-3">
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80">
                            <div className="flex items-center gap-1.5 text-slate-500 mb-1">
                              <GraduationCap className="w-3.5 h-3.5 stroke-[1.7] text-primary" />
                              <span className="text-xs">Interest</span>
                            </div>
                            <div className="text-sm font-semibold text-secondary">
                              {parsedActive.roleLabel}
                            </div>
                          </div>

                          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80">
                            <div className="flex items-center gap-1.5 text-slate-500 mb-1">
                              <Clock className="w-3.5 h-3.5 stroke-[1.7] text-slate-500" />
                              <span className="text-xs">Availability</span>
                            </div>
                            <div className="text-sm font-semibold text-secondary">
                              {parsedActive.availabilityLabel}
                            </div>
                          </div>

                          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80">
                            <div className="flex items-center gap-1.5 text-slate-500 mb-1">
                              <MapPin className="w-3.5 h-3.5 stroke-[1.7] text-amber-700" />
                              <span className="text-xs">Location</span>
                            </div>
                            <div className="text-sm font-semibold text-secondary truncate">
                              {parsedActive.city || "Not given"}
                            </div>
                          </div>
                        </div>

                        <div>
                          <Label className="text-xs font-medium text-slate-600 block mb-1.5">
                            Note from Applicant
                          </Label>
                          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 text-sm text-secondary leading-relaxed">
                            "{parsedActive.cleanMessage}"
                          </div>
                        </div>
                      </div>
                    )}

                    {parsedActive.isContact && (
                      <div className="space-y-3">
                        {parsedActive.subject && (
                          <div>
                            <Label className="text-xs font-medium text-slate-500 block mb-1">
                              Topic
                            </Label>
                            <div className="p-3 rounded-xl bg-slate-100/80 border border-slate-200 text-sm font-semibold text-secondary">
                              {parsedActive.subject}
                            </div>
                          </div>
                        )}

                        <div>
                          <Label className="text-xs font-medium text-slate-500 block mb-1">
                            Message
                          </Label>
                          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 text-sm text-secondary leading-relaxed whitespace-pre-wrap">
                            {parsedActive.cleanMessage}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>

              <DialogFooter className="p-4 px-6 bg-slate-50/80 border-t border-slate-200/80 flex flex-wrap items-center justify-between gap-2">
                <Button
                  type="button"
                  variant="ghost"
                  onClick={() =>
                    setDeleteTarget({ id: activeInquiry.id, name: activeInquiry.name })
                  }
                  className="h-9 px-3 rounded-xl text-xs font-medium text-slate-500 hover:text-rose-700 hover:bg-rose-50 normal-case tracking-normal gap-1.5"
                >
                  <Trash2 className="w-4 h-4 stroke-[1.7]" />
                  <span>Delete</span>
                </Button>

                <div className="flex items-center gap-2">
                  {isEditing ? (
                    <>
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => setIsEditing(false)}
                        className={ADMIN_BTN_SECONDARY}
                      >
                        Cancel
                      </Button>
                      <Button type="button" onClick={handleSaveEdit} className={ADMIN_BTN_PRIMARY}>
                        <Save className="w-4 h-4 stroke-[1.8]" />
                        <span>Save Changes</span>
                      </Button>
                    </>
                  ) : (
                    <>
                      {activeInquiry.status !== "resolved" ? (
                        <Button
                          type="button"
                          onClick={() => {
                            updateInquiryStatus(activeInquiry.id, "resolved");
                            setActiveInquiry({ ...activeInquiry, status: "resolved" });
                          }}
                          className={ADMIN_BTN_PRIMARY}
                        >
                          <CheckCircle2 className="w-4 h-4 stroke-[1.8]" />
                          <span>Mark as Replied</span>
                        </Button>
                      ) : (
                        <Button
                          type="button"
                          variant="outline"
                          onClick={() => {
                            updateInquiryStatus(activeInquiry.id, "new");
                            setActiveInquiry({ ...activeInquiry, status: "new" });
                          }}
                          className="h-9 px-3.5 rounded-xl border border-amber-200 bg-amber-50 text-amber-800 hover:bg-amber-100 text-sm font-medium normal-case tracking-normal gap-1.5 shadow-none"
                        >
                          <RotateCcw className="w-4 h-4 stroke-[1.7]" />
                          <span>Mark Needs Reply</span>
                        </Button>
                      )}

                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => setActiveInquiry(null)}
                        className={ADMIN_BTN_SECONDARY}
                      >
                        Close
                      </Button>
                    </>
                  )}
                </div>
              </DialogFooter>
            </div>
          )}
        </DialogContent>
      </Dialog>

      <AdminConfirmDialog
        open={!!deleteTarget}
        onOpenChange={(open) => !open && setDeleteTarget(null)}
        title="Delete This Message?"
        description={
          <p>
            Are you sure you want to permanently remove the message from{" "}
            <strong>{deleteTarget?.name}</strong>?
          </p>
        }
        confirmLabel="Delete Message"
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
};
