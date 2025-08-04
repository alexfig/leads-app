import LeadsTable from "@/app/components/LeadsTable";

export default function LeadsPage() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Leads</h1>
      </div>

      <LeadsTable />
    </div>
  );
}
