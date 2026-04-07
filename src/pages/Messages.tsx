import { useState } from "react";
import { motion } from "framer-motion";
import {
  Search,
  Send,
  X,
  Phone,
  Video,
  MoreVertical,
  Check,
  CheckCheck,
} from "lucide-react";
import AppLayout from "@/components/AppLayout";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

interface Contact {
  id: number;
  name: string;
  role: string;
  lastMessage: string;
  time: string;
  unread: number;
  online: boolean;
}

interface Message {
  id: number;
  text: string;
  time: string;
  sent: boolean;
  read: boolean;
}

const contacts: Contact[] = [
  {
    id: 1,
    name: "Priya Singh",
    role: "Parent - Arjun (10-A)",
    lastMessage: "Thank you for the update!",
    time: "2m",
    unread: 2,
    online: true,
  },
  {
    id: 2,
    name: "Amit Patel",
    role: "Teacher - Physics",
    lastMessage: "The lab session is confirmed for Thursday",
    time: "15m",
    unread: 0,
    online: true,
  },
  {
    id: 3,
    name: "Neha Verma",
    role: "Teacher - Chemistry",
    lastMessage: "Can we discuss the exam schedule?",
    time: "1h",
    unread: 1,
    online: false,
  },
  {
    id: 4,
    name: "Sunita Devi",
    role: "Parent - Ravi (9-C)",
    lastMessage: "Is there extra class this Saturday?",
    time: "2h",
    unread: 0,
    online: false,
  },
  {
    id: 5,
    name: "Vikram Rao",
    role: "Principal",
    lastMessage: "Staff meeting at 4 PM",
    time: "3h",
    unread: 0,
    online: true,
  },
  {
    id: 6,
    name: "Meera Joshi",
    role: "Parent - Kavya (11-B)",
    lastMessage: "Please share the physics notes",
    time: "1d",
    unread: 0,
    online: false,
  },
];

const chatData: Record<number, Message[]> = {
  1: [
    {
      id: 1,
      text: "Hello Sir, how is Arjun doing in Mathematics?",
      time: "10:30 AM",
      sent: false,
      read: true,
    },
    {
      id: 2,
      text: "Hi Priya! Arjun is doing well. He scored 85% in the last test.",
      time: "10:32 AM",
      sent: true,
      read: true,
    },
    {
      id: 3,
      text: "That's wonderful! He has been practicing more at home.",
      time: "10:33 AM",
      sent: false,
      read: true,
    },
    {
      id: 4,
      text: "It shows! I'd recommend he focuses on Chapter 4 for the upcoming exam.",
      time: "10:35 AM",
      sent: true,
      read: true,
    },
    {
      id: 5,
      text: "Thank you for the update!",
      time: "10:36 AM",
      sent: false,
      read: true,
    },
  ],
  2: [
    {
      id: 1,
      text: "Hi Amit, can we use Lab 3 on Thursday?",
      time: "9:00 AM",
      sent: true,
      read: true,
    },
    {
      id: 2,
      text: "Let me check the schedule",
      time: "9:05 AM",
      sent: false,
      read: true,
    },
    {
      id: 3,
      text: "The lab session is confirmed for Thursday",
      time: "9:15 AM",
      sent: false,
      read: true,
    },
  ],
  3: [
    {
      id: 1,
      text: "Hi Neha, do you have the exam schedule ready?",
      time: "8:00 AM",
      sent: true,
      read: true,
    },
    {
      id: 2,
      text: "Can we discuss the exam schedule?",
      time: "8:30 AM",
      sent: false,
      read: false,
    },
  ],
};

const initials = (name: string) =>
  name
    .split(" ")
    .map((n) => n[0])
    .join("");

