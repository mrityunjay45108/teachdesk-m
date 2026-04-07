import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  BookOpen, Users, Clock, Plus, ChevronRight, Star, Crown, Zap, Check, Lock, X,
} from "lucide-react";
import { z } from "zod";
import AppLayout from "@/components/AppLayout";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent,
  AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { toast } from "@/hooks/use-toast";

type TabType = "classes" | "timetable" | "subscription";

const classSchema = z.object({
  name: z.string().trim().min(1, "Class name is required").max(50, "Max 50 characters"),
  subject: z.string().trim().min(1, "Subject is required").max(50, "Max 50 characters"),
  teacher: z.string().trim().min(1, "Teacher name is required").max(100, "Max 100 characters"),
  students: z.coerce.number().int().min(1, "At least 1 student").max(999, "Max 999"),
  schedule: z.string().trim().min(1, "Schedule is required").max(100, "Max 100 characters"),
});

type ClassForm = z.infer<typeof classSchema>;

const colorOptions = ["bg-primary", "bg-success", "bg-warning", "bg-info", "bg-destructive"];

const initialClasses = [
  { id: 1, name: "Class 10-A", subject: "Mathematics", students: 35, teacher: "Mrityunjay Kumar", schedule: "Mon, Wed, Fri - 8:00 AM", color: "bg-primary" },
  { id: 2, name: "Class 11-B", subject: "Physics", students: 32, teacher: "Mrityunjay Kumar", schedule: "Tue, Thu - 9:00 AM", color: "bg-success" },
  { id: 3, name: "Class 12-A", subject: "Chemistry", students: 30, teacher: "Neha Verma", schedule: "Mon, Wed - 10:30 AM", color: "bg-warning" },
  { id: 4, name: "Class 9-C", subject: "Mathematics", students: 40, teacher: "Mrityunjay Kumar", schedule: "Tue, Thu, Sat - 12:00 PM", color: "bg-info" },
  { id: 5, name: "Class 10-B", subject: "Physics", students: 33, teacher: "Amit Patel", schedule: "Mon, Fri - 2:00 PM", color: "bg-destructive" },
  { id: 6, name: "Class 8-A", subject: "Science", students: 38, teacher: "Priya Singh", schedule: "Wed, Fri - 11:00 AM", color: "bg-primary" },
];

