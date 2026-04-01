import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { Search } from "lucide-react";
import { useState } from "react";

interface Exercise {
  name: string;
  muscleGroup: string;
  difficulty: string;
  equipment: string;
  description: string;
}

const EXERCISES: Exercise[] = [
  {
    name: "Bench Press",
    muscleGroup: "Chest",
    difficulty: "Intermediate",
    equipment: "Barbell",
    description: "Classic compound chest exercise",
  },
  {
    name: "Incline Dumbbell Press",
    muscleGroup: "Chest",
    difficulty: "Intermediate",
    equipment: "Dumbbells",
    description: "Targets upper chest",
  },
  {
    name: "Push-ups",
    muscleGroup: "Chest",
    difficulty: "Beginner",
    equipment: "Bodyweight",
    description: "Foundational chest exercise",
  },
  {
    name: "Cable Flyes",
    muscleGroup: "Chest",
    difficulty: "Intermediate",
    equipment: "Cable Machine",
    description: "Isolation chest movement",
  },
  {
    name: "Dips",
    muscleGroup: "Chest",
    difficulty: "Intermediate",
    equipment: "Parallel Bars",
    description: "Compound chest and tricep",
  },
  {
    name: "Deadlift",
    muscleGroup: "Back",
    difficulty: "Advanced",
    equipment: "Barbell",
    description: "King of all exercises",
  },
  {
    name: "Pull-ups",
    muscleGroup: "Back",
    difficulty: "Intermediate",
    equipment: "Pull-up Bar",
    description: "Essential back width builder",
  },
  {
    name: "Barbell Row",
    muscleGroup: "Back",
    difficulty: "Intermediate",
    equipment: "Barbell",
    description: "Mass builder for back thickness",
  },
  {
    name: "Lat Pulldown",
    muscleGroup: "Back",
    difficulty: "Beginner",
    equipment: "Cable Machine",
    description: "Targets lats and upper back",
  },
  {
    name: "Seated Cable Row",
    muscleGroup: "Back",
    difficulty: "Beginner",
    equipment: "Cable Machine",
    description: "Mid-back compound movement",
  },
  {
    name: "Squat",
    muscleGroup: "Legs",
    difficulty: "Intermediate",
    equipment: "Barbell",
    description: "Foundational leg exercise",
  },
  {
    name: "Leg Press",
    muscleGroup: "Legs",
    difficulty: "Beginner",
    equipment: "Machine",
    description: "Quad-dominant compound",
  },
  {
    name: "Lunges",
    muscleGroup: "Legs",
    difficulty: "Beginner",
    equipment: "Bodyweight",
    description: "Unilateral leg development",
  },
  {
    name: "Romanian Deadlift",
    muscleGroup: "Legs",
    difficulty: "Intermediate",
    equipment: "Barbell",
    description: "Hamstring and glute focus",
  },
  {
    name: "Leg Curl",
    muscleGroup: "Legs",
    difficulty: "Beginner",
    equipment: "Machine",
    description: "Hamstring isolation",
  },
  {
    name: "Overhead Press",
    muscleGroup: "Shoulders",
    difficulty: "Intermediate",
    equipment: "Barbell",
    description: "Primary shoulder mass builder",
  },
  {
    name: "Lateral Raises",
    muscleGroup: "Shoulders",
    difficulty: "Beginner",
    equipment: "Dumbbells",
    description: "Side delt isolation",
  },
  {
    name: "Face Pulls",
    muscleGroup: "Shoulders",
    difficulty: "Beginner",
    equipment: "Cable Machine",
    description: "Rear delt and rotator cuff",
  },
  {
    name: "Arnold Press",
    muscleGroup: "Shoulders",
    difficulty: "Intermediate",
    equipment: "Dumbbells",
    description: "Full shoulder development",
  },
  {
    name: "Barbell Curl",
    muscleGroup: "Arms",
    difficulty: "Beginner",
    equipment: "Barbell",
    description: "Classic bicep builder",
  },
  {
    name: "Hammer Curls",
    muscleGroup: "Arms",
    difficulty: "Beginner",
    equipment: "Dumbbells",
    description: "Brachialis and brachioradialis",
  },
  {
    name: "Tricep Pushdown",
    muscleGroup: "Arms",
    difficulty: "Beginner",
    equipment: "Cable Machine",
    description: "Tricep isolation",
  },
  {
    name: "Skull Crushers",
    muscleGroup: "Arms",
    difficulty: "Intermediate",
    equipment: "Barbell",
    description: "Long head tricep focus",
  },
  {
    name: "Concentration Curl",
    muscleGroup: "Arms",
    difficulty: "Beginner",
    equipment: "Dumbbells",
    description: "Peak bicep isolation",
  },
  {
    name: "Plank",
    muscleGroup: "Core",
    difficulty: "Beginner",
    equipment: "Bodyweight",
    description: "Core stability foundation",
  },
  {
    name: "Crunches",
    muscleGroup: "Core",
    difficulty: "Beginner",
    equipment: "Bodyweight",
    description: "Rectus abdominis isolation",
  },
  {
    name: "Russian Twists",
    muscleGroup: "Core",
    difficulty: "Beginner",
    equipment: "Bodyweight",
    description: "Oblique rotation",
  },
  {
    name: "Leg Raises",
    muscleGroup: "Core",
    difficulty: "Intermediate",
    equipment: "Bodyweight",
    description: "Lower ab development",
  },
  {
    name: "Treadmill Running",
    muscleGroup: "Cardio",
    difficulty: "Beginner",
    equipment: "Treadmill",
    description: "Classic cardio staple",
  },
  {
    name: "Cycling",
    muscleGroup: "Cardio",
    difficulty: "Beginner",
    equipment: "Bike",
    description: "Low-impact cardio",
  },
  {
    name: "Jump Rope",
    muscleGroup: "Cardio",
    difficulty: "Intermediate",
    equipment: "Jump Rope",
    description: "High-intensity coordination",
  },
  {
    name: "Burpees",
    muscleGroup: "Cardio",
    difficulty: "Advanced",
    equipment: "Bodyweight",
    description: "Full-body metabolic",
  },
  {
    name: "Battle Ropes",
    muscleGroup: "Cardio",
    difficulty: "Intermediate",
    equipment: "Battle Ropes",
    description: "Upper body cardio",
  },
];

