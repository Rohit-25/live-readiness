import type { Stage } from "../types";

export const afterGoLive: Stage = {
  id: "after-go-live",
  label: "After go-live",
  title: "Keep watch",
  intro:
    "The backend is live. Watch for misuse that only the app can see, keep your own team's powers small, and keep the code current.",
  steps: [
    {
      id: "watch-misuse",
      title: "Watch for misuse",
      teaser: "Alerts on misuse inside the app, and staff powers reviewed every quarter.",
      intro:
        "Attacks on the app itself look like normal use at first: a few too many failed sign-ins, a user trying other people's records, an unusually large export. Watch for the patterns that matter.",
      outcome: "Misuse of the app is noticed, and staff powers stay small.",
      points: [
        {
          id: "misuse-alerts",
          title: "A few alerts watch for misuse inside the app",
          summary:
            "A named person is alerted to signs of misuse that only the app can see: bursts of failed sign-ins, one account getting many 'not allowed' answers, unusually large exports, and spikes in paid actions.",
          why: "The cloud's threat detection sees servers and networks, not your business. Only the app knows that one user is trying other people's records, or exporting everything.",
          ifMissed: "Someone probes for other clients' records for days, or quietly exports a client's whole history, and nobody notices.",
          example:
            "One account gets 4,000 'not allowed' answers in an hour while trying record IDs in order. The alert fires, the account is locked, and the audit trail shows nothing was reached.",
          gain: "Probing and data theft through the app are spotted within minutes.",
          note: "The Cloud track's 'Watch for attacks' step covers threats to the cloud itself. A full security operations center is not needed at this scale.",
          owner: "Security lead, with the backend lead",
          goodEnough:
            "Alerts go to a named person for bursts of failed sign-ins, many 'not allowed' answers for one account or key, exports far above normal, staff access to client data outside working hours, and paid actions over their daily cap. Each alert comes with a short note on what to do.",
          howOften: "Always on. Alerts reviewed every quarter, and noisy ones tuned.",
          proof: "The alert rules and their owners, and how recent alerts were handled.",
        },
        {
          id: "staff-review",
          title: "Staff powers in the app are reviewed every quarter",
          summary:
            "Every quarter, the list of your own team's admin and support roles inside the app is checked, and anything no longer needed is removed.",
          why: "Admin powers inside the app pile up just as cloud access does, and auditors ask about both.",
          ifMissed: "People who changed jobs, or left, keep powerful roles in the app long after they stopped needing them.",
          example:
            "A quarterly review finds nine people with full admin rights in the app. Three moved to other teams months ago, and one left the company but still has an active app account.",
          gain: "The people who can reach every client's data stay few, and known.",
          note: "Do this together with the access review in the Cloud track's 'Keep access current' step, so one review covers both.",
          owner: "Security lead",
          goodEnough:
            "Every quarter, each staff role in the app is confirmed or removed by the person's manager, leavers' app accounts are disabled within one working day, and the result is recorded.",
          howOften: "Every quarter, and whenever someone leaves.",
          proof: "The signed-off quarterly review, showing what was removed.",
        },
      ],
    },
    {
      id: "keep-current",
      title: "Keep the code current",
      teaser: "Libraries patched on time, and old API versions switched off on schedule.",
      intro:
        "Code that is not kept up to date slowly becomes unsafe and expensive to change. Keep its libraries and frameworks patched, and switch off what nobody uses.",
      outcome: "The backend stays patched, and nothing old stays exposed.",
      points: [
        {
          id: "patch-libraries",
          title: "Libraries are scanned and patched on time",
          summary:
            "The libraries and frameworks running in production are checked for newly published flaws every week, and fixes are applied within the deadlines set for security findings.",
          why: "A library that was safe at release can have a serious flaw published next month, and attackers start using new flaws within days.",
          ifMissed: "Production runs a library with a famous, published flaw for months, and a client's scan finds it first.",
          example:
            "A flaw in the backend's web framework is published on a Tuesday. The weekly scan flags it on Wednesday, the fix is released on Thursday, and attacks using it begin on Friday.",
          gain: "Known flaws are closed before attackers or clients find them.",
          note: "These are the same deadlines as for every other finding, set in the Cloud track's 'Test security before go-live' step.",
          owner: "Backend lead",
          goodEnough:
            "Production's libraries are scanned every week, critical flaws are fixed within 14 days and high ones within 30, sooner if they are being actively exploited, and no framework or library runs past its end of support.",
          howOften: "Scanned every week. Reviewed every month.",
          proof: "The scan results, and the fix dates for recent findings.",
        },
        {
          id: "retire-old",
          title: "Old API versions and unused endpoints are switched off",
          summary:
            "Old versions of the API are switched off on the dates announced, and endpoints nobody has called for months are removed after checking.",
          why: "Old endpoints are rarely updated or tested, but they still reach the same data. Attackers look for them precisely because they are forgotten.",
          ifMissed: "An old API version, never updated with the new permission checks, still answers requests years later.",
          example:
            "Version 1 of the API was replaced two years ago but never switched off. It lacks the cross-client checks added since, and a security researcher uses it to read other clients' records.",
          gain: "Everything exposed is current, tested, and in the contract.",
          owner: "Backend lead",
          goodEnough:
            "Every old version has a published switch-off date that is kept, endpoint use is reviewed every quarter, and endpoints with no calls in three months are removed or kept for a written reason.",
          howOften: "Every quarter.",
          proof: "The endpoint use review, and the record of retired versions.",
        },
      ],
    },
  ],
};
