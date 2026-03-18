import { motion } from "framer-motion";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Star,
  MapPin,
  Clock,
  Shield,
  ArrowRightLeft,
  Calendar,
  MessageSquare,
  Award,
  BookOpen,
  ChevronRight,
} from "lucide-react";
import CalendarComponent from "react-calendar";
import "react-calendar/dist/Calendar.css";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";
import { useState, useEffect } from "react";

const levelColors: Record<string, string> = {
  Tech: "text-secondary",
  Design: "text-primary",
  Arts: "text-accent",
  Language: "text-primary",
  General: "text-foreground",
};

export default function Profile() {
  const { session, profile: authProfile } = useAuth();
  const { toast } = useToast();
  
  const [loading, setLoading] = useState(true);
  const [p, setP] = useState<any>(null);
  const [date, setDate] = useState<Date | null>(new Date());
  
  const [newOfferSkill, setNewOfferSkill] = useState("");
  const [newLearnSkill, setNewLearnSkill] = useState("");
  
  useEffect(() => {
    fetchProfile();
  }, [session]);

  const fetchProfile = async () => {
    if (!session?.access_token) return;
    try {
      const res = await fetch("http://localhost:5000/api/profile/me", {
        headers: { Authorization: `Bearer ${session.access_token}` }
      });
      if (res.ok) {
        const data = await res.json();
        const offering = data.skills.filter((s: any) => s.type === "offering");
        const learning = data.skills.filter((s: any) => s.type === "learning");
        
        setP({
          name: data.user.displayName,
          bio: data.user.bio || "No bio yet.",
          location: data.user.location || "Earth",
          trustScore: data.user.trustScore,
          sessionsCompleted: data.user.sessionsCompleted || 0,
          reviewCount: 0,
          avatar: data.user.avatarUrl || `https://api.dicebear.com/7.x/avataaars/svg?seed=${data.user.displayName}`,
          availability: data.user.availability || [],
          offering,
          learning,
          reviews: [] // Mock or fetch reviews later
        });
      }
    } catch (e) {
      console.error(e);
      toast({ title: "Failed to load profile", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };
  
  const handleAddSkill = async (e: React.FormEvent, type: 'offering' | 'learning') => {
    e.preventDefault();
    if (!session?.access_token) return;
    const skillName = type === 'offering' ? newOfferSkill.trim() : newLearnSkill.trim();
    if (!skillName) return;

    try {
      const res = await fetch("http://localhost:5000/api/skills", {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          Authorization: `Bearer ${session.access_token}` 
        },
        body: JSON.stringify({ name: skillName, category: "Tech", type })
      });
      if (res.ok) {
        toast({ title: "Skill added!" });
        if (type === 'offering') setNewOfferSkill("");
        else setNewLearnSkill("");
        fetchProfile();
      } else {
        const err = await res.json();
        toast({ title: "Error adding skill", description: err.error, variant: "destructive" });
      }
    } catch (e) {
      toast({ title: "Error adding skill", variant: "destructive" });
    }
  };

  const handleDeleteSkill = async (id: string) => {
    if (!session?.access_token) return;
    try {
      const res = await fetch(`http://localhost:5000/api/skills/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${session.access_token}` }
      });
      if (res.ok) {
        fetchProfile();
      }
    } catch (e) {
      toast({ title: "Error removing skill", variant: "destructive" });
    }
  };

  const handleScheduleRequest = () => {
    alert(`Exchange request sent for ${date?.toLocaleDateString()}`);
  };

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">Loading profile...</div>;
  }
  if (!p) {
    return <div className="min-h-screen flex items-center justify-center">Please log in to view profile.</div>;
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Cover / Header */}
      <div className="h-32 w-full gradient-primary opacity-20" />

      <div className="container mx-auto px-4 sm:px-6 max-w-5xl">
        {/* Profile Card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-card rounded-2xl border border-border shadow-card -mt-10 mb-6 p-6"
        >
          <div className="flex flex-col sm:flex-row gap-5 items-start sm:items-end">
            {/* Avatar */}
            <div className="relative -mt-14 sm:-mt-16">
              <Avatar className="h-20 w-20 sm:h-24 sm:w-24 ring-4 ring-background shadow-lg">
                <AvatarImage src={p.avatar} />
                <AvatarFallback className="gradient-primary text-primary-foreground text-2xl font-display font-800">
                  {p.name.slice(0, 2)}
                </AvatarFallback>
              </Avatar>
              <div className="absolute -bottom-1 -right-1 bg-card border-2 border-background rounded-full p-1">
                <Shield className="h-3.5 w-3.5 text-primary" />
              </div>
            </div>

            {/* Info */}
            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-3 mb-1">
                <h1 className="font-display font-800 text-2xl text-foreground">{p.name}</h1>
                {/* Trust Score */}
                <div className="flex items-center gap-1.5 bg-accent/10 border border-accent/25 rounded-full px-2.5 py-0.5">
                  <Award className="h-3.5 w-3.5 text-accent" />
                  <span className="text-xs font-semibold text-accent">Trust {p.trustScore}</span>
                </div>
              </div>
              <div className="flex flex-wrap gap-3 text-sm text-muted-foreground">
                <span className="flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5" /> {p.location}
                </span>
                <span className="flex items-center gap-1">
                  <Star className="h-3.5 w-3.5 fill-accent text-accent" /> {p.trustScore} ({p.reviewCount} reviews)
                </span>
                <span className="flex items-center gap-1">
                  <BookOpen className="h-3.5 w-3.5" /> {p.sessionsCompleted} sessions
                </span>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-2 sm:ml-auto">
              <Button variant="outline" size="sm" className="gap-1.5 hover:border-secondary/40 hover:text-secondary transition-colors">
                <MessageSquare className="h-4 w-4" />
                Message
              </Button>
              <Button size="sm" className="gradient-primary text-primary-foreground border-0 gap-1.5 hover:opacity-90 transition-opacity shadow-sm">
                <ArrowRightLeft className="h-4 w-4" />
                Request Exchange
              </Button>
            </div>
          </div>

          {/* Bio */}
          <p className="mt-4 text-muted-foreground text-sm leading-relaxed border-t border-border/60 pt-4">
            {p.bio}
          </p>

          {/* Availability pills */}
          <div className="flex items-center gap-2 mt-3">
            <Clock className="h-4 w-4 text-muted-foreground shrink-0" />
            <div className="flex flex-wrap gap-1.5">
              {p.availability.map((slot) => (
                <Badge key={slot} variant="outline" className="text-xs">
                  {slot}
                </Badge>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Tabs */}
        <Tabs defaultValue="skills">
          <TabsList className="mb-6 bg-muted/50">
            <TabsTrigger value="skills" className="gap-1.5">
              <ArrowRightLeft className="h-3.5 w-3.5" />
              Skills
            </TabsTrigger>
            <TabsTrigger value="reviews" className="gap-1.5">
              <Star className="h-3.5 w-3.5" />
              Reviews
            </TabsTrigger>
            <TabsTrigger value="schedule" className="gap-1.5">
              <Calendar className="h-3.5 w-3.5" />
              Schedule
            </TabsTrigger>
          </TabsList>

          {/* Skills Tab */}
          <TabsContent value="skills">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Offering */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4 }}
                className="bg-card rounded-2xl border border-border shadow-card p-5"
              >
                <h3 className="font-display font-700 text-base mb-4 flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-primary" />
                  <span className="text-primary">Offering</span>
                </h3>
                
                <form onSubmit={(e) => handleAddSkill(e, 'offering')} className="flex gap-2 mb-4">
                  <input
                    type="text"
                    placeholder="E.g., React, Java"
                    value={newOfferSkill}
                    onChange={(e) => setNewOfferSkill(e.target.value)}
                    className="flex-1 rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                  />
                  <Button type="submit" size="sm" variant="secondary">Add</Button>
                </form>

                <div className="space-y-4">
                  {p.offering.length === 0 && <p className="text-sm text-muted-foreground">No skills added yet.</p>}
                  {p.offering.map((skill: any) => (
                    <div key={skill.name}>
                      <div className="flex justify-between items-center mb-1.5">
                        <span className="text-sm font-medium text-foreground">{skill.name}</span>
                        <div className="flex items-center gap-2">
                          <span className={`text-xs font-semibold ${levelColors[skill.category] || "text-current"}`}>
                            {skill.level}%
                          </span>
                          <button onClick={() => handleDeleteSkill(skill._id)} className="text-xs text-destructive hover:underline">
                            Remove
                          </button>
                        </div>
                      </div>
                      <Progress value={skill.level} className="h-2 bg-muted [&>div]:bg-primary" />
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Learning */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4 }}
                className="bg-card rounded-2xl border border-border shadow-card p-5"
              >
                <h3 className="font-display font-700 text-base mb-4 flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-secondary" />
                  <span className="text-secondary">Wants to Learn</span>
                </h3>

                <form onSubmit={(e) => handleAddSkill(e, 'learning')} className="flex gap-2 mb-4">
                  <input
                    type="text"
                    placeholder="E.g., UI Design, DSA"
                    value={newLearnSkill}
                    onChange={(e) => setNewLearnSkill(e.target.value)}
                    className="flex-1 rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                  />
                  <Button type="submit" size="sm" variant="secondary">Add</Button>
                </form>

                <div className="space-y-4">
                  {p.learning.length === 0 && <p className="text-sm text-muted-foreground">No skills added yet.</p>}
                  {p.learning.map((skill: any) => (
                    <div key={skill.name}>
                      <div className="flex justify-between items-center mb-1.5">
                        <span className="text-sm font-medium text-foreground">{skill.name}</span>
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-semibold text-muted-foreground">
                            {skill.level < 30 ? "Beginner" : skill.level < 60 ? "Intermediate" : "Advanced"}
                          </span>
                          <button onClick={() => handleDeleteSkill(skill._id)} className="text-xs text-destructive hover:underline">
                            Remove
                          </button>
                        </div>
                      </div>
                      <Progress value={skill.level} className="h-2 bg-muted [&>div]:bg-secondary" />
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </TabsContent>

          {/* Reviews Tab */}
          <TabsContent value="reviews">
            <div className="space-y-4">
              {p.reviews.map((review, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-card rounded-2xl border border-border shadow-card p-5"
                >
                  <div className="flex items-start gap-3">
                    <Avatar className="h-9 w-9">
                      <AvatarImage src={review.avatar} />
                      <AvatarFallback>{review.name.slice(0, 2)}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-semibold text-sm text-foreground">{review.name}</span>
                        <Badge className="skill-tag-offer text-xs">{review.skill}</Badge>
                        <span className="text-xs text-muted-foreground ml-auto">{review.date}</span>
                      </div>
                      <div className="flex gap-0.5 mb-2">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className={`h-3.5 w-3.5 ${i < review.rating ? "fill-accent text-accent" : "text-muted"}`}
                          />
                        ))}
                      </div>
                      <p className="text-sm text-muted-foreground leading-relaxed">{review.text}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </TabsContent>

          {/* Schedule Tab */}
          <TabsContent value="schedule">
            <div className="bg-card rounded-2xl border border-border shadow-card p-8 flex flex-col items-center">
              <h3 className="font-display font-700 text-foreground mb-4">Schedule a Session</h3>
              <div className="mb-6 mx-auto bg-background rounded-xl p-4 border border-border">
                <CalendarComponent 
                  onChange={(val) => setDate(val as Date)} 
                  value={date} 
                  className="mx-auto rounded-lg border-0 bg-transparent text-foreground"
                />
              </div>
              <p className="text-muted-foreground text-sm mb-4">
                Selected date: {date?.toLocaleDateString() || "None"}
              </p>
              <Button onClick={handleScheduleRequest} className="gradient-primary text-primary-foreground border-0 gap-2">
                <Calendar className="h-4 w-4" />
                Schedule Session Request
              </Button>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
