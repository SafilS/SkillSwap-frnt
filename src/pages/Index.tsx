import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Zap, Users, Star, ArrowRight, Sparkles, BookOpen, Repeat, Shield } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

const stats = [
  { value: "12K+", label: "Active Members" },
  { value: "380+", label: "Skills Listed" },
  { value: "94%", label: "Match Satisfaction" },
];

const features = [
  {
    icon: Sparkles,
    title: "AI Smart Matching",
    description: "Collaborative filtering connects you with the perfect skill partner based on mutual interests.",
    color: "text-secondary",
    bg: "bg-secondary/10 border-secondary/20",
  },
  {
    icon: Repeat,
    title: "Skill Exchange",
    description: "No money involved — you teach what you know, you learn what you want. Pure knowledge trade.",
    color: "text-primary",
    bg: "bg-primary/10 border-primary/20",
  },
  {
    icon: Shield,
    title: "Trust & Reviews",
    description: "Build credibility with verified reviews, session ratings, and a community trust score.",
    color: "text-accent",
    bg: "bg-accent/10 border-accent/20",
  },
  {
    icon: BookOpen,
    title: "Structured Learning",
    description: "Schedule sessions, track progress, and access AI-generated learning paths tailored to you.",
    color: "text-secondary",
    bg: "bg-secondary/10 border-secondary/20",
  },
];

const trendingSkills = [
  "Web Development", "Python", "UI/UX Design", "Data Science",
  "Photography", "Spanish", "Guitar", "Machine Learning",
  "Video Editing", "Public Speaking"
];

export default function Index() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden min-h-[90vh] flex items-center">
        {/* Background */}
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{ backgroundImage: `url(${heroBg})` }}
        />
        <div className="absolute inset-0 gradient-hero" />

        {/* Decorative orbs */}
        <div className="absolute top-20 right-[15%] h-64 w-64 rounded-full bg-primary/10 blur-3xl animate-float" />
        <div className="absolute bottom-20 left-[10%] h-48 w-48 rounded-full bg-secondary/10 blur-3xl animate-float" style={{ animationDelay: "1.5s" }} />

        <div className="container mx-auto px-4 sm:px-6 relative z-10">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Badge className="bg-accent/15 text-accent border border-accent/30 mb-6 px-3 py-1 text-sm font-medium gap-1.5">
                <Sparkles className="h-3.5 w-3.5" />
                AI-Powered Skill Matching is Live
              </Badge>
            </motion.div>

            <motion.h1
              className="font-display text-5xl sm:text-6xl lg:text-7xl font-800 text-foreground leading-[1.1] mb-6"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              Trade Skills,{" "}
              <span className="text-primary">Not Money</span>
            </motion.h1>

            <motion.p
              className="text-lg sm:text-xl text-muted-foreground mb-8 max-w-xl leading-relaxed font-body"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Connect with people who want to learn what you know — and know what you want to learn.
              No fees. Just genuine knowledge exchange.
            </motion.p>

            <motion.div
              className="flex flex-wrap gap-3"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <Link to="/discover">
                <Button size="lg" className="gradient-primary text-primary-foreground border-0 shadow-md hover:shadow-lg hover:opacity-90 transition-all text-base px-6 gap-2 group">
                  Explore Skills
                  <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
                </Button>
              </Link>
              <Link to="/auth">
                <Button size="lg" variant="outline" className="text-foreground border-2 border-border hover:border-primary/40 hover:bg-primary/5 text-base px-6 transition-all">
                  Join Free
                </Button>
              </Link>
            </motion.div>

            {/* Stats */}
            <motion.div
              className="flex flex-wrap gap-8 mt-12"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
              {stats.map(({ value, label }) => (
                <div key={label}>
                  <div className="font-display text-3xl font-800 text-primary">{value}</div>
                  <div className="text-sm text-muted-foreground font-body">{label}</div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Trending Skills Ticker */}
      <section className="border-y border-border/60 bg-card py-4 overflow-hidden">
        <div className="flex items-center gap-3 px-4">
          <div className="shrink-0 flex items-center gap-2 text-xs font-semibold text-primary uppercase tracking-widest">
            <Zap className="h-3.5 w-3.5" />
            Trending
          </div>
          <div className="flex flex-wrap gap-2">
            {trendingSkills.map((skill) => (
              <Link key={skill} to="/discover"
                className="text-xs px-2.5 py-1 rounded-full border border-border text-muted-foreground hover:bg-primary/5 hover:border-primary/40 hover:text-foreground transition-colors">
                {skill}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 container mx-auto px-4 sm:px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="font-display text-4xl font-800 text-foreground mb-4">
            Everything You Need to{" "}
            <span className="text-primary">Grow Together</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            A complete platform for knowledge exchange — from AI matching to session scheduling.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className={`rounded-2xl border p-6 ${feature.bg} transition-all hover:shadow-md`}
            >
              <div className={`inline-flex p-2.5 rounded-xl mb-4 ${feature.bg}`}>
                <feature.icon className={`h-5 w-5 ${feature.color}`} />
              </div>
              <h3 className="font-display font-700 text-foreground text-lg mb-2">{feature.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-20 px-4">
        <motion.div
          className="container mx-auto max-w-3xl text-center rounded-3xl gradient-primary p-12 shadow-lg"
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="inline-flex items-center gap-2 bg-primary-foreground/15 text-primary-foreground rounded-full px-3 py-1 text-sm mb-4">
            <Users className="h-4 w-4" />
            Join thousands of learners
          </div>
          <h2 className="font-display text-4xl font-800 text-primary-foreground mb-4">
            Start Your Skill Exchange Today
          </h2>
          <p className="text-primary-foreground/80 text-lg mb-8">
            Create your profile, list your skills, and let our AI find your perfect match.
          </p>
          <Link to="/auth">
            <Button size="lg" className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 transition-all font-semibold shadow-md px-8">
              Get Started — It's Free
            </Button>
          </Link>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8 text-center text-sm text-muted-foreground">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-center gap-2 mb-2">
            <div className="flex h-6 w-6 items-center justify-center rounded-md gradient-primary">
              <Zap className="h-3 w-3 text-primary-foreground" />
            </div>
            <span className="font-display font-700 text-foreground">
              Skill<span className="text-primary">Swap</span>
            </span>
          </div>
          <p>© 2026 SkillSwap. Knowledge has no price.</p>
        </div>
      </footer>
    </div>
  );
}
