import { format } from "date-fns";
import { motion } from "framer-motion";
import { ArrowRight, Droplets, TrendingDown } from "lucide-react";
import { z } from "zod";
import { api } from "@shared/routes";

type Release = z.infer<typeof api.releases.create.responses[201]>;

interface ReleaseCardProps {
  release: Release;
  index: number;
}

export function ReleaseCard({ release, index }: ReleaseCardProps) {
  const intensityDiff = release.intensityBefore - (release.intensityAfter ?? release.intensityBefore);
  const percentReleased = Math.round((intensityDiff / release.intensityBefore) * 100);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.5, ease: "easeOut" }}
      className="group bg-white rounded-3xl p-6 border border-border/40 shadow-sm hover:shadow-md hover:border-primary/20 transition-all duration-300"
    >
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-xl font-display font-medium text-foreground capitalize">
            {release.feeling}
          </h3>
          <p className="text-sm text-muted-foreground mt-1 font-sans">
            {format(new Date(release.createdAt!), "MMM d, yyyy • h:mm a")}
          </p>
        </div>
        <div className="flex items-center justify-center w-10 h-10 rounded-full bg-secondary text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
          <Droplets className="w-5 h-5" />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mt-6">
        <div className="bg-muted/30 rounded-2xl p-4 text-center">
          <span className="text-xs uppercase tracking-wider text-muted-foreground block mb-1">Started</span>
          <span className="text-2xl font-display font-medium text-foreground">{release.intensityBefore}</span>
        </div>
        <div className="bg-primary/5 rounded-2xl p-4 text-center">
          <span className="text-xs uppercase tracking-wider text-muted-foreground block mb-1">Ended</span>
          <span className="text-2xl font-display font-medium text-primary">
            {release.intensityAfter ?? "-"}
          </span>
        </div>
      </div>

      {release.intensityAfter !== null && (
        <div className="mt-4 pt-4 border-t border-border/30 flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Release Impact</span>
          <div className="flex items-center gap-1.5 text-emerald-600 font-medium bg-emerald-50 px-3 py-1 rounded-full">
            <TrendingDown className="w-4 h-4" />
            {percentReleased}% Reduced
          </div>
        </div>
      )}
    </motion.div>
  );
}