const MUSCLE_GROUPS = [
  "All",
  "Chest",
  "Back",
  "Legs",
  "Shoulders",
  "Arms",
  "Core",
  "Cardio",
];
const DIFFICULTIES = ["All", "Beginner", "Intermediate", "Advanced"];

const difficultyColor: Record<string, string> = {
  Beginner: "bg-primary/15 text-primary border-primary/30",
  Intermediate: "bg-accent/15 text-accent border-accent/30",
  Advanced: "bg-destructive/15 text-destructive border-destructive/30",
};

export default function ExerciseLibraryPage() {
  const [search, setSearch] = useState("");
  const [muscleFilter, setMuscleFilter] = useState("All");
  const [diffFilter, setDiffFilter] = useState("All");

  const filtered = EXERCISES.filter((ex) => {
    const matchesSearch =
      ex.name.toLowerCase().includes(search.toLowerCase()) ||
      ex.muscleGroup.toLowerCase().includes(search.toLowerCase());
    const matchesMuscle =
      muscleFilter === "All" || ex.muscleGroup === muscleFilter;
    const matchesDiff = diffFilter === "All" || ex.difficulty === diffFilter;
    return matchesSearch && matchesMuscle && matchesDiff;
  });

  return (
    <div className="space-y-6 max-w-6xl">
      <div>
        <h2 className="font-display text-xl font-bold">Exercise Library</h2>
        <p className="text-muted-foreground text-sm">
          {filtered.length} exercises
        </p>
      </div>

      <div className="space-y-3">
        <div className="relative max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search exercises..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 bg-secondary border-secondary"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {MUSCLE_GROUPS.map((g) => (
            <button
              type="button"
              key={g}
              onClick={() => setMuscleFilter(g)}
              className={cn(
                "px-3 py-1 rounded-full text-xs font-medium transition-all duration-200",
                muscleFilter === g
                  ? "bg-primary text-primary-foreground shadow-neon-green"
                  : "bg-secondary text-muted-foreground hover:text-foreground",
              )}
            >
              {g}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap gap-2">
          {DIFFICULTIES.map((d) => (
            <button
              type="button"
              key={d}
              onClick={() => setDiffFilter(d)}
              className={cn(
                "px-3 py-1 rounded-full text-xs font-medium transition-all duration-200",
                diffFilter === d
                  ? "bg-accent text-accent-foreground shadow-neon-cyan"
                  : "bg-secondary text-muted-foreground hover:text-foreground",
              )}
            >
              {d}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filtered.map((ex) => (
          <div
            key={ex.name}
            className="glass rounded-2xl p-4 neon-border-hover space-y-3"
          >
            <div className="flex items-start justify-between gap-2">
              <h3 className="font-semibold text-sm leading-snug">{ex.name}</h3>
              <Badge
                variant="outline"
                className={cn(
                  "text-xs flex-shrink-0",
                  difficultyColor[ex.difficulty],
                )}
              >
                {ex.difficulty}
              </Badge>
            </div>
            <p className="text-xs text-muted-foreground">{ex.description}</p>
            <div className="flex items-center gap-2 flex-wrap">
              <Badge
                variant="outline"
                className="text-xs bg-secondary border-border"
              >
                {ex.muscleGroup}
              </Badge>
              <Badge
                variant="outline"
                className="text-xs bg-secondary border-border"
              >
                {ex.equipment}
              </Badge>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
