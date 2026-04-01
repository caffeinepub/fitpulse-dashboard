import { cn } from "@/lib/utils";
import { useQuery } from "@tanstack/react-query";
import {
  Award,
  Clock,
  Flame,
  Footprints,
  Heart,
  Star,
  Trophy,
  Zap,
} from "lucide-react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useActor } from "../hooks/useActor";

const weeklyData = [
  { day: "Mon", calories: 320 },
  { day: "Tue", calories: 450 },
  { day: "Wed", calories: 280 },
  { day: "Thu", calories: 510 },
  { day: "Fri", calories: 390 },
  { day: "Sat", calories: 620 },
  { day: "Sun", calories: 180 },
];

const heartRateData = Array.from({ length: 24 }, (_, i) => ({
  hour: `${i}:00`,
  bpm: 60 + Math.floor(Math.sin(i * 0.5) * 20 + Math.random() * 15),
}));

const badges = [
  { icon: Zap, label: "First Workout", earned: true },
  { icon: Trophy, label: "7-Day Streak", earned: true },
  { icon: Star, label: "50 Workouts", earned: false },
  { icon: Award, label: "100 Workouts", earned: false },
];

function StatCard({
  icon: Icon,
  label,
  value,
  unit,
  trend,
  color = "primary",
}: {
  icon: React.ElementType;
  label: string;
  value: string | number;
  unit: string;
  trend?: string;
  color?: string;
}) {
  return (
    <div className="glass rounded-2xl p-5 neon-border-hover">
      <div className="flex items-center justify-between mb-3">
        <div
          className={cn(
            "w-10 h-10 rounded-xl flex items-center justify-center",
            color === "primary" ? "bg-primary/15" : "bg-accent/15",
          )}
        >
          <Icon
            className={cn(
              "w-5 h-5",
              color === "primary" ? "text-primary" : "text-accent",
            )}
          />
        </div>
        {trend && (
          <span className="text-xs text-primary bg-primary/10 px-2 py-0.5 rounded-full">
            {trend}
          </span>
        )}
      </div>
      <p className="text-2xl font-bold font-display">{value}</p>
      <p className="text-xs text-muted-foreground mt-0.5">
        {unit} · {label}
      </p>
    </div>
  );
}

function CircularProgress({
  label,
  value,
  target,
  colorClass,
}: { label: string; value: number; target: number; colorClass: string }) {
  const pct = Math.min(100, (value / target) * 100);
  const r = 28;
  const circ = 2 * Math.PI * r;
  const dash = (pct / 100) * circ;

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative w-16 h-16">
        <svg className="w-16 h-16 -rotate-90" aria-hidden="true">
          <circle
            cx="32"
            cy="32"
            r={r}
            stroke="currentColor"
            strokeWidth="4"
            fill="none"
            className="text-muted"
          />
          <circle
            cx="32"
            cy="32"
            r={r}
            stroke="currentColor"
            strokeWidth="4"
            fill="none"
            strokeDasharray={`${dash} ${circ}`}
            strokeLinecap="round"
            className={colorClass}
          />
        </svg>
        <span
          className="absolute inset-0 flex items-center justify-center text-xs font-bold"
          aria-label={`${label}: ${Math.round(pct)}%`}
        >
          {Math.round(pct)}%
        </span>
      </div>
      <span className="text-xs text-muted-foreground text-center">{label}</span>
    </div>
  );
}

