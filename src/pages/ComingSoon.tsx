import AppLayout from "@/components/AppLayout";
import { motion } from "framer-motion";

const ComingSoon = ({ title }: { title: string }) => (
  <AppLayout>
    <div className="flex items-center justify-center min-h-[60vh]">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center"
      >
        <h1 className="text-2xl font-bold text-foreground">{title}</h1>
        <p className="text-muted-foreground mt-2">This section is coming soon!</p>
      </motion.div>
    </div>
  </AppLayout>
);

export default ComingSoon;
