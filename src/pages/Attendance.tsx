import { useState } from "react";
import { motion } from "framer-motion";
import { Check, X, Calendar, ChevronLeft, ChevronRight } from "lucide-react";
import AppLayout from "@/components/AppLayout";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const students = [
  { id: 1, name: "Aarav Patel", roll: "01" },
  { id: 2, name: "Priya Singh", roll: "02" },
  { id: 3, name: "Rohan Kumar", roll: "03" },
  { id: 4, name: "Ananya Gupta", roll: "04" },
  { id: 5, name: "Vikram Reddy", roll: "05" },
  { id: 6, name: "Sneha Joshi", roll: "06" },
  { id: 7, name: "Arjun Nair", roll: "07" },
  { id: 8, name: "Kavya Sharma", roll: "08" },
  { id: 9, name: "Rahul Verma", roll: "09" },
  { id: 10, name: "Diya Iyer", roll: "10" },
];

type Status = "present" | "absent" | "unmarked";

const Attendance = () => {
  const [attendance, setAttendance] = useState<Record<number, Status>>(
    Object.fromEntries(students.map((s) => [s.id, "unmarked" as Status]))
  );

  const toggleAttendance = (id: number) => {
    setAttendance((prev) => {
      const current = prev[id];
      const next: Status = current === "unmarked" ? "present" : current === "present" ? "absent" : "unmarked";
      return { ...prev, [id]: next };
    });
  };

  const presentCount = Object.values(attendance).filter((v) => v === "present").length;
  const absentCount = Object.values(attendance).filter((v) => v === "absent").length;

  const markAll = (status: Status) => {
    setAttendance(Object.fromEntries(students.map((s) => [s.id, status])));
  };

  return (
    <AppLayout>
      <div className="max-w-4xl mx-auto">
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-2xl font-bold text-foreground">Attendance</h1>
          <p className="text-muted-foreground mt-1">Mark attendance for today's class</p>
        </motion.div>

        {/* Date & Class selector */}
        <div className="flex items-center justify-between mt-5 mb-4">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 bg-card border border-border rounded-lg px-3 py-2">
              <Calendar className="w-4 h-4 text-muted-foreground" />
              <span className="text-sm font-medium text-foreground">March 13, 2026</span>
            </div>
            <select className="bg-card border border-border rounded-lg px-3 py-2 text-sm font-medium text-foreground outline-none">
              <option>Class 10-A</option>
              <option>Class 10-B</option>
              <option>Class 11-A</option>
              <option>Class 12-A</option>
            </select>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => markAll("present")}
              className="px-3 py-2 bg-success/10 text-success rounded-lg text-xs font-semibold hover:bg-success/20 transition-colors"
            >
              Mark All Present
            </button>
            <button
              onClick={() => markAll("absent")}
              className="px-3 py-2 bg-destructive/10 text-destructive rounded-lg text-xs font-semibold hover:bg-destructive/20 transition-colors"
            >
              Mark All Absent
            </button>
          </div>
        </div>

        {/* Summary */}
        <div className="grid grid-cols-3 gap-4 mb-4">
          <div className="bg-card border border-border rounded-xl p-4 text-center">
            <p className="text-2xl font-bold text-foreground">{students.length}</p>
            <p className="text-xs text-muted-foreground mt-1">Total Students</p>
          </div>
          <div className="bg-card border border-border rounded-xl p-4 text-center">
            <p className="text-2xl font-bold text-success">{presentCount}</p>
            <p className="text-xs text-muted-foreground mt-1">Present</p>
          </div>
          <div className="bg-card border border-border rounded-xl p-4 text-center">
            <p className="text-2xl font-bold text-destructive">{absentCount}</p>
            <p className="text-xs text-muted-foreground mt-1">Absent</p>
          </div>
        </div>

        {/* Student list */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="bg-card rounded-xl border border-border shadow-sm overflow-hidden"
        >
          {students.map((student, index) => {
            const status = attendance[student.id];
            return (
              <motion.div
                key={student.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: index * 0.03 }}
                className={`flex items-center justify-between px-5 py-3 border-b border-border last:border-0 transition-colors ${
                  status === "present"
                    ? "bg-success/5"
                    : status === "absent"
                    ? "bg-destructive/5"
                    : ""
                }`}
              >
                <div className="flex items-center gap-3">
                  <Avatar className="w-9 h-9">
                    <AvatarFallback className="bg-primary/10 text-primary text-xs font-semibold">
                      {student.name.split(" ").map((n) => n[0]).join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="text-sm font-medium text-foreground">{student.name}</p>
                    <p className="text-xs text-muted-foreground">Roll No. {student.roll}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() =>
                      setAttendance((prev) => ({ ...prev, [student.id]: "present" }))
                    }
                    className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                      status === "present"
                        ? "bg-success text-success-foreground shadow-md scale-110"
                        : "bg-muted text-muted-foreground hover:bg-success/20"
                    }`}
                  >
                    <Check className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() =>
                      setAttendance((prev) => ({ ...prev, [student.id]: "absent" }))
                    }
                    className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                      status === "absent"
                        ? "bg-destructive text-destructive-foreground shadow-md scale-110"
                        : "bg-muted text-muted-foreground hover:bg-destructive/20"
                    }`}
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Submit */}
        <div className="mt-4 flex justify-end">
          <button className="px-6 py-2.5 bg-primary text-primary-foreground rounded-lg text-sm font-semibold hover:opacity-90 transition-opacity shadow-md">
            Save Attendance
          </button>
        </div>
      </div>
    </AppLayout>
  );
};

export default Attendance;
