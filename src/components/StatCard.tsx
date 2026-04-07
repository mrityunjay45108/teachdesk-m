import { LucideIcon } from "lucide-react";
import { motion } from "framer-motion";

interface StatCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  change?: string;
  variant: "primary" | "success" | "warning" | "info";
}

const variantClasses: Record<string, string> = {
  primary: "stat-card-gradient",
  success: "stat-card-success",
  warning: "stat-card-warning",
  info: "stat-card-info",
};

const StatCard = ({ title, value, icon: Icon, change, variant }: StatCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className={`${variantClasses[variant]} rounded-xl p-5 text-primary-foreground shadow-lg`}
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium opacity-90">{title}</p>
          <p className="text-3xl font-bold mt-1">{value}</p>
          {change && (
            <p className="text-xs mt-2 opacity-80">{change}</p>
          )}
        </div>
        <div className="w-12 h-12 rounded-xl bg-primary-foreground/20 flex items-center justify-center">
          <Icon className="w-6 h-6" />
        </div>
      </div>
    </motion.div>
  );
};

export default StatCard;
