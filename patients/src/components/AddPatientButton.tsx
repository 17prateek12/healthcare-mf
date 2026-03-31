import { useMemo, useState } from "react";
import { createPortal } from "react-dom";
import type { Patient, AddPatientButtonProps } from "../types/types";
import AddPatientPanel from "./AddPatientPanel";
import { notifyPatientAdded } from "shell/notifications";
import PanelButton from "./PanelButton";

export default function AddPatientButton({
  allPatients,
  addPatient,
}: AddPatientButtonProps) {
  const [open, setOpen] = useState(false);

  const existingIds = useMemo(
    () => new Set(allPatients.map((p) => p.id)),
    [allPatients]
  );

  const handleSave = async (patient: Patient) => {
    // 1. Save patient first — this must always succeed
    addPatient(patient);

    // 2. Close panel immediately — don't wait for notification
    setOpen(false);

    // 3. Fire notification separately — if it fails, save is already done
    try {
      await notifyPatientAdded({
        patientId: patient.id,
        condition: patient.condition,
        totalPatients: allPatients.length + 1,
      });
    } catch (err) {
      console.warn("Notification failed:", err);
    }
  };

  return (
    <>
      <PanelButton variant="icon" onClick={() => setOpen(true)}>
        <svg
          width="16"
          height="16"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2.5}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
        </svg>
      </PanelButton>

      {open &&
        createPortal(
          <AddPatientPanel
            existingIds={existingIds}
            onCancel={() => setOpen(false)}
            onSave={handleSave}
          />,
          document.body
        )}
    </>
  );
}