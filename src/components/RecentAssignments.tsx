import { motion } from "framer-motion";
import { FileText, Clock, ChevronRight } from "lucide-react";

const assignments = [
  { title: "Quadratic Equations - Worksheet", class: "Class 10-A", due: "Mar 15", submissions: 28, total: 35, status: "active" },
  { title: "Newton's Laws - Lab Report", class: "Class 11-B", due: "Mar 14", submissions: 32, total: 32, status: "completed" },
  { title: "Organic Chemistry Quiz", class: "Class 12-A", due: "Mar 16", submissions: 10, total: 30, status: "active" },
  { title: "Trigonometry Practice", class: "Class 9-C", due: "Mar 18", submissions: 0, total: 40, status: "upcoming" },
];

const statusStyles: Record<string, string> = {
  active: "bg-primary/10 text-primary",
  completed: "bg-success/10 text-success",
  upcoming: "bg-warning/10 text-warning",
};

const RecentAssignments = () => {
  return (
    <div className="bg-card rounded-xl border border-border p-5 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-bold text-foreground">Recent Assignments</h3>
        <button className="text-sm text-primary font-medium hover:underline">View All</button>
      </div>
      <div className="space-y-3">
        {assignments.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="flex items-center gap-4 p-3 rounded-lg hover:bg-muted/50 transition-colors cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center">
              <FileText className="w-5 h-5 text-muted-foreground" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-foreground truncate">{item.title}</p>
              <div className="flex items-center gap-2 mt-0.5">
                <span className="text-xs text-muted-foreground">{item.class}</span>
                <span className="text-xs text-muted-foreground">•</span>
                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Clock className="w-3 h-3" />
                  Due {item.due}
                </div>
              </div>
            </div>
            <span className={`text-xs font-medium px-2 py-1 rounded-full capitalize ${statusStyles[item.status]}`}>
              {item.status}
            </span>
            <ChevronRight className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default RecentAssignments;
