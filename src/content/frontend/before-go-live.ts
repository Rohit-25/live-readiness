import type { Stage } from "../types";

export const beforeGoLive: Stage = {
  id: "before-go-live",
  label: "Before go-live",
  title: "Prove it, then ship it safely",
  intro:
    "Before real users arrive, prove the important things work, make releases safe to undo, and write down what the next developer needs to know.",
  steps: [
    {
      id: "testing",
      title: "Test what matters, automatically",
      teaser: "Key journeys end to end, logic and shared parts, accessibility, and gates nobody can skip.",
      intro:
        "You cannot click through the whole app before every release. Automate the checks that matter most, and let nothing reach users without passing them.",
      outcome: "Every release is checked before users see it.",
      points: [
        {
          id: "key-journeys",
          title: "Key journeys are tested end to end",
          summary:
            "The handful of journeys that matter most, such as signing in, the main tasks, and paying, run automatically in a production-like environment before every release.",
          why: "These are the paths that cost money or trust when they break. An automatic run catches breaks that nobody thought to click.",
          ifMissed: "A release breaks sign-in or checkout, and users find it before the team does.",
          example:
            "A small style change hides the checkout button on narrow screens. The end-to-end test on a phone-sized screen fails, and the release stops.",
          gain: "The journeys that matter most cannot break silently.",
          note: "Keep the list short, often five to ten journeys. Hundreds of slow, unreliable end-to-end tests end up ignored.",
          owner: "Frontend lead",
          goodEnough:
            "A written list of key journeys, each with an automated end-to-end test that runs before every release against a production-like environment. Failures block the release.",
          howOften: "Every release.",
          proof: "The list of key journeys, and the test runs for recent releases.",
        },
        {
          id: "unit-tests",
          title: "Logic and shared components have tests",
          summary:
            "Business rules, data handling, and the shared components have fast automated tests that run on every change.",
          why: "Most bugs hide in logic and in components used everywhere. Fast tests catch them in minutes, long before a release.",
          ifMissed:
            "A change to a shared component breaks screens across the app, and nobody knows until users report it.",
          example:
            "A change to the shared date picker breaks every date in one time zone. A test with that time zone would have failed in seconds.",
          gain: "Developers can change shared code with confidence.",
          note: "Aim to test the risky code well, not to hit a percentage. Comparing screenshots is worth it for the shared components and a few key screens, not everywhere.",
          owner: "Frontend lead",
          goodEnough:
            "Business rules, data mapping, and every shared component have automated tests that run on every change, and each bug that reaches users gets a test when it is fixed.",
          howOften: "On every change.",
          proof: "The test results in the pipeline, and tests added for recent bugs.",
        },
        {
          id: "accessibility-checks",
          title: "Accessibility is checked by tools and by people",
          summary:
            "Automated accessibility checks run on every change, and a person tests the key journeys with a keyboard and a screen reader before major releases.",
          why: "Tools catch only part of the problems, such as missing labels and low contrast. Whether a screen actually makes sense needs a person.",
          ifMissed: "The app passes automated checks but cannot be used with a screen reader, and an audit says so.",
          example:
            "Automated checks pass, but a manual test finds the main menu reads out as 'link, link, link' with no names. It is fixed before launch, not after an audit.",
          gain: "Accessibility holds up in real use, not only in a report.",
          owner: "Frontend lead",
          goodEnough:
            "Automated checks run on every change and block serious failures, and the key journeys are tested by hand with a keyboard and a screen reader before every major release.",
          howOften: "Automated on every change. By hand before major releases.",
          proof: "The automated check results, and the latest manual test notes.",
        },
        {
          id: "release-gates",
          title: "Release gates block bad builds",
          summary:
            "A change cannot be merged or released unless every check passes: types, code rules, tests, the size budget, accessibility, speed, and the dependency scan.",
          why: "Checks that can be skipped under pressure will be skipped exactly when they matter most.",
          ifMissed: "On a busy Friday, failing tests are skipped 'just this once', and the broken build goes live.",
          example:
            "The dependency scan flags a library with a known security flaw an hour before release. The gate blocks the release until the library is updated.",
          gain: "Every release meets the same bar, however busy the week.",
          owner: "Frontend lead",
          goodEnough:
            "The pipeline blocks merging and releasing when type checks, code rules, tests, the size budget, accessibility checks, the speed check on key pages, or the dependency scan fail. Any override is approved and recorded.",
          howOften: "Every change and every release.",
          proof: "The pipeline settings, and the record of any overrides.",
        },
      ],
    },
    {
      id: "release",
      title: "Release safely, and undo quickly",
      teaser: "One tested build, open tabs that keep working, and switches for risky changes.",
      intro:
        "Every release is a moment when things can break. Ship exactly what you tested, keep users' open tabs working, and be able to switch off or undo a bad change in minutes.",
      outcome: "Releases are safe, and a bad one is undone in minutes.",
      points: [
        {
          id: "one-build",
          title: "The tested build is the one released",
          summary:
            "The app is built once in the pipeline, the same build moves through test and production, and each environment's settings are added at release time.",
          why: "Rebuilding for each environment means production runs something nobody tested. Builds made on laptops cannot be repeated or trusted.",
          ifMissed: "Production behaves differently from test, and nobody can rebuild last week's version to compare.",
          example:
            "Production is rebuilt separately and picks up a newer library version. A bug appears that never showed in test, and the team cannot reproduce it.",
          gain: "Production runs exactly what was tested, and any past release can be put back.",
          owner: "Frontend lead",
          goodEnough:
            "Builds run only in the pipeline with locked versions, one build is promoted through every environment, each environment's frontend talks only to its own backend, and the previous build can be restored in minutes.",
          howOften: "Every release. Rollback tried every quarter.",
          proof: "Pipeline runs showing one build promoted, and the last rollback record.",
        },
        {
          id: "old-tabs",
          title: "Open tabs keep working after a release",
          summary:
            "Users who have the app open during a release are not broken. The app notices the new version, offers a reload at a safe moment, and recovers if old files are gone.",
          why: "Enterprise users keep the app open for days. A release that breaks every open tab is an outage for them.",
          ifMissed: "After every release, users get blank screens or errors until they reload, and support calls spike.",
          example:
            "A release removes the old code files. Everyone with the app open gets an error the next time they open a page, and 200 tickets arrive in an hour.",
          gain: "Releases go unnoticed by the people using the app.",
          note: "Keeping old files on the server for a while is covered in the Cloud track's 'Host the frontend at the edge' step.",
          owner: "Frontend lead",
          goodEnough:
            "The app detects a new version and offers a reload without losing input, a missing code file triggers a clean reload instead of an error, and the API supports the previous frontend version during a release.",
          howOften: "Every release.",
          proof: "A test with a tab opened before a release and used after it.",
        },
        {
          id: "feature-switches",
          title: "Risky changes ship behind a switch",
          summary:
            "Big or risky features are released switched off, then turned on step by step, and can be switched off again without a new release.",
          why: "Switching a feature off takes seconds. Building, testing, and releasing a fix takes hours.",
          ifMissed: "A broken new feature stays broken for everyone until a fix is built and released.",
          example:
            "A new pricing screen shows wrong totals for one currency. It is switched off in a minute, and fixed calmly the next day.",
          gain: "Bad features are switched off in minutes, and big changes reach users in safe steps.",
          note: "Keep switches few and temporary. A simple setting is often enough. A dedicated platform is not required.",
          owner: "Frontend lead, with the delivery lead",
          goodEnough:
            "Big or risky features ship behind a switch that can turn them off without a release, each switch has an owner and a removal date, and old switches are removed.",
          howOften: "For every big or risky feature. Switches reviewed every month.",
          proof: "The list of switches with their owners and removal dates.",
        },
      ],
    },
    {
      id: "docs",
      title: "Write down what the next developer needs",
      teaser: "A setup guide, documented components, and recorded decisions, owners, and debt.",
      intro:
        "People leave, teams grow, and clients ask how the app is built. A little writing now saves weeks later, and answers due diligence questions.",
      outcome: "A new developer can find their way, and so can a client's reviewer.",
      points: [
        {
          id: "setup-guide",
          title: "A new developer can run the app on day one",
          summary: "A short guide takes a new developer from a fresh laptop to a running app and a first change.",
          why: "If setup lives in one person's head, every new hire costs days, and the knowledge leaves when that person does.",
          ifMissed: "New developers spend their first week asking for help, and the app depends on one person.",
          example:
            "The only developer who knows the build settings goes on leave. A new hire spends four days getting the app to run.",
          gain: "New people are productive on day one, and nobody is a single point of failure.",
          owner: "Frontend lead",
          goodEnough:
            "A guide in the repository lets a new developer run the app and make a change in one day, and each new joiner follows it and fixes what is out of date.",
          howOften: "Updated with every setup change. Followed by every new joiner.",
          proof: "The guide, and the date a new joiner last followed it.",
        },
        {
          id: "component-docs",
          title: "Shared components and design tokens are documented",
          summary: "Each shared component and design token is documented with examples and rules for when to use it.",
          why: "People only reuse what they can find and understand. Undocumented components get rebuilt from scratch.",
          ifMissed: "Developers build their own versions of existing components, and the app drifts apart.",
          example:
            "Three developers each build a new table, because nobody knew the shared one already supported sorting.",
          gain: "Components get reused, and the app stays consistent.",
          owner: "Design lead, with the frontend lead",
          goodEnough:
            "Every shared component has a documented example, its options, and accessibility notes, and design tokens are listed in one place.",
          howOften: "Updated with every component change.",
          proof: "The component documentation.",
        },
        {
          id: "decisions-owners-debt",
          title: "Decisions, owners, and known debt are recorded",
          summary:
            "Key technical choices are written down with their reasons, every area of the code has an owner, and known shortcuts are listed with a plan.",
          why: "Without reasons, people undo good decisions. Without owners, nobody fixes things. Without a list, debt grows unseen.",
          ifMissed:
            "The same debates come back every few months, and debt surprises everyone when it finally breaks something.",
          example:
            "A client's due diligence asks why the app is built the way it is. The team finds the answer in a one-page decision record in ten minutes.",
          gain: "Reasons, owners, and risks are visible to the team, and to clients who ask.",
          owner: "Engineering manager",
          goodEnough:
            "Short decision records for key choices, a named owner for each area of the code, and a list of known technical debt with its impact and a plan, reviewed every quarter.",
          howOften: "Decisions recorded when made. Owners and debt reviewed every quarter.",
          proof: "The decision records, the ownership list, and the debt list.",
        },
      ],
    },
  ],
};
