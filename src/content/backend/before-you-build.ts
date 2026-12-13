import type { Stage } from "../types";

export const beforeYouBuild: Stage = {
  id: "before-you-build",
  label: "Before you build",
  title: "Decide the shape",
  intro:
    "A few backend decisions are cheap to make now and very expensive to change later: how the code is shaped, how clients are kept apart, who may do what, and what the API promises.",
  steps: [
    {
      id: "shape",
      title: "Choose a simple shape",
      teaser: "One app with clear modules, a decided way to keep clients apart, and few, approved libraries.",
      intro:
        "The backend is where your business rules and your clients' data meet. Before the first endpoint, decide how the code is split, how clients are kept apart, and what it is built from.",
      outcome: "The backend has a simple shape that every new feature can follow.",
      points: [
        {
          id: "simple-shape",
          title: "One deployable app with clear modules",
          summary:
            "The backend is one app, split inside into modules by business area, such as billing, users, and documents. It is split into separate services only when there is a written reason (a modular monolith).",
          why: "Separate services add network calls, more releases, more monitoring, and data that has to be kept in step. At this scale, clear modules inside one app give most of the benefit without that cost.",
          ifMissed:
            "Either the code becomes one tangle where any change can break anything, or it is split into services too early, and the team spends its time keeping them in step instead of building features.",
          example:
            "A team of six builds nine services in its first year. Adding one field to an invoice now needs changes and releases in four of them, and an outage in the smallest one stops checkout.",
          gain: "Changes stay quick and local, and the system stays small enough for the team to understand.",
          note: "Split out a service only for a clear reason, such as very different scaling, a separate team, or stronger isolation that a client requires. 'Everyone uses microservices' is not a reason.",
          owner: "Backend lead",
          goodEnough:
            "One deployable app, with modules by business area and simple rules about which module may call which. Each module has a named owner. Every separate service, and every other key choice, has a short written decision with its reason, and known shortcuts are listed with a plan.",
          howOften: "Decided before building. Decisions recorded when made. Owners and shortcuts reviewed every quarter.",
          proof: "The module map with owners, the decision records, and the list of known shortcuts.",
        },
        {
          id: "tenancy-model",
          title: "How clients are kept apart is decided and written down",
          summary:
            "The team chooses how client organizations share the system: one database where every row carries its client, a separate schema for each client, or a separate database for each client (the tenancy model).",
          onlyIf: "Only if several client organizations share one system.",
          why: "This choice decides how strong the separation is, what it costs, and how hard it is to export, delete, or restore one client's data. Changing it later means moving every client's data.",
          ifMissed:
            "Separation is improvised table by table, and simple requests like 'delete everything of ours' turn into weeks of risky work.",
          example:
            "A client leaves and asks for proof that all its data is deleted. Its records are spread across 70 tables, a dozen of them with no client column, and the team cannot show the deletion is complete.",
          gain: "Separation is designed in from day one, and requests about one client's data have a known answer.",
          note: "For most products, one shared database with a client column on every table, applied automatically, is the right default. A separate database for each client is only worth its cost when a contract requires it.",
          owner: "Backend lead, with the delivery lead",
          goodEnough:
            "A written decision names the tenancy model and the reason, every table that holds client data has a client column or sits in that client's own schema or database, and the design says how one client's data is exported, deleted, and restored without touching anyone else's.",
          howOften: "Decided before building. Reviewed when a client asks for stronger separation.",
          proof: "The tenancy decision record, and the design for exporting, deleting, and restoring one client's data.",
        },
        {
          id: "dependencies",
          title: "Libraries are few, approved, and locked",
          summary:
            "Every outside library and framework is added on purpose, checked for upkeep and license, and locked to exact versions, so every build uses the same code.",
          why: "Each library is code you run but did not write. It can carry security flaws, stop being maintained, or come with a license that clashes with your contracts.",
          ifMissed:
            "The backend depends on hundreds of packages nobody chose, builds change on their own, and a client's due diligence finds a license problem.",
          example:
            "A client's due diligence finds a library whose license would oblige you to publish your own source code to everyone who uses the service. It sits at the heart of the reporting module, and replacing it takes three weeks.",
          gain: "Builds are repeatable, the list of libraries is short and known, and license questions have a quick answer.",
          owner: "Backend lead",
          goodEnough:
            "New libraries are approved in review for upkeep, known flaws, and license. Versions are locked in a lock file, packages come only from trusted sources, licenses are checked automatically against an allowed list, and unused libraries are removed. A list of every library in a release (a software bill of materials) can be produced when a client asks.",
          howOften: "On every new library. Reviewed every quarter.",
          proof: "The lock file, the license check results, and a recent software bill of materials.",
          avoid:
            "Adding whichever package solves today's problem without checking who maintains it, and builds that fetch the newest version instead of the locked one.",
        },
      ],
    },
    {
      id: "access-and-risks",
      title: "Decide who can do what, and where the risks are",
      teaser: "A permission table everyone builds from, and a one-page threat model for each risky flow.",
      intro:
        "Two short documents prevent many security bugs before any code exists: a table of who may do what, and a page for each risky flow saying how it could be attacked.",
      outcome: "Permissions and risks are decided on paper before they are built in code.",
      points: [
        {
          id: "permission-table",
          title: "Who can do what is written down in one table",
          summary:
            "One table lists every role, such as client admin, member, and viewer, against every action, such as view, create, approve, export, and delete. Your own staff's roles are listed separately.",
          why: "Developers cannot enforce rules nobody wrote down. One table gives the code, the tests, and the client the same answer to 'who is allowed to do this?'",
          ifMissed:
            "Each developer guesses the rules for their own feature, and the same action is allowed in one place and blocked in another.",
          example:
            "Viewers cannot export from the reports page, but nobody decided about the export button added to the dashboard later. A viewer at a client downloads the full payroll report from there.",
          gain: "Permissions are consistent, testable, and easy to explain to a client's security team.",
          owner: "Backend lead, with the delivery lead",
          goodEnough:
            "A single table of roles and actions, agreed with the business, kept in the repository, and updated in the same change as any new action. The automated permission tests are built from it.",
          howOften: "Updated with every new role or action. Reviewed every quarter.",
          proof: "The permission table, and its change history.",
        },
        {
          id: "threat-model",
          title: "The risky flows have a one-page threat model",
          summary:
            "For each risky flow, such as sign-in, payments, file uploads, admin tools, and anything that crosses between clients, one page lists what could go wrong and what stops it (threat modeling).",
          why: "Many serious security holes are design mistakes, not typos. An hour spent thinking like an attacker before building costs far less than a fix after a penetration test or a breach.",
          ifMissed:
            "Weak spots are designed in and found later by a tester, a client, or an attacker, when fixing them means rework.",
          example:
            "A one-hour session on the password reset design finds that the planned reset link contains the user's ID and never expires, so anyone who sees an old email could take over the account. It is changed before any code is written.",
          gain: "The biggest risks are designed out, and you can show clients you looked for them.",
          note: "Keep it light: one page per flow, written in a short session with the people building it. Heavy formal methods are not needed at this scale.",
          owner: "Security lead, with the backend lead",
          goodEnough:
            "Each risky flow has a one-page note listing what could go wrong, how it is prevented, and what is still open, written before the flow is built and linked from its design.",
          howOften: "Before building each risky flow. Reviewed every year, and when the flow changes.",
          proof: "The threat model pages, with their dates.",
        },
      ],
    },
    {
      id: "api-contract",
      title: "Agree what the API promises",
      teaser: "A contract for every endpoint, and changes that never break the callers.",
      intro:
        "The frontend, mobile apps, and perhaps your clients' own systems will depend on the API. Write down what it promises before you build it, and decide how it will change without breaking anyone.",
      outcome: "Everyone who calls the API knows what to expect, now and after every change.",
      points: [
        {
          id: "contract",
          title: "The API is described in a contract, and every endpoint is in it",
          summary:
            "A machine-readable description lists every endpoint with its inputs, outputs, and errors, and the documentation is generated from it (an OpenAPI contract).",
          why: "A contract lets the frontend and the backend work in parallel, lets tests check that the API keeps its promises, and gives you a complete list of what is exposed.",
          ifMissed:
            "Endpoints nobody remembers stay live, the documentation drifts from reality, and the frontend learns about changes from errors.",
          example:
            "A penetration tester finds an endpoint left over from a one-off data migration, still live and still returning every client's users. It was never documented, so nobody knew to remove it.",
          gain: "One source of truth for what the API does, and nothing exposed by accident.",
          note: "The Frontend track's 'Keep data correct on screen' step builds the frontend's data types from this contract.",
          owner: "Backend lead",
          goodEnough:
            "Every endpoint is in the contract, the contract lives in the repository, a test fails when the API and the contract disagree, the documentation is generated from it, and nothing answers in production that is not in it.",
          howOften: "Updated with every API change.",
          proof: "The contract in the repository, the test that checks it, and the generated documentation.",
          avoid: "Documentation written by hand, separately from the code, and 'temporary' endpoints left in production.",
        },
        {
          id: "compatibility",
          title: "API changes never break the callers",
          summary:
            "Changes only add things, such as new fields or endpoints. Anything that would break a caller is released as a new version, with notice, while the old one keeps working (backward compatibility).",
          why: "The backend, the frontend, and clients' integrations are released at different times. During every release, old and new code run side by side.",
          ifMissed:
            "Releases break the screens users already have open, and clients' integrations stop working without warning.",
          example:
            "The API starts rejecting phone numbers without a country code. A client's nightly sync still sends local numbers, fails quietly for a week, and 4,000 new staff never get their accounts.",
          gain: "Releases go unnoticed by callers, and integrations keep working.",
          note: "The Frontend track's 'Release safely, and undo quickly' step relies on this: the API must keep supporting the previous frontend version during a release.",
          owner: "Backend lead",
          goodEnough:
            "Changes are additive by default, the previous frontend version keeps working during a release, breaking changes go into a new version, and outside integrators get written notice, at least 90 days unless the contract says otherwise, before an old version is switched off.",
          howOften: "Every API change.",
          proof: "The versioning rules, the contract test results, and past notices of retired versions.",
        },
      ],
    },
  ],
};
