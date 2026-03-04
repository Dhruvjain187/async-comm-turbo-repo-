// "use client";

// import { motion } from "framer-motion";
// import { Card, CardContent } from "@/components/ui/card";

// interface KnowledgeItem {
//   id: string;
//   title: string;
//   status: string;
// }

// export function RenderCompactCard({
//   id,
//   title,
//   status,
// }: KnowledgeItem) {
//   return (
//     <motion.div
//       initial={{ opacity: 0, y: 10 }}
//       animate={{ opacity: 1, y: 0 }}
//       transition={{ duration: 0.3 }}
//       whileHover={{ y: -4 }}
//     >
//       <Card className="border border-border/60">
//         <CardContent className="p-5 flex items-center justify-between">
//           <h3 className="text-sm font-medium truncate">
//             {title}
//           </h3>

//           <span
//             className={`text-xs px-2 py-1 rounded-full ${
//               status === "READY"
//                 ? "bg-green-500/20 text-green-400"
//                 : "bg-yellow-500/20 text-yellow-400 animate-pulse"
//             }`}
//           >
//             {status}
//           </span>
//         </CardContent>
//       </Card>
//     </motion.div>
//   );
// }


"use client";

import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";

interface KnowledgeItem {
  id: string;
  title: string;
  status: string;
}

export function RenderCompactCard({
  id,
  title,
  status,
}: KnowledgeItem) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 16, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{
        duration: 0.45,
        ease: [0.16, 1, 0.3, 1], // luxury cubic-bezier
      }}
      whileHover={{
        y: -6,
        scale: 1.02,
      }}
    >
      <Card className="border border-border/60 bg-background/60 backdrop-blur-sm hover:shadow-[0_10px_30px_-10px_rgba(0,0,0,0.3)] transition-shadow duration-300">
        <CardContent className="p-5 flex items-center justify-between">
          <h3 className="text-sm font-medium tracking-tight truncate">
            {title}
          </h3>

          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className={`text-xs px-3 py-1 rounded-full ${
              status === "READY"
                ? "bg-green-500/20 text-green-400"
                : "bg-yellow-500/20 text-yellow-400"
            }`}
          >
            {status}
          </motion.span>
        </CardContent>
      </Card>
    </motion.div>
  );
}