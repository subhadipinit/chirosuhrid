import React, { useState } from "react";
import { useCMS } from "@/context/CMSContext";
import { Story } from "@/data/stories";
import {
  Plus,
  Search,
  Star,
  Edit2,
  Trash2,
  Quote,
  Check,
  RotateCcw,
  BookOpen,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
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

const DEMO_STORY_IDS = [
  "priya-journey",
  "lakshmi-relief",
  "ramesh-entrepreneur",
  "digital-literacy",
];

export const StoriesTab: React.FC = () => {
  const {
    stories,
    addStory,
    updateStory,
    deleteStory,
    clearAllDemoStories,
    restoreDemoStories,
  } = useCMS();

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingStory, setEditingStory] = useState<Story | null>(null);

  const [storyToDelete, setStoryToDelete] = useState<Story | null>(null);
  const [showClearDemoModal, setShowClearDemoModal] = useState(false);

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Education");
  const [author, setAuthor] = useState("");
  const [role, setRole] = useState("");
  const [image, setImage] = useState("");
  const [quote, setQuote] = useState("");
  const [description, setDescription] = useState("");
  const [featured, setFeatured] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const categories = ["All", "Education", "Health", "Livelihoods", "Community"];

  const hasDemoStories = stories.some((s) => DEMO_STORY_IDS.includes(s.id));
  const demoStoriesCount = stories.filter((s) => DEMO_STORY_IDS.includes(s.id)).length;

  const filteredStories = stories.filter((story) => {
    const matchesSearch =
      story.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      story.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
      story.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory =
      selectedCategory === "All" ||
      story.category.toLowerCase() === selectedCategory.toLowerCase();
    return matchesSearch && matchesCategory;
  });

  const handleOpenCreateModal = () => {
    setEditingStory(null);
    setTitle("");
    setCategory("Education");
    setAuthor("");
    setRole("");
    setImage("");
    setQuote("");
    setDescription("");
    setFeatured(false);
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (story: Story) => {
    setEditingStory(story);
    setTitle(story.title);
    setCategory(story.category || "Education");
    setAuthor(story.author);
    setRole(story.role);
    setImage(story.image);
    setQuote(story.quote || "");
    setDescription(story.description);
    setFeatured(!!story.featured);
    setIsModalOpen(true);
  };

  const handleSaveStory = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !description.trim() || !author.trim() || !image.trim()) {
      toast.error("Please fill in Story Title, Person's Name, Story Photo, and Story Details");
      return;
    }

    setIsSaving(true);
    try {
      const ok = editingStory
        ? await updateStory(editingStory.id, {
            title: title.trim(),
            category,
            author: author.trim(),
            role: role.trim(),
            image: image.trim(),
            quote: quote.trim() || undefined,
            description: description.trim(),
            featured,
          })
        : await addStory({
            title: title.trim(),
            category,
            author: author.trim(),
            role: role.trim(),
            image: image.trim(),
            quote: quote.trim() || undefined,
            description: description.trim(),
            featured,
          });
      if (ok) {
        setIsModalOpen(false);
      }
    } finally {
      setIsSaving(false);
    }
  };

  const handleConfirmDelete = async () => {
    if (!storyToDelete) return;
    await deleteStory(storyToDelete.id);
    setStoryToDelete(null);
  };

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Impact Stories"
        countLabel={`${stories.length} stories`}
        description="Share real stories of students, families, and communities you have helped"
        actions={
          <>
            {hasDemoStories && (
              <Button
                variant="outline"
                onClick={() => setShowClearDemoModal(true)}
                className="h-9 px-3.5 rounded-xl border border-rose-200 text-rose-700 bg-rose-50 hover:bg-rose-100 text-sm font-medium normal-case tracking-normal gap-2 shadow-none"
              >
                <Trash2 className="w-4 h-4 stroke-[1.7]" />
                <span>Remove {demoStoriesCount} Sample Stories</span>
              </Button>
            )}
            <Button onClick={handleOpenCreateModal} className={ADMIN_BTN_PRIMARY}>
              <Plus className="w-4 h-4 stroke-[2]" />
              <span>Add Story</span>
            </Button>
          </>
        }
      />

      {/* Search & Category Filter */}
      <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 stroke-[1.7]" />
          <Input
            placeholder="Search stories by title or person's name..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className={`${ADMIN_INPUT_CLS} pl-10`}
          />
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium transition-colors shrink-0 ${
                selectedCategory === cat
                  ? "bg-primary text-white shadow-sm"
                  : "bg-white text-slate-600 hover:text-primary-dark hover:border-primary/40 border border-slate-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Stories Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredStories.map((story) => {
          const isDemo = DEMO_STORY_IDS.includes(story.id);
          return (
            <div
              key={story.id}
              className={`${ADMIN_CARD_CLS} hover:border-primary/40 transition-colors overflow-hidden flex flex-col justify-between`}
            >
              <div>
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
                  {safeAssetUrl(story.image, { allowImageDataUrl: true }) ? (
                    <img
                      src={safeAssetUrl(story.image, { allowImageDataUrl: true })}
                      alt={story.title}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-slate-400">
                      <BookOpen className="w-8 h-8 stroke-[1.5]" />
                    </div>
                  )}
                  <div className="absolute top-3 left-3 flex items-center gap-1.5 flex-wrap">
                    <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-white/95 text-secondary border border-slate-200/80">
                      {story.category}
                    </span>
                    {story.featured && (
                      <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-amber-50 text-amber-800 border border-amber-200 flex items-center gap-1">
                        <Star className="w-3 h-3 fill-current text-amber-500" />
                        On Home
                      </span>
                    )}
                    {isDemo && (
                      <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-slate-100 text-slate-600 border border-slate-200">
                        Sample
                      </span>
                    )}
                  </div>
                </div>

                <div className="p-5 space-y-3">
                  <h3 className="text-base font-poppins font-semibold text-secondary leading-snug line-clamp-2">
                    {story.title}
                  </h3>
                  <p className="text-xs sm:text-[13px] text-slate-600 line-clamp-3 leading-relaxed">
                    {story.description}
                  </p>

                  {story.quote && (
                    <div className="p-3 rounded-xl bg-emerald-50/50 border border-emerald-200/60 flex items-start gap-2">
                      <Quote className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5 stroke-[1.7]" />
                      <p className="text-xs text-slate-700 line-clamp-2">{story.quote}</p>
                    </div>
                  )}

                  <div className="pt-3 border-t border-slate-100">
                    <span className="text-sm font-medium text-secondary block">
                      {story.author}
                    </span>
                    {story.role && (
                      <span className="text-xs text-slate-500 block mt-0.5">{story.role}</span>
                    )}
                  </div>
                </div>
              </div>

              <div className="p-3.5 px-5 bg-slate-50/70 border-t border-slate-100 flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => updateStory(story.id, { featured: !story.featured })}
                  className={`text-xs font-medium flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg transition-colors ${
                    story.featured
                      ? "bg-amber-50 text-amber-800 border border-amber-200"
                      : "text-slate-600 hover:text-secondary hover:bg-white"
                  }`}
                >
                  <Star
                    className={`w-3.5 h-3.5 stroke-[1.7] ${
                      story.featured ? "fill-amber-500 text-amber-500" : "text-slate-400"
                    }`}
                  />
                  <span>{story.featured ? "Shown on Home" : "Show on Home"}</span>
                </button>

                <div className="flex items-center gap-1.5">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => handleOpenEditModal(story)}
                    className="h-8 px-3 rounded-lg border border-slate-200 bg-white hover:border-primary/40 hover:bg-emerald-50/40 text-xs font-medium text-secondary normal-case tracking-normal shadow-none gap-1.5"
                  >
                    <Edit2 className="w-3.5 h-3.5 text-primary stroke-[1.7]" />
                    <span>Edit</span>
                  </Button>
                  <button
                    type="button"
                    onClick={() => setStoryToDelete(story)}
                    className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-rose-700 hover:bg-rose-50 transition-colors"
                    title="Delete story"
                    aria-label={`Delete ${story.title}`}
                  >
                    <Trash2 className="w-4 h-4 stroke-[1.7]" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Empty State */}
      {filteredStories.length === 0 && (
        <div className="text-center py-12 border border-dashed border-slate-300 rounded-2xl bg-white p-6">
          {stories.length === 0 ? (
            <div className="max-w-md mx-auto space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-primary-dark flex items-center justify-center mx-auto">
                <BookOpen className="w-6 h-6 stroke-[1.7]" />
              </div>
              <h3 className="text-base font-poppins font-semibold text-secondary">
                No Stories Added Yet
              </h3>
              <p className="text-sm text-slate-500 leading-relaxed">
                Add real stories from your learning centers, camps, and community members to share them on your website.
              </p>
              <div className="flex items-center justify-center gap-2.5 pt-2 flex-wrap">
                <Button onClick={handleOpenCreateModal} className={ADMIN_BTN_PRIMARY}>
                  <Plus className="w-4 h-4 stroke-[2]" />
                  <span>Add First Story</span>
                </Button>
                <Button
                  variant="outline"
                  onClick={restoreDemoStories}
                  className={ADMIN_BTN_SECONDARY}
                >
                  <RotateCcw className="w-4 h-4 stroke-[1.7]" />
                  <span>Bring Back Sample Stories</span>
                </Button>
              </div>
            </div>
          ) : (
            <div className="space-y-2">
              <p className="text-sm font-medium text-secondary">
                No stories match your search
              </p>
              <p className="text-xs text-slate-500">
                Try clearing the search box or choosing "All" above.
              </p>
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  setSearchQuery("");
                  setSelectedCategory("All");
                }}
                className={`${ADMIN_BTN_SECONDARY} mt-2`}
              >
                Show All Stories
              </Button>
            </div>
          )}
        </div>
      )}

      {/* Delete Single Story Confirmation */}
      <AdminConfirmDialog
        open={!!storyToDelete}
        onOpenChange={(open) => !open && setStoryToDelete(null)}
        title="Delete This Story?"
        description={
          <>
            <p>This story will be removed from your website:</p>
            <p className="p-3 rounded-xl bg-slate-50 border border-slate-200 font-medium text-secondary text-sm">
              "{storyToDelete?.title}"
            </p>
          </>
        }
        confirmLabel="Delete Story"
        onConfirm={handleConfirmDelete}
      />

      {/* Clear All Sample Stories Confirmation */}
      <AdminConfirmDialog
        open={showClearDemoModal}
        onOpenChange={setShowClearDemoModal}
        title="Remove Sample Stories?"
        description={
          <>
            <p>
              This will remove the <strong>{demoStoriesCount} example stories</strong> (Priya,
              Lakshmi, Ramesh, and Anoop) so only your own NGO stories appear on the website.
            </p>
            <p className="text-xs text-slate-500">
              You can bring back sample stories anytime if needed.
            </p>
          </>
        }
        confirmLabel="Remove Sample Stories"
        tone="warning"
        onConfirm={async () => {
          await clearAllDemoStories();
          setShowClearDemoModal(false);
        }}
      />

      {/* Add / Edit Story Modal */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="max-w-lg bg-white border border-slate-200 text-secondary rounded-2xl shadow-xl p-6 max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-lg font-poppins font-semibold text-secondary">
              {editingStory ? "Edit Story" : "Add New Story"}
            </DialogTitle>
          </DialogHeader>

          <form onSubmit={handleSaveStory} className="space-y-4 pt-2">
            <div>
              <Label className="text-sm font-medium text-secondary block mb-1.5">
                Story Title <span className="text-rose-600">*</span>
              </Label>
              <Input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Priya's Journey to College"
                className={ADMIN_INPUT_CLS}
                required
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <Label className="text-sm font-medium text-secondary block mb-1.5">
                  Category
                </Label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className={ADMIN_SELECT_CLS}
                >
                  <option value="Education">Education</option>
                  <option value="Health">Health</option>
                  <option value="Livelihoods">Livelihoods</option>
                  <option value="Community">Community</option>
                </select>
              </div>

              <div>
                <Label className="text-sm font-medium text-secondary block mb-1.5">
                  Person's Name <span className="text-rose-600">*</span>
                </Label>
                <Input
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  placeholder="e.g. Priya Sharma"
                  className={ADMIN_INPUT_CLS}
                  required
                />
              </div>
            </div>

            <div>
              <Label className="text-sm font-medium text-secondary block mb-1.5">
                Role or Village / Town
              </Label>
              <Input
                value={role}
                onChange={(e) => setRole(e.target.value)}
                placeholder="e.g. Student, Paschim Medinipur"
                className={ADMIN_INPUT_CLS}
              />
            </div>

            <AdminImageUploadField label="Story Photo" value={image} onChange={setImage} required />

            <div>
              <Label className="text-sm font-medium text-secondary block mb-1.5">
                Short Quote from Person (Optional)
              </Label>
              <Input
                value={quote}
                onChange={(e) => setQuote(e.target.value)}
                placeholder="e.g. The center helped me believe in myself."
                className={ADMIN_INPUT_CLS}
              />
            </div>

            <div>
              <Label className="text-sm font-medium text-secondary block mb-1.5">
                Full Story <span className="text-rose-600">*</span>
              </Label>
              <Textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Write how SUHRID helped and what changed..."
                rows={4}
                className={ADMIN_TEXTAREA_CLS}
                required
              />
            </div>

            <div className="flex items-center justify-between p-4 rounded-xl bg-emerald-50/60 border border-emerald-200/80">
              <div className="pr-3">
                <Label
                  htmlFor="featured-toggle"
                  className="text-sm font-medium text-secondary block cursor-pointer"
                >
                  Show on Homepage
                </Label>
                <span className="text-xs text-slate-500 block mt-0.5">
                  Highlight this story on the main website page
                </span>
              </div>
              <Switch
                id="featured-toggle"
                checked={featured}
                onCheckedChange={setFeatured}
                className="data-[state=checked]:bg-primary"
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
                <span>{isSaving ? "Saving..." : editingStory ? "Save Changes" : "Publish Story"}</span>
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
};
