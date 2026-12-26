import { Scale, ShieldCheck } from "lucide-react";

type BadgeProps = {
  isPublic: boolean;
};

export default function Badge({ isPublic }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
        isPublic
          ? "bg-success/12 text-success"
          : "bg-warning/12 text-warning"
      }`}
    >
      {isPublic ? (
        <>
          <ShieldCheck size={14} strokeWidth={1.75} aria-hidden="true" />
          Dominio Público CC0
        </>
      ) : (
        <>
          <Scale size={14} strokeWidth={1.75} aria-hidden="true" />
          Fair Use Académico
        </>
      )}
    </span>
  );
}