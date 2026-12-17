import React, { useState } from "react";
import { useCMS, DynamicImpactStat } from "@/context/CMSContext";
import { TrendingUp, Edit2, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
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
} from "./adminStyles";
import { AdminPageHeader } from "./AdminUI";

export const StatsHeroTab: React.FC = () => {
  const { impactStats, updateImpactStat } = useCMS();

  const [editingStat, setEditingStat] = useState<DynamicImpactStat | null>(null);
  const [statValue, setStatValue] = useState("");
  const [statLabel, setStatLabel] = useState("");

  const handleOpenStatModal = (stat: DynamicImpactStat) => {
    setEditingStat(stat);
    setStatValue(stat.value);
    setStatLabel(stat.label);
  };

  const handleSaveStat = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingStat) return;
    await updateImpactStat(editingStat.id, {
      value: statValue.trim(),
      label: statLabel.trim(),
    });
    setEditingStat(null);
  };

  return (
    <div className="space-y-8">
      {/* 1. Key Impact Numbers */}
      <section className="space-y-5">
        <AdminPageHeader
          title="Impact Numbers"
          description="Click any card below to update the big numbers shown on your website's Home and Impact pages"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {impactStats.map((stat) => (
            <div
              key={stat.id}
              onClick={() => handleOpenStatModal(stat)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  handleOpenStatModal(stat);
                }
              }}
              className={`${ADMIN_CARD_CLS} p-5 sm:p-6 hover:border-primary/40 hover:shadow-md transition-all flex flex-col justify-between cursor-pointer group`}
            >
              <div className="flex items-center justify-between gap-2">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200/80 text-primary-dark flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 stroke-[1.7]" />
                </div>
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-slate-200 bg-white group-hover:border-primary/40 group-hover:bg-emerald-50/50 text-xs font-medium text-secondary transition-colors">
                  <Edit2 className="w-3 h-3 text-primary stroke-[1.8]" />
                  <span>Edit</span>
                </span>
              </div>

              <div className="mt-5">
                <div className="text-3xl sm:text-4xl font-poppins font-semibold text-secondary tabular-nums leading-none">
                  {stat.value}
                </div>
                <div className="text-sm text-slate-600 mt-2.5 leading-snug">
                  {stat.label}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Edit Impact Number Modal */}
      <Dialog open={!!editingStat} onOpenChange={(open) => !open && setEditingStat(null)}>
        <DialogContent className="max-w-md bg-white border border-slate-200 text-secondary rounded-2xl shadow-xl p-6">
          <DialogHeader>
            <DialogTitle className="text-lg font-poppins font-semibold text-secondary">
              Update Impact Number
            </DialogTitle>
          </DialogHeader>

          <form onSubmit={handleSaveStat} className="space-y-4 pt-2">
            <div>
              <Label className="text-sm font-medium text-secondary block mb-1.5">
                Number (for example: 2,000+ or 15+) <span className="text-rose-600">*</span>
              </Label>
              <Input
                required
                value={statValue}
                onChange={(e) => setStatValue(e.target.value)}
                placeholder="2,000+"
                className={`${ADMIN_INPUT_CLS} text-base font-semibold tabular-nums`}
              />
            </div>

            <div>
              <Label className="text-sm font-medium text-secondary block mb-1.5">
                What This Number Counts <span className="text-rose-600">*</span>
              </Label>
              <Input
                required
                value={statLabel}
                onChange={(e) => setStatLabel(e.target.value)}
                placeholder="e.g. Lives Touched"
                className={ADMIN_INPUT_CLS}
              />
            </div>

            <DialogFooter className="pt-4 border-t border-slate-100 flex items-center justify-end gap-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => setEditingStat(null)}
                className={ADMIN_BTN_SECONDARY}
              >
                Cancel
              </Button>
              <Button type="submit" className={ADMIN_BTN_PRIMARY}>
                <Check className="w-4 h-4 stroke-[2]" />
                <span>Save Number</span>
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
};
