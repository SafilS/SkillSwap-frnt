import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem,
  DropdownMenuSeparator, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useAuth } from "@/contexts/AuthContext";
import {
  LayoutDashboard, Search, MessageSquare, Calendar,
  Bell, Zap, LogIn, User, LogOut, Settings,
} from "lucide-react";

const navItems = [
  { href: "/discover", icon: Search, label: "Discover" },
  { href: "/dashboard", icon: LayoutDashboard, label: "Dashboard" },
  { href: "/messages", icon: MessageSquare, label: "Messages" },
];

export function Navbar() {
  const location = useLocation();
  const { user, profile, signOut } = useAuth();

  return (
    <nav className="sticky top-0 z-50 w-full glass-nav">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-6">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2.5">
          <motion.div
            className="flex h-8 w-8 items-center justify-center rounded-lg gradient-primary shadow-sm glow-primary"
            whileHover={{ scale: 1.05 }}
          >
            <Zap className="h-4 w-4 text-primary-foreground" />
          </motion.div>
          <span className="font-display text-lg font-800 text-foreground">
            Skill<span className="text-gradient-primary">Swap</span>
          </span>
        </Link>

        {/* Nav Links */}
        <div className="hidden md:flex items-center gap-1">
          {navItems.map(({ href, icon: Icon, label }) => {
            const active = location.pathname === href;
            return (
              <Link key={href} to={href}>
                <Button
                  variant="ghost"
                  size="sm"
                  className={`gap-2 font-medium transition-all ${
                    active
                      ? "text-primary bg-primary/10 hover:bg-primary/15"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {label}
                </Button>
              </Link>
            );
          })}
        </div>

        {/* Right */}
        <div className="flex items-center gap-2 sm:gap-3">
          {user ? (
            <>
              <Button variant="ghost" size="icon" className="relative text-muted-foreground hover:text-foreground">
                <Bell className="h-5 w-5" />
                <span className="absolute -top-0.5 -right-0.5 h-2 w-2 rounded-full bg-accent animate-pulse" />
              </Button>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Avatar className="h-8 w-8 cursor-pointer ring-2 ring-primary/30 hover:ring-primary/60 transition-all">
                    <AvatarImage src={profile?.avatar_url || `https://api.dicebear.com/7.x/avataaars/svg?seed=${user.email}`} />
                    <AvatarFallback className="gradient-primary text-primary-foreground text-xs font-semibold">
                      {(profile?.display_name || user.email || "U").slice(0, 2).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-48 bg-card border-border">
                  <div className="px-3 py-2">
                    <p className="text-sm font-semibold text-foreground">{profile?.display_name || "User"}</p>
                    <p className="text-xs text-muted-foreground truncate">{user.email}</p>
                  </div>
                  <DropdownMenuSeparator className="bg-border" />
                  <DropdownMenuItem asChild>
                    <Link to="/profile" className="gap-2 cursor-pointer text-foreground hover:text-primary">
                      <User className="h-4 w-4" /> My Profile
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link to="/dashboard" className="gap-2 cursor-pointer text-foreground hover:text-primary">
                      <LayoutDashboard className="h-4 w-4" /> Dashboard
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator className="bg-border" />
                  <DropdownMenuItem onClick={signOut} className="gap-2 cursor-pointer text-destructive hover:text-destructive">
                    <LogOut className="h-4 w-4" /> Sign Out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </>
          ) : (
            <Link to="/auth">
              <Button size="sm" className="gradient-primary text-primary-foreground border-0 shadow-sm hover:opacity-90 transition-opacity gap-1.5 glow-primary">
                <LogIn className="h-3.5 w-3.5" />
                Sign In
              </Button>
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}
