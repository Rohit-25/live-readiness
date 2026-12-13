import type { Stage } from "../types";

export const beforeYouBuild: Stage = {
  id: "before-you-build",
  label: "Before you build",
  title: "Agree the ground rules",
  intro:
    "A few decisions are cheap to make now and expensive to change later: who you support, how good is good enough, and how the code is shaped.",
  steps: [
    {
      id: "targets",
      title: "Agree what you support and how good it must be",
      teaser: "Browsers and devices, the accessibility standard, and speed targets, written down.",
      intro:
        "Before the first screen is built, agree who the app is for and how good it must be. Every later check measures against these answers.",
      outcome: "Everyone knows what the app supports and what good looks like.",
      points: [
        {
          id: "supported-browsers",
          title: "Supported browsers and devices are written down",
          summary:
            "A short list says which browsers, versions, devices, and screen sizes the app supports, based on what the client's users really use.",
          why: "You cannot test everything. A written list tells the team what to test, and tells clients what to expect.",
          ifMissed:
            "Bugs on an old browser or a small phone turn into arguments, because nobody agreed whether they were supported.",
          example:
            "A client's staff use a locked-down older browser. The app was only tested on the newest one, and the main screen does not load for 300 users on launch day.",
          gain: "Testing has a clear scope, and support questions have a clear answer.",
          owner: "Frontend lead, with the delivery lead",
          goodEnough:
            "A written list of supported browsers and versions, devices, and the smallest screen width, based on real usage data or the client's requirements, and agreed with the business.",
          howOften: "Agreed before building. Reviewed every six months.",
          proof: "The supported browsers and devices list, with the date it was agreed.",
        },
        {
          id: "accessibility-standard",
          title: "The accessibility standard is agreed",
          summary:
            "The team commits to a recognized standard, normally WCAG 2.2 level AA, and designs are checked against it before they are built.",
          why: "Enterprise clients and public bodies ask for it in contracts, and some laws require it. Building it in costs far less than fixing it after an audit.",
          ifMissed:
            "An audit before signing finds hundreds of problems, and fixing them means reworking screens that are already live.",
          example:
            "A large client's procurement team asks for an accessibility conformance report. The team has never tested for it, and the deal waits three months for the fixes.",
          gain: "Every screen is usable by more people, and accessibility questions in audits have a ready answer.",
          note: "In the EU, the European Accessibility Act has applied to many consumer-facing digital services since June 2025.",
          owner: "Frontend lead, with the design lead",
          goodEnough:
            "WCAG 2.2 level AA is the written target, it is part of the definition of done, and new designs are checked for contrast, focus, and keyboard use before they are built.",
          howOften: "Agreed once. Checked in every design review.",
          proof: "The written target, and the definition of done that includes it.",
        },
        {
          id: "speed-targets",
          title: "Speed targets and size budgets are set",
          summary:
            "Written targets say how fast key pages must load and respond for real users, and budgets cap how much code and media each page may load.",
          why: "Speed decays one small addition at a time. A target and a budget turn 'it feels slow' into a number the build can check.",
          ifMissed: "The app gets slower with every release, and nobody notices until users complain.",
          example:
            "Each release adds a library or two. A year later, the first screen takes eight seconds on a mid-range phone, and nobody can say which change did it.",
          gain: "Slowdowns are caught when they are added, not a year later.",
          note: "A common starting point, for 75% of visits: the main content shows within 2.5 seconds, taps and clicks respond within 200 milliseconds, and the layout barely moves (Core Web Vitals).",
          owner: "Frontend lead",
          goodEnough:
            "Written targets for loading, response to input, and layout stability on key pages, measured for 75% of visits, plus a size budget for the code and images of each page.",
          howOften: "Set before building. Reviewed every year.",
          proof: "The written targets and budgets.",
        },
      ],
    },
    {
      id: "code-shape",
      title: "Shape the code so it stays easy to change",
      teaser: "Clear layers, one design system, and few, approved dependencies.",
      intro:
        "The first screens set the pattern for hundreds more. A simple structure now keeps the app easy to change in its third year, not only its first month.",
      outcome: "The code has a shape that new screens can follow.",
      points: [
        {
          id: "clear-layers",
          title: "Screens, state, and data access are kept apart",
          summary:
            "Code is organized by feature. Screens show things, a data layer talks to the API, and shared state lives in one known place.",
          why: "When screens call the API directly and copy business rules, every change has to be made in many places, and some get missed.",
          ifMissed:
            "A small API change breaks screens nobody thought of, and new developers take weeks to find their way.",
          example:
            "The rules for showing a price are copied into six screens. A tax change is fixed in four of them, and invoices and checkout show different totals.",
          gain: "Changes happen in one place, and new people find their way quickly.",
          note: "Keep it simple. A clear folder structure and a few rules are enough at this scale. Splitting the frontend into separate apps is rarely worth it.",
          owner: "Frontend lead",
          goodEnough:
            "Code is grouped by feature, screens never call the API directly, business rules live in one place, and the structure is written down in a short guide.",
          howOften: "Checked in code review. Reviewed every year.",
          proof: "The structure guide, and code reviews that apply it.",
        },
        {
          id: "design-system",
          title: "Screens are built from one shared design system",
          summary:
            "Buttons, forms, tables, dialogs, colors, and spacing come from one shared set of components and design tokens, used on every screen.",
          why: "Shared components make the app consistent, and fix things once for everyone, including accessibility and loading behavior.",
          ifMissed:
            "Every screen looks and behaves a little differently, and an accessibility fix has to be repeated in dozens of places.",
          example:
            "Five different dialog designs exist. An audit finds that keyboard focus escapes all of them, and each one needs its own fix.",
          gain: "The app looks and works the same everywhere, and fixes reach every screen at once.",
          owner: "Design lead, with the frontend lead",
          goodEnough:
            "Shared components and design tokens cover the common building blocks, are accessible by default, and new screens use them instead of building their own.",
          howOften: "Used on every change. Reviewed every quarter for one-off copies.",
          proof: "The component library, and a review showing new screens use it.",
        },
        {
          id: "dependencies",
          title: "Dependencies are few, approved, and locked",
          summary:
            "Every outside library is added on purpose, checked for size, upkeep, and license, and locked to exact versions.",
          why: "Each library is code you did not write but must maintain and secure. Too many slow the app down and give attackers more ways in.",
          ifMissed:
            "The app carries dozens of abandoned libraries, builds change on their own, and a license problem turns up in a client's due diligence.",
          example:
            "A developer adds a large library to format one date. The first screen gets noticeably slower, and the library has not been updated in four years.",
          gain: "A lean app, repeatable builds, and no surprises in a license review.",
          owner: "Frontend lead",
          goodEnough:
            "New libraries are approved in review for size, upkeep, and license, versions are locked, licenses are checked against an allowed list, and unused libraries are removed.",
          howOften: "On every new library. Reviewed every quarter.",
          proof: "The locked dependency list, and the license check results.",
        },
      ],
    },
  ],
};
