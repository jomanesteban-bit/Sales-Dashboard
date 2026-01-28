import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";
import { motion } from "framer-motion";

interface KpiCardProps {
  title: string;
  value: string | number;
  subValue?: string;
  icon: LucideIcon;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  color?: "primary" | "success" | "warning" | "danger" | "default";
  delay?: number;
}

export function KpiCard({ title, value, subValue, icon: Icon, trend, color = "default", delay = 0 }: KpiCardProps) {
  const colorMap = {
    primary: "text-primary bg-primary/10",
    success: "text-[hsl(var(--success))] bg-[hsl(var(--success))]/10",
    warning: "text-[hsl(var(--warning))] bg-[hsl(var(--warning))]/10",
    danger: "text-destructive bg-destructive/10",
    default: "text-muted-foreground bg-muted",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay, ease: "easeOut" }}
    >
      <Card className="overflow-hidden border-border/50 shadow-sm hover:shadow-md transition-shadow duration-300">
        <CardContent className="p-6">
          <div className="flex justify-between items-start">
            <div className={cn("p-3 rounded-xl", colorMap[color])}>
              <Icon className="w-6 h-6" />
            </div>
            {trend && (
              <div className={cn(
                "flex items-center text-sm font-bold px-2.5 py-1 rounded-full",
                trend.isPositive ? "text-[hsl(var(--success))] bg-[hsl(var(--success))]/10" : "text-destructive bg-destructive/10"
              )}>
                {trend.isPositive ? "+" : ""}{trend.value}%
              </div>
            )}
          </div>
          
          <div className="mt-4">
            <p className="text-sm font-medium text-muted-foreground">{title}</p>
            <h3 className="text-3xl font-bold font-display mt-1 tracking-tight text-foreground">{value}</h3>
            {subValue && (
              <p className="text-sm font-semibold text-muted-foreground mt-1">{subValue}</p>
            )}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
