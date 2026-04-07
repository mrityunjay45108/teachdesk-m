import { useState } from "react";
import { motion } from "framer-motion";
import {
  User, Mail, Phone, MapPin, BookOpen, Bell, Shield, Palette, Save,
  Camera, GraduationCap, Calendar, Award,
} from "lucide-react";
import AppLayout from "@/components/AppLayout";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { toast } from "@/hooks/use-toast";

type TabType = "profile" | "notifications" | "appearance" | "security";

const tabs: { id: TabType; label: string; icon: typeof User }[] = [
  { id: "profile", label: "Profile", icon: User },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "appearance", label: "Appearance", icon: Palette },
  { id: "security", label: "Security", icon: Shield },
];

interface ProfileForm {
  name: string;
  email: string;
  phone: string;
  address: string;
  subject: string;
  experience: string;
  qualification: string;
  bio: string;
}

const Settings = () => {
  const [activeTab, setActiveTab] = useState<TabType>("profile");
  const [profile, setProfile] = useState<ProfileForm>({
    name: "Mrityunjay Kumar",
    email: "mrityunjay.kumar@teachdesk.in",
    phone: "+91 98765 43210",
    address: "Mumbai, Maharashtra",
    subject: "Mathematics, Physics",
    experience: "8 years",
    qualification: "M.Sc Mathematics, B.Ed",
    bio: "Passionate mathematics teacher with 8 years of experience in CBSE curriculum. Dedicated to making complex concepts simple and accessible for all students.",
  });

  const [notifications, setNotifications] = useState({
    emailAssignment: true,
    emailAttendance: false,
    pushMessages: true,
    pushReminders: true,
    smsParent: false,
    weeklyReport: true,
  });

  const [theme, setTheme] = useState<"light" | "dark" | "system">("light");

  const handleProfileChange = (key: keyof ProfileForm, value: string) => {
    setProfile((p) => ({ ...p, [key]: value }));
  };

  const handleSave = () => {
    toast({ title: "Profile saved", description: "Your changes have been saved successfully." });
  };

  const profileFields: { key: keyof ProfileForm; label: string; icon: typeof User; type?: string; textarea?: boolean }[] = [
    { key: "name", label: "Full Name", icon: User },
    { key: "email", label: "Email", icon: Mail, type: "email" },
    { key: "phone", label: "Phone", icon: Phone, type: "tel" },
    { key: "address", label: "Location", icon: MapPin },
    { key: "subject", label: "Subjects", icon: BookOpen },
    { key: "experience", label: "Experience", icon: Calendar },
    { key: "qualification", label: "Qualification", icon: Award },
    { key: "bio", label: "Bio", icon: User, textarea: true },
  ];

  return (
    <AppLayout>
      <div className="max-w-5xl mx-auto">
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-2xl font-bold text-foreground">Settings</h1>
          <p className="text-muted-foreground mt-1">Manage your profile and preferences</p>
        </motion.div>

        <div className="mt-5 flex gap-6">
          {/* Sidebar */}
          <div className="w-52 flex-shrink-0">
            <nav className="space-y-1">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                    activeTab === tab.id
                      ? "bg-primary/10 text-primary"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  }`}
                >
                  <tab.icon className="w-4 h-4" />{tab.label}
                </button>
              ))}
            </nav>
          </div>

          {/* Content */}
          <div className="flex-1">
            {activeTab === "profile" && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
                {/* Avatar Card */}
                <div className="bg-card border border-border rounded-xl p-6">
                  <div className="flex items-center gap-5">
                    <div className="relative group">
                      <Avatar className="w-20 h-20">
                        <AvatarFallback className="bg-primary/10 text-primary text-xl font-bold">MK</AvatarFallback>
                      </Avatar>
                      <button className="absolute inset-0 flex items-center justify-center bg-foreground/40 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                        <Camera className="w-5 h-5 text-card" />
                      </button>
                    </div>
                    <div>
                      <h2 className="text-lg font-bold text-foreground">{profile.name}</h2>
                      <div className="flex items-center gap-2 mt-1">
                        <GraduationCap className="w-3.5 h-3.5 text-primary" />
                        <span className="text-xs text-muted-foreground">Senior Teacher · {profile.subject}</span>
                      </div>
                      <div className="flex gap-3 mt-3">
                        <div className="text-center px-3 py-1.5 bg-primary/5 rounded-lg">
                          <p className="text-sm font-bold text-primary">245</p>
                          <p className="text-[10px] text-muted-foreground">Students</p>
                        </div>
                        <div className="text-center px-3 py-1.5 bg-success/5 rounded-lg">
                          <p className="text-sm font-bold text-success">6</p>
                          <p className="text-[10px] text-muted-foreground">Classes</p>
                        </div>
                        <div className="text-center px-3 py-1.5 bg-warning/5 rounded-lg">
                          <p className="text-sm font-bold text-warning">8 yrs</p>
                          <p className="text-[10px] text-muted-foreground">Experience</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Form */}
                <div className="bg-card border border-border rounded-xl p-6">
                  <h3 className="text-sm font-bold text-foreground mb-4">Personal Information</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {profileFields.map(({ key, label, icon: Icon, type, textarea }) => (
                      <div key={key} className={textarea ? "md:col-span-2" : ""}>
                        <label className="flex items-center gap-1.5 text-xs font-semibold text-foreground mb-1.5">
                          <Icon className="w-3.5 h-3.5 text-muted-foreground" />{label}
                        </label>
                        {textarea ? (
                          <textarea
                            value={profile[key]}
                            onChange={(e) => handleProfileChange(key, e.target.value)}
                            rows={3}
                            className="w-full px-3 py-2 bg-muted/50 border border-border rounded-lg text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring resize-none"
                          />
                        ) : (
                          <input
                            type={type || "text"}
                            value={profile[key]}
                            onChange={(e) => handleProfileChange(key, e.target.value)}
                            className="w-full px-3 py-2 bg-muted/50 border border-border rounded-lg text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                          />
                        )}
                      </div>
                    ))}
                  </div>
                  <button
                    onClick={handleSave}
                    className="mt-5 flex items-center gap-2 px-5 py-2.5 bg-primary text-primary-foreground rounded-lg text-sm font-semibold hover:opacity-90 transition-opacity"
                  >
                    <Save className="w-4 h-4" /> Save Changes
                  </button>
                </div>
              </motion.div>
            )}

            {activeTab === "notifications" && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <div className="bg-card border border-border rounded-xl p-6 space-y-5">
                  <h3 className="text-sm font-bold text-foreground">Notification Preferences</h3>
                  {[
                    { key: "emailAssignment" as const, title: "Assignment Updates", desc: "Email when students submit assignments" },
                    { key: "emailAttendance" as const, title: "Attendance Alerts", desc: "Email when attendance drops below 75%" },
                    { key: "pushMessages" as const, title: "New Messages", desc: "Push notification for new messages" },
                    { key: "pushReminders" as const, title: "Class Reminders", desc: "Remind 15 min before each class" },
                    { key: "smsParent" as const, title: "SMS to Parents", desc: "Auto-send attendance SMS to parents" },
                    { key: "weeklyReport" as const, title: "Weekly Report", desc: "Receive weekly performance summary" },
                  ].map((item) => (
                    <div key={item.key} className="flex items-center justify-between py-2 border-b border-border last:border-0">
                      <div>
                        <p className="text-sm font-semibold text-foreground">{item.title}</p>
                        <p className="text-xs text-muted-foreground">{item.desc}</p>
                      </div>
                      <button
                        onClick={() => setNotifications((p) => ({ ...p, [item.key]: !p[item.key] }))}
                        className={`w-11 h-6 rounded-full transition-colors relative ${notifications[item.key] ? "bg-primary" : "bg-muted"}`}
                      >
                        <div className={`w-5 h-5 rounded-full bg-card shadow-sm absolute top-0.5 transition-transform ${notifications[item.key] ? "translate-x-5" : "translate-x-0.5"}`} />
                      </button>
                    </div>
                  ))}
                  <button
                    onClick={() => toast({ title: "Preferences saved" })}
                    className="flex items-center gap-2 px-5 py-2.5 bg-primary text-primary-foreground rounded-lg text-sm font-semibold hover:opacity-90 transition-opacity"
                  >
                    <Save className="w-4 h-4" /> Save Preferences
                  </button>
                </div>
              </motion.div>
            )}

            {activeTab === "appearance" && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <div className="bg-card border border-border rounded-xl p-6">
                  <h3 className="text-sm font-bold text-foreground mb-4">Theme</h3>
                  <div className="grid grid-cols-3 gap-3">
                    {([
                      { value: "light" as const, label: "Light", bg: "bg-background", fg: "bg-foreground" },
                      { value: "dark" as const, label: "Dark", bg: "bg-foreground", fg: "bg-background" },
                      { value: "system" as const, label: "System", bg: "bg-muted", fg: "bg-foreground" },
                    ]).map((t) => (
                      <button
                        key={t.value}
                        onClick={() => setTheme(t.value)}
                        className={`p-4 rounded-xl border-2 transition-all ${
                          theme === t.value ? "border-primary bg-primary/5" : "border-border hover:border-muted-foreground/30"
                        }`}
                      >
                        <div className={`w-full h-16 ${t.bg} rounded-lg mb-2 flex items-center justify-center`}>
                          <div className={`w-8 h-2 ${t.fg} rounded-full opacity-30`} />
                        </div>
                        <p className="text-xs font-semibold text-foreground">{t.label}</p>
                      </button>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === "security" && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
                <div className="bg-card border border-border rounded-xl p-6">
                  <h3 className="text-sm font-bold text-foreground mb-4">Change Password</h3>
                  <div className="space-y-3 max-w-sm">
                    <div>
                      <label className="block text-xs font-semibold text-foreground mb-1">Current Password</label>
                      <input type="password" placeholder="••••••••" className="w-full px-3 py-2 bg-muted/50 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-foreground mb-1">New Password</label>
                      <input type="password" placeholder="••••••••" className="w-full px-3 py-2 bg-muted/50 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-foreground mb-1">Confirm New Password</label>
                      <input type="password" placeholder="••••••••" className="w-full px-3 py-2 bg-muted/50 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
                    </div>
                    <button
                      onClick={() => toast({ title: "Password updated" })}
                      className="flex items-center gap-2 px-5 py-2.5 bg-primary text-primary-foreground rounded-lg text-sm font-semibold hover:opacity-90 transition-opacity"
                    >
                      <Shield className="w-4 h-4" /> Update Password
                    </button>
                  </div>
                </div>
                <div className="bg-card border border-border rounded-xl p-6">
                  <h3 className="text-sm font-bold text-foreground mb-2">Two-Factor Authentication</h3>
                  <p className="text-xs text-muted-foreground mb-3">Add an extra layer of security to your account</p>
                  <button className="px-4 py-2 border border-border rounded-lg text-sm font-semibold text-foreground hover:bg-muted transition-colors">
                    Enable 2FA
                  </button>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </AppLayout>
  );
};

export default Settings;
