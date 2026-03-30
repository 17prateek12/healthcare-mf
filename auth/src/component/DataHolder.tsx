import { useMemo } from "react";
import useStore from "shell/store";
import StatsCard from "../reusable-component/StatsCard";
import { type Patient } from "../types/types";


const DataHolder = () => {
  const allPatients = useStore((s: { allPatients: Patient[] }) => s.allPatients);

  const stats = useMemo(() => {
    if (!allPatients.length) {
      return {
        total: 0,
        avgSat: "0",
        totalCost: 0,
        avgStay: "0",
        readmissions: 0,
      };
    }

    const total = allPatients.length;

    const avgSat = (
      allPatients.reduce((sum: number, p: Patient) => sum + p.satisfaction, 0) /
      total
    ).toFixed(1);

    const totalCost = allPatients.reduce(
      (sum: number, p: Patient) => sum + p.cost,
      0
    );

    const avgStay = (
      allPatients.reduce(
        (sum: number, p: Patient) => sum + p.lengthOfStay,
        0
      ) / total
    ).toFixed(1);

    const readmissions = allPatients.filter(
      (p: Patient) => p.readmission
    ).length;

    return {
      total,
      avgSat,
      totalCost,
      avgStay,
      readmissions,
    };
  }, [allPatients]);

  return (
    <div className="grid md:grid-cols-2 gap-4">
      <StatsCard fig={String(stats.total)} label="Total Patients" />
      <StatsCard fig={stats.avgSat} label="Avg Satisfaction" />
      <StatsCard fig={stats.avgStay} label="Avg Stay (days)" />
      <StatsCard fig={String(stats.readmissions)} label="Readmissions" />
    </div>
  );
};

export default DataHolder;