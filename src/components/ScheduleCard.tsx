import { motion } from "framer-motion";
import { Clock, MapPin } from "lucide-react";

const scheduleData = [
  { time: "8:00 AM", subject: "Mathematics", class: "Class 10-A", room: "Room 101", color: "bg-primary" },
  { time: "9:00 AM", subject: "Physics", class: "Class 11-B", room: "Room 204", color: "bg-success" },
  { time: "10:30 AM", subject: "Chemistry", class: "Class 12-A", room: "Lab 3", color: "bg-warning" },
  { time: "12:00 PM", subject: "Mathematics", class: "Class 9-C", room: "Room 102", color: "bg-info" },
  { time: "2:00 PM", subject: "Physics", class: "Class 10-B", room: "Room 205", color: "bg-primary" },
];

const ScheduleCard = () => {
  return (
    <div className="bg-card rounded-xl border border-border p-5 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-bold text-foreground">Today's Schedule</h3>
        <span className="text-xs font-medium text-muted-foreground">March 13, 2026</span>
      </div>
      <div className="space-y-3">
        {scheduleData.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="flex items-center gap-4 p-3 rounded-lg hover:bg-muted/50 transition-colors"
          >
            <div className={`w-1 h-12 rounded-full ${item.color}`} />
            <div className="flex-1">
              <p className="text-sm font-semibold text-foreground">{item.subject}</p>
              <p className="text-xs text-muted-foreground">{item.class}</p>
            </div>
            <div className="text-right">
              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                <Clock className="w-3 h-3" />
                {item.time}
              </div>
              <div className="flex items-center gap-1 text-xs text-muted-foreground mt-1">
                <MapPin className="w-3 h-3" />
                {item.room}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default ScheduleCard;
