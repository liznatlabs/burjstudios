import { process } from '@/lib/site';

export default function Process() {
  return (
    <div className="process">
      <h3 className="h3 reveal">
        Our end-to-end production <em>process</em>
      </h3>
      <ol className="steps">
        {process.map((step, i) => (
          <li className="reveal" key={step.title}>
            <b>{String(i + 1).padStart(2, '0')}</b>
            <strong>{step.title}</strong>
            <span>{step.text}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
