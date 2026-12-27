import { describe, expect, it } from "vitest";
import { directoryQuerySchema, selectDirectoryLeads, type DirectoryLead } from "../../src/features/leads/directory";

const records: DirectoryLead[] = [
  { id: "1", name: "Aster", email: "aster@example.test", phone: "1234567890", company: "North",
    status: "NEW", source: "REFERRAL", priority: "HIGH", createdAt: new Date(1), updatedAt: new Date(2) },
  { id: "2", name: "Birch", email: null, phone: null, company: "South",
    status: "CONTACTED", source: "WEBSITE", priority: "LOW", createdAt: new Date(3), updatedAt: new Date(4) },
];

describe("directory selection", () => {
  it("searches names, emails, phones and companies", () => {
    for (const q of ["aster", "example.test", "56789", "north"]) {
      expect(selectDirectoryLeads(records, directoryQuerySchema.parse({ q })).items.map((lead) => lead.id)).toEqual(["1"]);
    }
  });
  it("combines filters and returns the matching count", () => {
    const query = directoryQuerySchema.parse({ status: "NEW", source: "REFERRAL", priority: "HIGH" });
    expect(selectDirectoryLeads(records, query).total).toBe(1);
    expect(selectDirectoryLeads(records, { ...query, priority: "LOW" }).items).toEqual([]);
  });
  it("sorts and paginates without changing the input", () => {
    const query = directoryQuerySchema.parse({ sort: "name", direction: "asc", page: "2", pageSize: "1" });
    expect(selectDirectoryLeads(records, query).items[0]?.name).toBe("Birch");
    expect(records[0]?.name).toBe("Aster");
  });
  it("falls back for invalid query parameters", () => {
    const query = directoryQuerySchema.parse({ page: "-1", priority: "INVALID", sort: "INVALID" });
    expect(query.page).toBe(1);
    expect(query.priority).toBeUndefined();
    expect(query.sort).toBe("created");
  });
});
