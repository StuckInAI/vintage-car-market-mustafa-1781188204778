import { useCountdown } from '@/hooks/useCountdown';

type Props = { endTime: number; compact?: boolean };

export default function CountdownDisplay({ endTime, compact }: Props) {
  const cd = useCountdown(endTime);

  if (cd.expired) {
    return <span className="text-red-700 font-bold">Auction Ended</span>;
  }

  const pad = (n: number) => String(n).padStart(2, '0');

  if (compact) {
    return (
      <span className="font-mono text-vccp-burgundy font-bold">
        {pad(cd.hours)}:{pad(cd.minutes)}:{pad(cd.seconds)}
      </span>
    );
  }

  return (
    <div className="flex items-center gap-2">
      {[
        { label: 'HRS', value: cd.hours },
        { label: 'MIN', value: cd.minutes },
        { label: 'SEC', value: cd.seconds },
      ].map((u) => (
        <div key={u.label} className="bg-vccp-ink text-vccp-gold rounded px-3 py-2 min-w-[60px] text-center">
          <div className="font-mono text-2xl font-bold tabular-nums">{pad(u.value)}</div>
          <div className="text-[10px] tracking-widest text-vccp-gold/70">{u.label}</div>
        </div>
      ))}
    </div>
  );
}
