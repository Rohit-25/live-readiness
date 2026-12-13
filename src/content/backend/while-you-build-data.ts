import type { Step } from "../types";

const group = "Data and records";

export const dataSteps: Step[] = [
  {
    id: "data-integrity",
    title: "Keep data correct",
    group,
    teaser: "Rules in the database, safe edits by two people at once, no duplicates, and exact money and time.",
    intro:
      "Clients forgive a slow page. They do not forgive a wrong invoice. Let the database itself guard the important rules, and make sure retries and busy moments cannot corrupt anything.",
    outcome: "Data stays correct, even through retries and busy moments.",
    points: [
      {
        id: "database-rules",
        title: "The database itself enforces the important rules",
        summary:
          "Links between records, unique values, and required fields are enforced by the database, not only by the code, and changes that belong together are saved in one transaction.",
        why: "Code has bugs, and two requests can arrive at the same moment. Rules in the database hold even when the code gets it wrong.",
        ifMissed: "Duplicate records, orphaned records, and half-saved changes creep in, and every report becomes slightly wrong.",
        example:
          "An order and its payment are saved in two separate steps. The server restarts between them, and 37 customers end up with payments that have no order.",
        gain: "Whatever the code does, the data cannot break its basic rules.",
        owner: "Backend lead",
        goodEnough:
          "Links between records, unique values, scoped to the client where needed, and required fields are enforced by the database, and every change that spans several records runs in one transaction.",
        howOften: "On every database change.",
        proof: "The database structure showing these rules, and code review of changes that span several records.",
      },
      {
        id: "concurrent-edits",
        title: "Two people editing the same record cannot overwrite each other",
        summary:
          "Each record carries a version number. A save based on an old version is refused as a conflict, instead of silently overwriting someone else's change (optimistic concurrency).",
        why: "In business apps, colleagues work on the same records. Without a check, the last save wins, and the other person's work disappears without a trace.",
        ifMissed: "Changes vanish, people blame each other, and nobody can tell what happened.",
        example:
          "Two account managers edit the same contract at once. One changes the price, the other the end date. The second save quietly wipes out the new price, and the client is billed the old one for six months.",
        gain: "No change is lost silently. People are told, and can decide.",
        note: "The Frontend track's 'Call the API safely' step shows a clear message when the server reports a conflict.",
        owner: "Backend lead",
        goodEnough:
          "Records that several people edit carry a version, saves based on an old version are refused with a conflict response, and a test covers two saves of the same record.",
        howOften: "On every new type of record that people can edit.",
        proof: "The test for two saves of the same record.",
      },
      {
        id: "no-duplicates",
        title: "Repeating a request never creates a duplicate",
        summary:
          "Requests that create things or move money carry a unique request number. If the same number arrives twice, the server returns the first result instead of doing the work again (idempotency).",
        why: "Networks lose answers, so apps and integrations retry. Without this, every retry after a lost answer is a second order or a second payment.",
        ifMissed: "Retries after a timeout create duplicate orders, payments, and messages.",
        example:
          "A client's integration sends 2,000 invoices, but the connection drops before the answer arrives. It retries the whole batch, and every customer receives each invoice twice.",
        gain: "Callers can retry safely, so lost answers never become duplicates.",
        note: "The Frontend track's 'Make forms safe to use' step sends these request numbers. They only help if the server checks them.",
        owner: "Backend lead",
        goodEnough:
          "Every endpoint that creates records or moves money accepts a unique request number, keeps it with the result for at least 24 hours, and returns the stored result for a repeat. A unique rule in the database backs it up.",
        howOften: "On every new endpoint that creates records or moves money.",
        proof: "Tests that send the same request twice and get one result.",
      },
      {
        id: "money-and-time",
        title: "Money, time, and IDs are stored exactly",
        summary:
          "Money is stored as exact amounts with their currency, never as floating-point numbers, times are stored in UTC and sent in a standard format with their time zone, and public IDs are not simple counting numbers.",
        why: "Floating-point numbers round in surprising ways, mixed time zones shift deadlines, and counting numbers tell outsiders how many records you have and invite guessing.",
        ifMissed: "Totals are off by a cent, deadlines move by hours, and competitors can count your orders.",
        example:
          "Prices are stored as floating-point numbers. Across 40,000 invoice lines a month, rounding leaves the totals a cent out, and a client's finance team rejects the monthly statement.",
        gain: "Amounts add up, times mean the same everywhere, and IDs reveal nothing.",
        note: "The Frontend track's 'Work for every user, everywhere' step formats money and times for each user. It can only be right if the server sends exact values.",
        owner: "Backend lead",
        goodEnough:
          "Money is stored as whole minor units, such as cents, or as exact decimals with a currency code, times are stored in UTC and sent in ISO 8601 format with their time zone, rounding rules are written down, and public IDs are random rather than counting up.",
        howOften: "Decided before building. Checked on every database change.",
        proof: "The written data rules, and the database structure.",
      },
    ],
  },
  {
    id: "migrations",
    title: "Change the database safely",
    group,
    teaser: "Reviewed scripts run by the pipeline, compatible with the last release, and tried on realistic data.",
    intro:
      "The database outlives every release. Each change to its structure must be repeatable, safe to undo, and safe to run while people are using the app.",
    outcome: "Database changes ship as safely as code changes.",
    points: [
      {
        id: "migration-scripts",
        title: "Database changes are reviewed scripts, run by the pipeline",
        summary:
          "Every change to the database structure is a versioned script in the repository, reviewed like code, and applied by the release pipeline, never by hand (database migrations).",
        why: "Changes made by hand differ between environments, cannot be repeated, and leave no record of who changed what.",
        ifMissed:
          "The production database slowly drifts away from test, and a release fails because of something someone changed by hand in one place only.",
        example:
          "An index is added by hand in production to speed up a slow page. Months later, the database is rebuilt from the scripts during a recovery, the index is missing, and the page times out for everyone.",
        gain: "Every environment's database can be rebuilt exactly, and every change has a record.",
        owner: "Backend lead",
        goodEnough:
          "Every structure change is a versioned script in the repository, reviewed before merging, and applied by the pipeline to test before production. Production has no changes that are not in a script.",
        howOften: "Every database change.",
        proof: "The migration scripts and their history, and the pipeline runs that applied them.",
        avoid: "Every app server running migrations by itself at start-up, so several servers try to change the database at once.",
      },
      {
        id: "compatible-changes",
        title: "Each database change works with the previous release",
        summary:
          "Changes are split into steps so that the old and new code both work at every moment: first add, then move the code over, and only in a later release remove what is no longer used (expand and contract).",
        why: "During a release, old and new versions run side by side, and a rollback puts the old code back on the new database. Both have to work.",
        ifMissed: "A release that renames a column breaks the old servers mid-release, and rolling back fails because the old code no longer fits the database.",
        example:
          "A release renames a column and drops the old one in the same step. The new code has a bug, but rolling back fails because the old code needs the missing column. The outage lasts four hours instead of four minutes.",
        gain: "Releases can roll out gradually and be undone quickly, even when the database changes.",
        note: "The Cloud track's 'Make every release safe to undo' step depends on this.",
        owner: "Backend lead",
        goodEnough:
          "Every database change works with both the current and the previous release, anything removed is removed in a later release than the one that stopped using it, and every release with a database change has written rollback steps.",
        howOften: "Every database change.",
        proof: "The release notes for database changes, showing the steps and the rollback plan.",
      },
      {
        id: "realistic-data",
        title: "Big changes are tried on realistic data first",
        summary:
          "Changes that touch large tables are first run against data the size and shape of production, so slow changes, long locks, and old data that breaks new rules are found before users meet them.",
        why: "A change that takes a second on test data can lock a large table for minutes in production, or fail halfway because real data breaks a rule that test data never did.",
        ifMissed: "A routine release freezes the busiest table at peak time, or gets stuck halfway through.",
        example:
          "A release adds a rule that every customer's email must be unique. In test it takes a second. In production it fails after 20 minutes because of 300 old duplicates, and the release is stuck halfway.",
        gain: "Database changes bring no surprises and no downtime.",
        note: "The Cloud track's 'Make every release safe to undo' step tries every change in test first. This point makes sure that test uses realistic data.",
        owner: "Backend lead",
        goodEnough:
          "Changes to large tables are tried on masked or made-up data of production size, they run with lock and time limits, and large data updates run in small batches.",
        howOften: "Every change to a large table.",
        proof: "The timings from trial runs of recent large changes.",
      },
    ],
  },
  {
    id: "personal-data",
    title: "Know where personal data lives",
    group,
    teaser: "Every personal field marked, and one person's or one client's data can be exported and deleted.",
    intro:
      "Privacy laws and clients will ask you to export or delete someone's data, and to keep it out of logs and test copies. You can only do that if you know exactly where it lives.",
    outcome: "You can find, export, and delete any person's data.",
    points: [
      {
        id: "data-map",
        title: "Every field that holds personal data is marked",
        summary:
          "A list kept with the code marks every table and field that holds personal or confidential data, using the labels from the Cloud track's data inventory.",
        why: "Deletion, export, keeping personal data out of logs, and masking test data all depend on knowing which fields are personal. Without the list, each one misses something.",
        ifMissed: "Personal data hides in free-text notes, history tables, and search indexes, and every privacy task misses some of it.",
        example:
          "Production is copied into test with names and emails masked. Nobody knew that a 'notes' field holds customers' medical details, so 9,000 of them land in test unmasked.",
        gain: "Every privacy task starts from a complete list, not from memory.",
        note: "The labels come from the Cloud track's 'Know your data and your promises' step. Extra protection, such as encrypting single fields, is only needed where a contract or law asks for it.",
        owner: "Backend lead, with the security lead",
        goodEnough:
          "Every table and field with personal or confidential data is marked in the code or in a list in the repository, new fields are marked in the same change that adds them, and log and test data masking work from the list.",
        howOften: "Updated on every database change. Reviewed every year.",
        proof: "The personal data map, and a recent database change that updated it.",
      },
      {
        id: "export-delete",
        title: "One person's or one client's data can be exported and deleted",
        summary:
          "The app has tested functions that collect everything about one person, or one client, from every table, file, and index, and that delete it completely.",
        why: "Privacy laws give people the right to a copy of their data and to have it deleted, and every contract ends one day. A process on paper only works if the app can actually do it.",
        ifMissed: "Each request becomes a script written under deadline, which misses data in places nobody remembered.",
        example:
          "A person asks for a copy of their data. An engineer spends three days writing queries across 40 tables, still forgets the uploaded files, and the copy goes out after the one-month legal deadline.",
        gain: "Privacy requests and client exits take minutes of work, and nothing is missed.",
        note: "The request process and its deadlines are in the Cloud track's 'Handle data through its whole life' and 'Plan the exit' steps. This point makes sure the app can do what they promise.",
        owner: "Backend lead",
        goodEnough:
          "Tested functions export one person's or one client's data in a common format, and delete it from every table, file, search index, and cache in the data map. Each run is recorded, and a list of deletions is kept so they can be applied again if a backup is ever restored.",
        howOften: "For every request. Tested every year.",
        proof: "The export and deletion functions, their tests, and the record of past requests.",
      },
    ],
  },
  {
    id: "records",
    title: "Record who did what",
    group,
    teaser: "An audit trail of important actions, and logs that trace back to a request.",
    intro:
      "When a client asks who changed their data, or an incident needs explaining, the answer must already be written down. Record important actions as they happen, and make every log line traceable.",
    outcome: "You can answer who did what and when, for any client.",
    points: [
      {
        id: "audit-trail",
        title: "Important actions are recorded in an audit trail",
        summary:
          "Sign-ins, failed sign-ins, role changes, exports, deletions, settings changes, API key changes, and staff access are recorded with who, what, when, which client, and from where, in a record nobody can edit (an audit trail).",
        why: "Clients, auditors, and incident investigations all ask the same question: who did this? Ordinary logs are not built to answer it, and are not kept long enough.",
        ifMissed: "When data is changed or leaked, nobody can say who did it, and you cannot prove what happened.",
        example:
          "A client's price list changes overnight. The audit trail shows that one of the client's own admins changed it at 11:42 p.m. from a home connection, and the question is settled in five minutes.",
        gain: "Every important action can be traced to a person, and you can prove it to clients and auditors.",
        note: "This is the app's own record of business actions. Changes to cloud resources are recorded in the Cloud track's 'Be able to see what happened' step. Enterprise clients often ask to see their own audit trail inside the app, so it is worth offering.",
        owner: "Backend lead, with the security lead",
        goodEnough:
          "The listed actions are recorded with the person or key, the action, the record, the client, the time, the network address, and the result. The records are stored where no user or admin of the app can change or delete them, can be searched by person, client, and time, and are kept for at least a year or as the contract requires.",
        howOften: "Always on. Coverage checked whenever new actions are added.",
        proof: "The list of recorded actions, sample records, and the retention setting.",
      },
      {
        id: "traceable-logs",
        title: "Every log line traces back to a request, a client, and a user",
        summary:
          "Logs are written as structured fields, and each line carries the request's reference ID, the client, and the user's ID, but not their name, email, or other personal details.",
        why: "When a user reports a problem and quotes a reference ID, support should find every related log line in seconds, across the app and its background jobs.",
        ifMissed: "Logs are free text, one request cannot be followed through the system, and personal details leak into them.",
        example:
          "A user quotes reference 7F3A from an error screen. Support searches for it and sees the request, the failed payment call, and the retried job, all in one view.",
        gain: "Any problem a user reports can be followed from start to finish in minutes.",
        note: "Sending logs to one place, and keeping secrets and personal data out of them, are covered in the Cloud track's 'Be able to see what happened' step.",
        owner: "Backend lead",
        goodEnough:
          "Logs are structured, every line carries the request reference, the client ID, and the user ID, the reference is passed on to background jobs and calls to other services and matches the one shown in errors, and logs hold no names, emails, or other personal details.",
        howOften: "On every change. A sample checked every quarter.",
        proof: "A sample log search that follows one request from start to finish.",
      },
    ],
  },
];
