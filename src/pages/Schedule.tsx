import { useState } from "react";
import { motion } from "framer-motion";
import { Clock, MapPin, BookOpen, ChevronLeft, ChevronRight, Calendar } from "lucide-react";
import AppLayout from "@/components/AppLayout";

const weekDays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const fullDays = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const timeSlots = ["8:00", "9:00", "10:00", "11:00", "12:00", "1:00", "2:00", "3:00"];

interface ScheduleEvent {
  id: number;
  title: string;
  subject: string;
  class: string;
  room: string;
  day: number; // 0-5
  startSlot: number; // index into timeSlots
  duration: number; // in slots
  color: string;
}

const events: ScheduleEvent[] = [
  { id: 1, title: "Mathematics", subject: "Algebra", class: "10-A", room: "101", day: 0, startSlot: 0, duration: 1, color: "bg-primary" },
  { id: 2, title: "Chemistry", subject: "Organic", class: "12-A", room: "Lab 3", day: 0, startSlot: 2, duration: 1, color: "bg-warning" },
  { id: 3, title: "Science", subject: "Biology", class: "8-A", room: "205", day: 0, startSlot: 3, duration: 1, color: "bg-info" },
  { id: 4, title: "Mathematics", subject: "Geometry", class: "9-C", room: "102", day: 0, startSlot: 5, duration: 1, color: "bg-primary" },
  { id: 5, title: "Physics", subject: "Mechanics", class: "10-B", room: "204", day: 0, startSlot: 6, duration: 1, color: "bg-success" },
  { id: 6, title: "Physics", subject: "Optics", class: "11-B", room: "204", day: 1, startSlot: 0, duration: 1, color: "bg-success" },
  { id: 7, title: "Mathematics", subject: "Calculus", class: "10-A", room: "101", day: 1, startSlot: 1, duration: 1, color: "bg-primary" },
  { id: 8, title: "Chemistry", subject: "Inorganic", class: "12-A", room: "Lab 3", day: 1, startSlot: 3, duration: 1, color: "bg-warning" },
  { id: 9, title: "Mathematics", subject: "Algebra", class: "9-C", room: "102", day: 1, startSlot: 5, duration: 1, color: "bg-primary" },
  { id: 10, title: "Mathematics", subject: "Algebra", class: "10-A", room: "101", day: 2, startSlot: 0, duration: 1, color: "bg-primary" },
  { id: 11, title: "Physics", subject: "Waves", class: "11-B", room: "204", day: 2, startSlot: 1, duration: 1, color: "bg-success" },
  { id: 12, title: "Chemistry", subject: "Physical", class: "12-A", room: "Lab 3", day: 2, startSlot: 2, duration: 1, color: "bg-warning" },
  { id: 13, title: "Science", subject: "Biology", class: "8-A", room: "205", day: 2, startSlot: 5, duration: 1, color: "bg-info" },
  { id: 14, title: "Physics", subject: "Mechanics", class: "11-B", room: "204", day: 3, startSlot: 0, duration: 1, color: "bg-success" },
  { id: 15, title: "Mathematics", subject: "Geometry", class: "10-A", room: "101", day: 3, startSlot: 2, duration: 1, color: "bg-primary" },
  { id: 16, title: "Chemistry", subject: "Organic", class: "12-A", room: "Lab 3", day: 3, startSlot: 3, duration: 1, color: "bg-warning" },
  { id: 17, title: "Mathematics", subject: "Algebra", class: "9-C", room: "102", day: 3, startSlot: 5, duration: 1, color: "bg-primary" },
  { id: 18, title: "Physics", subject: "Optics", class: "10-B", room: "204", day: 3, startSlot: 6, duration: 1, color: "bg-success" },
  { id: 19, title: "Mathematics", subject: "Calculus", class: "10-A", room: "101", day: 4, startSlot: 0, duration: 1, color: "bg-primary" },
  { id: 20, title: "Science", subject: "Chemistry", class: "8-A", room: "205", day: 4, startSlot: 1, duration: 1, color: "bg-info" },
  { id: 21, title: "Physics", subject: "Waves", class: "11-B", room: "204", day: 4, startSlot: 2, duration: 1, color: "bg-success" },
  { id: 22, title: "Chemistry", subject: "Physical", class: "12-A", room: "Lab 3", day: 4, startSlot: 5, duration: 1, color: "bg-warning" },
  { id: 23, title: "Physics", subject: "Mechanics", class: "10-B", room: "204", day: 4, startSlot: 6, duration: 1, color: "bg-success" },
  { id: 24, title: "Mathematics", subject: "Algebra", class: "9-C", room: "102", day: 5, startSlot: 0, duration: 1, color: "bg-primary" },
  { id: 25, title: "Science", subject: "Biology", class: "8-A", room: "205", day: 5, startSlot: 1, duration: 1, color: "bg-info" },
  { id: 26, title: "Mathematics", subject: "Calculus", class: "10-A", room: "101", day: 5, startSlot: 3, duration: 1, color: "bg-primary" },
];

const today = new Date().getDay(); // 0=Sun
const todayIndex = today === 0 ? 5 : today - 1; // map to 0-5 Mon-Sat

