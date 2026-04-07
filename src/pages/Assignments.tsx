import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FileText, Plus, Calendar, Users, Clock, CheckCircle2, AlertCircle,
  ChevronRight, Filter, Search, X,
} from "lucide-react";
import { z } from "zod";
import AppLayout from "@/components/AppLayout";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { toast } from "@/hooks/use-toast";

type Status = "active" | "submitted" | "graded" | "overdue";

interface Assignment {
  id: number;
  title: string;
  subject: string;
  class: string;
  dueDate: string;
  status: Status;
  submissions: number;
  totalStudents: number;
  description: string;
}

const assignmentSchema = z.object({
  title: z.string().trim().min(1, "Title is required").max(100, "Max 100 characters"),
  subject: z.string().trim().min(1, "Subject is required").max(50),
  className: z.string().trim().min(1, "Class is required").max(50),
  dueDate: z.string().min(1, "Due date is required"),
  description: z.string().trim().min(1, "Description is required").max(500),
  totalStudents: z.coerce.number().int().min(1).max(999),
});

type AssignmentForm = z.infer<typeof assignmentSchema>;

const emptyForm: AssignmentForm = {
  title: "", subject: "", className: "", dueDate: "", description: "", totalStudents: 35,
};

const initialAssignments: Assignment[] = [
  { id: 1, title: "Quadratic Equations Practice", subject: "Mathematics", class: "Class 10-A", dueDate: "2026-03-18", status: "active", submissions: 20, totalStudents: 35, description: "Complete exercises 1-20 from Chapter 4" },
  { id: 2, title: "Newton's Laws Lab Report", subject: "Physics", class: "Class 11-B", dueDate: "2026-03-17", status: "submitted", submissions: 30, totalStudents: 32, description: "Write a lab report on the Newton's Laws experiment" },
  { id: 3, title: "Periodic Table Quiz", subject: "Chemistry", class: "Class 12-A", dueDate: "2026-03-15", status: "graded", submissions: 30, totalStudents: 30, description: "Quiz covering groups 1-4 of the periodic table" },
  { id: 4, title: "Algebra Worksheet", subject: "Mathematics", class: "Class 9-C", dueDate: "2026-03-14", status: "overdue", submissions: 28, totalStudents: 40, description: "Complete the algebra basics worksheet" },
  { id: 5, title: "Wave Motion Assignment", subject: "Physics", class: "Class 10-B", dueDate: "2026-03-20", status: "active", submissions: 10, totalStudents: 33, description: "Answer questions on wave motion and sound" },
  { id: 6, title: "Ecosystem Diagram", subject: "Science", class: "Class 8-A", dueDate: "2026-03-19", status: "active", submissions: 15, totalStudents: 38, description: "Draw and label an ecosystem diagram" },
];

const statusConfig: Record<Status, { label: string; color: string; icon: typeof CheckCircle2 }> = {
  active: { label: "Active", color: "bg-primary/10 text-primary border-primary/20", icon: Clock },
  submitted: { label: "Submitted", color: "bg-success/10 text-success border-success/20", icon: CheckCircle2 },
  graded: { label: "Graded", color: "bg-info/10 text-info border-info/20", icon: CheckCircle2 },
  overdue: { label: "Overdue", color: "bg-destructive/10 text-destructive border-destructive/20", icon: AlertCircle },
};

