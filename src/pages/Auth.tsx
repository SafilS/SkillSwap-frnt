import { useState } from "react";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/contexts/AuthContext";
import { Zap, ArrowRight, Mail, Loader2, Chrome } from "lucide-react";

export default function Auth() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { signIn, signUp, signInWithGoogle } = useAuth();

  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [signupEmail, setSignupEmail] = useState("");
  const [signupPassword, setSignupPassword] = useState("");
  const [signupName, setSignupName] = useState("");
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const { error } = await signIn(loginEmail, loginPassword);
    setLoading(false);
    if (error) {
      toast({ title: "Sign in failed", description: error.message, variant: "destructive" });
    } else {
      toast({ title: "Welcome back! 👋", description: "You're now signed in." });
      navigate("/dashboard");
    }
  };

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!signupName.trim()) {
      toast({ title: "Name required", description: "Please enter your name.", variant: "destructive" });
      return;
    }
    setLoading(true);
    const { error } = await signUp(signupEmail, signupPassword, signupName);
    setLoading(false);
    if (error) {
      toast({ title: "Sign up failed", description: error.message, variant: "destructive" });
    } else {
      toast({
        title: "Account created! 🎉",
        description: "Check your email to confirm your account.",
      });
    }
  };

  const handleGoogle = async () => {
    setGoogleLoading(true);
    const { error } = await signInWithGoogle();
    setGoogleLoading(false);
    if (error) {
      toast({ title: "Google sign-in failed", description: error.message, variant: "destructive" });
    }
  };

  return (
    <div className="min-h-screen bg-background flex">
      {/* Left panel */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden flex-col justify-between p-12"
        style={{ background: "linear-gradient(135deg, hsl(174 91% 20%) 0%, hsl(239 60% 25%) 50%, hsl(222 50% 10%) 100%)" }}
      >
        {/* Decorative blobs */}
        <div className="absolute top-20 -left-10 h-64 w-64 rounded-full bg-primary/20 blur-3xl" />
        <div className="absolute bottom-20 right-10 h-48 w-48 rounded-full bg-secondary/20 blur-3xl" />

        <Link to="/" className="flex items-center gap-2.5 relative z-10">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary-foreground/15 backdrop-blur">
            <Zap className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="font-display text-xl font-800 text-primary-foreground">SkillSwap</span>
        </Link>

        <div className="relative z-10">
          <h2 className="font-display text-4xl font-800 text-primary-foreground mb-4 leading-tight">
            Your knowledge is someone's breakthrough
          </h2>
          <p className="text-primary-foreground/70 text-lg mb-8">
            Join thousands of learners who grow by sharing what they know.
          </p>

          <div className="bg-primary-foreground/10 backdrop-blur rounded-2xl p-5 border border-primary-foreground/15">
            <p className="text-primary-foreground/90 text-sm italic mb-3">
              "I traded my Python skills for Spanish lessons. Best decision ever — met amazing people!"
            </p>
            <div className="flex items-center gap-3">
              <img
                src="https://api.dicebear.com/7.x/avataaars/svg?seed=James"
                className="h-9 w-9 rounded-full bg-primary/20"
                alt="James"
              />
              <div>
                <div className="text-primary-foreground text-xs font-semibold">James Chen</div>
                <div className="text-primary-foreground/60 text-xs">Software Engineer · ⭐ 4.9</div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4 mt-8">
            {[["12K+", "Members"], ["380+", "Skills"], ["94%", "Satisfaction"]].map(([v, l]) => (
              <div key={l} className="text-center">
                <div className="font-display font-800 text-2xl text-primary-foreground">{v}</div>
                <div className="text-primary-foreground/50 text-xs">{l}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="text-primary-foreground/30 text-xs relative z-10">© 2026 SkillSwap</div>
      </div>

      {/* Right panel — form */}
      <div className="flex-1 flex items-center justify-center p-6 bg-background">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-md"
        >
          <div className="lg:hidden flex items-center gap-2 mb-8">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg gradient-primary">
              <Zap className="h-4 w-4 text-primary-foreground" />
            </div>
            <span className="font-display text-lg font-800 text-foreground">
              Skill<span className="text-gradient-primary">Swap</span>
            </span>
          </div>

          <Tabs defaultValue="login">
            <TabsList className="w-full mb-8 bg-muted/50 border border-border">
              <TabsTrigger value="login" className="flex-1">Sign In</TabsTrigger>
              <TabsTrigger value="signup" className="flex-1">Create Account</TabsTrigger>
            </TabsList>

            {/* LOGIN */}
            <TabsContent value="login">
              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <h1 className="font-display font-800 text-2xl text-foreground">Welcome back</h1>
                  <p className="text-muted-foreground text-sm mt-1">Sign in to your SkillSwap account</p>
                </div>

                <div className="space-y-3">
                  <div>
                    <Label htmlFor="email" className="text-sm font-medium text-foreground">Email</Label>
                    <Input id="email" type="email" placeholder="you@example.com" value={loginEmail}
                      onChange={(e) => setLoginEmail(e.target.value)} className="mt-1.5 bg-muted/50 border-border" required />
                  </div>
                  <div>
                    <div className="flex justify-between items-center">
                      <Label htmlFor="password" className="text-sm font-medium text-foreground">Password</Label>
                      <a href="#" className="text-xs text-primary hover:underline">Forgot password?</a>
                    </div>
                    <Input id="password" type="password" placeholder="••••••••" value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)} className="mt-1.5 bg-muted/50 border-border" required />
                  </div>
                </div>

                <Button type="submit" disabled={loading}
                  className="w-full gradient-primary text-primary-foreground border-0 shadow-sm gap-2 hover:opacity-90 glow-primary">
                  {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <><ArrowRight className="h-4 w-4" />Sign In</>}
                </Button>

                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-border" />
                  </div>
                  <div className="relative flex justify-center text-xs text-muted-foreground">
                    <span className="bg-background px-3">or continue with</span>
                  </div>
                </div>

                <Button type="button" variant="outline" onClick={handleGoogle} disabled={googleLoading}
                  className="w-full gap-2 border-border hover:border-primary/40 hover:bg-primary/5">
                  {googleLoading
                    ? <Loader2 className="h-4 w-4 animate-spin" />
                    : <><Chrome className="h-4 w-4" />Continue with Google</>
                  }
                </Button>
              </form>
            </TabsContent>

            {/* SIGNUP */}
            <TabsContent value="signup">
              <form onSubmit={handleSignup} className="space-y-4">
                <div>
                  <h1 className="font-display font-800 text-2xl text-foreground">Join SkillSwap</h1>
                  <p className="text-muted-foreground text-sm mt-1">Create your free account today</p>
                </div>

                <div className="space-y-3">
                  <div>
                    <Label htmlFor="name" className="text-sm font-medium text-foreground">Full Name</Label>
                    <Input id="name" placeholder="John Doe" value={signupName}
                      onChange={(e) => setSignupName(e.target.value)} className="mt-1.5 bg-muted/50 border-border" required />
                  </div>
                  <div>
                    <Label htmlFor="signup-email" className="text-sm font-medium text-foreground">Email</Label>
                    <Input id="signup-email" type="email" placeholder="you@example.com" value={signupEmail}
                      onChange={(e) => setSignupEmail(e.target.value)} className="mt-1.5 bg-muted/50 border-border" required />
                  </div>
                  <div>
                    <Label htmlFor="signup-password" className="text-sm font-medium text-foreground">Password</Label>
                    <Input id="signup-password" type="password" placeholder="Min 8 characters" value={signupPassword}
                      onChange={(e) => setSignupPassword(e.target.value)} className="mt-1.5 bg-muted/50 border-border" required minLength={8} />
                  </div>
                </div>

                <Button type="submit" disabled={loading}
                  className="w-full gradient-primary text-primary-foreground border-0 shadow-sm gap-2 hover:opacity-90 glow-primary">
                  {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <><Zap className="h-4 w-4" />Create Account</>}
                </Button>

                <p className="text-xs text-center text-muted-foreground">
                  By signing up you agree to our{" "}
                  <a href="#" className="text-primary hover:underline">Terms</a> and{" "}
                  <a href="#" className="text-primary hover:underline">Privacy Policy</a>
                </p>

                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-border" />
                  </div>
                  <div className="relative flex justify-center text-xs text-muted-foreground">
                    <span className="bg-background px-3">or sign up with</span>
                  </div>
                </div>

                <Button type="button" variant="outline" onClick={handleGoogle} disabled={googleLoading}
                  className="w-full gap-2 border-border hover:border-primary/40 hover:bg-primary/5">
                  {googleLoading
                    ? <Loader2 className="h-4 w-4 animate-spin" />
                    : <><Chrome className="h-4 w-4" />Continue with Google</>
                  }
                </Button>
              </form>
            </TabsContent>
          </Tabs>
        </motion.div>
      </div>
    </div>
  );
}
