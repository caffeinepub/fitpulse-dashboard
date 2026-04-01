import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { useQuery } from "@tanstack/react-query";
import { Bell, Search } from "lucide-react";
import { useActor } from "../../hooks/useActor";

interface TopbarProps {
  title: string;
}

export default function Topbar({ title }: TopbarProps) {
  const { actor } = useActor();
  const { data: profile } = useQuery({
    queryKey: ["profile"],
    queryFn: () => actor!.getCallerUserProfile(),
    enabled: !!actor,
  });

  const username = profile?.username ?? "Athlete";
  const initials = username.slice(0, 2).toUpperCase();

  return (
    <header className="h-16 border-b border-border bg-background/80 backdrop-blur-sm flex items-center px-6 gap-4 sticky top-0 z-30">
      <h1 className="font-display font-bold text-xl text-foreground hidden sm:block">
        {title}
      </h1>
      <div className="flex-1 max-w-md ml-auto sm:ml-0">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search exercises, workouts..."
            className="pl-9 bg-secondary border-secondary text-sm h-9"
          />
        </div>
      </div>
      <div className="flex items-center gap-3 ml-auto">
        <button
          type="button"
          className="relative p-2 rounded-lg hover:bg-secondary transition-colors"
        >
          <Bell className="w-5 h-5 text-muted-foreground" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-primary" />
        </button>
        <Avatar className="w-8 h-8">
          <AvatarFallback className="bg-primary/20 text-primary text-xs font-bold">
            {initials}
          </AvatarFallback>
        </Avatar>
      </div>
    </header>
  );
}
