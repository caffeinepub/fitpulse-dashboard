import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Plus, TrendingUp } from "lucide-react";
import { useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { toast } from "sonner";
import { useActor } from "../hooks/useActor";

export default function ProgressTrackerPage() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  const [weight, setWeight] = useState("");
  const [chest, setChest] = useState("");
  const [arms, setArms] = useState("");
  const [waist, setWaist] = useState("");
  const [prExercise, setPrExercise] = useState("");
  const [prWeight, setPrWeight] = useState("");
  const [prReps, setPrReps] = useState("");

  const { data: measurements } = useQuery({
    queryKey: ["measurements"],
    queryFn: () => actor!.getAllMeasurements(),
    enabled: !!actor,
  });

  const { data: prs } = useQuery({
    queryKey: ["personalRecords"],
    queryFn: () => actor!.getAllPersonalRecords(),
    enabled: !!actor,
  });

  const { data: workouts } = useQuery({
    queryKey: ["myWorkouts"],
    queryFn: () => actor!.getMyWorkouts(),
    enabled: !!actor,
  });

  const addMeasurement = useMutation({
    mutationFn: () =>
      actor!.addMeasurement(
        Number.parseFloat(weight),
        Number.parseFloat(chest),
        Number.parseFloat(arms),
        Number.parseFloat(waist),
      ),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["measurements"] });
      toast.success("Measurement logged!");
      setWeight("");
      setChest("");
      setArms("");
      setWaist("");
    },
    onError: () => toast.error("Failed to log measurement"),
  });

  const addPR = useMutation({
    mutationFn: () =>
      actor!.addPersonalRecord(
        prExercise,
        Number.parseFloat(prWeight),
        BigInt(Number.parseInt(prReps)),
      ),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["personalRecords"] });
      toast.success("Personal record logged!");
      setPrExercise("");
      setPrWeight("");
      setPrReps("");
    },
    onError: () => toast.error("Failed to log PR"),
  });

  const measurementChartData = (measurements ?? []).map((m, i) => ({
    index: i + 1,
    weight: m.weight,
    chest: m.chest,
    arms: m.arms,
    waist: m.waist,
  }));
  const volumeData = (workouts ?? []).slice(-8).map((w) => ({
    name: w.name.slice(0, 10),
    sets: w.exercises.reduce((acc, e) => acc + Number(e.sets), 0),
  }));

  const tooltipStyle = {
    contentStyle: {
      background: "oklch(0.14 0.015 270)",
      border: "1px solid oklch(0.22 0.02 270)",
      borderRadius: "8px",
    },
    labelStyle: { color: "oklch(0.95 0.005 270)" },
  };

  return (
    <div className="space-y-6 max-w-5xl">
      <div>
        <h2 className="font-display text-xl font-bold">Progress Tracker</h2>
        <p className="text-muted-foreground text-sm">
          Track your body measurements and personal records
        </p>
      </div>

      <Tabs defaultValue="measurements">
        <TabsList className="bg-secondary">
          <TabsTrigger value="measurements">Body Measurements</TabsTrigger>
          <TabsTrigger value="prs">Strength PRs</TabsTrigger>
          <TabsTrigger value="volume">Volume</TabsTrigger>
        </TabsList>

        <TabsContent value="measurements" className="space-y-4 mt-4">
          <div className="glass rounded-2xl p-5">
            <h3 className="font-display font-semibold mb-4 text-sm">
              Log Measurement
            </h3>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
              <div className="space-y-1">
                <Label className="text-xs">Weight (kg)</Label>
                <Input
                  type="number"
                  value={weight}
                  onChange={(e) => setWeight(e.target.value)}
                  placeholder="75"
                  className="bg-secondary border-secondary h-8 text-sm"
                  step="0.1"
                />
              </div>
              <div className="space-y-1">
                <Label className="text-xs">Chest (cm)</Label>
                <Input
                  type="number"
                  value={chest}
                  onChange={(e) => setChest(e.target.value)}
                  placeholder="95"
                  className="bg-secondary border-secondary h-8 text-sm"
                />
              </div>
              <div className="space-y-1">
                <Label className="text-xs">Arms (cm)</Label>
                <Input
                  type="number"
                  value={arms}
                  onChange={(e) => setArms(e.target.value)}
                  placeholder="38"
                  className="bg-secondary border-secondary h-8 text-sm"
                />
              </div>
              <div className="space-y-1">
                <Label className="text-xs">Waist (cm)</Label>
                <Input
                  type="number"
                  value={waist}
                  onChange={(e) => setWaist(e.target.value)}
                  placeholder="80"
                  className="bg-secondary border-secondary h-8 text-sm"
                />
              </div>
            </div>
            <Button
              onClick={() => addMeasurement.mutate()}
              disabled={!weight || addMeasurement.isPending}
              size="sm"
              className="mt-3 bg-primary text-primary-foreground"
            >
              <Plus className="w-3 h-3 mr-1" /> Log Measurement
            </Button>
          </div>

          {measurementChartData.length > 0 ? (
            <div className="glass rounded-2xl p-5">
              <h3 className="font-display font-semibold text-sm mb-4 text-muted-foreground uppercase tracking-wide">
                Weight Progress
              </h3>
              <ResponsiveContainer width="100%" height={200}>
                <LineChart data={measurementChartData}>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="oklch(0.22 0.02 270)"
                  />
                  <XAxis dataKey="index" hide />
                  <YAxis
                    tick={{ fontSize: 11, fill: "oklch(0.6 0.01 270)" }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    {...tooltipStyle}
                    itemStyle={{ color: "oklch(0.88 0.27 145)" }}
                  />
                  <Line
                    type="monotone"
                    dataKey="weight"
                    stroke="oklch(0.88 0.27 145)"
                    strokeWidth={2}
                    dot={{ fill: "oklch(0.88 0.27 145)", r: 4 }}
                    name="Weight (kg)"
                  />
                  <Line
                    type="monotone"
                    dataKey="waist"
                    stroke="oklch(0.82 0.18 195)"
                    strokeWidth={2}
                    dot={{ fill: "oklch(0.82 0.18 195)", r: 4 }}
                    name="Waist (cm)"
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <div className="glass rounded-2xl p-8 text-center">
              <TrendingUp className="w-10 h-10 text-muted-foreground mx-auto mb-2" />
              <p className="text-muted-foreground text-sm">
                Log your first measurement to see charts
              </p>
            </div>
          )}

          {measurements && measurements.length > 0 && (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
              {["weight", "chest", "arms", "waist"].map((key) => {
                const latest = measurements[measurements.length - 1];
                const val = latest[key as keyof typeof latest] as number;
                return (
                  <div key={key} className="glass rounded-2xl p-4 text-center">
                    <p className="text-xl font-bold font-display text-primary">
                      {Number(val).toFixed(1)}
                    </p>
                    <p className="text-xs text-muted-foreground mt-0.5 capitalize">
                      {key} {key === "weight" ? "kg" : "cm"}
                    </p>
                  </div>
                );
              })}
            </div>
          )}
        </TabsContent>

        <TabsContent value="prs" className="space-y-4 mt-4">
          <div className="glass rounded-2xl p-5">
            <h3 className="font-display font-semibold mb-4 text-sm">
              Log Personal Record
            </h3>
            <div className="flex flex-wrap gap-3 items-end">
              <div className="space-y-1">
                <Label className="text-xs">Exercise</Label>
                <Input
                  value={prExercise}
                  onChange={(e) => setPrExercise(e.target.value)}
                  placeholder="Bench Press"
                  className="bg-secondary border-secondary h-8 text-sm w-40"
                />
              </div>
              <div className="space-y-1">
                <Label className="text-xs">Weight (kg)</Label>
                <Input
                  type="number"
                  value={prWeight}
                  onChange={(e) => setPrWeight(e.target.value)}
                  placeholder="100"
                  className="bg-secondary border-secondary h-8 text-sm w-24"
                />
              </div>
              <div className="space-y-1">
                <Label className="text-xs">Reps</Label>
                <Input
                  type="number"
                  value={prReps}
                  onChange={(e) => setPrReps(e.target.value)}
                  placeholder="5"
                  className="bg-secondary border-secondary h-8 text-sm w-20"
                />
              </div>
              <Button
                onClick={() => addPR.mutate()}
                disabled={!prExercise || !prWeight || addPR.isPending}
                size="sm"
                className="bg-primary text-primary-foreground h-8"
              >
                <Plus className="w-3 h-3 mr-1" /> Log PR
              </Button>
            </div>
          </div>

          <div className="space-y-2">
            {prs && prs.length > 0 ? (
              prs.map((pr) => (
                <div
                  key={`${pr.exercise}-${pr.weight}-${String(pr.date)}`}
                  className="glass rounded-xl p-4 flex items-center gap-4 neon-border-hover"
                >
                  <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                    <TrendingUp className="w-4 h-4 text-primary" />
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-sm">{pr.exercise}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-primary">{pr.weight}kg</p>
                    <p className="text-xs text-muted-foreground">
                      {Number(pr.reps)} reps
                    </p>
                  </div>
                </div>
              ))
            ) : (
              <div className="glass rounded-2xl p-8 text-center">
                <p className="text-muted-foreground text-sm">
                  No personal records yet
                </p>
              </div>
            )}
          </div>
        </TabsContent>

        <TabsContent value="volume" className="space-y-4 mt-4">
          {volumeData.length > 0 ? (
            <div className="glass rounded-2xl p-5">
              <h3 className="font-display font-semibold text-sm mb-4 text-muted-foreground uppercase tracking-wide">
                Workout Volume (Total Sets)
              </h3>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={volumeData}>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="oklch(0.22 0.02 270)"
                  />
                  <XAxis
                    dataKey="name"
                    tick={{ fontSize: 10, fill: "oklch(0.6 0.01 270)" }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{ fontSize: 11, fill: "oklch(0.6 0.01 270)" }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    {...tooltipStyle}
                    itemStyle={{ color: "oklch(0.88 0.27 145)" }}
                  />
                  <Bar
                    dataKey="sets"
                    fill="oklch(0.88 0.27 145)"
                    radius={[4, 4, 0, 0]}
                    name="Total Sets"
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <div className="glass rounded-2xl p-8 text-center">
              <TrendingUp className="w-10 h-10 text-muted-foreground mx-auto mb-2" />
              <p className="text-muted-foreground text-sm">
                Log workouts to see your volume chart
              </p>
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
