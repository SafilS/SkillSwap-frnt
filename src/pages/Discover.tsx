import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { SkillCard } from "@/components/SkillCard";
import { Search, SlidersHorizontal, Sparkles, X } from "lucide-react";

const MOCK_USERS = [
  {
    id: "1",
    name: "Aisha Patel",
    location: "San Francisco, CA",
    trustScore: 4.9,
    offering: [
      { name: "Python", level: "Expert" as const },
      { name: "Data Science", level: "Advanced" as const },
    ],
    learning: [
      { name: "UI/UX Design", level: "Beginner" as const },
      { name: "Photography", level: "Beginner" as const },
    ],
    availability: "Weekends",
    matchPercent: 94,
    isNew: false,
  },
  {
    id: "2",
    name: "Marco Rivera",
    location: "Madrid, Spain",
    trustScore: 4.7,
    offering: [
      { name: "Spanish", level: "Expert" as const },
      { name: "Guitar", level: "Advanced" as const },
    ],
    learning: [
      { name: "Machine Learning", level: "Beginner" as const },
      { name: "Web Dev", level: "Intermediate" as const },
    ],
    availability: "Evenings",
    matchPercent: 87,
    isNew: true,
  },
  {
    id: "3",
    name: "Lena Müller",
    location: "Berlin, Germany",
    trustScore: 4.8,
    offering: [
      { name: "UI/UX Design", level: "Expert" as const },
      { name: "Figma", level: "Expert" as const },
    ],
    learning: [
      { name: "Python", level: "Intermediate" as const },
      { name: "Public Speaking", level: "Beginner" as const },
    ],
    availability: "Flexible",
    matchPercent: 91,
    isNew: false,
  },
  {
    id: "4",
    name: "James Chen",
    location: "Toronto, CA",
    trustScore: 4.6,
    offering: [
      { name: "React", level: "Expert" as const },
      { name: "TypeScript", level: "Advanced" as const },
    ],
    learning: [
      { name: "Spanish", level: "Beginner" as const },
      { name: "Guitar", level: "Beginner" as const },
    ],
    availability: "Weekdays",
    matchPercent: 82,
    isNew: false,
  },
  {
    id: "5",
    name: "Yuki Tanaka",
    location: "Tokyo, Japan",
    trustScore: 5.0,
    offering: [
      { name: "Japanese", level: "Expert" as const },
      { name: "Origami", level: "Expert" as const },
    ],
    learning: [
      { name: "Data Science", level: "Intermediate" as const },
      { name: "Photography", level: "Intermediate" as const },
    ],
    availability: "Weekends",
    matchPercent: 76,
    isNew: true,
  },
  {
    id: "6",
    name: "Sophie Laurent",
    location: "Paris, France",
    trustScore: 4.5,
    offering: [
      { name: "Photography", level: "Expert" as const },
      { name: "Video Editing", level: "Advanced" as const },
    ],
    learning: [
      { name: "Web Dev", level: "Beginner" as const },
      { name: "SEO", level: "Beginner" as const },
    ],
    availability: "Mornings",
    matchPercent: 79,
    isNew: false,
  },
];

const CATEGORIES = ["All", "Tech", "Design", "Languages", "Music", "Arts", "Science"];

export default function Discover() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [showSmartMatch, setShowSmartMatch] = useState(true);

  const filtered = MOCK_USERS.filter((user) => {
    const searchLower = search.toLowerCase();
    const matchesSearch =
      !search ||
      user.name.toLowerCase().includes(searchLower) ||
      user.offering.some((s) => s.name.toLowerCase().includes(searchLower)) ||
      user.learning.some((s) => s.name.toLowerCase().includes(searchLower));
    return matchesSearch;
  });

  const sorted = showSmartMatch
    ? [...filtered].sort((a, b) => (b.matchPercent ?? 0) - (a.matchPercent ?? 0))
    : filtered;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b border-border/60 bg-card/80 backdrop-blur-sm sticky top-16 z-30">
        <div className="container mx-auto px-4 sm:px-6 py-4">
          <div className="flex flex-col sm:flex-row gap-3">
            {/* Search */}
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search skills, people, topics..."
                className="pl-9 bg-background border-border/80 focus-visible:ring-primary/30"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              {search && (
                <button
                  onClick={() => setSearch("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            {/* Smart Match Toggle */}
            <Button
              variant={showSmartMatch ? "default" : "outline"}
              size="sm"
              onClick={() => setShowSmartMatch(!showSmartMatch)}
              className={`gap-2 shrink-0 ${showSmartMatch ? "gradient-primary text-primary-foreground border-0" : ""}`}
            >
              <Sparkles className="h-4 w-4" />
              Smart Match
            </Button>

            <Button variant="outline" size="sm" className="gap-2 shrink-0">
              <SlidersHorizontal className="h-4 w-4" />
              Filters
            </Button>
          </div>

          {/* Category Pills */}
          <div className="flex gap-2 mt-3 overflow-x-auto pb-1 scrollbar-none">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`shrink-0 text-sm px-3 py-1 rounded-full border transition-all ${
                  activeCategory === cat
                    ? "bg-primary text-primary-foreground border-primary"
                    : "border-border text-muted-foreground hover:border-primary/40 hover:text-foreground"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 sm:px-6 py-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="font-display font-800 text-2xl text-foreground">
              {showSmartMatch ? "Your Best Matches" : "Discover Skills"}
            </h1>
            <p className="text-sm text-muted-foreground mt-0.5">
              {sorted.length} people found
              {showSmartMatch && " — sorted by AI compatibility"}
            </p>
          </div>
        </div>

        {sorted.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20 text-muted-foreground"
          >
            <Search className="h-10 w-10 mx-auto mb-3 opacity-30" />
            <p className="font-medium">No matches found</p>
            <p className="text-sm mt-1">Try a different search term</p>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            <AnimatePresence>
              {sorted.map((user, i) => (
                <SkillCard key={user.id} {...user} index={i} />
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>
    </div>
  );
}
