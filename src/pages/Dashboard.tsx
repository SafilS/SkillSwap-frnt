import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { Progress } from "@/components/ui/progress";
import {
  LayoutDashboard, Sparkles, MessageSquare, Calendar, User,
  ArrowRightLeft, Clock, Send, CheckCircle, BookOpen, Award,
  ChevronRight, Search, Star, Loader2, Zap,
} from "lucide-react";

const NAV_ITEMS = [
  { id: "overview", icon: LayoutDashboard, label: "Overview" },
  { id: "matches", icon: Sparkles, label: "AI Matches" },
  { id: "requests", icon: ArrowRightLeft, label: "Requests" },
  { id: "messages", icon: MessageSquare, label: "Messages" },
  { id: "profile", icon: User, label: "My Profile" },
];

interface Message {
  id: string;
  conversation_id: string;
  sender_id: string;
  content: string;
  created_at: string;
}

interface Conversation {
  id: string;
  participant_a_id: string;
  participant_b_id: string;
  last_message_at: string;
  other_profile?: {
    display_name: string;
    avatar_url: string | null;
    user_id: string;
  };
  last_message?: string;
}

interface SkillMatch {
  id: string;
  user_a_id: string;
  user_b_id: string;
  match_score: number;
  match_reasons: string[];
  ai_analysis: string;
  other_profile?: {
    display_name: string;
    avatar_url: string | null;
    user_id: string;
    trust_score: number;
  };
}

