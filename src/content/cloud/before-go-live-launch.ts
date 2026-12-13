import { services, type Step } from "../types";

const group = "Launch";

export const launchSteps: Step[] = [
  {
    id: "pipeline",
    group,
    title: "Release through a controlled pipeline",
    teaser: "The pipeline is the only way into production, and every release is recorded.",
    intro:
      "You are almost ready to launch. From now on, every change to production should travel one controlled path, so each change is tested, approved, and recorded.",
    outcome: "Every change reaches production the same controlled way.",
    points: [
      {
        id: "pipeline-only",
        title: "Only the pipeline can change production",
        summary:
          "Code and infrastructure changes reach production only through the automated release pipeline (CI/CD). Nobody deploys from a laptop or changes production by hand.",
        why: "One controlled path means every change is tested, reviewed, and recorded the same way. Manual changes skip all three.",
        ifMissed:
          "Changes arrive from many places, nobody is sure what is running, and a single laptop can push untested code to every user.",
        example:
          "A developer deploys a quick fix from their laptop on a Friday evening. It includes unfinished work from another branch, and checkout is broken all weekend.",
        gain: "You always know what is running in production, and how it got there.",
        note: "Code review and branch protection, which decide what may enter the pipeline, belong to the Backend track's 'Check every change before it merges' step.",
        owner: "Engineering lead",
        goodEnough:
          "Only the pipeline's identity can deploy to production. People have read access by default, and manual changes are for emergencies only and are recorded.",
        howOften: "Every release. Deploy rights checked every quarter.",
        proof: "The pipeline's deploy history, and the list of who and what can deploy to production.",
      },
      {
        id: "release-approval",
        title: "Production releases are approved and recorded",
        summary:
          "A release to production needs approval from someone other than its author, and the pipeline records who approved what and when (change management).",
        why: "A second person catches mistakes the author cannot see. The record also answers the first question in most incidents: what changed?",
        ifMissed:
          "Risky changes go out with nobody else looking, and after an outage nobody can say which change caused it.",
        example:
          "After an outage, the team spends an hour working out which of four releases that day broke the app. The release record would have shown it in a minute.",
        gain: "Every production change has a second pair of eyes and a written trail.",
        owner: "Engineering lead",
        goodEnough:
          "Production deploys wait for approval by someone other than the author, and every release is recorded with its version, approver, and time.",
        howOften: "Every release.",
        proof: "The release history, with its approvals.",
        onCloud: services(
          "Environment approvals in Azure Pipelines or GitHub Actions",
          "Manual approval actions in AWS CodePipeline",
          "Approvals in Cloud Deploy",
        ),
      },
      {
        id: "pipeline-security",
        title: "The pipeline itself is protected",
        summary:
          "The pipeline signs in to the cloud with short-lived access instead of stored keys, and only trusted, fixed versions of outside tools run inside it.",
        why: "The pipeline can change production, so whoever controls it controls production. Attackers target build tools and stored pipeline keys for exactly that reason.",
        ifMissed: "A stolen pipeline key or a tampered build tool gives an attacker a quiet way to change production.",
        example:
          "A build tool the pipeline downloads on every run is compromised. It sends the pipeline's stored cloud keys to the attacker, who uses them to reach production.",
        gain: "Even if one build tool is compromised, there are no long-lived keys to steal.",
        owner: "Engineering lead",
        goodEnough:
          "The pipeline uses federated, short-lived credentials, outside tools are pinned to fixed versions, and changes to the pipeline need the same review as code.",
        howOften: "Checked every quarter.",
        proof:
          "The pipeline's identity settings showing no stored cloud keys, and the pinned versions of its tools.",
        onCloud: services(
          "Workload identity federation for Azure Pipelines or GitHub Actions",
          "IAM roles with OpenID Connect federation for your pipeline",
          "Workload Identity Federation for your pipeline",
        ),
        avoid: services(
          "Service principal secrets saved as pipeline variables",
          "IAM user access keys saved as pipeline secrets",
          "Service account key files saved in the pipeline",
        ),
      },
    ],
  },
  {
    id: "releases",
    group,
    title: "Make every release safe to undo",
    teaser: "Try changes first, and undo a bad one in minutes.",
    intro:
      "You will keep improving the app after launch, and every release is a moment when things can break. Make releases boring: tried in test first, and easy to undo.",
    outcome: "You can release, and undo a bad release.",
    points: [
      {
        id: "test-first",
        title: "Every change goes through test first",
        summary: "Changes are deployed to test before production, using the same automated steps each time.",
        why: "Problems are cheap to find in test and expensive in production. Using the same steps means production gets exactly what was tested.",
        ifMissed: "Users become the testers, and every release done by hand is a little different.",
        example:
          "A database change that ran fine on a laptop locks the orders table in production for 15 minutes at the busiest hour. A run in test with a realistic amount of data would have shown it.",
        gain: "Most problems are caught before they reach users.",
        owner: "Engineering lead",
        goodEnough:
          "Every change runs in a test environment like production before release, through the same pipeline steps, and automated tests must pass.",
        howOften: "Every release.",
        proof: "Pipeline runs showing each production release went through test first.",
      },
      {
        id: "rollback",
        title: "A bad release can be undone",
        summary: "The team knows how to go back to the last working version, and has tried it.",
        why: "Some bad changes will still get through. During an outage, going back is usually faster and safer than writing a fix under pressure.",
        ifMissed:
          "The team writes and ships an emergency fix while users wait, and that fix can break something else.",
        example:
          "A release breaks checkout. Nobody is sure which version ran before, and rebuilding it takes an hour.",
        gain: "A bad release costs a few minutes instead of an hour-long outage.",
        note: "If a release changes the database, make sure the previous version still works with the new structure. Otherwise rollback is not simple.",
        owner: "Engineering lead",
        goodEnough:
          "The last working version can be restored in under 15 minutes by following a written step, and this has been tried.",
        howOften: "Practiced every quarter, and after big changes to the pipeline.",
        proof: "A record of the last rollback, real or practice, and how long it took.",
        onCloud: services(
          "Deployment slots in App Service, or revisions in Container Apps",
          "Blue/green deployments in AWS CodeDeploy, or rollback in Amazon ECS",
          "Revisions in Cloud Run, or rollback in Cloud Deploy",
        ),
      },
    ],
  },
  {
    id: "sizing",
    group,
    title: "Size it from real numbers",
    teaser: "Write down the real numbers, then turn them into instance and database sizes.",
    intro:
      "Guessed sizes end in slow peaks or wasted money. Start from real numbers about your users and data, turn them into a short sizing plan, and let the load test in the next step check it.",
    outcome: "Your sizes come from real numbers, not guesses.",
    points: [
      {
        id: "capacity-inputs",
        title: "The real numbers are written down",
        summary:
          "Before sizing anything, the team writes down the peak traffic, users, data, and targets the app must handle, and the business agrees with them.",
        why: "Every sizing decision depends on these numbers. Without them, sizes are guesses, and so is the cost estimate.",
        ifMissed:
          "The app is sized for an average day instead of the busiest one, or the bill is far higher than anyone planned.",
        example:
          "A team sizes for 'about 1,000 users'. Every month, the client's payroll run sends all 1,000 to the app within the same ten minutes, at ten times the usual traffic.",
        gain: "Sizing and cost discussions start from facts everyone agreed on.",
        owner: "Engineering lead, with the delivery lead",
        goodEnough:
          "Written figures for peak requests per second and when the peak happens, users online at once, data size now and in 12 months, the response time target, the uptime target, the recovery targets, and the budget.",
        howOften: "Before go-live, and before any big launch or new large client.",
        proof: "The capacity figures, agreed with the business.",
      },
      {
        id: "capacity-plan",
        title: "The numbers are turned into a sizing plan",
        summary:
          "A short plan turns the numbers into instance counts, autoscaling limits, and a database size, with room for peaks and for losing a zone.",
        why: "Once you know what one instance can handle, capacity is simple arithmetic. Writing it down shows whether the design fits the budget, and gives the load test something to check.",
        ifMissed: "Sizes are chosen by feel, and the first real peak or zone failure shows they were wrong.",
        example:
          "One instance handles 150 requests per second at the target speed, and the peak is 600. That needs 4 instances, or 6 with room to spare. Spread across three zones, losing one still leaves 4.",
        gain: "You know the app can carry its peak, even with a zone down, and what that costs.",
        note: "Rules of thumb to start from, then adjust with real data: keep app CPU around 60 to 70% at peak, give the database enough memory to hold the data used most, and keep database CPU under about 70% at peak.",
        owner: "Engineering lead",
        goodEnough:
          "A one-page plan with the capacity of one instance, measured by a quick load test, the instance count for the peak with 50 to 100% headroom, a minimum that survives losing a zone, an autoscaling maximum within the database's connections, and a database size and storage for 12 months of growth.",
        howOften: "Before go-live, then updated after three months of real traffic.",
        proof: "The sizing plan, and the load test results that confirm it.",
        onCloud: services("Azure pricing calculator", "AWS Pricing Calculator", "Google Cloud Pricing Calculator"),
      },
    ],
  },
  {
    id: "reliability",
    group,
    title: "Design for failure",
    teaser: "One broken part does not take the app down, and big failures have a plan.",
    intro:
      "Servers fail, data centers go offline, and traffic spikes arrive without warning. Before launch, make sure one broken part does not take the whole app down, and that you have a plan for the rare big failure.",
    outcome: "The app survives ordinary failures, and big ones have a plan.",
    points: [
      {
        id: "high-availability",
        title: "The app runs in more than one zone",
        summary:
          "The app and the database run in at least two separate data centers within the region (availability zones), so one failing does not stop the service.",
        why: "Single servers and single data centers fail more often than people expect. Running in two zones turns many outages into something users never notice.",
        ifMissed:
          "A power or network problem in one data center takes the whole app down, along with your uptime promise.",
        example:
          "A cooling failure takes one data center offline for six hours. Apps spread across zones keep running. A single-zone app is down the whole time.",
        gain: "Ordinary hardware and data center failures do not become outages.",
        owner: "Cloud lead",
        goodEnough:
          "The app runs at least two instances in different zones, and the database has a standby in another zone that takes over automatically.",
        howOften: "Set before go-live. Checked every year against the uptime promise.",
        proof: "The zone settings for the app and the database, and a record of a failover test.",
        onCloud: services(
          "Availability zones, with zone-redundant App Service and Azure SQL",
          "Multi-AZ deployments, with Amazon RDS Multi-AZ",
          "Multiple zones, with Cloud SQL high availability",
        ),
        avoid: services(
          "Zone redundancy left off, and App Service plans on Basic or Standard, which cannot be zone-redundant",
          "Subnets in only one Availability Zone, and RDS without Multi-AZ",
          "Cloud SQL without high availability, and zonal GKE clusters",
        ),
      },
      {
        id: "load-test",
        title: "The app has been tested at peak load",
        summary:
          "Before launch, the app has been tested with more traffic than you expect at the busiest time, and you know what breaks first (load test).",
        why: "Launches, campaigns, and month-end bring traffic spikes. Learning the limit on a test day is much cheaper than learning it from users.",
        ifMissed: "The busiest day, often the most important one, is the day the app falls over.",
        example:
          "A marketing email goes to all customers at 9 a.m. The database connection limit is reached within minutes, and the campaign sends people to an error page.",
        gain: "You know your limits, and the busiest days are the ones you planned for.",
        owner: "Engineering lead",
        goodEnough:
          "A test at twice the expected peak, against an environment like production, that confirms or corrects the sizing plan, with the first bottleneck written down.",
        howOften: "Before go-live, and before major launches or big changes.",
        proof: "The load test report.",
        onCloud: services(
          "Azure Load Testing",
          "Distributed Load Testing on AWS",
          "Open-source tools such as Locust or k6, run on Google Cloud",
        ),
      },
      {
        id: "disaster-recovery",
        title: "There is a plan for losing a whole region",
        summary:
          "A written plan says how to bring the app back if a whole cloud region or account is lost, using backups kept elsewhere, within the recovery targets (disaster recovery).",
        why: "Rare events do happen: a regional outage, an account takeover, a deleted subscription. Without a plan, recovery is improvised under the worst pressure.",
        ifMissed: "A rare but serious event becomes a days-long outage, or data that cannot be recovered at all.",
        example:
          "A regional outage lasts most of a day. A team with a rehearsed plan restores into another region in four hours. A team without one can only wait for the provider.",
        gain: "Even the worst day has a known way back, and its length matches what you promised.",
        note: "A second region running live all the time is only needed if your recovery targets demand it. For most apps, backups in another region and a rehearsed rebuild are enough.",
        owner: "Cloud lead",
        goodEnough:
          "Backups are copied to a second region, the infrastructure code can rebuild there, and the written plan meets the recovery targets.",
        howOften: "Rehearsed every year.",
        proof: "The disaster recovery plan, and the record of the last rehearsal with its timing.",
        onCloud: services(
          "Azure Site Recovery, and cross-region backups",
          "AWS Elastic Disaster Recovery, and cross-region backup copies",
          "Cross-region backups, and Backup and DR Service",
        ),
      },
    ],
  },
  {
    id: "security-testing",
    group,
    title: "Test security before go-live",
    teaser: "Scan for known holes, get an outside test, and fix findings on time.",
    intro:
      "Before real users arrive, look for weaknesses the way an attacker would, and agree how fast each kind of finding gets fixed.",
    outcome: "Known weaknesses are found and fixed before launch.",
    points: [
      {
        id: "vulnerability-scanning",
        title: "Servers and images are scanned for known holes",
        summary:
          "Servers, container images, and cloud settings are scanned automatically for known security flaws and weak settings (vulnerability scanning).",
        why: "New flaws are published every day in software you rely on. Scanning tells you which ones affect you before attackers find them.",
        ifMissed: "Known, published flaws stay open in production, and attackers use ready-made tools to exploit them.",
        example:
          "When the Log4Shell flaw was announced, teams with scanning knew within hours which servers were affected. Others spent days searching by hand while attacks were already under way.",
        gain: "You learn about known holes from your own scanner, not from an attacker.",
        note: "Scanning the libraries inside your code belongs to the Backend track's 'Check every change before it merges' and 'Keep the code current' steps.",
        owner: "Security lead",
        goodEnough:
          "Every server and container image in production is scanned automatically, and each new finding goes to a named owner.",
        howOften: "Continuously, with findings reviewed every week.",
        proof: "The scanner's coverage report, and the current list of open findings.",
        onCloud: services(
          "Vulnerability scanning in Microsoft Defender for Cloud",
          "Amazon Inspector, including container images in Amazon ECR",
          "Artifact Analysis, with Security Command Center",
        ),
      },
      {
        id: "pen-test",
        title: "An outside expert has tested the app",
        summary:
          "Before go-live, an independent tester tries to break into the app and the cloud setup, and writes up what they found (penetration test).",
        why: "Scanners find known flaws. A skilled person finds the mistakes in how your pieces fit together. Enterprise clients almost always ask for a recent report.",
        ifMissed: "Serious holes are first found by an attacker, and you have no report to show the client.",
        example:
          "A penetration test finds that changing a number in an address shows another company's data. It is fixed before launch, instead of being found by a customer.",
        gain: "The biggest weaknesses are found by someone on your side, and the report answers a question every client asks.",
        note: "Providers generally let you test your own resources without asking first, but some tests, such as flooding the service with traffic, are not allowed. Check their rules before testing.",
        owner: "Security lead",
        goodEnough:
          "An independent tester covers the app and the cloud setup, critical and high findings are fixed before go-live, and a retest confirms the fixes.",
        howOften: "Before go-live, then every year and after major changes.",
        proof: "The penetration test report, and the retest results.",
        onCloud: services(
          "Microsoft Cloud penetration testing rules of engagement",
          "The AWS penetration testing policy",
          "The Google Cloud acceptable use policy and terms of service",
        ),
      },
      {
        id: "fix-deadlines",
        title: "Every finding has a fix deadline",
        summary:
          "Security findings from scans, tests, and reviews are tracked in one list, each with an owner and a deadline set by how serious it is.",
        why: "Finding problems only helps if they get fixed. Without deadlines, findings sit in a report while the risk stays open.",
        ifMissed:
          "The same findings appear in every scan and every report, and an auditor sees known risks left open for months.",
        example:
          "A test flags an exposed admin page as critical. Six months later it is still open because nobody owned the fix, and the client's auditor finds it.",
        gain: "Known risks close on a predictable schedule, and you can show it.",
        owner: "Security lead",
        goodEnough:
          "Critical findings are fixed within 14 days, high within 30, and medium within 90. Anything late has a written, approved exception.",
        howOften: "The list is reviewed every two weeks.",
        proof: "The findings list with the dates each was found and fixed, and any approved exceptions.",
        onCloud: services(
          "Governance rules in Microsoft Defender for Cloud, which set owners and due dates",
          "Findings in AWS Security Hub, tracked by workflow status",
          "Findings in Security Command Center, tracked until fixed",
        ),
      },
    ],
  },
];
