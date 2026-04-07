import { useState } from "react";
import { motion } from "framer-motion";
import { Search, Filter, MoreVertical, Phone, Mail, Plus, X } from "lucide-react";
import { z } from "zod";
import AppLayout from "@/components/AppLayout";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { toast } from "@/hooks/use-toast";

const studentSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100, "Name too long"),
  class: z.string().trim().min(1, "Class is required").max(20, "Class too long"),
  roll: z.string().trim().min(1, "Roll number is required").max(10, "Roll number too long"),
  phone: z.string().trim().regex(/^\d{10}$/, "Enter valid 10-digit phone number"),
  email: z.string().trim().email("Enter a valid email").max(255, "Email too long"),
});

type StudentForm = z.infer<typeof studentSchema>;

const initialStudents = [
  { id: 1, name: "Aarav Patel", class: "10-A", roll: "01", phone: "9876543210", email: "aarav@email.com", attendance: 95, grade: "A" },
  { id: 2, name: "Priya Singh", class: "10-A", roll: "02", phone: "9876543211", email: "priya@email.com", attendance: 88, grade: "B+" },
  { id: 3, name: "Rohan Kumar", class: "10-A", roll: "03", phone: "9876543212", email: "rohan@email.com", attendance: 92, grade: "A-" },
  { id: 4, name: "Ananya Gupta", class: "10-A", roll: "04", phone: "9876543213", email: "ananya@email.com", attendance: 97, grade: "A+" },
  { id: 5, name: "Vikram Reddy", class: "10-A", roll: "05", phone: "9876543214", email: "vikram@email.com", attendance: 78, grade: "B" },
  { id: 6, name: "Sneha Joshi", class: "10-A", roll: "06", phone: "9876543215", email: "sneha@email.com", attendance: 91, grade: "A" },
  { id: 7, name: "Arjun Nair", class: "10-A", roll: "07", phone: "9876543216", email: "arjun@email.com", attendance: 85, grade: "B+" },
  { id: 8, name: "Kavya Sharma", class: "10-A", roll: "08", phone: "9876543217", email: "kavya@email.com", attendance: 94, grade: "A" },
];

const getAttendanceColor = (att: number) => {
  if (att >= 90) return "text-success";
  if (att >= 80) return "text-warning";
  return "text-destructive";
};

const emptyForm: StudentForm = { name: "", class: "", roll: "", phone: "", email: "" };

