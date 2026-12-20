import { services } from '@/lib/services';

export default function Marquee() {
  const row = services.map((s) => s.short);
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track">
        {[...row, ...row].map((name, i) => (
          <span key={i}>{name}</span>
        ))}
      </div>
    </div>
  );
}
