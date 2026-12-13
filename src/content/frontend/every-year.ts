import type { Stage } from "../types";

export const everyYear: Stage = {
  id: "every-year",
  label: "Every year",
  title: "Stay audit-ready",
  intro:
    "Enterprise clients ask the same questions every year. Keep the answers current, so an audit or due diligence review takes hours, not weeks.",
  steps: [
    {
      id: "audit-ready",
      title: "Have answers ready for clients",
      teaser: "An accessibility report, a check of what the site loads, and proof for every tick.",
      intro:
        "Clients will ask about accessibility, privacy, and how you know the app is ready. Keep the documents they ask for up to date.",
      outcome: "You can answer a client's frontend questions in a day.",
      points: [
        {
          id: "accessibility-report",
          title: "An accessibility report is current",
          summary:
            "A report says how the app meets the accessibility standard, based on a full audit in the last year, with known gaps and fix dates (accessibility conformance report).",
          why: "Enterprise and public sector buyers ask for this report before they sign. An honest, current report builds trust, even with gaps listed.",
          ifMissed:
            "A deal stalls while the team rushes an audit, or a client finds that an old report no longer matches the app.",
          example:
            "A public sector buyer asks for the report on the first day of procurement. The team sends a current one that afternoon, with two known gaps and their fix dates.",
          gain: "Accessibility questions in sales and audits are answered the same day.",
          owner: "Frontend lead, with the delivery lead",
          goodEnough:
            "A full audit of the key journeys within the last year, a conformance report based on it (often on the VPAT template), a public accessibility statement, and known gaps with fix dates.",
          howOften: "Every year, and after major redesigns.",
          proof: "The audit, the conformance report, and the accessibility statement.",
        },
        {
          id: "site-inventory",
          title: "What the live site loads matches the lists",
          summary:
            "Once a year, the live site is scanned for every script, cookie, and outside service it loads, and the result is compared with the approved lists.",
          why: "Lists drift from reality. Clients' privacy and security reviews check the live site, not your documents.",
          ifMissed: "A client's review finds a tracker that is on no list, and asks what else you do not know about.",
          example:
            "The yearly scan finds a script from an old marketing campaign still loading on the sign-in page. It is removed before the client's review.",
          gain: "Your documents match what the site really does.",
          owner: "Security lead",
          goodEnough:
            "A yearly scan of the live site lists every script, cookie, and outside service, it is compared with the approved lists, and every difference is fixed or approved.",
          howOften: "Every year, and before major client reviews.",
          proof: "The dated scan, and the action taken on each difference.",
        },
        {
          id: "frontend-evidence",
          title: "Proof is kept, and the tracker is reviewed",
          summary: "The proof for every ticked point is kept in one place, and this tracker is reviewed every year.",
          why: "A tick is only worth something if you can show the proof. Things change, and last year's ticks may no longer be true.",
          ifMissed: "An audit asks for proof, and the team spends a week hunting for screenshots and reports.",
          example:
            "A client's due diligence asks for test results, the accessibility report, and the third-party list. They are all in one folder, and go out the same day.",
          gain: "Audits and due diligence take hours, not weeks.",
          owner: "Engineering manager",
          goodEnough:
            "Proof for every ticked point is stored in one shared folder, organized by step, and the whole tracker is reviewed and re-ticked every year.",
          howOften: "Proof saved as each point is done. Tracker reviewed every year.",
          proof: "The evidence folder, and the date of the last tracker review.",
        },
      ],
    },
  ],
};
