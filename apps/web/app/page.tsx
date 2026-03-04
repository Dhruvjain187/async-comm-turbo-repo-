// "use client";

// import { Button } from "@/components/ui/button";
// import { useUIStore } from "@repo/store";

// export default function Home() {
//   const { sidebarOpen, toggleSidebar } = useUIStore();

//   return (
//     <div className="flex flex-col gap-4 items-center justify-center min-h-screen">
//       <Button onClick={toggleSidebar}>
//         Toggle sidebar
//       </Button>
//       <p>{sidebarOpen ? "Open" : "Closed"}</p>
//     </div>
//   );
// }



import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";

export default async function Home() {
  const session = await getServerSession(authOptions);

  if (session) {
    redirect("/dashboard");
  } else {
    redirect("/api/auth/signin");
  }
}