const timetableData = [
  { day: "Monday", slots: [
    { time: "8:00 - 8:45", subject: "Mathematics", class: "10-A", room: "101" },
    { time: "9:00 - 9:45", subject: "Free Period", class: "-", room: "-" },
    { time: "10:00 - 10:45", subject: "Chemistry", class: "12-A", room: "Lab 3" },
    { time: "11:00 - 11:45", subject: "Science", class: "8-A", room: "205" },
    { time: "12:00 - 12:45", subject: "Lunch Break", class: "-", room: "-" },
    { time: "1:00 - 1:45", subject: "Mathematics", class: "9-C", room: "102" },
    { time: "2:00 - 2:45", subject: "Physics", class: "10-B", room: "204" },
  ]},
  { day: "Tuesday", slots: [
    { time: "8:00 - 8:45", subject: "Physics", class: "11-B", room: "204" },
    { time: "9:00 - 9:45", subject: "Mathematics", class: "10-A", room: "101" },
    { time: "10:00 - 10:45", subject: "Free Period", class: "-", room: "-" },
    { time: "11:00 - 11:45", subject: "Chemistry", class: "12-A", room: "Lab 3" },
    { time: "12:00 - 12:45", subject: "Lunch Break", class: "-", room: "-" },
    { time: "1:00 - 1:45", subject: "Mathematics", class: "9-C", room: "102" },
    { time: "2:00 - 2:45", subject: "Science", class: "8-A", room: "205" },
  ]},
  { day: "Wednesday", slots: [
    { time: "8:00 - 8:45", subject: "Mathematics", class: "10-A", room: "101" },
    { time: "9:00 - 9:45", subject: "Physics", class: "11-B", room: "204" },
    { time: "10:00 - 10:45", subject: "Chemistry", class: "12-A", room: "Lab 3" },
    { time: "11:00 - 11:45", subject: "Free Period", class: "-", room: "-" },
    { time: "12:00 - 12:45", subject: "Lunch Break", class: "-", room: "-" },
    { time: "1:00 - 1:45", subject: "Science", class: "8-A", room: "205" },
    { time: "2:00 - 2:45", subject: "Mathematics", class: "9-C", room: "102" },
  ]},
  { day: "Thursday", slots: [
    { time: "8:00 - 8:45", subject: "Physics", class: "11-B", room: "204" },
    { time: "9:00 - 9:45", subject: "Free Period", class: "-", room: "-" },
    { time: "10:00 - 10:45", subject: "Mathematics", class: "10-A", room: "101" },
    { time: "11:00 - 11:45", subject: "Chemistry", class: "12-A", room: "Lab 3" },
    { time: "12:00 - 12:45", subject: "Lunch Break", class: "-", room: "-" },
    { time: "1:00 - 1:45", subject: "Mathematics", class: "9-C", room: "102" },
    { time: "2:00 - 2:45", subject: "Physics", class: "10-B", room: "204" },
  ]},
  { day: "Friday", slots: [
    { time: "8:00 - 8:45", subject: "Mathematics", class: "10-A", room: "101" },
    { time: "9:00 - 9:45", subject: "Science", class: "8-A", room: "205" },
    { time: "10:00 - 10:45", subject: "Physics", class: "11-B", room: "204" },
    { time: "11:00 - 11:45", subject: "Free Period", class: "-", room: "-" },
    { time: "12:00 - 12:45", subject: "Lunch Break", class: "-", room: "-" },
    { time: "1:00 - 1:45", subject: "Chemistry", class: "12-A", room: "Lab 3" },
    { time: "2:00 - 2:45", subject: "Physics", class: "10-B", room: "204" },
  ]},
  { day: "Saturday", slots: [
    { time: "8:00 - 8:45", subject: "Mathematics", class: "9-C", room: "102" },
    { time: "9:00 - 9:45", subject: "Science", class: "8-A", room: "205" },
    { time: "10:00 - 10:45", subject: "Free Period", class: "-", room: "-" },
    { time: "11:00 - 11:45", subject: "Mathematics", class: "10-A", room: "101" },
    { time: "12:00 - 12:45", subject: "End of Day", class: "-", room: "-" },
  ]},
];

const plans = [
  {
    name: "Basic", price: "₹0", period: "/month", icon: Star, highlight: false,
    features: ["Up to 3 classes", "Basic attendance tracking", "Student management", "View timetable"],
    locked: ["Assignment grading", "Parent communication", "Analytics dashboard", "Export reports"],
    cta: "Current Plan", disabled: true,
  },
  {
    name: "Pro", price: "₹499", period: "/month", icon: Zap, highlight: true,
    features: ["Unlimited classes", "Advanced attendance & reports", "Assignment grading", "Parent communication", "Analytics dashboard", "Timetable management"],
    locked: ["AI-powered insights", "Custom branding"],
    cta: "Upgrade to Pro", disabled: false,
  },
  {
    name: "Institute", price: "₹1,999", period: "/month", icon: Crown, highlight: false,
    features: ["Everything in Pro", "Multi-teacher support", "AI-powered insights", "Custom branding", "Priority support", "Export reports (PDF/Excel)", "Fee management", "Admin dashboard"],
    locked: [],
    cta: "Contact Sales", disabled: false,
  },
];

