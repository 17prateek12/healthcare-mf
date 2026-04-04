import { useMemo, useState } from "react";
import { createPortal } from "react-dom";
import type { AddPatientButtonProps } from "../types/types";
import type { Patient } from "shell/patientTypes";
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
    addPatient(patient);

    setOpen(false);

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