import type { Stage } from "../types";

export const everyYear: Stage = {
  id: "every-year",
  label: "Every year",
  title: "Stay audit-ready",
  intro:
    "Enterprise clients ask the same backend questions every year: how are we kept apart from other clients, who can see our data, and how do you know? Keep the answers and the proof fresh.",
  steps: [
    {
      id: "audit-ready",
      title: "Keep the backend's proof ready",
      teaser: "An outside test of the API and the client boundary, a rehearsed one-client restore, and proof for every tick.",
      intro:
        "Once a year, check that the most important promises still hold, and have someone from outside try to break them.",
      outcome: "You can show clients that the backend still keeps its promises.",
      points: [
        {
          id: "pen-test-scope",
          title: "The penetration test covers the API and the client boundary",
          summary:
            "The yearly penetration test covers the API itself, every role, and attempts to cross from one client to another, not only the screens.",
          why: "Many tests use one account, go through the screens only, and never call the API directly or try to cross between clients, which are the biggest risks in a shared system.",
          ifMissed: "The report comes back clean, and the most important risk was never tested.",
          example:
            "A tester is given two client organizations, an account for every role, and the API contract. On day two they find an export endpoint that ignores the client, a flaw a single-account test would never have found.",
          gain: "The yearly test answers the questions clients actually care about.",
          note: "Running the test and fixing its findings are covered in the Cloud track's 'Test security before go-live' step.",
          owner: "Security lead",
          goodEnough:
            "The test covers the API, every role, at least two client organizations, and the admin and support tools. Testers get the API contract and an account for each role, and any finding that crosses between clients is treated as critical.",
          howOften: "Before go-live, then in every yearly penetration test.",
          proof: "The test scope, and the report showing these areas were tested.",
        },
        {
          id: "one-client-restore",
          title: "Restoring one client's data has been rehearsed",
          summary:
            "Once a year, the team restores one client's data from a backup into a separate place, copies it back without touching any other client, and records how long it takes.",
          onlyIf: "Only if several client organizations share one system.",
          why: "'Can you restore just our data from last Tuesday?' is a common request, and in a shared database it is much harder than a full restore. The first attempt should not be a real one.",
          ifMissed: "The first time it is needed, it takes days, and risks overwriting other clients' recent work.",
          example:
            "In the yearly rehearsal, restoring a test client takes six hours and shows that two tables are missing from the copy-back script. Both are fixed before a real client ever asks.",
          gain: "You can answer a client's restore request with a real time estimate, and keep to it.",
          note: "Restores of the whole database are tested in the Cloud track's 'Back up data and set recovery targets' step.",
          owner: "Backend lead",
          goodEnough:
            "Once a year, one client's data is restored from a backup into a separate database and copied back over a test client, every table in the data map is covered, and the time taken is recorded.",
          howOften: "Every year, and after major database changes.",
          proof: "The rehearsal record, with the date, the time taken, and any fixes made.",
        },
        {
          id: "backend-evidence",
          title: "Proof is kept, and the tracker is reviewed every year",
          summary:
            "The proof for every ticked point is kept in one place, a sample of the year's changes is checked for review and passing tests, and this tracker is walked through again.",
          why: "A tick is only worth something if you can show the proof. Auditors often pick a sample of changes and ask to see the review and test results for each one.",
          ifMissed: "An auditor picks 25 changes from the year, and the team cannot show reviews for six of them.",
          example:
            "A client's auditor asks for the cross-client test results, the audit trail settings, and the reviews for ten random changes. They are all in the proof folder and go out the same afternoon.",
          gain: "Audits and due diligence take hours, not weeks.",
          owner: "Engineering manager",
          goodEnough:
            "Proof for every ticked point is in one folder, organized by step, a sample of 25 changes from the year is checked for review and passing tests, and the whole tracker is reviewed and ticked again every year.",
          howOften: "Proof saved as each point is done. The sample and the review every year.",
          proof: "The proof folder, the results of the change sample, and the date of the last review.",
        },
      ],
    },
  ],
};
