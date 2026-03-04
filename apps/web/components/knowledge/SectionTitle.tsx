export default function SectionTitle({ title, count }: { title: string; count: number }) {
  return (
    <div className="flex items-center justify-between">
      <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
        {title}
      </h2>
      {/* <span className="text-xs text-muted-foreground">
        {count}
      </span> */}
    </div>
  );
}