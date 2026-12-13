import { services, type Stage } from "../types";

export const everyYear: Stage = {
  id: "every-year",
  label: "Every year",
  title: "Stay trusted",
  intro:
    "Readiness is not a one-time project. Every year, show that the controls still work, refresh the proof, and keep the client's way out open.",
  steps: [
    {
      id: "evidence",
      title: "Keep the proof ready",
      teaser: "Proof is collected as you go, and client questions have ready answers.",
      intro:
        "Clients and auditors ask the same questions every year. Collect the proof as you work, instead of rebuilding it in a rush each time someone asks.",
      outcome: "You can show your proof whenever you are asked.",
      points: [
        {
          id: "evidence-folder",
          title: "Proof is kept in one place",
          summary:
            "Every point in this tracker has its proof, such as a report, an export, or a record, stored in one place and organized by area (audit evidence).",
          why: "To an auditor, a control you cannot show is a control that does not exist. Collecting proof as you go is much cheaper than rebuilding it under a deadline.",
          ifMissed: "Every audit or client review becomes weeks of digging through old tickets and screenshots.",
          example:
            "A client's yearly review asks for a year of access reviews and restore tests. The team did them, but cannot find the records, so they count as not done.",
          gain: "Audits and client reviews take days, not weeks.",
          owner: "Security lead",
          goodEnough:
            "One folder with proof for every point, each item named and dated, and older proof kept for at least a year.",
          howOften: "Added to as each check happens. Reviewed every quarter for gaps.",
          proof: "The evidence folder itself.",
          onCloud: services(
            "Microsoft Purview Compliance Manager, and regulatory compliance in Defender for Cloud",
            "AWS Audit Manager",
            "Compliance reports in Security Command Center",
          ),
        },
        {
          id: "security-answers",
          title: "Standard security answers are ready",
          summary:
            "A set of honest, approved answers to the security questions clients always ask, kept current and backed by your proof (security questionnaire).",
          why: "Enterprise clients send long security questionnaires before signing and every year after. Ready answers save weeks and keep your story consistent.",
          ifMissed:
            "Each questionnaire is answered from scratch by whoever is free, the answers contradict each other, and some promise things you do not do.",
          example:
            "Two people answer the same question differently for two clients. During an audit, one client finds that the answer they were given was not true.",
          gain: "Faster deals, consistent answers, and no accidental promises.",
          note: "Only answer yes when you can show the proof. An answer in a questionnaire can become a promise in the contract.",
          owner: "Security lead",
          goodEnough:
            "Approved answers to the common questions, each linked to its proof in the evidence folder, and checked by the security lead before they are sent.",
          howOften: "Reviewed every year, and whenever a control changes.",
          proof: "The approved set of answers, with its review date.",
        },
        {
          id: "tracker-review",
          title: "This tracker is reviewed every year",
          summary:
            "Once a year, the owners walk through every point here, check that the proof is current, and untick anything that is no longer true.",
          why: "Systems and teams change. A control that was true at launch can quietly stop being true, and an out-of-date tick is worse than none.",
          ifMissed: "The tracker says everything is fine while real gaps grow underneath it.",
          example:
            "The yearly review finds the restore test has not run since a database upgrade, and the new database is not in the backup plan at all.",
          gain: "Your readiness stays true, not just true at launch.",
          owner: "Engineering lead",
          goodEnough:
            "Every point is reviewed with its owner once a year, out-of-date proof is refreshed, and each gap gets an owner and a date.",
          howOften: "Every year, and after major changes.",
          proof: "The review record, with the gaps found and their owners.",
        },
      ],
    },
    {
      id: "exit-plan",
      title: "Plan the exit",
      teaser: "The client can leave with its data, and nothing is left behind.",
      intro:
        "Every contract ends one day. Enterprise clients want to know, before they sign, that they can leave with their data and that nothing will be left behind.",
      outcome: "The client can leave cleanly whenever they choose.",
      points: [
        {
          id: "data-export",
          title: "The client can take its data with it",
          summary:
            "There is a tested way to give the client all of its data in a common format it can use elsewhere (data portability).",
          why: "Clients will not trust you with their data if they cannot get it back. Many contracts and privacy laws require it.",
          ifMissed: "The contract ends in a dispute, and the export is built in a rush, with data missing.",
          example:
            "A client leaves after three years. The export takes two months to build, misses all the uploaded files, and the client holds back the final payment.",
          gain: "The client can leave cleanly, which makes them more willing to stay.",
          owner: "Engineering lead",
          goodEnough:
            "A documented export of all the client's data, including files, in a common format such as CSV or JSON, tested at least once.",
          howOften: "Tested every year.",
          proof: "The export steps, and the record of the last test export.",
        },
        {
          id: "exit-deletion",
          title: "Data is deleted at the end, with a certificate",
          summary:
            "When the contract ends, the client's data is deleted from production, test, logs, and outside tools, backups expire on schedule, and the client gets written confirmation.",
          why: "Leftover data is a leak waiting to happen, and contracts and privacy laws usually require deletion at the end.",
          ifMissed: "Old client data sits forgotten, and a later breach exposes data from a client who left years ago.",
          example:
            "A breach exposes data from a client who left two years earlier. The contract required deletion, so the vendor is liable for data it should no longer have had.",
          gain: "You hold only the data of current clients, and can prove it.",
          owner: "Delivery lead, with the engineering lead",
          goodEnough:
            "A written exit process deletes all the client's data within the agreed time, backups expire on schedule, and the client receives a signed deletion certificate.",
          howOften: "At the end of every contract.",
          proof: "The signed deletion certificate.",
        },
      ],
    },
  ],
};
