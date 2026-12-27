# Phase 03 data proposal

## Current baseline

The applied initial migration defines User, Organization, OrganizationMember and Lead. Membership has a unique organizationId/userId pair. The current role enum is OWNER, MANAGER, MEMBER. The local InnoDB migration was verified in the Phase 02 report.

## Proposed role terminology

The requested labels are OWNER, ADMIN, MEMBER. Whether MANAGER should map to ADMIN is an owner decision. Preserve the existing migration history. Any role conversion belongs in a new, separately reviewed migration.

Before proposing executable SQL, establish whether records use MANAGER and agree how existing values should be represented. MySQL enum changes can affect stored values. The migration proposal must account for those values and be rehearsed in an approved disposable environment.

## Additional models

Identity and invitation model requirements depend on the provider and the specialist-reviewed architecture. No identity schema or migration SQL is proposed here. The existing User and membership relationships remain unchanged.

## Review gates

1. Confirm role terminology and invitation product scope.
2. Obtain the specialist's identity and authorization design and resulting data requirements.
3. Review proposed model changes, migration SQL and compatibility with existing records.
4. Obtain owner approval before generating or applying migrations.
5. Record validation and rehearsal results when separately authorized.

No database commands or migrations were executed in this planning round.
