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
import { useState } from "react";

const MOCK_PROFILE = {
  id: "1",
  name: "Aisha Patel",
  bio: "Machine learning engineer passionate about making AI accessible. I love teaching Python and data science, and I'm eager to improve my creative skills.",
  location: "San Francisco, CA",
  trustScore: 4.9,
  reviewCount: 38,
  sessionsCompleted: 52,
  avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Aisha",
  availability: ["Mon evenings", "Sat & Sun"],
  offering: [
    { name: "Python", level: 90, category: "Tech" },
    { name: "Data Science", level: 85, category: "Tech" },
    { name: "Machine Learning", level: 80, category: "Tech" },
    { name: "SQL", level: 75, category: "Tech" },
  ],
  learning: [
    { name: "UI/UX Design", level: 20, category: "Design" },
    { name: "Photography", level: 15, category: "Arts" },
    { name: "Spanish", level: 10, category: "Language" },
  ],
  reviews: [
    {
      name: "James Chen",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=James",
      rating: 5,
      text: "Aisha explained Python concepts brilliantly! Her teaching style is patient and clear. Highly recommend!",
      skill: "Python",
      date: "2 weeks ago",
    },
    {
      name: "Sophie Laurent",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sophie",
      rating: 5,
      text: "Amazing session on data visualization. I learned more in 2 hours than in weeks of self-study.",
      skill: "Data Science",
      date: "1 month ago",
    },
  ],
};

const levelColors: Record<string, string> = {
  Tech: "text-secondary",
  Design: "text-primary",
  Arts: "text-accent",
  Language: "text-primary",
};

export default function Profile() {
  const p = MOCK_PROFILE;
  const [date, setDate] = useState<Date | null>(new Date());
  
  const handleScheduleRequest = () => {
    alert(`Exchange request sent for ${date?.toLocaleDateString()}`);
  };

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
                <div className="space-y-4">
                  {p.offering.map((skill) => (
                    <div key={skill.name}>
                      <div className="flex justify-between items-center mb-1.5">
                        <span className="text-sm font-medium text-foreground">{skill.name}</span>
                        <span className={`text-xs font-semibold ${levelColors[skill.category]}`}>
                          {skill.level}%
                        </span>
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
                <div className="space-y-4">
                  {p.learning.map((skill) => (
                    <div key={skill.name}>
                      <div className="flex justify-between items-center mb-1.5">
                        <span className="text-sm font-medium text-foreground">{skill.name}</span>
                        <span className="text-xs font-semibold text-muted-foreground">
                          {skill.level < 30 ? "Beginner" : skill.level < 60 ? "Intermediate" : "Advanced"}
                        </span>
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
