import { z } from "zod";
import { leadPriorities, leadSources, leadStatuses } from "./validation";

export const directoryQuerySchema = z.object({
  q: z.string().trim().max(120).catch(""),
  status: z.enum(leadStatuses).optional().catch(undefined),
  source: z.enum(leadSources).optional().catch(undefined),
  priority: z.enum(leadPriorities).optional().catch(undefined),
  sort: z.enum(["created", "name", "updated"]).catch("created"),
  direction: z.enum(["asc", "desc"]).catch("desc"),
  page: z.coerce.number().int().min(1).max(100000).catch(1),
  pageSize: z.coerce.number().int().min(1).max(100).catch(20),
});

export type DirectoryQuery = z.infer<typeof directoryQuerySchema>;
export type DirectoryLead = {
  id: string;
  name: string;
  email: string | null;
  phone: string | null;
  company: string | null;
  status: (typeof leadStatuses)[number];
  source: (typeof leadSources)[number];
  priority: (typeof leadPriorities)[number];
  createdAt: Date;
  updatedAt: Date;
};

// Operates on an already supplied collection. It does not fetch or persist data.
export function selectDirectoryLeads(leads: readonly DirectoryLead[], query: DirectoryQuery) {
  const needle = query.q.toLocaleLowerCase();
  const matches = leads.filter((lead) => {
    const textMatch = !needle || [lead.name, lead.email, lead.phone, lead.company]
      .some((value) => value?.toLocaleLowerCase().includes(needle));
    return textMatch && (!query.status || lead.status === query.status)
      && (!query.source || lead.source === query.source)
      && (!query.priority || lead.priority === query.priority);
  });
  const direction = query.direction === "asc" ? 1 : -1;
  matches.sort((a, b) => {
    const comparison = query.sort === "name" ? a.name.localeCompare(b.name)
      : query.sort === "updated" ? a.updatedAt.getTime() - b.updatedAt.getTime()
      : a.createdAt.getTime() - b.createdAt.getTime();
    return direction * (comparison || a.id.localeCompare(b.id));
  });
  const offset = (query.page - 1) * query.pageSize;
  return { items: matches.slice(offset, offset + query.pageSize), total: matches.length };
}
