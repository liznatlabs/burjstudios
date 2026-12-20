export default function Slate({ n, label, note }: { n: string; label: string; note: string }) {
  return (
    <div className="slate reveal">
      <b>{n}</b>
      <span>{label}</span>
      <em>{note}</em>
    </div>
  );
}
