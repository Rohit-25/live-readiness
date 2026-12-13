import type { Stage } from "../types";

export const beforeGoLive: Stage = {
  id: "before-go-live",
  label: "Before go-live",
  title: "Prove it, then ship it",
  intro:
    "Before real users arrive, make sure nothing gets in without review and tests, that production is set up as production, and that the next engineer can find their way.",
  steps: [
    {
      id: "quality-gates",
      title: "Check every change before it merges",
      teaser: "A second reviewer, tests on the risky paths, and security checks nobody can skip.",
      intro:
        "The Cloud track's pipeline controls how changes reach production. This step controls what is allowed into the pipeline: every change reviewed, tested, and scanned first.",
      outcome: "Nothing reaches the pipeline without review, tests, and checks.",
      points: [
        {
          id: "code-review",
          title: "Every change is reviewed by someone else, on a protected branch",
          summary:
            "Nobody can push straight to the main branch. Every change needs approval from someone other than its author, and all checks must pass before it merges (branch protection).",
          why: "A second person catches mistakes the author cannot see, and auditors check that no change reached production without review.",
          ifMissed: "One person can put any code into production alone, by mistake or on purpose, and you cannot show otherwise.",
          example:
            "Under deadline, a developer pushes a quick fix straight to the main branch. It still has a permission check switched off from testing, and that version is live for two days.",
          gain: "Every change has two pairs of eyes and a record, and auditors can see both.",
          note: "Changes to sign-in, permissions, client separation, and payments deserve a reviewer who knows those areas well.",
          owner: "Backend lead",
          goodEnough:
            "The main branch is protected, every change needs approval from someone other than its author, approvals reset when the change is updated, checks must pass before merging, and admins cannot skip these rules without a recorded reason.",
          howOften: "Every change. Branch settings checked every quarter.",
          proof: "The branch protection settings, and a sample of merged changes with their reviews.",
        },
        {
          id: "critical-tests",
          title: "The risky paths have tests that block merging",
          summary:
            "Automated tests cover sign-in, permissions, client separation, billing, and data changes. They run on every change, and a failing test blocks the merge.",
          why: "These are the paths where a bug costs money, data, or trust. Tests that run on every change catch the bug before anyone else does.",
          ifMissed: "A tidy-up of the code quietly breaks a permission rule, and nobody notices until a client does.",
          example:
            "A developer simplifies the discount code. The billing tests fail on three edge cases, and the change is fixed before merging instead of overcharging 300 clients.",
          gain: "The code that matters most can be changed with confidence.",
          note: "Aim to test the risky code thoroughly, not to reach a coverage percentage. Every bug that reaches production gets a test when it is fixed.",
          owner: "Backend lead",
          goodEnough:
            "Automated tests cover the permission table, the cross-client tests, sign-in, billing, and every endpoint that changes data. They run on every change, failures block merging, and unreliable tests are fixed or removed within a week.",
          howOften: "On every change.",
          proof: "The test results for recent changes, and the tests added for recent bugs.",
        },
        {
          id: "security-checks",
          title: "Security checks run on every change",
          summary:
            "The code is scanned for security mistakes, and its libraries for known flaws, on every change. Both block the merge when they find something serious (security scanning).",
          why: "Scanners catch common mistakes in seconds, such as unsafe queries or a library with a published flaw, before a person has to.",
          ifMissed: "Known, easy-to-find mistakes reach production, and a client's first scan finds them before you do.",
          example:
            "A developer adds a library for reading spreadsheets. The library check flags a published flaw that lets a crafted file run code, and the merge is blocked until a fixed version is used.",
          gain: "Common security mistakes never make it into the main branch.",
          note: "Scanning for secrets in code is covered in the Cloud track's 'Keep secrets and keys safe' step. Findings share the list and deadlines set in the Cloud track's 'Test security before go-live' step.",
          owner: "Backend lead, with the security lead",
          goodEnough:
            "Code scanning and library checks run on every change, critical and high findings block merging, every exception is approved and recorded, and findings go on the shared findings list with its deadlines.",
          howOften: "On every change.",
          proof: "The pipeline settings, recent scan results, and the record of approved exceptions.",
        },
      ],
    },
    {
      id: "config",
      title: "Set up production as production",
      teaser: "Settings outside the code, checked at start-up, and no debug features left on.",
      intro:
        "The same code runs in test and in production. What changes is its settings, and a wrong setting can be as dangerous as a bug.",
      outcome: "Production runs with the right settings, and nothing left over from development.",
      points: [
        {
          id: "settings-checked",
          title: "Settings live outside the code and are checked at start-up",
          summary:
            "Each environment's settings come from the environment and the secret store, not from the code, and the app refuses to start if a required setting is missing or invalid.",
          why: "Settings in the code mean a different build for each environment. And a missing setting that is only noticed when a feature is first used turns into a failure at a random moment.",
          ifMissed: "Production starts with a payment setting missing, and fails only when the first customer tries to pay.",
          example:
            "A new release needs a setting for the email service. It is missing in production, but the app starts anyway, and password reset emails quietly fail for a day before anyone notices.",
          gain: "A settings mistake stops the release on the spot, instead of failing quietly later.",
          note: "Where secrets are kept is covered in the Cloud track's 'Keep secrets and keys safe' step.",
          owner: "Backend lead",
          goodEnough:
            "One build runs in every environment, settings come from the environment and the secret store, every required setting is checked at start-up, the app stops with a clear message if one is wrong, and no code behaves differently based on the environment's name.",
          howOften: "On every new setting.",
          proof: "The list of settings with their checks, and a test start with a setting missing.",
        },
        {
          id: "debug-off",
          title: "Debug and test features are off in production",
          summary:
            "Detailed error pages, debug endpoints, API explorers, test accounts, and sample data are switched off or removed in production (secure configuration).",
          why: "Development helpers are built to reveal everything, and they are often left on by accident. Attackers look for them first.",
          ifMissed: "A debug page or an open API explorer in production gives attackers a map of the system, or a way in.",
          example:
            "A test admin account with a simple password, created for a demo, is still active in production a year later. A penetration tester signs in with it on the first morning.",
          gain: "Production exposes only what real users need.",
          owner: "Backend lead",
          goodEnough:
            "Debug mode, detailed error pages, debug endpoints, and API explorers are off or need an admin sign-in in production, there are no test accounts or sample data in production, and an automated check confirms this after every release.",
          howOften: "Checked after every release.",
          proof: "The production settings, and the results of the automated check.",
        },
      ],
    },
    {
      id: "docs",
      title: "Write down what the next engineer needs",
      teaser: "Diagrams that match production, and a setup guide anyone can follow.",
      intro:
        "People leave, teams grow, and clients' reviewers ask how the system works. A little writing now answers all of them, and stops the backend depending on one person.",
      outcome: "A new engineer, or a client's reviewer, can understand the backend in a day.",
      points: [
        {
          id: "diagrams",
          title: "An architecture diagram and a data flow diagram match production",
          summary:
            "One page shows the backend's parts and what they connect to. Another shows where data, especially personal data, goes: in, out, and to which outside services.",
          why: "These are among the first documents a client's security review asks for, and they help every new engineer and every incident.",
          ifMissed: "Each client review starts with someone drawing the system from memory, slightly differently each time.",
          example:
            "A client's due diligence asks where its customers' data goes. The data flow diagram shows the database, the search service, the email provider, and the AI provider, and the review moves on in minutes.",
          gain: "Clients, auditors, and new engineers get an accurate picture straight away.",
          owner: "Backend lead",
          goodEnough:
            "A one-page architecture diagram and a one-page data flow diagram, dated, matching production, showing every outside service that receives data, and updated whenever a part or an outside service is added.",
          howOften: "Updated with every architecture change. Checked every year.",
          proof: "The dated diagrams.",
        },
        {
          id: "setup-guide",
          title: "A new engineer can run the backend and ship a change in two days",
          summary:
            "A short guide takes a new engineer from a fresh laptop to a running backend, with its database, queue, and made-up sample data, and on to a first change shipped through the pipeline.",
          why: "If setup lives in one person's head, every new hire costs days, and the business depends on that person staying.",
          ifMissed: "New engineers spend a week asking for help, and only one person can fix the backend when it breaks.",
          example:
            "The engineer who set up the local environment leaves. The next hire spends six days getting the backend to start, because the queue and three settings were never written down.",
          gain: "New people contribute quickly, and nobody is irreplaceable.",
          owner: "Backend lead",
          goodEnough:
            "A guide in the repository lets a new engineer run the backend with all its parts and made-up data, and ship a small change, within two days. Every new joiner follows it and fixes whatever is out of date.",
          howOften: "Followed by every new joiner. Updated with every setup change.",
          proof: "The guide, and the date a new joiner last followed it.",
        },
      ],
    },
  ],
};