export default function Dashboard() {
  const { user, profile, session } = useAuth();
  const { toast } = useToast();
  const [activeNav, setActiveNav] = useState("overview");

  // Messages state
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [activeConversation, setActiveConversation] = useState<Conversation | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [chatInput, setChatInput] = useState("");
  const [sendingMsg, setSendingMsg] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Matches state
  const [matches, setMatches] = useState<SkillMatch[]>([]);
  const [loadingMatches, setLoadingMatches] = useState(false);
  const [allProfiles, setAllProfiles] = useState<any[]>([]);

  // Requests
  const [exchangeRequests, setExchangeRequests] = useState<{sent: any[], received: any[]}>({ sent: [], received: [] });

  // Sessions
  const [sessions, setSessions] = useState<any[]>([]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  // Load conversations
  useEffect(() => {
    if (!user) return;
    loadConversations();
  }, [user]);

  // Load sessions and requests
  useEffect(() => {
    if (!user) return;
    loadSessions();
    loadRequests();
  }, [user]);

  const loadRequests = async () => {
    if (!session?.access_token) return;
    try {
      const res = await fetch("http://localhost:5000/api/exchanges", {
        headers: { Authorization: `Bearer ${session.access_token}` }
      });
      if (res.ok) {
        const data = await res.json();
        setExchangeRequests(data);
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleRequestSwap = async (receiverId: string) => {
    if (!session?.access_token) return;
    
    // Quick MVP prompt for details
    const skillOffered = window.prompt("What skill are you offering to teach?", "React JS");
    if (!skillOffered) return;
    const skillRequested = window.prompt("What skill do you want to learn from them?", "UI Design");
    if (!skillRequested) return;
    const dateStr = window.prompt("When would you like to schedule this? (e.g., Tomorrow at 5 PM)", "Tomorrow at 5 PM");
    
    try {
      const res = await fetch("http://localhost:5000/api/exchanges", {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          Authorization: `Bearer ${session.access_token}` 
        },
        body: JSON.stringify({
          receiverId,
          skillOffered,
          skillRequested,
          message: `Proposed Time: ${dateStr}`
        })
      });
      if (res.ok) {
        toast({ title: "Exchange request sent!" });
        loadRequests();
      } else {
        const err = await res.json();
        toast({ title: "Failed to request", description: err.error, variant: "destructive" });
      }
    } catch (e) {
      toast({ title: "Error", variant: "destructive" });
    }
  };

  const handleRespondRequest = async (id: string, status: 'accepted' | 'rejected') => {
    if (!session?.access_token) return;
    try {
      const res = await fetch(`http://localhost:5000/api/exchanges/${id}`, {
        method: "PUT",
        headers: { 
          "Content-Type": "application/json",
          Authorization: `Bearer ${session.access_token}` 
        },
        body: JSON.stringify({ status })
      });
      if (res.ok) {
        toast({ title: `Request ${status}` });
        loadRequests();
      }
    } catch (e) {
      toast({ title: "Error", variant: "destructive" });
    }
  };

  // Real-time messages subscription removed temporarily
  // Load conversations
  useEffect(() => {
    if (!user) return;
    loadConversations();
  }, [user]);

  // Load sessions
  useEffect(() => {
    if (!user) return;
    loadSessions();
  }, [user]);

  // Load matches when tab opens
  useEffect(() => {
    if (activeNav === "matches" && user) {
      loadMatches();
    }
  }, [activeNav, user]);

  const loadConversations = async () => {
    // Mocking conversations until Node.js messaging route is ready
    setConversations([]);
  };



  const loadMessages = async (convId: string) => {
    // Mocking messages
    setMessages([]);
  };

  const loadSessions = async () => {
    // Mocking sessions
    setSessions([]);
  };

  const loadMatches = async () => {
    if (!user || !session) return;
    setLoadingMatches(true);

    try {
      // Fetch matches from the new Node.js backend instead of Supabase
      const response = await fetch(`http://localhost:5000/api/matches/${user.id}`, {
        headers: { Authorization: `Bearer ${session.access_token}` }
      });
      if (response.ok) {
        const matchData = await response.json();
        setMatches(matchData);
      } else {
        console.error("Failed to load matches from backend");
      }
    } catch (error) {
      console.error("Error connecting to backend:", error);
    } finally {
      setLoadingMatches(false);
    }
  };

  const sendMessage = async () => {
    if (!chatInput.trim() || !activeConversation || !user) return;
    // Mocking send message
    toast({ title: "Message sent", description: "This is a placeholder" });
    setChatInput("");
  };

  const startConversation = async (otherUserId: string) => {
    // Mocking start conversation
    setActiveNav("messages");
  };

  const stats = [
    { label: "Active Exchanges", value: matches.filter(m => m.match_score > 70).length.toString(), icon: ArrowRightLeft, color: "text-primary", bg: "bg-primary/10" },
    { label: "Sessions Done", value: profile?.sessions_completed?.toString() || "0", icon: CheckCircle, color: "text-primary", bg: "bg-primary/10" },
    { label: "AI Matches", value: matches.length.toString(), icon: Sparkles, color: "text-secondary", bg: "bg-secondary/10" },
    { label: "Trust Score", value: profile?.trust_score ? profile.trust_score.toFixed(1) : "–", icon: Star, color: "text-accent", bg: "bg-accent/10" },
  ];

  return (
    <div className="flex h-[calc(100vh-64px)] bg-background overflow-hidden">
      {/* Sidebar */}
      <aside className="w-56 shrink-0 border-r border-sidebar-border flex flex-col" style={{ background: "hsl(var(--sidebar-background))" }}>
        <div className="p-4 border-b border-sidebar-border">
          <div className="flex items-center gap-3">
            <Avatar className="h-9 w-9 ring-2 ring-primary/30">
              <AvatarImage src={profile?.avatar_url || `https://api.dicebear.com/7.x/avataaars/svg?seed=${user?.email}`} />
              <AvatarFallback className="gradient-primary text-primary-foreground text-xs">
                {(profile?.display_name || "U").slice(0, 2).toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <div>
              <div className="text-sm font-semibold text-sidebar-foreground font-display truncate max-w-[100px]">
                {profile?.display_name || "Loading..."}
              </div>
              <div className="flex items-center gap-1">
                <Award className="h-3 w-3 text-accent" />
                <span className="text-xs text-accent font-medium">
                  {profile?.trust_score ? `${profile.trust_score.toFixed(1)} Trust` : "New Member"}
                </span>
              </div>
            </div>
          </div>
        </div>

        <nav className="flex-1 p-3 space-y-1">
          {NAV_ITEMS.map(({ id, icon: Icon, label }) => (
            <button
              key={id}
              onClick={() => setActiveNav(id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                activeNav === id
                  ? "bg-primary text-primary-foreground shadow-sm glow-primary"
                  : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
              }`}
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span>{label}</span>
            </button>
          ))}
        </nav>

        <div className="p-3 border-t border-sidebar-border">
          <Link to="/discover">
            <Button size="sm" className="w-full gradient-primary text-primary-foreground border-0 gap-2 text-xs hover:opacity-90">
              <Search className="h-3.5 w-3.5" />
              Find Matches
            </Button>
          </Link>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 overflow-y-auto">

        {/* OVERVIEW */}
        {activeNav === "overview" && (
          <div className="p-6 space-y-6">
            <div>
              <h1 className="font-display font-800 text-2xl text-foreground">
                Good morning, {profile?.display_name?.split(" ")[0] || "there"} 👋
              </h1>
              <p className="text-muted-foreground text-sm mt-1">Here's your skill exchange activity.</p>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {stats.map(({ label, value, icon: Icon, color, bg }) => (
                <motion.div key={label} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
                  className="bg-card rounded-xl border border-border shadow-card p-4">
                  <div className={`inline-flex p-2 rounded-lg ${bg} mb-2`}>
                    <Icon className={`h-4 w-4 ${color}`} />
                  </div>
                  <div className={`font-display font-800 text-2xl ${color}`}>{value}</div>
                  <div className="text-xs text-muted-foreground">{label}</div>
                </motion.div>
              ))}
            </div>

            {/* Upcoming sessions */}
            <div>
              <h2 className="font-display font-700 text-base text-foreground mb-3 flex items-center gap-2">
                <Calendar className="h-4 w-4 text-primary" /> Upcoming Sessions
              </h2>
              {sessions.length === 0 ? (
                <div className="bg-card rounded-xl border border-border p-6 text-center text-muted-foreground text-sm">
                  No upcoming sessions. <Link to="/discover" className="text-primary hover:underline">Find a match</Link> to schedule one!
                </div>
              ) : (
                <div className="space-y-3">
                  {sessions.map((s) => (
                    <div key={s.id} className="bg-card rounded-xl border border-border shadow-card p-4 flex items-center gap-4">
                      <div className="text-center bg-primary/10 rounded-xl p-3 min-w-[52px]">
                        <div className="font-display font-800 text-primary text-lg leading-none">
                          {new Date(s.scheduled_at).getDate()}
                        </div>
                        <div className="text-xs text-primary font-medium">
                          {new Date(s.scheduled_at).toLocaleString("en", { month: "short" }).toUpperCase()}
                        </div>
                      </div>
                      <div className="flex-1">
                        <div className="font-semibold text-sm text-foreground">{s.skill_name}</div>
                        <div className="text-xs text-muted-foreground flex items-center gap-1 mt-0.5">
                          <Clock className="h-3 w-3" />
                          {new Date(s.scheduled_at).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                        </div>
                      </div>
                      <Badge className={s.teacher_id === user?.id ? "skill-tag-offer" : "skill-tag-want"}>
                        {s.teacher_id === user?.id ? "Teaching" : "Learning"}
                      </Badge>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* AI Matches preview */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <h2 className="font-display font-700 text-base text-foreground flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-secondary" /> AI Matches
                </h2>
                <button className="text-xs text-primary hover:underline flex items-center gap-1"
                  onClick={() => setActiveNav("matches")}>
                  View all <ChevronRight className="h-3 w-3" />
                </button>
              </div>
              {matches.length === 0 ? (
                <div className="bg-card rounded-xl border border-border p-5 text-center text-muted-foreground text-sm">
                  <Sparkles className="h-6 w-6 mx-auto mb-2 text-secondary opacity-50" />
                  <button onClick={() => setActiveNav("matches")} className="text-primary hover:underline font-medium">
                    Run AI Matching
                  </button> to find your best skill partners
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {matches.slice(0, 3).map((m) => (
                    <div key={m.id} className="bg-card rounded-xl border border-border p-3 flex items-center gap-3">
                      <Avatar className="h-9 w-9">
                        <AvatarImage src={m.other_profile?.avatar_url || `https://api.dicebear.com/7.x/avataaars/svg?seed=${m.other_profile?.user_id}`} />
                        <AvatarFallback className="text-xs gradient-primary text-primary-foreground">
                          {(m.other_profile?.display_name || "U").slice(0, 2)}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-semibold text-foreground truncate">{m.other_profile?.display_name}</div>
                        <div className="text-xs text-muted-foreground">{m.match_reasons?.[0] || "Skill compatibility"}</div>
                      </div>
                      <div className="font-display font-800 text-sm text-primary">{Math.round(m.match_score)}%</div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* AI MATCHES */}
        {activeNav === "matches" && (
          <div className="p-6">
            <div className="flex items-center justify-between mb-2">
              <h1 className="font-display font-800 text-2xl text-foreground">AI Matches</h1>
              <Button
                size="sm"
                onClick={loadMatches}
                disabled={loadingMatches}
                className="gradient-secondary text-secondary-foreground border-0 gap-2 hover:opacity-90 text-xs"
              >
                {loadingMatches ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Sparkles className="h-3.5 w-3.5" />}
                {loadingMatches ? "Analyzing..." : "Re-run AI Match"}
              </Button>
            </div>
            <p className="text-muted-foreground text-sm mb-6">Ranked by mutual skill compatibility.</p>

            {loadingMatches && (
              <div className="text-center py-16">
                <Sparkles className="h-10 w-10 text-secondary mx-auto mb-3 animate-pulse" />
                <p className="text-muted-foreground font-medium">AI analyzing skill compatibility...</p>
                <p className="text-muted-foreground text-sm mt-1">Using collaborative filtering & NLP</p>
              </div>
            )}

            {!loadingMatches && matches.length === 0 && (
              <div className="text-center py-16 bg-card rounded-2xl border border-border">
                <Sparkles className="h-12 w-12 text-secondary mx-auto mb-3 opacity-40" />
                <p className="font-display font-700 text-foreground mb-2">No matches yet</p>
                <p className="text-muted-foreground text-sm mb-4">Add skills to your profile, then run AI matching</p>
                <Button onClick={loadMatches} className="gradient-secondary text-secondary-foreground border-0 gap-2">
                  <Sparkles className="h-4 w-4" /> Find My Matches
                </Button>
              </div>
            )}

            <div className="space-y-4">
              {matches.map((m, i) => (
                <motion.div key={m.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08 }}
                  className="bg-card rounded-2xl border border-border shadow-card p-5">
                  <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                    <Avatar className="h-12 w-12 ring-2 ring-primary/20">
                      <AvatarImage src={m.other_profile?.avatar_url || `https://api.dicebear.com/7.x/avataaars/svg?seed=${m.other_profile?.user_id}`} />
                      <AvatarFallback className="gradient-primary text-primary-foreground">
                        {(m.other_profile?.display_name || "U").slice(0, 2)}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-display font-700 text-foreground">{m.other_profile?.display_name}</span>
                        {m.other_profile?.trust_score > 0 && (
                          <div className="flex items-center gap-1 text-xs text-accent">
                            <Star className="h-3 w-3 fill-accent" />
                            {m.other_profile.trust_score.toFixed(1)}
                          </div>
                        )}
                      </div>
                      <p className="text-xs text-muted-foreground">{m.ai_analysis || "Compatible skill profiles"}</p>
                      {m.match_reasons && m.match_reasons.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 mt-2">
                          {m.match_reasons.slice(0, 3).map((r, i) => (
                            <span key={i} className="text-xs bg-secondary/10 text-secondary border border-secondary/20 px-2 py-0.5 rounded-full">{r}</span>
                          ))}
                        </div>
                      )}
                    </div>
                    <div className="flex flex-col items-end gap-3 shrink-0">
                      <div className="text-center">
                        <div className="font-display font-800 text-2xl text-gradient-primary">{Math.round(m.match_score)}%</div>
                        <div className="text-xs text-muted-foreground">match</div>
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline"
                          onClick={() => handleRequestSwap(m.other_profile!.user_id)}
                          className="gap-1.5 text-xs border-border hover:border-primary/40">
                          <ArrowRightLeft className="h-3.5 w-3.5" /> Request Swap
                        </Button>
                        <Link to={`/profile/${m.other_profile?.user_id}`}>
                          <Button size="sm" className="gradient-primary text-primary-foreground border-0 text-xs hover:opacity-90">
                            Profile
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* REQUESTS */}
        {activeNav === "requests" && (
          <div className="p-6">
            <h1 className="font-display font-800 text-2xl text-foreground mb-4">Skill Exchange Requests</h1>
            
            <div className="space-y-6">
              <div>
                <h2 className="text-lg font-bold mb-3 flex items-center gap-2">
                  <ArrowRightLeft className="w-5 h-5 text-primary" /> Received Requests
                </h2>
                {exchangeRequests.received.length === 0 ? (
                  <p className="text-muted-foreground text-sm">No pending requests received.</p>
                ) : (
                  <div className="space-y-3">
                    {exchangeRequests.received.map((req) => (
                      <div key={req._id} className="bg-card rounded-xl border border-border p-4 flex items-center justify-between">
                        <div>
                          <p className="font-bold">{req.senderId?.displayName || "Unknown User"}</p>
                          <p className="text-sm text-muted-foreground">Wants to learn your {req.skillRequested}</p>
                          <p className="text-sm text-primary">Offers to teach you {req.skillOffered}</p>
                          <Badge variant="outline" className="mt-2">{req.status}</Badge>
                        </div>
                        {req.status === 'pending' && (
                          <div className="flex gap-2">
                            <Button size="sm" onClick={() => handleRespondRequest(req._id, 'accepted')} className="bg-green-600 hover:bg-green-700">Accept</Button>
                            <Button size="sm" variant="destructive" onClick={() => handleRespondRequest(req._id, 'rejected')}>Reject</Button>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div>
                <h2 className="text-lg font-bold mb-3 flex items-center gap-2">
                  <Send className="w-5 h-5 text-secondary" /> Sent Requests
                </h2>
                {exchangeRequests.sent.length === 0 ? (
                  <p className="text-muted-foreground text-sm">You haven't sent any requests.</p>
                ) : (
                  <div className="space-y-3">
                    {exchangeRequests.sent.map((req) => (
                      <div key={req._id} className="bg-card rounded-xl border border-border p-4 flex items-center justify-between">
                        <div>
                          <p className="font-bold">To: {req.receiverId?.displayName || "Unknown User"}</p>
                          <p className="text-sm text-muted-foreground">You asked to learn {req.skillRequested}</p>
                          <Badge variant="outline" className="mt-2">{req.status}</Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* REAL-TIME MESSAGES */}
        {activeNav === "messages" && (
          <div className="flex h-full">
            {/* Conversations list */}
            <div className="w-64 border-r border-border flex flex-col bg-card/50">
              <div className="p-3 border-b border-border">
                <h2 className="font-display font-700 text-sm text-foreground">Messages</h2>
              </div>
              <div className="flex-1 overflow-y-auto">
                {conversations.length === 0 ? (
                  <div className="p-4 text-center text-xs text-muted-foreground">
                    No conversations yet. Match with someone to start chatting!
                  </div>
                ) : (
                  conversations.map((conv) => (
                    <button
                      key={conv.id}
                      onClick={() => setActiveConversation(conv)}
                      className={`w-full flex items-start gap-3 p-3 hover:bg-muted/30 border-b border-border/40 transition-colors text-left ${
                        activeConversation?.id === conv.id ? "bg-primary/10 border-l-2 border-l-primary" : ""
                      }`}
                    >
                      <Avatar className="h-8 w-8 shrink-0">
                        <AvatarImage src={conv.other_profile?.avatar_url || `https://api.dicebear.com/7.x/avataaars/svg?seed=${conv.other_profile?.user_id}`} />
                        <AvatarFallback className="text-xs gradient-primary text-primary-foreground">
                          {(conv.other_profile?.display_name || "U").slice(0, 2)}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <div className="text-xs font-semibold text-foreground truncate">{conv.other_profile?.display_name || "User"}</div>
                        <p className="text-xs text-muted-foreground truncate mt-0.5">{conv.last_message || "No messages yet"}</p>
                      </div>
                    </button>
                  ))
                )}
              </div>
            </div>

            {/* Chat area */}
            <div className="flex-1 flex flex-col">
              {activeConversation ? (
                <>
                  {/* Chat header */}
                  <div className="p-4 border-b border-border flex items-center gap-3 bg-card/30">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src={activeConversation.other_profile?.avatar_url || `https://api.dicebear.com/7.x/avataaars/svg?seed=${activeConversation.other_profile?.user_id}`} />
                      <AvatarFallback className="text-xs">U</AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="text-sm font-semibold text-foreground">
                        {activeConversation.other_profile?.display_name || "User"}
                      </div>
                      <div className="text-xs flex items-center gap-1 text-primary">
                        <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
                        Skill exchange partner
                      </div>
                    </div>
                    <div className="ml-auto">
                      <Button size="sm" variant="outline" className="gap-1.5 text-xs border-border hover:border-primary/40">
                        <Calendar className="h-3.5 w-3.5" /> Schedule Session
                      </Button>
                    </div>
                  </div>

                  {/* Messages */}
                  <div className="flex-1 p-4 space-y-3 overflow-y-auto">
                    {messages.length === 0 && (
                      <div className="text-center py-8 text-muted-foreground text-sm">
                        <MessageSquare className="h-8 w-8 mx-auto mb-2 opacity-30" />
                        Say hello to start your skill exchange!
                      </div>
                    )}
                    {messages.map((msg) => {
                      const isMe = msg.sender_id === user?.id;
                      return (
                        <motion.div
                          key={msg.id}
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          className={`flex gap-2 ${isMe ? "justify-end" : ""}`}
                        >
                          {!isMe && (
                            <Avatar className="h-7 w-7 shrink-0">
                              <AvatarImage src={activeConversation.other_profile?.avatar_url || `https://api.dicebear.com/7.x/avataaars/svg?seed=${activeConversation.other_profile?.user_id}`} />
                              <AvatarFallback className="text-xs">U</AvatarFallback>
                            </Avatar>
                          )}
                          <div className={`rounded-2xl px-4 py-2.5 max-w-xs ${
                            isMe
                              ? "gradient-primary rounded-tr-sm text-primary-foreground"
                              : "bg-muted rounded-tl-sm text-foreground"
                          }`}>
                            <p className="text-sm">{msg.content}</p>
                            <span className={`text-xs mt-1 block ${isMe ? "text-primary-foreground/60" : "text-muted-foreground"}`}>
                              {new Date(msg.created_at).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                            </span>
                          </div>
                        </motion.div>
                      );
                    })}
                    <div ref={messagesEndRef} />
                  </div>

                  {/* Input */}
                  <div className="p-4 border-t border-border bg-card/30">
                    <div className="flex gap-2">
                      <Input
                        placeholder="Type a message..."
                        value={chatInput}
                        onChange={(e) => setChatInput(e.target.value)}
                        onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); sendMessage(); } }}
                        className="flex-1 bg-muted/50 border-border focus-visible:ring-primary/30"
                      />
                      <Button
                        size="icon"
                        onClick={sendMessage}
                        disabled={!chatInput.trim() || sendingMsg}
                        className="gradient-primary text-primary-foreground border-0 shrink-0 hover:opacity-90"
                      >
                        {sendingMsg ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
                      </Button>
                    </div>
                  </div>
                </>
              ) : (
                <div className="flex-1 flex flex-col items-center justify-center text-muted-foreground">
                  <MessageSquare className="h-12 w-12 mb-3 opacity-20" />
                  <p className="font-medium text-foreground">Select a conversation</p>
                  <p className="text-sm mt-1">or match with someone to start chatting</p>
                  <Link to="/discover" className="mt-4">
                    <Button size="sm" className="gradient-primary text-primary-foreground border-0 gap-2">
                      <Search className="h-4 w-4" /> Find Partners
                    </Button>
                  </Link>
                </div>
              )}
            </div>
          </div>
        )}

        {/* SCHEDULE */}
        {activeNav === "schedule" && (
          <div className="p-6">
            <h1 className="font-display font-800 text-2xl text-foreground mb-2">Schedule</h1>
            <p className="text-muted-foreground text-sm mb-6">Your upcoming learning sessions.</p>
            {sessions.length === 0 ? (
              <div className="bg-card rounded-2xl border border-border shadow-card p-12 text-center">
                <Calendar className="h-12 w-12 text-muted-foreground mx-auto mb-3 opacity-30" />
                <h3 className="font-display font-700 text-foreground mb-2">No sessions scheduled</h3>
                <p className="text-muted-foreground text-sm mb-4">Match with someone and schedule a learning session.</p>
                <Link to="/discover">
                  <Button className="gradient-primary text-primary-foreground border-0 gap-2">
                    <Search className="h-4 w-4" /> Find Partners
                  </Button>
                </Link>
              </div>
            ) : (
              <div className="space-y-4">
                {sessions.map((s, i) => (
                  <motion.div key={s.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
                    className="bg-card rounded-2xl border border-border shadow-card p-5 flex items-center gap-4">
                    <div className="text-center bg-primary/10 rounded-xl p-3 min-w-[56px]">
                      <div className="font-display font-800 text-primary text-xl leading-none">{new Date(s.scheduled_at).getDate()}</div>
                      <div className="text-xs text-primary font-medium">{new Date(s.scheduled_at).toLocaleString("en", { month: "short" }).toUpperCase()}</div>
                    </div>
                    <div className="flex-1">
                      <div className="font-semibold text-sm text-foreground">{s.skill_name}</div>
                      <div className="text-xs text-muted-foreground mt-0.5 flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {new Date(s.scheduled_at).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })} · {s.duration_minutes}min
                      </div>
                    </div>
                    <Badge className={s.teacher_id === user?.id ? "skill-tag-offer" : "skill-tag-want"}>
                      {s.teacher_id === user?.id ? "Teaching" : "Learning"}
                    </Badge>
                    <Button size="sm" className="gradient-primary text-primary-foreground border-0 text-xs hover:opacity-90">Join</Button>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* PROFILE */}
        {activeNav === "profile" && (
          <div className="p-6">
            <h1 className="font-display font-800 text-2xl text-foreground mb-6">My Profile</h1>
            <Link to="/profile">
              <Button className="gradient-primary text-primary-foreground border-0 gap-2 hover:opacity-90">
                <User className="h-4 w-4" /> Edit Full Profile
              </Button>
            </Link>
          </div>
        )}
      </main>
    </div>
  );
}