const Messages = () => {
  const [selectedId, setSelectedId] = useState<number | null>(1);
  const [search, setSearch] = useState("");
  const [newMessage, setNewMessage] = useState("");
  const [messages, setMessages] = useState(chatData);

  const selected = contacts.find((c) => c.id === selectedId);
  const currentMessages = selectedId ? messages[selectedId] || [] : [];

  const filteredContacts = contacts.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.role.toLowerCase().includes(search.toLowerCase()),
  );

  const handleSend = () => {
    if (!newMessage.trim() || !selectedId) return;
    const msg: Message = {
      id: Date.now(),
      text: newMessage.trim(),
      time: new Date().toLocaleTimeString("en-IN", {
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
      }),
      sent: true,
      read: false,
    };
    setMessages((prev) => ({
      ...prev,
      [selectedId]: [...(prev[selectedId] || []), msg],
    }));
    setNewMessage("");
  };

  return (
    <AppLayout>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-2xl font-bold text-foreground">Messages</h1>
          <p className="text-muted-foreground mt-1">
            Chat with parents, teachers & staff
          </p>
        </motion.div>

        <div
          className="mt-5 flex bg-card border border-border rounded-xl overflow-hidden shadow-sm"
          style={{ height: "calc(100vh - 200px)", minHeight: 480 }}
        >
          {/* Contacts */}
          <div className="w-80 border-r border-border flex flex-col flex-shrink-0">
            <div className="p-3 border-b border-border">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search contacts..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full pl-8 pr-3 py-2 bg-muted/50 rounded-lg text-xs text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                />
              </div>
            </div>
            <div className="flex-1 overflow-y-auto">
              {filteredContacts.map((c) => (
                <button
                  key={c.id}
                  onClick={() => setSelectedId(c.id)}
                  className={`w-full flex items-center gap-3 px-3 py-3 text-left hover:bg-muted/50 transition-colors border-b border-border/50 ${
                    selectedId === c.id ? "bg-primary/5" : ""
                  }`}
                >
                  <div className="relative flex-shrink-0">
                    <Avatar className="w-10 h-10">
                      <AvatarFallback className="bg-primary/10 text-primary text-xs font-bold">
                        {initials(c.name)}
                      </AvatarFallback>
                    </Avatar>
                    {c.online && (
                      <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-success rounded-full border-2 border-card" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <p className="text-xs font-bold text-foreground truncate">
                        {c.name}
                      </p>
                      <span className="text-[10px] text-muted-foreground flex-shrink-0">
                        {c.time}
                      </span>
                    </div>
                    <p className="text-[10px] text-muted-foreground truncate">
                      {c.lastMessage}
                    </p>
                  </div>
                  {c.unread > 0 && (
                    <span className="w-5 h-5 bg-primary text-primary-foreground rounded-full text-[10px] font-bold flex items-center justify-center flex-shrink-0">
                      {c.unread}
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Chat */}
          {selected ? (
            <div className="flex-1 flex flex-col">
              {/* Header */}
              <div className="flex items-center justify-between px-5 py-3 border-b border-border">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <Avatar className="w-9 h-9">
                      <AvatarFallback className="bg-primary/10 text-primary text-xs font-bold">
                        {initials(selected.name)}
                      </AvatarFallback>
                    </Avatar>
                    {selected.online && (
                      <div className="absolute bottom-0 right-0 w-2 h-2 bg-success rounded-full border-2 border-card" />
                    )}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-foreground">
                      {selected.name}
                    </p>
                    <p className="text-[10px] text-muted-foreground">
                      {selected.online ? "Online" : "Offline"} · {selected.role}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  <button className="p-2 rounded-lg hover:bg-muted text-muted-foreground transition-colors">
                    <Phone className="w-4 h-4" />
                  </button>
                  <button className="p-2 rounded-lg hover:bg-muted text-muted-foreground transition-colors">
                    <Video className="w-4 h-4" />
                  </button>
                  <button className="p-2 rounded-lg hover:bg-muted text-muted-foreground transition-colors">
                    <MoreVertical className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-5 space-y-3">
                {currentMessages.map((msg) => (
                  <motion.div
                    key={msg.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`flex ${msg.sent ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[70%] rounded-2xl px-3.5 py-2 ${
                        msg.sent
                          ? "bg-primary text-primary-foreground rounded-br-sm"
                          : "bg-muted text-foreground rounded-bl-sm"
                      }`}
                    >
                      <p className="text-sm">{msg.text}</p>
                      <div
                        className={`flex items-center gap-1 mt-0.5 ${msg.sent ? "justify-end" : ""}`}
                      >
                        <span
                          className={`text-[9px] ${msg.sent ? "text-primary-foreground/70" : "text-muted-foreground"}`}
                        >
                          {msg.time}
                        </span>
                        {msg.sent &&
                          (msg.read ? (
                            <CheckCheck className="w-3 h-3 text-primary-foreground/70" />
                          ) : (
                            <Check className="w-3 h-3 text-primary-foreground/70" />
                          ))}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Input */}
              <div className="p-3 border-t border-border">
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleSend()}
                    placeholder="Type a message..."
                    className="flex-1 px-4 py-2.5 bg-muted/50 border border-border rounded-xl text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                  />
                  <button
                    onClick={handleSend}
                    disabled={!newMessage.trim()}
                    className="p-2.5 bg-primary text-primary-foreground rounded-xl hover:opacity-90 transition-opacity disabled:opacity-40"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="flex-1 flex items-center justify-center text-muted-foreground">
              <p className="text-sm">Select a conversation</p>
            </div>
          )}
        </div>
      </div>
    </AppLayout>
  );
};

export default Messages;