export default function DashboardPage() {
  const { actor } = useActor();

  const { data: profile } = useQuery({
    queryKey: ["profile"],
    queryFn: () => actor!.getCallerUserProfile(),
    enabled: !!actor,
  });

  const { data: stats } = useQuery({
    queryKey: ["userStats"],
    queryFn: () => actor!.getUserStats(),
    enabled: !!actor,
  });

  const { data: recentWorkouts } = useQuery({
    queryKey: ["myWorkouts"],
    queryFn: () => actor!.getMyWorkouts(),
    enabled: !!actor,
  });

  const hour = new Date().getHours();
  const greeting =
    hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";
  const username = profile?.username ?? "Athlete";
  const totalWorkouts = stats ? Number(stats.totalWorkouts) : 0;
  const streak = stats ? Number(stats.currentStreak) : 0;

  return (
    <div className="space-y-6 max-w-7xl">
      {/* Welcome */}
      <div className="glass rounded-2xl p-6 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" aria-hidden="true">
          <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-primary blur-3xl" />
        </div>
        <div className="relative">
          <p className="text-muted-foreground text-sm">{greeting} 👋</p>
          <h2 className="font-display text-2xl font-bold mt-1">{username}</h2>
          <p className="text-muted-foreground text-sm mt-1">
            {totalWorkouts} workouts logged ·{" "}
            {streak > 0
              ? `🔥 ${streak}-day streak!`
              : "Start your first workout today"}
          </p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          icon={Footprints}
          label="Steps"
          value="8,432"
          unit="steps"
          trend="+12%"
        />
        <StatCard
          icon={Flame}
          label="Calories"
          value="2,847"
          unit="kcal"
          trend="+5%"
          color="accent"
        />
        <StatCard
          icon={Heart}
          label="Heart Rate"
          value="72"
          unit="bpm"
          trend="-3%"
        />
        <StatCard
          icon={Clock}
          label="Active"
          value="94"
          unit="minutes"
          trend="+18%"
          color="accent"
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="glass rounded-2xl p-5">
          <h3 className="font-display font-semibold text-sm mb-4 text-muted-foreground uppercase tracking-wide">
            Weekly Activity
          </h3>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={weeklyData} barSize={20}>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="oklch(0.22 0.02 270)"
              />
              <XAxis
                dataKey="day"
                tick={{ fontSize: 11, fill: "oklch(0.6 0.01 270)" }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis hide />
              <Tooltip
                contentStyle={{
                  background: "oklch(0.14 0.015 270)",
                  border: "1px solid oklch(0.22 0.02 270)",
                  borderRadius: "8px",
                }}
                labelStyle={{ color: "oklch(0.95 0.005 270)" }}
                itemStyle={{ color: "oklch(0.88 0.27 145)" }}
              />
              <Bar
                dataKey="calories"
                fill="oklch(0.88 0.27 145)"
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="glass rounded-2xl p-5">
          <h3 className="font-display font-semibold text-sm mb-4 text-muted-foreground uppercase tracking-wide">
            Heart Rate Today
          </h3>
          <ResponsiveContainer width="100%" height={180}>
            <AreaChart data={heartRateData}>
              <defs>
                <linearGradient id="hrGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop
                    offset="5%"
                    stopColor="oklch(0.82 0.18 195)"
                    stopOpacity={0.3}
                  />
                  <stop
                    offset="95%"
                    stopColor="oklch(0.82 0.18 195)"
                    stopOpacity={0}
                  />
                </linearGradient>
              </defs>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="oklch(0.22 0.02 270)"
              />
              <XAxis
                dataKey="hour"
                tick={{ fontSize: 10, fill: "oklch(0.6 0.01 270)" }}
                axisLine={false}
                tickLine={false}
                interval={5}
              />
              <YAxis hide domain={[50, 120]} />
              <Tooltip
                contentStyle={{
                  background: "oklch(0.14 0.015 270)",
                  border: "1px solid oklch(0.22 0.02 270)",
                  borderRadius: "8px",
                }}
                labelStyle={{ color: "oklch(0.95 0.005 270)" }}
                itemStyle={{ color: "oklch(0.82 0.18 195)" }}
              />
              <Area
                type="monotone"
                dataKey="bpm"
                stroke="oklch(0.82 0.18 195)"
                strokeWidth={2}
                fill="url(#hrGrad)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Goals + Workouts + Badges */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="glass rounded-2xl p-5">
          <h3 className="font-display font-semibold text-sm mb-4 text-muted-foreground uppercase tracking-wide">
            Daily Goals
          </h3>
          <div className="grid grid-cols-2 gap-4">
            <CircularProgress
              label="Steps"
              value={8432}
              target={10000}
              colorClass="text-primary"
            />
            <CircularProgress
              label="Calories"
              value={2847}
              target={4000}
              colorClass="text-accent"
            />
            <CircularProgress
              label="Water"
              value={1800}
              target={3000}
              colorClass="text-chart-2"
            />
            <CircularProgress
              label="Sleep"
              value={7.1}
              target={8}
              colorClass="text-chart-3"
            />
          </div>
        </div>

        <div className="glass rounded-2xl p-5">
          <h3 className="font-display font-semibold text-sm mb-4 text-muted-foreground uppercase tracking-wide">
            Recent Workouts
          </h3>
          <div className="space-y-3">
            {recentWorkouts && recentWorkouts.length > 0 ? (
              recentWorkouts.slice(0, 5).map((w) => (
                <div
                  key={String(w.id)}
                  className="flex items-center gap-3 p-2 rounded-xl hover:bg-secondary/50 transition-colors"
                >
                  <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Zap className="w-4 h-4 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{w.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {w.exercises.length} exercises
                    </p>
                  </div>
                  <span className="text-xs text-muted-foreground">
                    {Number(w.duration)}m
                  </span>
                </div>
              ))
            ) : (
              <div className="text-center py-6">
                <p className="text-muted-foreground text-sm">No workouts yet</p>
                <p className="text-xs text-muted-foreground mt-1">
                  Head to Workout Planner to get started
                </p>
              </div>
            )}
          </div>
        </div>

        <div className="glass rounded-2xl p-5">
          <h3 className="font-display font-semibold text-sm mb-4 text-muted-foreground uppercase tracking-wide">
            Achievements
          </h3>
          <div className="grid grid-cols-2 gap-3">
            {badges.map(({ icon: Icon, label, earned }) => (
              <div
                key={label}
                className={cn(
                  "flex flex-col items-center gap-2 p-3 rounded-xl border text-center transition-all",
                  earned
                    ? "border-primary/30 bg-primary/10 neon-glow-green"
                    : "border-border bg-secondary/30 opacity-50",
                )}
              >
                <Icon
                  className={cn(
                    "w-6 h-6",
                    earned ? "text-primary" : "text-muted-foreground",
                  )}
                />
                <span className="text-xs font-medium leading-tight">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* AI Suggestion */}
      <div className="glass rounded-2xl p-5 border-primary/20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5" aria-hidden="true">
          <div className="absolute top-0 left-0 w-32 h-32 rounded-full bg-primary blur-2xl" />
        </div>
        <div className="relative flex items-start gap-4">
          <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center flex-shrink-0 neon-glow-green">
            <Zap className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h3 className="font-display font-semibold">
              AI Workout Suggestion
            </h3>
            <p className="text-muted-foreground text-sm mt-1">
              Based on your activity, try a{" "}
              <span className="text-primary font-medium">Push Day</span> today —
              Bench Press 4×8, Incline Dumbbell Press 3×10, Lateral Raises 3×15,
              Tricep Pushdown 3×12. Estimated: 45 min.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