const Students = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [students, setStudents] = useState(initialStudents);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [form, setForm] = useState<StudentForm>(emptyForm);
  const [errors, setErrors] = useState<Partial<Record<keyof StudentForm, string>>>({});

  const filtered = students.filter((s) =>
    s.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleChange = (field: keyof StudentForm, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleSubmit = () => {
    const result = studentSchema.safeParse(form);
    if (!result.success) {
      const fieldErrors: Partial<Record<keyof StudentForm, string>> = {};
      result.error.issues.forEach((e) => {
        const field = e.path[0] as keyof StudentForm;
        if (!fieldErrors[field]) fieldErrors[field] = e.message;
      });
      setErrors(fieldErrors);
      return;
    }

    const newStudent = {
      id: Date.now(),
      ...result.data,
      attendance: 100,
      grade: "N/A",
    };
    setStudents((prev) => [...prev, newStudent]);
    setForm(emptyForm);
    setErrors({});
    setDialogOpen(false);
    toast({ title: "Student added", description: `${result.data.name} has been added successfully.` });
  };

  const fields: { key: keyof StudentForm; label: string; placeholder: string; type?: string }[] = [
    { key: "name", label: "Full Name", placeholder: "e.g. Aarav Patel" },
    { key: "class", label: "Class", placeholder: "e.g. 10-A" },
    { key: "roll", label: "Roll Number", placeholder: "e.g. 09" },
    { key: "phone", label: "Phone", placeholder: "e.g. 9876543210", type: "tel" },
    { key: "email", label: "Email", placeholder: "e.g. student@email.com", type: "email" },
  ];

  return (
    <AppLayout>
      <div className="max-w-7xl mx-auto">
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-2xl font-bold text-foreground">Students</h1>
          <p className="text-muted-foreground mt-1">Manage and view all students</p>
        </motion.div>

        {/* Toolbar */}
        <div className="flex items-center gap-3 mt-5 mb-4">
          <div className="flex items-center gap-2 bg-card border border-border rounded-lg px-3 py-2 flex-1 max-w-sm">
            <Search className="w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search students..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-transparent text-sm outline-none flex-1 text-foreground placeholder:text-muted-foreground"
              maxLength={100}
            />
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-card border border-border rounded-lg text-sm font-medium text-foreground hover:bg-muted transition-colors">
            <Filter className="w-4 h-4" />
            Filter
          </button>
          <button
            onClick={() => setDialogOpen(true)}
            className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-semibold hover:opacity-90 transition-opacity ml-auto"
          >
            <Plus className="w-4 h-4" /> Add Student
          </button>
        </div>

        {/* Table */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="bg-card rounded-xl border border-border shadow-sm overflow-hidden"
        >
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-muted/50">
                <th className="text-left text-xs font-semibold text-muted-foreground px-5 py-3">Student</th>
                <th className="text-left text-xs font-semibold text-muted-foreground px-5 py-3">Roll No</th>
                <th className="text-left text-xs font-semibold text-muted-foreground px-5 py-3">Class</th>
                <th className="text-left text-xs font-semibold text-muted-foreground px-5 py-3">Attendance</th>
                <th className="text-left text-xs font-semibold text-muted-foreground px-5 py-3">Grade</th>
                <th className="text-left text-xs font-semibold text-muted-foreground px-5 py-3">Contact</th>
                <th className="text-left text-xs font-semibold text-muted-foreground px-5 py-3"></th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((student, index) => (
                <motion.tr
                  key={student.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: index * 0.05 }}
                  className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors"
                >
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-3">
                      <Avatar className="w-8 h-8">
                        <AvatarFallback className="bg-primary/10 text-primary text-xs font-semibold">
                          {student.name.split(" ").map(n => n[0]).join("")}
                        </AvatarFallback>
                      </Avatar>
                      <span className="text-sm font-medium text-foreground">{student.name}</span>
                    </div>
                  </td>
                  <td className="px-5 py-3 text-sm text-muted-foreground">{student.roll}</td>
                  <td className="px-5 py-3 text-sm text-muted-foreground">{student.class}</td>
                  <td className="px-5 py-3">
                    <span className={`text-sm font-semibold ${getAttendanceColor(student.attendance)}`}>
                      {student.attendance}%
                    </span>
                  </td>
                  <td className="px-5 py-3">
                    <span className="text-sm font-semibold bg-primary/10 text-primary px-2 py-0.5 rounded">
                      {student.grade}
                    </span>
                  </td>
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-2">
                      <button className="p-1.5 rounded hover:bg-muted transition-colors">
                        <Phone className="w-3.5 h-3.5 text-muted-foreground" />
                      </button>
                      <button className="p-1.5 rounded hover:bg-muted transition-colors">
                        <Mail className="w-3.5 h-3.5 text-muted-foreground" />
                      </button>
                    </div>
                  </td>
                  <td className="px-5 py-3">
                    <button className="p-1.5 rounded hover:bg-muted transition-colors">
                      <MoreVertical className="w-4 h-4 text-muted-foreground" />
                    </button>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </motion.div>

        {/* Add Student Dialog */}
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>Add New Student</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 mt-2">
              {fields.map((f) => (
                <div key={f.key}>
                  <label className="text-sm font-medium text-foreground mb-1 block">{f.label}</label>
                  <input
                    type={f.type || "text"}
                    placeholder={f.placeholder}
                    value={form[f.key]}
                    onChange={(e) => handleChange(f.key, e.target.value)}
                    maxLength={f.key === "phone" ? 10 : f.key === "email" ? 255 : 100}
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
                Add Student
              </button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </AppLayout>
  );
};

export default Students;
