import { useMemo, useState } from "react";
import type { AddPatientProps } from "../types/types";
import type { Patient } from "shell/patientTypes";
import PanelButton from "./PanelButton";
import PanelInput from "./PanelInput";

export default function AddPatientPanel({
  existingIds,
  onCancel,
  onSave,
}: AddPatientProps) {
  const [id, setId] = useState("");
  const [age, setAge] = useState<number>(30);
  const [gender, setGender] = useState("M");
  const [condition, setCondition] = useState("Hypertension");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const suggestedId = useMemo(() => `P-${Date.now()}`, []);
  const finalId = (id.trim() || suggestedId).trim();

  const handleSave = async () => {
    setError(null);
    if (!finalId) return setError("Patient ID is required.");
    if (existingIds.has(finalId)) return setError("Patient ID already exists.");
    if (!Number.isFinite(age) || age < 0 || age > 120)
      return setError("Age must be between 0 and 120.");

    const patient: Patient = {
      id: finalId,
      age,
      gender: (gender || "M").toUpperCase(),
      condition: condition || "N/A",
      procedure: "N/A",
      cost: 0,
      lengthOfStay: 0,
      readmission: false,
      outcome: "Pending",
      satisfaction: 0,
    };

    try {
      setSaving(true);
      await onSave(patient);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="isolate">
     <div
    className="fixed inset-0 bg-black/40"
    style={{ zIndex: 9998 }}        
    onClick={onCancel}
/>

      {/* Drawer */}
      <div
    className="fixed inset-y-0 right-0 flex flex-col bg-gray-300 dark:bg-gray-900 border-l border-gray-200 dark:border-gray-700 shadow-2xl w-full max-w-md"
    style={{ zIndex: 9999 }}
>
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-200 dark:border-gray-700 shrink-0">
          <h2 className="text-base font-semibold text-gray-900 dark:text-white">
            Add Patient
          </h2>
          <PanelButton variant="icon" onClick={onCancel} disabled={saving}>
            <svg
              width="14"
              height="14"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </PanelButton>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-5 py-5 space-y-4">
          {error && (
            <div className="text-sm text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg px-3 py-2">
              {error}
            </div>
          )}

          <PanelInput
            label="Patient ID"
            placeholder={`e.g. ${suggestedId}`}
            value={id}
            type="text"
            onChange={(e) => setId(e.target.value)}
          />
          <PanelInput
            label="Age"
            type="number"
            min={0}
            max={120}
            placeholder="Age"
            value={age}
            onChange={(e) => setAge(Number(e.target.value))}
          />
          <PanelInput
            label="Gender"
            placeholder="M / F"
            value={gender}
            type="text"
            onChange={(e) => setGender(e.target.value)}
          />
          <PanelInput
            label="Condition"
            placeholder="e.g. Hypertension"
            value={condition}
            type="text"
            onChange={(e) => setCondition(e.target.value)}
          />

          {/* Preview */}
          <div className="rounded-xl border border-gray-200 dark:border-gray-700 p-4 space-y-2 bg-gray-50 dark:bg-gray-800">
            <p className="text-xs font-medium text-gray-400 dark:text-gray-500 uppercase tracking-wide">
              Preview
            </p>
            <div className="grid grid-cols-2 gap-2 text-sm">
              {[
                { label: "ID", value: finalId },
                { label: "Age", value: age },
                { label: "Gender", value: gender || "—" },
                { label: "Condition", value: condition || "—" },
              ].map(({ label, value }) => (
                <div key={label}>
                  <p className="text-gray-400 text-xs">{label}</p>
                  <p className="text-gray-900 dark:text-white font-medium truncate">
                    {value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="shrink-0 px-5 py-4 border-t border-gray-200 dark:border-gray-700">
          <div className="grid grid-cols-2 gap-3">
            <PanelButton variant="ghost" onClick={onCancel} disabled={saving}>
              Cancel
            </PanelButton>
            <PanelButton variant="primary" onClick={handleSave} disabled={saving}>
              {saving ? "Saving..." : "Save Patient"}
            </PanelButton>
          </div>
        </div>
      </div>
    </div>
  );
}