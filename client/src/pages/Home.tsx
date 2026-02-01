import { useReleases } from "@/hooks/use-releases";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ReleaseCard } from "@/components/ReleaseCard";
import { Plus, Wind } from "lucide-react";
import { motion } from "framer-motion";

export default function Home() {
  const { data: releases, isLoading, error } = useReleases();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
          <p className="text-muted-foreground animate-pulse">Loading your space...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center space-y-4">
          <p className="text-destructive">Unable to load releases.</p>
          <Button onClick={() => window.location.reload()}>Retry</Button>
        </div>
      </div>
    );
  }

  const sortedReleases = releases?.sort((a, b) => 
    new Date(b.createdAt!).getTime() - new Date(a.createdAt!).getTime()
  ) || [];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-white border-b border-border/50">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />
        
        <div className="max-w-4xl mx-auto px-6 py-20 md:py-32 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
              <Wind className="w-4 h-4" />
              <span>Sedona Method Guided Release</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-display font-medium text-foreground tracking-tight mb-6">
              Let go of what<br />holds you back.
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-xl mx-auto mb-10 leading-relaxed">
              A simple, guided space to process emotions, release resistance, and find your natural state of peace.
            </p>
            
            <Link href="/wizard">
              <Button size="lg" className="h-14 px-8 text-lg rounded-full shadow-xl shadow-primary/25 hover:shadow-2xl hover:shadow-primary/30 transition-all">
                <Plus className="w-5 h-5 mr-2" />
                Start a New Release
              </Button>
            </Link>
          </motion.div>
        </div>
      </div>

      {/* History Section */}
      <div className="max-w-4xl mx-auto px-6 py-16">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-display font-medium text-foreground">Recent Releases</h2>
          <span className="text-sm text-muted-foreground font-medium bg-secondary px-3 py-1 rounded-full">
            {releases?.length || 0} Sessions
          </span>
        </div>

        {sortedReleases.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-border/60">
            <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
              <Wind className="w-8 h-8 text-muted-foreground/50" />
            </div>
            <h3 className="text-lg font-medium text-foreground mb-2">No releases yet</h3>
            <p className="text-muted-foreground mb-6">Your journey to emotional freedom begins with one step.</p>
            <Link href="/wizard">
              <Button variant="outline">Begin Your First Session</Button>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {sortedReleases.map((release, index) => (
              <ReleaseCard key={release.id} release={release} index={index} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
