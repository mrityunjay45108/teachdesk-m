import { Users, ClipboardCheck, BookOpen, FileText } from "lucide-react";
import StatCard from "@/components/StatCard";
import ScheduleCard from "@/components/ScheduleCard";
import RecentAssignments from "@/components/RecentAssignments";
import AppLayout from "@/components/AppLayout";
import { motion } from "framer-motion";

const Dashboard = () => {
  return (
    <AppLayout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6"
        >
          <h1 className="text-2xl font-bold text-foreground">Good Morning, Mrityunjay 👋</h1>
          <p className="text-muted-foreground mt-1">Here's what's happening in your classes today.</p>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <StatCard title="Total Students" value={245} icon={Users} change="+12 this month" variant="primary" />
          <StatCard title="Today's Attendance" value="92%" icon={ClipboardCheck} change="3 absent today" variant="success" />
          <StatCard title="Active Classes" value={8} icon={BookOpen} change="5 today" variant="warning" />
          <StatCard title="Pending Assignments" value={14} icon={FileText} change="6 due this week" variant="info" />
        </div>

        {/* Content grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <ScheduleCard />
          <RecentAssignments />
        </div>
      </div>
    </AppLayout>
  );
};

export default Dashboard;
