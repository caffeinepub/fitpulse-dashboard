import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  Calendar,
  Clock,
  Dumbbell,
  Flame,
  Star,
  Target,
  Zap,
} from "lucide-react";

interface Program {
  id: number;
  name: string;
  description: string;
  weeks: number;
  daysPerWeek: number;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  rating: number;
  focus: string;
  schedule: string[];
  icon: React.ElementType;
  color: string;
}

const PROGRAMS: Program[] = [
  {
    id: 1,
    name: "Push Pull Legs",
    description:
      "High-frequency 6-day split targeting all muscle groups twice per week. Ideal for intermediate to advanced lifters looking for maximum hypertrophy.",
    weeks: 12,
    daysPerWeek: 6,
    difficulty: "Advanced",
    rating: 4.8,
    focus: "Hypertrophy",
    icon: Dumbbell,
    color: "primary",
    schedule: [
      "Push A",
      "Pull A",
      "Legs A",
      "Push B",
      "Pull B",
      "Legs B",
      "Rest",
    ],
  },
  {
    id: 2,
    name: "StrongLifts 5x5",
    description:
      "The classic beginner strength program. 3 days per week alternating between Workout A and B. Focus on the big 5 compound lifts.",
    weeks: 16,
    daysPerWeek: 3,
    difficulty: "Beginner",
    rating: 4.9,
    focus: "Strength",
    icon: Target,
    color: "accent",
    schedule: [
      "Workout A",
      "Rest",
      "Workout B",
      "Rest",
      "Workout A",
      "Rest",
      "Rest",
    ],
  },
  {
    id: 3,
    name: "PHUL",
    description:
      "Power Hypertrophy Upper Lower. 4-day split combining heavy compound work with high-rep isolation exercises.",
    weeks: 12,
    daysPerWeek: 4,
    difficulty: "Intermediate",
    rating: 4.7,
    focus: "Power + Hypertrophy",
    icon: Zap,
    color: "chart-3",
    schedule: [
      "Upper Power",
      "Lower Power",
      "Rest",
      "Upper Hypertrophy",
      "Lower Hypertrophy",
      "Rest",
      "Rest",
    ],
  },
  {
    id: 4,
    name: "HIIT Shred",
    description:
      "High-intensity interval training program combining strength circuits with cardio intervals for maximum fat loss.",
    weeks: 8,
    daysPerWeek: 5,
    difficulty: "Advanced",
    rating: 4.6,
    focus: "Fat Loss",
    icon: Flame,
    color: "destructive",
    schedule: [
      "Full Body HIIT",
      "Cardio",
      "Upper HIIT",
      "Cardio",
      "Lower HIIT",
      "Active Recovery",
      "Rest",
    ],
  },
  {
    id: 5,
    name: "Starting Strength",
    description:
      "Mark Rippetoe's foundational program for building strength from scratch. 3 days, 5 core exercises, linear progression.",
    weeks: 16,
    daysPerWeek: 3,
    difficulty: "Beginner",
    rating: 4.8,
    focus: "Strength",
    icon: Target,
    color: "accent",
    schedule: [
      "Workout A",
      "Rest",
      "Workout B",
      "Rest",
      "Workout A",
      "Rest",
      "Rest",
    ],
  },
];

const diffColor: Record<string, string> = {
  Beginner: "bg-primary/15 text-primary border-primary/30",
  Intermediate: "bg-accent/15 text-accent border-accent/30",
  Advanced: "bg-destructive/15 text-destructive border-destructive/30",
};

const dayLabels = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export default function TrainingProgramsPage() {
  return (
    <div className="space-y-6 max-w-5xl">
      <div>
        <h2 className="font-display text-xl font-bold">Training Programs</h2>
        <p className="text-muted-foreground text-sm">
          Pre-built programs designed by experts
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {PROGRAMS.map((program) => {
          const Icon = program.icon;
          return (
            <div
              key={program.id}
              className="glass rounded-2xl p-5 neon-border-hover space-y-4"
            >
              {/* Header */}
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div
                    className={cn(
                      "w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0",
                      program.color === "primary"
                        ? "bg-primary/15"
                        : program.color === "accent"
                          ? "bg-accent/15"
                          : program.color === "destructive"
                            ? "bg-destructive/15"
                            : "bg-chart-3/15",
                    )}
                  >
                    <Icon
                      className={cn(
                        "w-5 h-5",
                        program.color === "primary"
                          ? "text-primary"
                          : program.color === "accent"
                            ? "text-accent"
                            : program.color === "destructive"
                              ? "text-destructive"
                              : "text-chart-3",
                      )}
                    />
                  </div>
                  <div>
                    <h3 className="font-display font-semibold">
                      {program.name}
                    </h3>
                    <div className="flex items-center gap-1 mt-0.5">
                      <Star className="w-3 h-3 text-chart-3 fill-chart-3" />
                      <span className="text-xs font-medium">
                        {program.rating}
                      </span>
                    </div>
                  </div>
                </div>
                <Badge
                  variant="outline"
                  className={cn(
                    "text-xs flex-shrink-0",
                    diffColor[program.difficulty],
                  )}
                >
                  {program.difficulty}
                </Badge>
              </div>

              <p className="text-sm text-muted-foreground leading-relaxed">
                {program.description}
              </p>

              {/* Stats */}
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{program.weeks} weeks</span>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{program.daysPerWeek} days/week</span>
                </div>
                <Badge
                  variant="outline"
                  className="text-xs bg-secondary border-border"
                >
                  {program.focus}
                </Badge>
              </div>

              {/* Weekly Schedule */}
              <div className="space-y-1.5">
                <p className="text-xs text-muted-foreground font-medium">
                  Weekly Schedule
                </p>
                <div className="grid grid-cols-7 gap-1">
                  {dayLabels.map((day, i) => {
                    const session = program.schedule[i];
                    const isRest = session === "Rest";
                    return (
                      <div key={day} className="text-center">
                        <p className="text-xs text-muted-foreground mb-1">
                          {day}
                        </p>
                        <div
                          className={cn(
                            "rounded-lg py-1 px-0.5 text-center text-xs",
                            isRest
                              ? "bg-secondary/50 text-muted-foreground"
                              : "bg-primary/15 text-primary font-medium",
                          )}
                        >
                          {isRest ? "—" : session.split(" ")[0].slice(0, 3)}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <Button
                size="sm"
                className="w-full bg-primary/15 text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-200 border border-primary/30"
              >
                Start Program
              </Button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
