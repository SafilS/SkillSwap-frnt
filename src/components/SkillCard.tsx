import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Star, MapPin, Clock, ArrowRightLeft, Sparkles } from "lucide-react";

interface Skill {
  name: string;
  level: "Beginner" | "Intermediate" | "Advanced" | "Expert";
}

interface SkillCardProps {
  id: string;
  name: string;
  avatar?: string;
  location?: string;
  trustScore: number;
  offering: Skill[];
  learning: Skill[];
  availability: string;
  matchPercent?: number;
  isNew?: boolean;
  index?: number;
}

const levelColors: Record<string, string> = {
  Beginner: "bg-muted text-muted-foreground",
  Intermediate: "bg-primary/10 text-primary",
  Advanced: "bg-secondary/10 text-secondary",
  Expert: "bg-accent/10 text-accent",
};

export function SkillCard({
  id,
  name,
  avatar,
  location,
  trustScore,
  offering,
  learning,
  availability,
  matchPercent,
  isNew,
  index = 0,
}: SkillCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.07, ease: "easeOut" }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className="group relative bg-card rounded-2xl border border-border shadow-card hover:shadow-card-hover transition-all duration-300 overflow-hidden cursor-pointer"
    >
      {/* Match glow top border */}
      {matchPercent && matchPercent >= 80 && (
        <div className="absolute top-0 left-0 right-0 h-0.5 gradient-primary" />
      )}

      {/* New badge */}
      {isNew && (
        <div className="absolute top-3 right-3 z-10">
          <Badge className="bg-accent text-accent-foreground text-xs font-semibold px-2 py-0.5 shadow-sm">
            New
          </Badge>
        </div>
      )}

      <div className="p-5">
        {/* Header */}
        <div className="flex items-start gap-3 mb-4">
          <div className="relative">
            <Avatar className="h-12 w-12 ring-2 ring-primary/20">
              <AvatarImage src={avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${name}`} />
              <AvatarFallback className="gradient-primary text-primary-foreground font-semibold text-sm">
                {name.slice(0, 2).toUpperCase()}
              </AvatarFallback>
            </Avatar>
            {matchPercent && matchPercent >= 80 && (
              <span className="absolute -bottom-1 -right-1 h-4 w-4 rounded-full bg-primary flex items-center justify-center">
                <Sparkles className="h-2.5 w-2.5 text-primary-foreground" />
              </span>
            )}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <h3 className="font-display font-700 text-foreground text-sm truncate">{name}</h3>
              <div className="flex items-center gap-1 shrink-0">
                <Star className="h-3 w-3 fill-accent text-accent" />
                <span className="text-xs font-semibold text-accent">{trustScore.toFixed(1)}</span>
              </div>
            </div>
            {location && (
              <div className="flex items-center gap-1 mt-0.5">
                <MapPin className="h-3 w-3 text-muted-foreground" />
                <span className="text-xs text-muted-foreground">{location}</span>
              </div>
            )}
          </div>
          {matchPercent && (
            <div className="text-right shrink-0">
              <div className="text-xs font-body text-muted-foreground">Match</div>
              <div className="font-display font-800 text-primary text-sm">{matchPercent}%</div>
            </div>
          )}
        </div>

        {/* Exchange Indicator */}
        <div className="flex items-center gap-2 mb-3">
          <div className="h-px flex-1 bg-primary/20" />
          <div className="flex items-center gap-1.5 bg-primary/5 border border-primary/15 rounded-full px-2.5 py-1">
            <ArrowRightLeft className="h-3 w-3 text-primary" />
            <span className="text-xs font-medium text-primary">Skill Exchange</span>
          </div>
          <div className="h-px flex-1 bg-secondary/20" />
        </div>

        {/* Offering */}
        <div className="mb-3">
          <p className="text-xs font-semibold text-primary mb-1.5 uppercase tracking-wide">Offering</p>
          <div className="flex flex-wrap gap-1.5">
            {offering.slice(0, 3).map((skill) => (
              <span key={skill.name} className="skill-tag-offer">
                {skill.name}
                <span className={`ml-1 text-xs px-1.5 py-0.5 rounded-full ${levelColors[skill.level]}`} style={{fontSize:'9px'}}>
                  {skill.level}
                </span>
              </span>
            ))}
          </div>
        </div>

        {/* Learning */}
        <div className="mb-4">
          <p className="text-xs font-semibold text-secondary mb-1.5 uppercase tracking-wide">Wants to Learn</p>
          <div className="flex flex-wrap gap-1.5">
            {learning.slice(0, 3).map((skill) => (
              <span key={skill.name} className="skill-tag-want">
                {skill.name}
              </span>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-3 border-t border-border/60">
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <Clock className="h-3 w-3" />
            <span>{availability}</span>
          </div>
          <Link to={`/profile/${id}`}>
            <Button
              size="sm"
              className="h-7 px-3 text-xs gradient-primary text-primary-foreground border-0 shadow-sm hover:opacity-90 transition-opacity group-hover:shadow-md"
            >
              Connect
            </Button>
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
