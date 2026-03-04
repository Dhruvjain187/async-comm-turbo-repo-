import { notFound } from "next/navigation";

interface Props {
  params: { id: string };
}

export default function KnowledgeDetail({ params }: Props) {
  const { id } = params;

  // temporary mock data
  const knowledge = {
    id,
    title: "Understanding gRPC",
    status: "READY",
    content: "This is where processed content will appear.",
  };

  if (!knowledge) return notFound();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold">{knowledge.title}</h1>
        <p className="text-sm text-muted-foreground mt-2">
          Status: {knowledge.status}
        </p>
      </div>

      <div className="p-6 rounded-2xl border bg-card">
        <p className="leading-relaxed">{knowledge.content}</p>
      </div>
    </div>
  );
}
