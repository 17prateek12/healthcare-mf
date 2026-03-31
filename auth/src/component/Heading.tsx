import HealthCareLogo from "shell/healthCareLogo";

export function Heading () {
  return (
    <div className="flex items-center gap-4">
      <HealthCareLogo />
    <h1 className="text-3xl font-bold text-[#0f172a] dark:text-emerald-500">HealthCare</h1>
    </div>
  )
}
