# MySQL migration failure analysis

## Recovery outcome

After owner confirmation that the migration had never succeeded elsewhere, the reviewed InnoDB correction was copied into the original migration. The failed local migration was marked rolled back and the corrected migration deployed successfully. All four application tables, 12 indexes and three foreign keys were verified. Prisma migration status is up to date.

See [connection verification](MYSQL-CONNECTION-VERIFICATION.md) for command results and the Windows table-name casing observation.

## Proposed correction — awaiting approval

Prepared [proposed-initial-foundation.sql](proposed-initial-foundation.sql) outside the migrations directory. The original migration and Prisma schema remain unchanged. Comparing the two files confirmed that exactly four ENGINE=InnoDB clauses were added and no other text changed.

Original SHA-256: d0afd617b548b42f7d7125eda3f121240dc96dfeb9904a6588361336a0105635

Proposed SHA-256: 3d7c191cbd918e35a74aec473d85ca44afa4a158ea787e35398261778a66600a

### Other environments

The local repository has no commits or configured remotes. The local failed attempt is documented above. There is no evidence available here to establish whether another environment successfully applied this migration. The owner must confirm this before the original migration file is revised. No other database was contacted.

### SQL diff

For User, Organization, OrganizationMember and Lead, the only change is

~~~diff
-) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
+) ENGINE=InnoDB DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
~~~

All fields, indexes, unique constraints and foreign-key statements are preserved.

### Recovery commands — proposed only

After explicit approval, confirmation that no environment has successfully applied the original, and a fresh read-only local state check, copy the reviewed proposal into the initial migration file. Then the proposed commands are

~~~powershell
npx prisma validate
npx prisma migrate resolve --rolled-back 20261227063048_initial_foundation
npx prisma migrate deploy
npx prisma migrate status
~~~

The resolve command changes migration history. Deploy creates the application tables. Neither command was executed in this round. If the migration succeeded elsewhere, stop and preserve the original file pending a coordinated recovery plan.

### Post-application verification plan

Verify that User, Organization, OrganizationMember and Lead exist and each uses InnoDB. Compare all columns and index definitions with the proposed SQL, including the full unique User.email index, unique organization slug, membership composite unique index and lead indexes. Verify the three foreign keys and their RESTRICT/CASCADE actions. Confirm Prisma migration status is clean.

Read-only catalog queries for the confirmed local target include

~~~sql
SELECT TABLE_NAME, ENGINE, TABLE_COLLATION
FROM information_schema.TABLES
WHERE TABLE_SCHEMA = DATABASE()
  AND TABLE_NAME IN ('User', 'Organization', 'OrganizationMember', 'Lead');

SELECT TABLE_NAME, INDEX_NAME, COLUMN_NAME, SEQ_IN_INDEX, NON_UNIQUE, SUB_PART
FROM information_schema.STATISTICS
WHERE TABLE_SCHEMA = DATABASE()
  AND TABLE_NAME IN ('User', 'Organization', 'OrganizationMember', 'Lead')
ORDER BY TABLE_NAME, INDEX_NAME, SEQ_IN_INDEX;

SELECT TABLE_NAME, CONSTRAINT_NAME, REFERENCED_TABLE_NAME, UPDATE_RULE, DELETE_RULE
FROM information_schema.REFERENTIAL_CONSTRAINTS
WHERE CONSTRAINT_SCHEMA = DATABASE();
~~~

These queries are a future verification plan. No database commands were run in this preparation round.

## Conclusion

The initial migration failed on its first statement because the local server defaults to MyISAM. The generated CREATE TABLE has no ENGINE clause. Its full-length unique email index requires up to 1,016 bytes with utf8mb4, exceeding MyISAM's 1,000-byte limit. Prisma reported P3018 and MySQL reported 1071.

The recommended fix is to specify ENGINE=InnoDB for each of the four CREATE TABLE statements in the initial migration, subject to owner approval and confirmation that the migration has never been successfully applied elsewhere. This preserves the complete email uniqueness requirement and the foreign keys.

No database writes, migration retries, resolution commands or schema edits were performed during this investigation. Only this report was added.

## Evidence

### Failing statement

The failed migration record identifies query number 1, with zero applied steps and error 1071. The first statement in the migration is

