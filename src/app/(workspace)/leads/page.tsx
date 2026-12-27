import { Search, UsersRound } from "lucide-react";
import { EmptyState } from "@/components/ui/empty-state";
import { directoryQuerySchema } from "@/features/leads/directory";
import { LeadDraftDialog } from "@/features/leads/lead-draft-dialog";
import { leadPriorities, leadSources, leadStatuses } from "@/features/leads/validation";

export default async function LeadsPage({ searchParams }: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const query = directoryQuerySchema.parse(await searchParams);
  return <>
    <div className="page-heading"><div><div className="eyebrow">WORKSPACE DIRECTORY</div>
      <h1>Leads</h1><p>Organize and find your sales leads.</p></div><LeadDraftDialog /></div>
    <section className="panel">
      <div className="panel-heading"><div><h2>Lead directory</h2><p>Search and refine your workspace directory.</p></div></div>
      <form className="directory-form" action="/leads">
        <div className="search-form">
          <label className="search-field"><Search size={18} /><span className="sr-only">Search leads</span>
            <input name="q" defaultValue={query.q} placeholder="Search name, email, phone or company" maxLength={120} /></label>
          <button className="primary-button" type="submit">Search</button>
        </div>
        <div className="directory-filters">
          {([
            ["status", "Status", leadStatuses],
            ["source", "Source", leadSources],
            ["priority", "Priority", leadPriorities],
          ] as const).map(([name, label, options]) => (
            <label className="form-field" key={name}><span>{label}</span>
              <select name={name} defaultValue={query[name] ?? ""}>
                <option value="">{name === "status" ? "All statuses" : name === "priority" ? "All priorities" : "All sources"}</option>
                {options.map((option) => <option key={option} value={option}>{option[0] + option.slice(1).toLowerCase()}</option>)}
              </select>
            </label>
          ))}
          <label className="form-field"><span>Sort by</span><select name="sort" defaultValue={query.sort}>
            <option value="created">Created date</option><option value="updated">Updated date</option><option value="name">Name</option>
          </select></label>
          <label className="form-field"><span>Order</span><select name="direction" defaultValue={query.direction}>
            <option value="desc">Descending</option><option value="asc">Ascending</option>
          </select></label>
        </div>
      </form>
      <EmptyState icon={UsersRound} title={query.q ? "Search preview" : "Workspace connection pending"}>
        {query.q ? "Live search will be available when the workspace is connected." : "Lead records will appear after the workspace connection is enabled."}
      </EmptyState>
      <div className="directory-footer"><span>Pagination available with live records</span></div>
    </section>
  </>;
}
