import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  Clock,
  Dumbbell,
  Pause,
  Play,
  Plus,
  RotateCcw,
  Timer,
  Trash2,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { useActor } from "../hooks/useActor";

interface ExerciseRow {
  exercise: string;
  sets: number;
  reps: number;
  weight: number;
}

function RestTimer() {
  const [duration, setDuration] = useState(60);
  const [remaining, setRemaining] = useState(60);
  const [running, setRunning] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (running && remaining > 0) {
      intervalRef.current = setInterval(() => setRemaining((r) => r - 1), 1000);
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current);
      if (remaining === 0 && running) {
        setRunning(false);
        toast.success("Rest complete! Get back to work 💪");
      }
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [running, remaining]);

  const start = (d: number) => {
    setDuration(d);
    setRemaining(d);
    setRunning(true);
  };
  const pct = ((duration - remaining) / duration) * 100;

  return (
    <div className="glass rounded-2xl p-5 space-y-4">
      <h3 className="font-display font-semibold text-sm text-muted-foreground uppercase tracking-wide flex items-center gap-2">
        <Timer className="w-4 h-4" /> Rest Timer
      </h3>
      <div className="flex gap-2">
        {[30, 60, 90, 120].map((s) => (
          <button
            type="button"
            key={s}
            onClick={() => start(s)}
            className="flex-1 text-xs py-1.5 rounded-lg bg-secondary hover:bg-primary/20 hover:text-primary transition-colors"
          >
            {s}s
          </button>
        ))}
      </div>
      <div className="h-2 bg-secondary rounded-full overflow-hidden">
        <div
          className="h-full bg-primary transition-all duration-1000"
          style={{ width: `${pct}%` }}
        />
      </div>
      <div className="flex items-center justify-between">
        <span className="text-2xl font-bold font-display text-primary">
          {Math.floor(remaining / 60)}:{String(remaining % 60).padStart(2, "0")}
        </span>
        <div className="flex gap-2">
          <Button
            size="sm"
            variant="outline"
            onClick={() => setRunning((r) => !r)}
            className="h-8 w-8 p-0"
          >
            {running ? (
              <Pause className="w-3 h-3" />
            ) : (
              <Play className="w-3 h-3" />
            )}
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={() => {
              setRunning(false);
              setRemaining(duration);
            }}
            className="h-8 w-8 p-0"
          >
            <RotateCcw className="w-3 h-3" />
          </Button>
        </div>
      </div>
    </div>
  );
}

