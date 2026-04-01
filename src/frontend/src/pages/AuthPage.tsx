import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Dumbbell, Target, TrendingUp, Zap } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { useActor } from "../hooks/useActor";
import { useInternetIdentity } from "../hooks/useInternetIdentity";

interface AuthPageProps {
  mode: "login" | "onboarding";
  onComplete?: () => void;
}

export default function AuthPage({ mode, onComplete }: AuthPageProps) {
  const { login, isLoggingIn } = useInternetIdentity();
  const { actor } = useActor();
  const [username, setUsername] = useState("");
  const [age, setAge] = useState("");
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [fitnessGoal, setFitnessGoal] = useState("build_muscle");
  const [saving, setSaving] = useState(false);

  const handleOnboarding = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!actor || !username || !age || !weight || !height) return;
    setSaving(true);
    try {
      await actor.createProfile(
        username,
        BigInt(Number.parseInt(age)),
        Number.parseFloat(weight),
        Number.parseFloat(height),
        fitnessGoal,
      );
      toast.success("Profile created! Welcome to FitPulse.");
      onComplete?.();
    } catch {
      toast.error("Failed to create profile. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  if (mode === "login") {
    return (
      <div className="min-h-screen bg-background flex">
        <div className="hidden lg:flex flex-col justify-between w-1/2 bg-gradient-to-br from-background via-secondary to-background p-12 border-r border-border relative overflow-hidden">
          <div className="absolute inset-0 opacity-5" aria-hidden="true">
            <div className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full bg-primary blur-3xl" />
            <div className="absolute bottom-1/4 right-1/4 w-48 h-48 rounded-full bg-accent blur-3xl" />
          </div>
          <div className="flex items-center gap-3 relative z-10">
            <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center neon-glow-green">
              <Zap className="w-6 h-6 text-primary" />
            </div>
            <span className="font-display font-bold text-2xl">
              Fit<span className="text-primary">Pulse</span>
            </span>
          </div>
          <div className="relative z-10 space-y-8">
            <div>
              <h2 className="font-display text-4xl font-bold text-foreground leading-tight">
                Your 2026 Fitness
                <span className="block text-primary">Command Center</span>
              </h2>
              <p className="mt-4 text-muted-foreground text-lg">
                Track workouts, measure progress, and crush your fitness goals
                with AI-powered insights.
              </p>
            </div>
            <div className="space-y-4">
              {[
                {
                  icon: Dumbbell,
                  text: "Smart workout planner with 200+ exercises",
                },
                {
                  icon: TrendingUp,
                  text: "Real-time progress tracking & analytics",
                },
                {
                  icon: Target,
                  text: "Pre-built training programs for all levels",
                },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Icon className="w-4 h-4 text-primary" />
                  </div>
                  <span className="text-sm text-muted-foreground">{text}</span>
                </div>
              ))}
            </div>
          </div>
          <p className="text-xs text-muted-foreground relative z-10">
            Powered by Internet Computer
          </p>
        </div>

        <div className="flex-1 flex items-center justify-center p-8">
          <div className="w-full max-w-sm space-y-8">
            <div className="lg:hidden flex items-center gap-3 justify-center">
              <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center neon-glow-green">
                <Zap className="w-6 h-6 text-primary" />
              </div>
              <span className="font-display font-bold text-2xl">
                Fit<span className="text-primary">Pulse</span>
              </span>
            </div>
            <div className="text-center lg:text-left">
              <h1 className="font-display text-2xl font-bold">Welcome back</h1>
              <p className="text-muted-foreground mt-1 text-sm">
                Sign in with Internet Identity to continue
              </p>
            </div>
            <Button
              onClick={login}
              disabled={isLoggingIn}
              size="lg"
              className="w-full bg-primary text-primary-foreground font-semibold text-base shadow-neon-green hover:shadow-neon-green transition-all duration-300"
            >
              {isLoggingIn ? (
                <span className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin" />
                  Connecting...
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  <Zap className="w-5 h-5" />
                  Connect with Internet Identity
                </span>
              )}
            </Button>
            <p className="text-center text-xs text-muted-foreground">
              Secure, decentralized authentication. No password needed.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-8">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center neon-glow-green">
              <Zap className="w-6 h-6 text-primary" />
            </div>
            <span className="font-display font-bold text-2xl">
              Fit<span className="text-primary">Pulse</span>
            </span>
          </div>
          <h1 className="font-display text-2xl font-bold">
            Set up your profile
          </h1>
          <p className="text-muted-foreground text-sm mt-1">
            Tell us about yourself to get started
          </p>
        </div>

        <form
          onSubmit={handleOnboarding}
          className="space-y-4 glass rounded-2xl p-6"
        >
          <div className="space-y-2">
            <Label>Username</Label>
            <Input
              placeholder="e.g. ironmike"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              className="bg-secondary border-secondary"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-2">
              <Label>Age</Label>
              <Input
                type="number"
                placeholder="25"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                required
                className="bg-secondary border-secondary"
                min="10"
                max="100"
              />
            </div>
            <div className="space-y-2">
              <Label>Weight (kg)</Label>
              <Input
                type="number"
                placeholder="75"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                required
                className="bg-secondary border-secondary"
                min="20"
                max="300"
                step="0.1"
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label>Height (cm)</Label>
            <Input
              type="number"
              placeholder="175"
              value={height}
              onChange={(e) => setHeight(e.target.value)}
              required
              className="bg-secondary border-secondary"
              min="100"
              max="250"
            />
          </div>
          <div className="space-y-2">
            <Label>Fitness Goal</Label>
            <Select value={fitnessGoal} onValueChange={setFitnessGoal}>
              <SelectTrigger className="bg-secondary border-secondary">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="build_muscle">Build Muscle</SelectItem>
                <SelectItem value="lose_weight">Lose Weight</SelectItem>
                <SelectItem value="increase_strength">
                  Increase Strength
                </SelectItem>
                <SelectItem value="improve_endurance">
                  Improve Endurance
                </SelectItem>
                <SelectItem value="stay_fit">Stay Fit</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <Button
            type="submit"
            disabled={saving}
            className="w-full bg-primary text-primary-foreground font-semibold shadow-neon-green"
          >
            {saving ? "Creating profile..." : "Start Training"}
          </Button>
        </form>
      </div>
    </div>
  );
}
