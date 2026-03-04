import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { redirect } from "next/navigation";
import { getAllKnowledge } from "@/actions/knowledge.actions";
import { Card, CardContent } from "@/components/ui/card";
import { AddKnowledgeModal } from "@/components/knowledge/add-knowledge-modal";
import SectionTitle from "@/components/knowledge/SectionTitle";
import StatCard from "@/components/knowledge/StatCard";
import { RenderCompactCard } from "@/components/knowledge/RenderCompactCard";
// import LoadingDashboard from "@/components/knowledge/loading";

export default async function Dashboard() {
  const session = await getServerSession(authOptions);
  const knowledgeList = await getAllKnowledge();
  console.log("knowledgelist=",knowledgeList)

  if (!session) {
    redirect("/api/auth/signin");
  }



  return (
  <div className="px-8 pb-10 max-w-5xl mx-auto">
    <div className="space-y-8">

      {/* Header */}
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">
            Your Knowledge
          </h1>
          <p className="text-muted-foreground mt-1 text-sm">
            Manage and track your async processing jobs
          </p>
        </div>
        <AddKnowledgeModal />
      </div>

      {/* Derived Data */}
      {(() => {
        const processing = knowledgeList.filter(
          (k: any) => k.status !== "READY"
        );
        const ready = knowledgeList.filter(
          (k: any) => k.status === "READY"
        );

        return (
          <div className="space-y-8">

            {/* Stats Row */}
            <div className="grid grid-cols-3 gap-4">
              <StatCard label="Total" value={knowledgeList.length} />
              <StatCard label="Processing" value={processing.length} />
              <StatCard label="Ready" value={ready.length} />
            </div>

            {processing.length > 0 && (
              <section className="space-y-4">
                <SectionTitle
                  title="Processing"
                  count={processing.length}
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {processing.map((item: any) => (
                    <RenderCompactCard key={item.id} {...item} />
                  ))}
                </div>
              </section>
            )}

            {ready.length > 0 && (
              <section className="space-y-4">
                <SectionTitle
                  title="Ready"
                  count={ready.length}
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {ready.map((item: any) => (
                    <RenderCompactCard key={item.id} {...item} />
                  ))}
                </div>
              </section>
            )}

          </div>
        );
      })()}

    </div>
  </div>
);

  // return (
  //   // <div className="px-8 py-10 max-w-6xl mx-auto">
  //   <div className="px-8  pb-10 max-w-6xl mx-auto">
  //     <div className="space-y-10">

  //       {/* Header Section */}
  //       <div className="flex justify-between items-center">
  //         <div>
  //           <h1 className="text-3xl font-semibold tracking-tight">
  //             Your Knowledge
  //           </h1>
  //           <p className="text-muted-foreground mt-1 text-sm">
  //             Manage and track your async processing jobs
  //           </p>
  //         </div>
  //         <AddKnowledgeModal />
  //       </div>

  //       {/* Grid */}
  //       <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

  //       {knowledgeList.map((item: any) => (
  //           <Card key={item.id}>
  //             <CardContent className="p-8">
  //               <h3 className="text-lg font-medium">
  //                 {item.title}
  //               </h3>
  //               <p className="text-sm text-muted-foreground">
  //                 Status: {item.status}
  //               </p>
  //             </CardContent>
  //           </Card>
  //         ))}

  //         {/* <Card className="hover:shadow-xl transition-all duration-300 cursor-pointer">
  //           <CardContent className="p-8 space-y-3">
  //             <h3 className="text-lg font-medium">
  //               Understanding gRPC
  //             </h3>
  //             <p className="text-sm text-muted-foreground">
  //               Status: READY
  //             </p>
  //           </CardContent>
  //         </Card> */}

  //       </div>
  //     </div>
  //   </div>
  // );
}