export default function WorkoutPlannerPage() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  const [open, setOpen] = useState(false);
  const [workoutName, setWorkoutName] = useState("");
  const [duration, setDuration] = useState("45");
  const [notes, setNotes] = useState("");
  const [exercises, setExercises] = useState<ExerciseRow[]>([
    { exercise: "", sets: 3, reps: 10, weight: 0 },
  ]);

  const { data: workouts, isLoading } = useQuery({
    queryKey: ["myWorkouts"],
    queryFn: () => actor!.getMyWorkouts(),
    enabled: !!actor,
  });

  const createMutation = useMutation({
    mutationFn: () =>
      actor!.createWorkout(
        workoutName,
        exercises
          .filter((e) => e.exercise.trim())
          .map((e) => ({
            exercise: e.exercise,
            sets: BigInt(e.sets),
            reps: BigInt(e.reps),
            weight: e.weight,
          })),
        BigInt(Number.parseInt(duration)),
        notes,
      ),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["myWorkouts"] });
      queryClient.invalidateQueries({ queryKey: ["userStats"] });
      toast.success("Workout created!");
      setOpen(false);
      setWorkoutName("");
      setDuration("45");
      setNotes("");
      setExercises([{ exercise: "", sets: 3, reps: 10, weight: 0 }]);
    },
    onError: () => toast.error("Failed to create workout"),
  });

  const deleteMutation = useMutation({
    mutationFn: (id: bigint) => actor!.deleteWorkout(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["myWorkouts"] });
      toast.success("Workout deleted");
    },
    onError: () => toast.error("Failed to delete workout"),
  });

  const addExercise = () =>
    setExercises((prev) => [
      ...prev,
      { exercise: "", sets: 3, reps: 10, weight: 0 },
    ]);
  const removeExercise = (i: number) =>
    setExercises((prev) => prev.filter((_, idx) => idx !== i));
  const updateExercise = (
    i: number,
    field: keyof ExerciseRow,
    value: string | number,
  ) =>
    setExercises((prev) =>
      prev.map((e, idx) => (idx === i ? { ...e, [field]: value } : e)),
    );

  return (
    <div className="space-y-6 max-w-5xl">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-display text-xl font-bold">Workout Planner</h2>
          <p className="text-muted-foreground text-sm">
            {workouts?.length ?? 0} workouts logged
          </p>
        </div>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button className="bg-primary text-primary-foreground shadow-neon-green">
              <Plus className="w-4 h-4 mr-2" /> New Workout
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-card border-border max-w-lg max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="font-display">Create Workout</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 pt-2">
              <div className="space-y-2">
                <Label>Workout Name</Label>
                <Input
                  value={workoutName}
                  onChange={(e) => setWorkoutName(e.target.value)}
                  placeholder="e.g. Push Day A"
                  className="bg-secondary border-secondary"
                />
              </div>
              <div className="space-y-2">
                <Label>Duration (min)</Label>
                <Input
                  type="number"
                  value={duration}
                  onChange={(e) => setDuration(e.target.value)}
                  className="bg-secondary border-secondary"
                />
              </div>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <Label>Exercises</Label>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={addExercise}
                    className="h-7 text-xs"
                  >
                    <Plus className="w-3 h-3 mr-1" /> Add
                  </Button>
                </div>
                {exercises.map((ex, i) => (
                  // biome-ignore lint/suspicious/noArrayIndexKey: exercise rows don't have stable IDs
                  <div key={i} className="grid grid-cols-5 gap-2 items-center">
                    <Input
                      placeholder="Exercise"
                      value={ex.exercise}
                      onChange={(e) =>
                        updateExercise(i, "exercise", e.target.value)
                      }
                      className="col-span-2 bg-secondary border-secondary text-xs h-8"
                    />
                    <Input
                      type="number"
                      placeholder="Sets"
                      value={ex.sets}
                      onChange={(e) =>
                        updateExercise(
                          i,
                          "sets",
                          Number.parseInt(e.target.value) || 0,
                        )
                      }
                      className="bg-secondary border-secondary text-xs h-8"
                    />
                    <Input
                      type="number"
                      placeholder="Reps"
                      value={ex.reps}
                      onChange={(e) =>
                        updateExercise(
                          i,
                          "reps",
                          Number.parseInt(e.target.value) || 0,
                        )
                      }
                      className="bg-secondary border-secondary text-xs h-8"
                    />
                    <button
                      type="button"
                      onClick={() => removeExercise(i)}
                      className="text-muted-foreground hover:text-destructive transition-colors flex justify-center"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
              <div className="space-y-2">
                <Label>Notes (optional)</Label>
                <Input
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Any notes..."
                  className="bg-secondary border-secondary"
                />
              </div>
              <Button
                onClick={() => createMutation.mutate()}
                disabled={!workoutName || createMutation.isPending}
                className="w-full bg-primary text-primary-foreground"
              >
                {createMutation.isPending ? "Saving..." : "Save Workout"}
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-3">
          {isLoading ? (
            <div className="space-y-3">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-24 glass rounded-2xl animate-pulse" />
              ))}
            </div>
          ) : workouts?.length === 0 || !workouts ? (
            <div className="glass rounded-2xl p-12 text-center">
              <Dumbbell className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
              <p className="text-muted-foreground">No workouts yet</p>
              <p className="text-xs text-muted-foreground mt-1">
                Create your first workout to get started
              </p>
            </div>
          ) : (
            workouts.map((w) => (
              <div
                key={String(w.id)}
                className="glass rounded-2xl p-4 neon-border-hover"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-semibold">{w.name}</h3>
                    <div className="flex items-center gap-3 mt-1">
                      <span className="text-xs text-muted-foreground flex items-center gap-1">
                        <Dumbbell className="w-3 h-3" /> {w.exercises.length}{" "}
                        exercises
                      </span>
                      <span className="text-xs text-muted-foreground flex items-center gap-1">
                        <Clock className="w-3 h-3" /> {Number(w.duration)} min
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-1 mt-2">
                      {w.exercises.slice(0, 4).map((ex) => (
                        <span
                          key={ex.exercise}
                          className="text-xs bg-secondary px-2 py-0.5 rounded-full text-muted-foreground"
                        >
                          {ex.exercise}
                        </span>
                      ))}
                      {w.exercises.length > 4 && (
                        <span className="text-xs bg-secondary px-2 py-0.5 rounded-full text-muted-foreground">
                          +{w.exercises.length - 4} more
                        </span>
                      )}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => deleteMutation.mutate(w.id)}
                    className="text-muted-foreground hover:text-destructive transition-colors p-1"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
        <div>
          <RestTimer />
        </div>
      </div>
    </div>
  );
}