const getSlotStyle = (subject: string) => {
  if (subject === "Free Period" || subject === "Lunch Break" || subject === "End of Day")
    return "bg-muted/50 text-muted-foreground";
  if (subject.includes("Math")) return "bg-primary/10 text-primary border-l-2 border-l-primary";
  if (subject.includes("Physics")) return "bg-success/10 text-success border-l-2 border-l-success";
  if (subject.includes("Chemistry")) return "bg-warning/10 text-warning border-l-2 border-l-warning";
  if (subject.includes("Science")) return "bg-info/10 text-info border-l-2 border-l-info";
  return "bg-muted text-foreground";
};

const emptyForm: ClassForm = { name: "", subject: "", teacher: "", students: 0, schedule: "" };

const Classes = () => {
  const [activeTab, setActiveTab] = useState<TabType>("classes");
  const [selectedDay, setSelectedDay] = useState(0);
  const [classes, setClasses] = useState(initialClasses);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState<ClassForm>(emptyForm);
  const [errors, setErrors] = useState<Partial<Record<keyof ClassForm, string>>>({});
  const [deleteId, setDeleteId] = useState<number | null>(null);

  const tabs: { id: TabType; label: string }[] = [
    { id: "classes", label: "My Classes" },
    { id: "timetable", label: "Timetable" },
    { id: "subscription", label: "Subscription" },
  ];

  const handleChange = (field: keyof ClassForm, value: string | number) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const openAdd = () => {
    setEditingId(null);
    setForm(emptyForm);
    setErrors({});
    setDialogOpen(true);
  };

  const openEdit = (cls: typeof classes[0]) => {
    setEditingId(cls.id);
    setForm({ name: cls.name, subject: cls.subject, teacher: cls.teacher, students: cls.students, schedule: cls.schedule });
    setErrors({});
    setDialogOpen(true);
  };

  const confirmDelete = () => {
    if (deleteId === null) return;
    setClasses((prev) => prev.filter((c) => c.id !== deleteId));
    toast({ title: "Class deleted", description: "The class has been removed." });
    setDeleteId(null);
  };

  const handleSubmit = () => {
    const result = classSchema.safeParse(form);
    if (!result.success) {
      const fieldErrors: Partial<Record<keyof ClassForm, string>> = {};
      result.error.issues.forEach((e) => {
        const field = e.path[0] as keyof ClassForm;
        if (!fieldErrors[field]) fieldErrors[field] = e.message;
      });
      setErrors(fieldErrors);
      return;
    }

    if (editingId !== null) {
      setClasses((prev) =>
        prev.map((c) => (c.id === editingId ? { ...c, ...result.data } : c))
      );
      toast({ title: "Class updated", description: `${result.data.name} has been updated.` });
    } else {
      const newClass = {
        id: Date.now(),
        ...result.data,
        color: colorOptions[classes.length % colorOptions.length],
      };
      setClasses((prev) => [...prev, newClass]);
      toast({ title: "Class added", description: `${result.data.name} has been added successfully.` });
    }
    setForm(emptyForm);
    setErrors({});
    setEditingId(null);
    setDialogOpen(false);
  };

  const formFields: { key: keyof ClassForm; label: string; placeholder: string; type?: string }[] = [
    { key: "name", label: "Class Name", placeholder: "e.g. Class 10-A" },
    { key: "subject", label: "Subject", placeholder: "e.g. Mathematics" },
    { key: "teacher", label: "Teacher", placeholder: "e.g. Mrityunjay Kumar" },
    { key: "students", label: "Number of Students", placeholder: "e.g. 35", type: "number" },
    { key: "schedule", label: "Schedule", placeholder: "e.g. Mon, Wed, Fri - 8:00 AM" },
  ];

  return (
    <AppLayout>
      <div className="max-w-7xl mx-auto">
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-2xl font-bold text-foreground">Classes</h1>
          <p className="text-muted-foreground mt-1">Manage your classes, timetable & subscription</p>
        </motion.div>

        {/* Tabs */}
        <div className="flex items-center gap-1 mt-5 mb-6 bg-muted p-1 rounded-xl w-fit">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                activeTab === tab.id
                  ? "bg-card text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {activeTab === "classes" && (
            <motion.div key="classes" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
              <div className="flex items-center justify-between mb-4">
                <p className="text-sm text-muted-foreground">{classes.length} classes</p>
                <button
                  onClick={openAdd}
                  className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-semibold hover:opacity-90 transition-opacity"
                >
                  <Plus className="w-4 h-4" /> Add Class
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {classes.map((cls, index) => (
                  <motion.div
                    key={cls.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.08 }}
                    className="bg-card border border-border rounded-xl p-5 hover:shadow-md transition-shadow cursor-pointer group"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className={`w-10 h-10 rounded-lg ${cls.color}/15 flex items-center justify-center`}>
                        <BookOpen className={`w-5 h-5 ${cls.color.replace("bg-", "text-")}`} />
                      </div>
                      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button
                          onClick={(e) => { e.stopPropagation(); openEdit(cls); }}
                          className="p-1.5 rounded-md hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"
                          title="Edit"
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/></svg>
                        </button>
                        <button
                          onClick={(e) => { e.stopPropagation(); setDeleteId(cls.id); }}
                          className="p-1.5 rounded-md hover:bg-destructive/10 text-muted-foreground hover:text-destructive transition-colors"
                          title="Delete"
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>
                        </button>
                      </div>
                    </div>
                    <h3 className="text-base font-bold text-foreground">{cls.name}</h3>
                    <p className="text-sm text-primary font-medium mt-0.5">{cls.subject}</p>
                    <div className="flex items-center gap-4 mt-4 pt-3 border-t border-border">
                      <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                        <Users className="w-3.5 h-3.5" />
                        {cls.students} students
                      </div>
                      <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                        <Clock className="w-3.5 h-3.5" />
                        {cls.schedule.split(" - ")[1]}
                      </div>
                    </div>
                    <div className="flex items-center gap-2 mt-3">
                      <Avatar className="w-6 h-6">
                        <AvatarFallback className="bg-primary/10 text-primary text-[10px] font-semibold">
                          {cls.teacher.split(" ").map((n) => n[0]).join("")}
                        </AvatarFallback>
                      </Avatar>
                      <span className="text-xs text-muted-foreground">{cls.teacher}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === "timetable" && (
            <motion.div key="timetable" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
              <div className="flex items-center gap-2 mb-5 overflow-x-auto pb-2">
                {timetableData.map((day, i) => (
                  <button
                    key={day.day}
                    onClick={() => setSelectedDay(i)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all ${
                      selectedDay === i
                        ? "bg-primary text-primary-foreground shadow-md"
                        : "bg-card border border-border text-foreground hover:bg-muted"
                    }`}
                  >
                    {day.day}
                  </button>
                ))}
              </div>
              <div className="bg-card rounded-xl border border-border shadow-sm overflow-hidden">
                <div className="grid grid-cols-4 bg-muted/50 border-b border-border">
                  <div className="px-5 py-3 text-xs font-semibold text-muted-foreground">Time</div>
                  <div className="px-5 py-3 text-xs font-semibold text-muted-foreground">Subject</div>
                  <div className="px-5 py-3 text-xs font-semibold text-muted-foreground">Class</div>
                  <div className="px-5 py-3 text-xs font-semibold text-muted-foreground">Room</div>
                </div>
                {timetableData[selectedDay].slots.map((slot, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: index * 0.05 }}
                    className={`grid grid-cols-4 border-b border-border last:border-0 ${getSlotStyle(slot.subject)} transition-colors`}
                  >
                    <div className="px-5 py-3.5 text-sm font-medium">{slot.time}</div>
                    <div className="px-5 py-3.5 text-sm font-semibold">{slot.subject}</div>
                    <div className="px-5 py-3.5 text-sm">{slot.class}</div>
                    <div className="px-5 py-3.5 text-sm">{slot.room}</div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === "subscription" && (
            <motion.div key="subscription" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
              <div className="text-center mb-8">
                <h2 className="text-xl font-bold text-foreground">Choose Your Plan</h2>
                <p className="text-muted-foreground text-sm mt-1">Unlock powerful features for your classroom</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-5xl mx-auto">
                {plans.map((plan, index) => (
                  <motion.div
                    key={plan.name}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className={`relative rounded-xl p-6 border transition-shadow ${
                      plan.highlight
                        ? "border-primary bg-card shadow-lg shadow-primary/10 ring-2 ring-primary/20"
                        : "border-border bg-card hover:shadow-md"
                    }`}
                  >
                    {plan.highlight && (
                      <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-primary text-primary-foreground text-xs font-bold rounded-full">
                        Most Popular
                      </div>
                    )}
                    <div className="flex items-center gap-3 mb-4">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                        plan.highlight ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                      }`}>
                        <plan.icon className="w-5 h-5" />
                      </div>
                      <h3 className="text-lg font-bold text-foreground">{plan.name}</h3>
                    </div>
                    <div className="mb-5">
                      <span className="text-3xl font-extrabold text-foreground">{plan.price}</span>
                      <span className="text-sm text-muted-foreground">{plan.period}</span>
                    </div>
                    <div className="space-y-2.5 mb-6">
                      {plan.features.map((f) => (
                        <div key={f} className="flex items-center gap-2 text-sm text-foreground">
                          <Check className="w-4 h-4 text-success flex-shrink-0" />
                          {f}
                        </div>
                      ))}
                      {plan.locked.map((f) => (
                        <div key={f} className="flex items-center gap-2 text-sm text-muted-foreground/60">
                          <Lock className="w-4 h-4 flex-shrink-0" />
                          {f}
                        </div>
                      ))}
                    </div>
                    <button
                      disabled={plan.disabled}
                      className={`w-full py-2.5 rounded-lg text-sm font-semibold transition-all ${
                        plan.highlight
                          ? "bg-primary text-primary-foreground hover:opacity-90 shadow-md"
                          : plan.disabled
                          ? "bg-muted text-muted-foreground cursor-not-allowed"
                          : "bg-card border border-border text-foreground hover:bg-muted"
                      }`}
                    >
                      {plan.cta}
                    </button>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Add Class Dialog */}
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>{editingId !== null ? "Edit Class" : "Add New Class"}</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 mt-2">
              {formFields.map((f) => (
                <div key={f.key}>
                  <label className="text-sm font-medium text-foreground mb-1 block">{f.label}</label>
                  <input
                    type={f.type || "text"}
                    placeholder={f.placeholder}
                    value={form[f.key]}
                    onChange={(e) => handleChange(f.key, f.type === "number" ? e.target.value : e.target.value)}
                    maxLength={f.key === "schedule" ? 100 : 50}
                    className={`w-full px-3 py-2 rounded-lg border text-sm bg-background text-foreground placeholder:text-muted-foreground outline-none focus:ring-2 focus:ring-primary/30 transition-all ${
                      errors[f.key] ? "border-destructive" : "border-border"
                    }`}
                  />
                  {errors[f.key] && (
                    <p className="text-xs text-destructive mt-1">{errors[f.key]}</p>
                  )}
                </div>
              ))}
              <button
                onClick={handleSubmit}
                className="w-full py-2.5 bg-primary text-primary-foreground rounded-lg text-sm font-semibold hover:opacity-90 transition-opacity"
              >
                {editingId !== null ? "Save Changes" : "Add Class"}
              </button>
            </div>
          </DialogContent>
        </Dialog>

        <AlertDialog open={deleteId !== null} onOpenChange={(open) => { if (!open) setDeleteId(null); }}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Delete Class</AlertDialogTitle>
              <AlertDialogDescription>
                Are you sure you want to delete this class? This action cannot be undone.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction onClick={confirmDelete} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
                Delete
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </AppLayout>
  );
};

export default Classes;
