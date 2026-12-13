import type { Stage } from "../types";

export const afterGoLive: Stage = {
  id: "after-go-live",
  label: "After go-live",
  title: "Keep watch",
  intro:
    "The app is live. Now see it through your users' eyes, hear about problems before they report them, and keep it up to date.",
  steps: [
    {
      id: "watch-users",
      title: "See what real users see",
      teaser: "Errors, speed, and alerts from real users' browsers.",
      intro:
        "Most frontend problems never reach the server's logs. They happen in users' browsers, so that is where you need to look.",
      outcome: "You see problems in users' browsers before users report them.",
      points: [
        {
          id: "error-tracking",
          title: "Browser errors are tracked by release",
          summary:
            "Errors in users' browsers are collected with the release version, page, and browser, with readable code locations and no personal data.",
          why: "When something breaks in a browser, the server knows nothing about it. Without error tracking, the only report is an angry user.",
          ifMissed: "Errors hit thousands of users, and the team finds out from a client's complaint weeks later.",
          example:
            "After a release, one browser throws an error on the invoice page. Error tracking shows it within an hour, tagged with the release, and it is fixed the same day.",
          gain: "The team sees errors as they happen, and knows which release caused them.",
          note: "If the Cloud track's 'See inside the app' step already covers this, the same proof counts here.",
          owner: "Frontend lead",
          goodEnough:
            "Browser errors are collected with the release, page, and browser, code locations are readable through private source maps, personal data is masked, and new errors are reviewed after every release.",
          howOften: "Always on. New errors reviewed after every release.",
          proof: "The error tracking settings, and the review after the last release.",
        },
        {
          id: "real-user-speed",
          title: "Real users' speed is measured against the targets",
          summary: "Load and response times are measured from real visits, page by page, and compared with the speed targets.",
          why: "Test machines are fast. Real users have older devices and slower networks, and that is the speed that counts.",
          ifMissed: "The app passes every test and still feels slow to users, and nobody can say where.",
          example:
            "Real-user data shows one report page takes nine seconds for users in another region. Tests from the office showed two.",
          gain: "You know how fast the app really is, page by page, and notice when it gets slower.",
          note: "If the Cloud track's 'See inside the app' step already covers this, the same proof counts here.",
          owner: "Frontend lead",
          goodEnough:
            "Speed is measured from real visits to the key pages, for 75% of visits, compared with the targets every month, and pages that miss them get a plan.",
          howOften: "Always on. Reviewed every month.",
          proof: "The monthly speed report against the targets.",
        },
        {
          id: "user-impact-alerts",
          title: "Someone is alerted when users are affected",
          summary:
            "A named person is alerted when browser errors jump, a key journey starts failing, or speed drops sharply, especially just after a release.",
          why: "A dashboard nobody watches finds nothing. An alert tied to real user impact gets a person to act while the problem is small.",
          ifMissed: "A broken release stays live overnight, because nothing told anyone.",
          example:
            "A release breaks sign-in on one browser at 6 p.m. The error alert fires ten minutes later, and the release is rolled back before most users are online.",
          gain: "Bad releases are caught in minutes, not the next morning.",
          owner: "Frontend lead",
          goodEnough:
            "Alerts for error spikes, key journey failures, and large speed drops go to a named person, and an automated check runs the sign-in journey against production every few minutes.",
          howOften: "Always on. Alerts reviewed every quarter.",
          proof: "The alert rules and who receives them, and the scheduled journey check.",
        },
      ],
    },
    {
      id: "keep-current",
      title: "Keep it current",
      teaser: "Patched dependencies, and a support list that matches real users.",
      intro:
        "A frontend that is not updated slowly becomes unsafe and hard to change. Keep its libraries patched, and its support list honest.",
      outcome: "The app stays patched, and its support list matches real users.",
      points: [
        {
          id: "patch-dependencies",
          title: "Dependencies are scanned and patched on time",
          summary:
            "Libraries are scanned for known security flaws on every build and every week, and flaws are fixed within set deadlines.",
          why: "New flaws are found in popular libraries every week, and attackers start using them within days.",
          ifMissed: "The app runs a library with a well-known flaw for months, and a client's scan finds it first.",
          example:
            "A client's security scan flags a two-year-old library with a known flaw. The update now needs a major version jump, and takes a week instead of an hour.",
          gain: "Known flaws are fixed before attackers or clients find them.",
          note: "These are the same deadlines as for every other security finding, set in the Cloud track's 'Test security before go-live' step.",
          owner: "Frontend lead",
          goodEnough:
            "Dependencies are scanned on every build and by a weekly job. Critical flaws are fixed within 14 days and high ones within 30, sooner if they are being actively exploited, and no library falls more than a year behind its supported versions.",
          howOften: "Scanned on every build and every week. Reviewed every month.",
          proof: "The scan results, and the fix dates for recent findings.",
        },
        {
          id: "support-review",
          title: "The support list matches real users",
          summary: "Real usage data is compared with the supported browsers and devices, and the list and tests are updated.",
          why: "Users' browsers and devices change every year. An old list wastes effort on browsers nobody uses, and misses the ones they do.",
          ifMissed: "The team tests browsers nobody uses, while a growing group of users meets bugs nobody tested for.",
          example:
            "Usage data shows a third of users now come from tablets, which were never on the list. The next release adds tablet checks.",
          gain: "Testing effort goes where your users are.",
          owner: "Frontend lead, with the delivery lead",
          goodEnough:
            "Usage data is compared with the support list every six months, and the list, the tests, and the message for unsupported browsers are updated.",
          howOften: "Every six months.",
          proof: "The dated review, and the updated support list.",
        },
      ],
    },
  ],
};
