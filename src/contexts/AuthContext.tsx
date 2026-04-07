import { createContext, useContext, useState, ReactNode } from "react";

interface User {
  name: string;
  email: string;
  initials: string;
  role: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => boolean;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const MOCK_USER: User = {
  name: "Mrityunjay Kumar",
  email: "mrityunjay.kumar@teachdesk.in",
  initials: "MK",
  role: "Teacher",
};

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(() => {
    return localStorage.getItem("teachdesk_auth") ? MOCK_USER : null;
  });

  const login = (email: string, _password: string) => {
    if (email && _password.length >= 4) {
      localStorage.setItem("teachdesk_auth", "true");
      setUser(MOCK_USER);
      return true;
    }
    return false;
  };

  const logout = () => {
    localStorage.removeItem("teachdesk_auth");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
};
