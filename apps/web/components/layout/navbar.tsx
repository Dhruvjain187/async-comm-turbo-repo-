import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "../theme-toggle";
import { redirect } from "next/navigation";

export async function Navbar() {
  const session = await getServerSession(authOptions);
console.log("session=",session)
  async function logout() {
    "use server";
    redirect("/api/auth/signout");
  }

  return (
    <header className="flex items-center justify-between px-6 h-16 border-b">
      <h1 className="text-lg font-semibold">Dashboard</h1>

      <div className="flex items-center gap-4">
        <ThemeToggle />
        <span className="text-sm text-muted-foreground">
          {session?.user?.name}
        </span>

        <form action={logout}>
          <Button variant="outline" size="sm" type="submit">
            Logout
          </Button>
        </form>
      </div>
    </header>
  );
}