const Schedule = () => {
  const [view, setView] = useState<"week" | "day">("week");
  const [selectedDay, setSelectedDay] = useState(Math.min(todayIndex, 5));

  const dayEvents = events.filter((e) => e.day === selectedDay).sort((a, b) => a.startSlot - b.startSlot);

  const totalClasses = events.length;
  const todayClasses = events.filter((e) => e.day === Math.min(todayIndex, 5)).length;

  return (
    <AppLayout>
      <div className="max-w-7xl mx-auto">
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="flex items-start justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Schedule</h1>
            <p className="text-muted-foreground mt-1">{totalClasses} classes this week · {todayClasses} today</p>
          </div>
          <div className="flex items-center gap-1 bg-muted p-1 rounded-lg">
            <button
              onClick={() => setView("week")}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all ${view === "week" ? "bg-card text-foreground shadow-sm" : "text-muted-foreground"}`}
            >
              Week
            </button>
            <button
              onClick={() => setView("day")}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all ${view === "day" ? "bg-card text-foreground shadow-sm" : "text-muted-foreground"}`}
            >
              Day
            </button>
          </div>
        </motion.div>

        {view === "week" ? (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-5">
            <div className="bg-card border border-border rounded-xl overflow-hidden shadow-sm">
              {/* Header */}
              <div className="grid grid-cols-[60px_repeat(6,1fr)] border-b border-border">
                <div className="p-3" />
                {weekDays.map((d, i) => (
                  <button
                    key={d}
                    onClick={() => { setSelectedDay(i); setView("day"); }}
                    className={`p-3 text-center border-l border-border hover:bg-muted/50 transition-colors ${
                      i === Math.min(todayIndex, 5) ? "bg-primary/5" : ""
                    }`}
                  >
                    <p className="text-[10px] font-semibold text-muted-foreground uppercase">{d}</p>
                    <p className={`text-sm font-bold mt-0.5 ${i === Math.min(todayIndex, 5) ? "text-primary" : "text-foreground"}`}>
                      {16 + i}
                    </p>
                  </button>
                ))}
              </div>
              {/* Grid */}
              {timeSlots.map((time, slotIdx) => (
                <div key={time} className="grid grid-cols-[60px_repeat(6,1fr)] border-b border-border last:border-0 min-h-[56px]">
                  <div className="p-2 flex items-start justify-end pr-3">
                    <span className="text-[10px] text-muted-foreground font-medium">{time}</span>
                  </div>
                  {weekDays.map((_, dayIdx) => {
                    const evt = events.find((e) => e.day === dayIdx && e.startSlot === slotIdx);
                    return (
                      <div key={dayIdx} className="border-l border-border p-0.5 relative">
                        {evt && (
                          <div
                            className={`${evt.color}/10 border-l-2 ${evt.color.replace("bg-", "border-l-")} rounded-md p-1.5 h-full cursor-pointer hover:shadow-sm transition-shadow`}
                            onClick={() => { setSelectedDay(dayIdx); setView("day"); }}
                          >
                            <p className={`text-[10px] font-bold ${evt.color.replace("bg-", "text-")} truncate`}>{evt.title}</p>
                            <p className="text-[9px] text-muted-foreground truncate">{evt.class} · {evt.room}</p>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          </motion.div>
        ) : (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-5">
            {/* Day nav */}
            <div className="flex items-center gap-3 mb-5">
              <button
                onClick={() => setSelectedDay(Math.max(0, selectedDay - 1))}
                className="p-1.5 rounded-lg bg-card border border-border hover:bg-muted transition-colors"
              >
                <ChevronLeft className="w-4 h-4 text-foreground" />
              </button>
              <h2 className="text-lg font-bold text-foreground">{fullDays[selectedDay]}</h2>
              <button
                onClick={() => setSelectedDay(Math.min(5, selectedDay + 1))}
                className="p-1.5 rounded-lg bg-card border border-border hover:bg-muted transition-colors"
              >
                <ChevronRight className="w-4 h-4 text-foreground" />
              </button>
              <span className="text-xs text-muted-foreground ml-auto">{dayEvents.length} classes</span>
            </div>

            <div className="space-y-3">
              {dayEvents.map((evt, i) => (
                <motion.div
                  key={evt.id}
                  initial={{ opacity: 0, x: -15 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06 }}
                  className="flex gap-4"
                >
                  {/* Time */}
                  <div className="w-14 flex-shrink-0 text-right pt-3">
                    <p className="text-xs font-bold text-foreground">{timeSlots[evt.startSlot]}</p>
                    <p className="text-[10px] text-muted-foreground">AM</p>
                  </div>
                  {/* Card */}
                  <div className={`flex-1 ${evt.color}/5 border border-border rounded-xl p-4 border-l-3 ${evt.color.replace("bg-", "border-l-")}`}>
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="text-sm font-bold text-foreground">{evt.title}</h3>
                        <p className="text-xs text-muted-foreground mt-0.5">{evt.subject}</p>
                      </div>
                      <div className={`w-8 h-8 rounded-lg ${evt.color}/15 flex items-center justify-center`}>
                        <BookOpen className={`w-4 h-4 ${evt.color.replace("bg-", "text-")}`} />
                      </div>
                    </div>
                    <div className="flex items-center gap-4 mt-3">
                      <span className="flex items-center gap-1 text-[11px] text-muted-foreground">
                        <Clock className="w-3 h-3" /> {timeSlots[evt.startSlot]} - {timeSlots[evt.startSlot + evt.duration]}
                      </span>
                      <span className="flex items-center gap-1 text-[11px] text-muted-foreground">
                        <MapPin className="w-3 h-3" /> Room {evt.room}
                      </span>
                      <span className="text-[11px] font-medium text-primary">Class {evt.class}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
              {dayEvents.length === 0 && (
                <div className="text-center py-16 text-muted-foreground">
                  <Calendar className="w-10 h-10 mx-auto mb-2 opacity-40" />
                  <p className="text-sm">No classes scheduled</p>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </div>
    </AppLayout>
  );
};

export default Schedule;