const Assignments = () => {
  const [assignments, setAssignments] = useState(initialAssignments);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [form, setForm] = useState<AssignmentForm>(emptyForm);
  const [errors, setErrors] = useState<Partial<Record<keyof AssignmentForm, string>>>({});
  const [filter, setFilter] = useState<Status | "all">("all");
  const [search, setSearch] = useState("");

  const filtered = assignments.filter((a) => {
    if (filter !== "all" && a.status !== filter) return false;
    if (search && !a.title.toLowerCase().includes(search.toLowerCase()) && !a.subject.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const handleChange = (field: keyof AssignmentForm, value: string | number) => {
    setForm((p) => ({ ...p, [field]: value }));
    if (errors[field]) setErrors((p) => ({ ...p, [field]: undefined }));
  };

  const handleSubmit = () => {
    const result = assignmentSchema.safeParse(form);
    if (!result.success) {
      const fieldErrors: Partial<Record<keyof AssignmentForm, string>> = {};
      result.error.issues.forEach((e) => {
        const f = e.path[0] as keyof AssignmentForm;
        if (!fieldErrors[f]) fieldErrors[f] = e.message;
      });
      setErrors(fieldErrors);
      return;
    }
    const newAssignment: Assignment = {
      id: Date.now(),
      title: result.data.title,
      subject: result.data.subject,
      class: result.data.className,
      dueDate: result.data.dueDate,
      status: "active",
      submissions: 0,
      totalStudents: result.data.totalStudents,
      description: result.data.description,
    };
    setAssignments((p) => [newAssignment, ...p]);
    toast({ title: "Assignment created", description: `${result.data.title} has been added.` });
    setForm(emptyForm);
    setErrors({});
    setDialogOpen(false);
  };

  const counts = {
    all: assignments.length,
    active: assignments.filter((a) => a.status === "active").length,
    submitted: assignments.filter((a) => a.status === "submitted").length,
    graded: assignments.filter((a) => a.status === "graded").length,
    overdue: assignments.filter((a) => a.status === "overdue").length,
  };

  const formFields: { key: keyof AssignmentForm; label: string; placeholder: string; type?: string; textarea?: boolean }[] = [
    { key: "title", label: "Title", placeholder: "e.g. Quadratic Equations Practice" },
    { key: "subject", label: "Subject", placeholder: "e.g. Mathematics" },
    { key: "className", label: "Class", placeholder: "e.g. Class 10-A" },
    { key: "totalStudents", label: "Total Students", placeholder: "e.g. 35", type: "number" },
    { key: "dueDate", label: "Due Date", placeholder: "", type: "date" },
    { key: "description", label: "Description", placeholder: "Describe the assignment...", textarea: true },
  ];

  return (
    <AppLayout>
      <div className="max-w-7xl mx-auto">
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-2xl font-bold text-foreground">Assignments</h1>
          <p className="text-muted-foreground mt-1">Create, track, and manage assignments</p>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-5 mb-6">
          {(["active", "submitted", "graded", "overdue"] as Status[]).map((s) => {
            const cfg = statusConfig[s];
            const Icon = cfg.icon;
            return (
              <motion.button
                key={s}
                whileTap={{ scale: 0.97 }}
                onClick={() => setFilter(filter === s ? "all" : s)}
                className={`flex items-center gap-3 p-3.5 rounded-xl border transition-all ${
                  filter === s ? cfg.color + " border-current shadow-sm" : "bg-card border-border hover:bg-muted/50"
                }`}
              >
                <Icon className="w-4.5 h-4.5 flex-shrink-0" />
                <div className="text-left">
                  <p className="text-lg font-bold leading-tight">{counts[s]}</p>
                  <p className="text-[11px] font-medium opacity-75">{cfg.label}</p>
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Controls */}
        <div className="flex items-center gap-3 mb-4">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search assignments..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-3 py-2 bg-card border border-border rounded-lg text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            />
            {search && (
              <button onClick={() => setSearch("")} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
          <button
            onClick={() => setDialogOpen(true)}
            className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-semibold hover:opacity-90 transition-opacity"
          >
            <Plus className="w-4 h-4" /> New Assignment
          </button>
        </div>

        {/* Assignment List */}
        <div className="space-y-3">
          <AnimatePresence>
            {filtered.map((a, i) => {
              const cfg = statusConfig[a.status];
              const Icon = cfg.icon;
              const progress = Math.round((a.submissions / a.totalStudents) * 100);
              return (
                <motion.div
                  key={a.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ delay: i * 0.05 }}
                  className="bg-card border border-border rounded-xl p-4 hover:shadow-md transition-shadow"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="text-sm font-bold text-foreground truncate">{a.title}</h3>
                        <Badge variant="outline" className={`text-[10px] px-1.5 py-0 ${cfg.color}`}>
                          <Icon className="w-3 h-3 mr-1" />{cfg.label}
                        </Badge>
                      </div>
                      <p className="text-xs text-muted-foreground line-clamp-1">{a.description}</p>
                      <div className="flex items-center gap-4 mt-2.5">
                        <span className="flex items-center gap-1 text-xs text-muted-foreground">
                          <FileText className="w-3.5 h-3.5" />{a.subject}
                        </span>
                        <span className="flex items-center gap-1 text-xs text-muted-foreground">
                          <Users className="w-3.5 h-3.5" />{a.class}
                        </span>
                        <span className="flex items-center gap-1 text-xs text-muted-foreground">
                          <Calendar className="w-3.5 h-3.5" />Due {new Date(a.dueDate).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}
                        </span>
                      </div>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <p className="text-sm font-bold text-foreground">{a.submissions}/{a.totalStudents}</p>
                      <p className="text-[10px] text-muted-foreground">submitted</p>
                      <div className="w-20 h-1.5 bg-muted rounded-full mt-1.5 overflow-hidden">
                        <div className="h-full bg-primary rounded-full transition-all" style={{ width: `${progress}%` }} />
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
          {filtered.length === 0 && (
            <div className="text-center py-12 text-muted-foreground">
              <FileText className="w-10 h-10 mx-auto mb-2 opacity-40" />
              <p className="text-sm">No assignments found</p>
            </div>
          )}
        </div>

        {/* Dialog */}
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>New Assignment</DialogTitle>
            </DialogHeader>
            <div className="space-y-3 mt-2">
              {formFields.map(({ key, label, placeholder, type, textarea }) => (
                <div key={key}>
                  <label className="block text-xs font-semibold text-foreground mb-1">{label}</label>
                  {textarea ? (
                    <textarea
                      value={form[key] as string}
                      onChange={(e) => handleChange(key, e.target.value)}
                      placeholder={placeholder}
                      rows={3}
                      className="w-full px-3 py-2 bg-muted/50 border border-border rounded-lg text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring resize-none"
                    />
                  ) : (
                    <input
                      type={type || "text"}
                      value={form[key] as string | number}
                      onChange={(e) => handleChange(key, type === "number" ? Number(e.target.value) : e.target.value)}
                      placeholder={placeholder}
                      className="w-full px-3 py-2 bg-muted/50 border border-border rounded-lg text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                    />
                  )}
                  {errors[key] && <p className="text-xs text-destructive mt-0.5">{errors[key]}</p>}
                </div>
              ))}
              <button
                onClick={handleSubmit}
                className="w-full py-2.5 bg-primary text-primary-foreground rounded-lg text-sm font-semibold hover:opacity-90 transition-opacity"
              >
                Create Assignment
              </button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </AppLayout>
  );
};

export default Assignments;
