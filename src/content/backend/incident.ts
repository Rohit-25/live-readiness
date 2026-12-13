import type { Stage } from "../types";

export const incident: Stage = {
  id: "incident",
  label: "When something goes wrong",
  title: "Contain it from inside the app",
  intro:
    "The Cloud track sets up the incident plan and the people who respond. This stage gives them what only the app can provide: ways to stop the harm, find out exactly what was touched, and repair it safely.",
  steps: [
    {
      id: "contain",
      title: "Stop the harm fast",
      teaser: "End sessions, replace keys, switch features off, and know whose data was touched.",
      intro:
        "In the first hour of an incident, every minute counts. The person on call should be able to cut off access, switch off a broken feature, and start answering 'who was affected?', all without writing code.",
      outcome: "You can stop the harm within minutes and say who was affected.",
      points: [
        {
          id: "end-sessions",
          title: "Sessions and keys can be ended in minutes",
          summary:
            "The team can end the sessions of one user, one client, or everyone, and replace token signing keys, API keys, and webhook secrets, all without downtime.",
          why: "If a session, a key, or a signing secret leaks, everything issued with it stays valid until you end it. That must take minutes, not a release.",
          ifMissed: "The team knows an admin account is compromised, but its sessions keep working for hours while someone writes a script.",
          example:
            "A client reports a phished admin account. Ending every session for that client and making everyone sign in again takes two minutes in the admin tools.",
          gain: "A stolen session or key stops working as soon as you know about it.",
          note: "The Cloud track's 'Contain the damage' step lists every secret and how to replace it. This point makes sure the app can end what was issued with them.",
          owner: "Backend lead",
          goodEnough:
            "Written steps or admin tools end the sessions of one user, one client, or everyone, and replace the token signing key, any API key, and webhook secrets without downtime. Each one has been tried at least once.",
          howOften: "Tried every year, and after changes to sign-in.",
          proof: "The written steps, and the record of the last trial.",
        },
        {
          id: "switch-off",
          title: "A misbehaving feature or integration can be switched off",
          summary:
            "Risky features, outgoing integrations, and scheduled jobs each have a switch that turns them off in minutes without a new release, while the rest of the app keeps working.",
          why: "Switching a feature off takes seconds. Writing, testing, and releasing a fix takes hours, and the harm continues meanwhile.",
          ifMissed: "A broken integration keeps sending wrong data to clients' systems for hours while the fix goes through the pipeline.",
          example:
            "A new sync job starts overwriting clients' contact details with old data. It is switched off two minutes after the first report, and only 40 records need repair instead of 40,000.",
          gain: "Damage stops in minutes, and fixes can be made calmly.",
          note: "The Frontend track's 'Release safely, and undo quickly' step uses switches for new screens. The same switches can cover the server side of a feature.",
          owner: "Backend lead",
          goodEnough:
            "Risky features, each outgoing integration, and each scheduled job can be switched off without a release, the switches are listed with their owners, and switching each one off has been tried.",
          howOften: "On every new risky feature or integration. Switches reviewed every month.",
          proof: "The list of switches with owners, and the last time each was tried.",
        },
        {
          id: "who-was-affected",
          title: "You can say exactly whose data was touched",
          summary:
            "From the audit trail and the logs, the team can list which clients, users, and records an account, a key, or an attacker reached, and when.",
          why: "Breach notices have strict deadlines, and they must say who was affected. Without the facts, you have to assume everyone was.",
          ifMissed: "You cannot tell which data was reached, so every client must be told that its data may have leaked.",
          example:
            "An API key leaks. Within three hours, the audit trail shows it read 212 records from one client and nothing else, so one client gets a precise notice instead of every client getting a vague one.",
          gain: "Notices are precise, on time, and go only to the people really affected.",
          note: "The notice deadlines are in the Cloud track's 'Communicate and learn' step. Under GDPR, your client may have only 72 hours to tell the regulator, so you have even less time to give them the facts.",
          owner: "Security lead, with the backend lead",
          goodEnough:
            "A written search answers which clients, users, and records an account or key reached in a given time window. It runs in under an hour, the records it needs are kept for at least a year, and it has been practiced.",
          howOften: "Practiced every year.",
          proof: "The written search, and the result of the last practice.",
        },
      ],
    },
    {
      id: "repair",
      title: "Repair data and work safely",
      teaser: "Reviewed scripts for data fixes, and failed work replayed without duplicates.",
      intro:
        "Once the harm stops, the clean-up starts. Hurried fixes typed straight into the production database cause many second incidents, so make repair as controlled as a release.",
      outcome: "Damage is repaired without causing new damage.",
      points: [
        {
          id: "data-fixes",
          title: "Bad data is fixed with reviewed scripts, not by hand",
          summary:
            "Corrections to production data are written as scripts, reviewed by a second person, tried on a copy, and run with a record of what changed. Nobody edits production data by hand.",
          why: "Under pressure, a quick change typed straight into the production database is the most common way to turn one incident into two.",
          ifMissed: "A hurried fix changes far more records than intended, and there is no record of what they were before.",
          example:
            "To fix 12 wrong invoices, an engineer types an update straight into production and forgets one condition. It changes 12,000 invoices, and putting them back takes the rest of the night.",
          gain: "Data fixes are as safe and traceable as code changes.",
          note: "If one client needs data back from a backup, follow the plan from the 'Choose a simple shape' step: restore into a separate database, then copy back only that client's records.",
          owner: "Backend lead",
          goodEnough:
            "Every production data fix is a reviewed script, tried on a recent copy first, takes a backup of what it changes or records the old values, is recorded in the audit trail when it runs, and reports how many records it changed.",
          howOften: "Every data fix.",
          proof: "The fix scripts with their reviews, and the record of each run.",
        },
        {
          id: "replay-work",
          title: "Failed work can be replayed safely",
          summary:
            "Jobs and messages that failed during an incident can be looked at, fixed, and run again without creating duplicates.",
          why: "After an outage, hundreds of jobs may have failed: emails, syncs, and billing steps. They need to finish, exactly once, without anyone rebuilding them by hand.",
          ifMissed: "Failed work is either lost or replayed twice, and clients get missing invoices or duplicates.",
          example:
            "The email provider is down for two hours, and 3,000 notification jobs fail. Once it is back, they are replayed from the dead-letter queue, and because each job checks what it already did, nobody gets a duplicate.",
          gain: "Recovering from an outage is a routine step, not a week of manual clean-up.",
          owner: "Backend lead",
          goodEnough:
            "Failed jobs and messages can be listed, inspected, and replayed by the person on call by following written steps, replays are recorded, and the jobs are safe to run twice, as set up in 'Make background work safe to repeat'.",
          howOften: "Tried every year, and after changes to background work.",
          proof: "The written replay steps, and the record of the last replay.",
        },
      ],
    },
  ],
};
