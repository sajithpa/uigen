import { cn } from "@/lib/utils";

interface MedicationCardProps {
  title: string;
  description: string;
  medications: string[];
  onAcknowledge?: () => void;
  className?: string;
}

export function MedicationCard({
  title,
  description,
  medications,
  onAcknowledge,
  className,
}: MedicationCardProps) {
  return (
    <div
      className={cn(
        "bg-white rounded-xl border border-neutral-200 shadow-sm p-6",
        className
      )}
    >
      <h3 className="text-lg font-semibold text-neutral-900">{title}</h3>
      <p className="mt-1 text-sm text-neutral-500">{description}</p>

      <ul className="mt-4 space-y-2">
        {medications.map((med) => (
          <li
            key={med}
            className="flex items-center gap-2 text-sm text-neutral-700"
          >
            <span className="w-2 h-2 rounded-full bg-blue-500 flex-shrink-0" />
            {med}
          </li>
        ))}
      </ul>

      <button
        onClick={onAcknowledge}
        className="mt-5 w-full rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white shadow-sm hover:bg-blue-700 transition-colors"
      >
        I understand my medications
      </button>
    </div>
  );
}

const sampleMedications = [
  "Amoxicillin 500mg",
  "Lisinopril 10mg",
  "Metformin 850mg",
  "Omeprazole 20mg",
];

export function MedicationCardExample() {
  return (
    <MedicationCard
      title="Current Medications"
      description="Please review the medications prescribed during your visit today."
      medications={sampleMedications}
      onAcknowledge={() => alert("Acknowledged")}
    />
  );
}