~~~sql
CREATE TABLE `User` (
    `id` VARCHAR(30) NOT NULL,
    `email` VARCHAR(254) NOT NULL,
    `name` VARCHAR(120) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,
    UNIQUE INDEX `User_email_key`(`email`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
~~~

The failing index is User_email_key. The declared maximum is 254 characters × 4 bytes per utf8mb4 character = 1,016 bytes. This exceeds the documented MyISAM limit by 16 bytes. The primary key has a maximum of 30 × 4 = 120 bytes.

### Server configuration observed

| Setting | Value |
|---|---|
| Server | MySQL Community Server 8.4.7 |
| Default storage engine | MyISAM |
| Default temporary storage engine | InnoDB |
| InnoDB support | Available, transactional |
| InnoDB page size | 16,384 bytes |
| InnoDB default row format | DYNAMIC |
| InnoDB file per table | ON |
| InnoDB strict mode | ON |
| Server and database character set | utf8mb4 |
| Server and database collation | utf8mb4_unicode_ci |
| SQL mode | IGNORE_SPACE |

The server did not return innodb_large_prefix or innodb_file_format in the requested variable list. No settings were changed. With 16 KiB pages and DYNAMIC row format, InnoDB supports a 3,072-byte index key, sufficient for the 1,016-byte email index.

### Partial database state

The confirmed target was the local leadsathi database. Its visible catalog contained only _prisma_migrations, using MyISAM with a primary key on id. User, Organization, OrganizationMember and Lead were absent. No application indexes or foreign-key constraints were present. No other visible tables were found.

The migration record matched 20261227063048_initial_foundation. It had no finished or rolled-back timestamp, zero applied steps, and error 1071. Raw logs and connection credentials were withheld.

Catalog visibility depends on the connected account's privileges. No application rows were read.

### Files inspected

- prisma/migrations/20261227063048_initial_foundation/migration.sql
- prisma/migrations/migration_lock.toml
- prisma/schema.prisma
- prisma.config.ts

The schema specifies MySQL and the intended unique indexes and relations. The migration creates four tables and then adds three foreign keys. Its table definitions omit the storage engine. The Prisma configuration loads DATABASE_URL from the local environment.

## Recommended minimal fix

After approval, and only if this migration has never been successfully applied in any environment, add ENGINE=InnoDB to each CREATE TABLE statement in the initial migration. For example, the table suffix becomes

~~~sql
) ENGINE=InnoDB DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
~~~

Keep the full email length, unique index, character set and all other fields unchanged. InnoDB supports the required foreign keys and transactions. Prisma's MySQL schema does not specify a per-model storage engine, so this is a migration SQL customization. Review future generated table-creation SQL for the same requirement.

Changing the server-wide default could affect other databases and is outside this task. Shortening the email column or using a prefix unique index would change the data contract and is unnecessary with InnoDB.

## Proposed recovery, pending approval

1. Confirm the migration has never succeeded elsewhere and preserve a copy of the failed migration record and original SQL. Check the local target and catalog again.
2. If it is safe to revise the failed, never-applied migration, add the explicit InnoDB engine clauses and review the SQL and checksum changes. Validate the schema.
3. With separate approval, mark the failed migration rolled back using Prisma's migration-history recovery mechanism. This updates the bookkeeping record and does not undo SQL. The observed state contains no application tables to undo.
4. With approval, deploy the reviewed migration to the confirmed local target. Verify all four tables use InnoDB, the unique indexes and foreign keys exist, and Prisma migration status is clean.
5. If the migration was already applied elsewhere, preserve its original file and review a coordinated recovery plan before changing history. A manually completed, fully verified migration followed by an applied marker is an alternative that requires explicit approval and exact schema reconciliation.

No resolve, deploy, reset, drop or delete command was run in this investigation.

## References

- [MySQL 8.4 MyISAM limits](https://dev.mysql.com/doc/refman/8.4/en/myisam-storage-engine.html)
- [MySQL 8.4 InnoDB limits](https://dev.mysql.com/doc/refman/8.4/en/innodb-limits.html)
- [MySQL storage engine selection](https://dev.mysql.com/doc/refman/8.4/en/storage-engine-setting.html)
- [Prisma ORM 7 failed migration recovery](https://www.prisma.io/docs/orm/v7/prisma-migrate/workflows/patching-and-hotfixing)
