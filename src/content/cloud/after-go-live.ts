import { services, type Stage } from "../types";

export const afterGoLive: Stage = {
  id: "after-go-live",
  label: "After go-live",
  title: "Keep watch",
  intro:
    "The app is live. The job now shifts from building it to noticing problems early and keeping it safe as people, software, and costs change.",
  steps: [
    {
      id: "alerts",
      title: "Know when it breaks",
      teaser: "A person hears about problems before customers do.",
      intro:
        "Real users are on the app now. Things will break at night and on weekends, and the team needs to hear about it before customers do.",
      outcome: "You will know when it breaks.",
      points: [
        {
          id: "down-alert",
          title: "A person is alerted when the app is down",
          summary:
            "An outside check calls the app every minute or two. If it fails, a named person gets a phone notification, not just an email to a shared inbox.",
          why: "Without alerts, the team learns about outages from users, often hours later.",
          ifMissed: "The app can be down for hours with nobody aware.",
          example:
            "The database runs out of storage at 1 a.m. and the app stops saving orders. The team finds out at 9 a.m. from an angry customer email.",
          gain: "Outages are noticed in minutes, not hours.",
          owner: "Engineering lead",
          goodEnough:
            "An outside check calls the app at least every five minutes from more than one location, and a failure alerts the on-call person's phone.",
          howOften: "Always on. The alert is tested every quarter.",
          proof: "The uptime check settings, and the result of the last alert test.",
          onCloud: services(
            "Availability tests in Application Insights",
            "Amazon CloudWatch Synthetics canaries",
            "Uptime checks in Cloud Monitoring",
          ),
        },
        {
          id: "early-warnings",
          title: "Warnings come before outages",
          summary:
            "A few alerts watch for trouble ahead: errors rising, responses slowing, disk or database nearly full, and the certificate about to expire.",
          why: "Most outages give warning signs. Catching them early turns an outage into a routine fix during working hours.",
          ifMissed: "Predictable problems become surprise outages.",
          example:
            "The HTTPS certificate expires on a Saturday. Every visitor sees a security warning until someone notices on Monday.",
          gain: "The team fixes problems on a calm weekday instead of in the middle of an outage.",
          note: "Keep alerts few and meaningful. When alerts fire all the time, people learn to ignore them.",
          owner: "Engineering lead",
          goodEnough:
            "Alerts for rising errors, slow responses, nearly full disks or databases, and certificates expiring within 30 days, each sent to a named person.",
          howOften: "Always on. Alerts reviewed every quarter, and noisy ones fixed or removed.",
          proof: "The list of alert rules, and who receives each one.",
          onCloud: services(
            "Metric and log alerts in Azure Monitor",
            "Amazon CloudWatch alarms",
            "Alerting policies in Cloud Monitoring",
          ),
        },
        {
          id: "service-targets",
          title: "Uptime is measured against the promise",
          summary:
            "You measure the app's real uptime and speed against the target you promised, and track how much of the allowed downtime is left (service level objectives).",
          why: "A promise you do not measure is a guess. Tracking it shows reliability slipping before the client's monthly report does.",
          ifMissed: "The first time you learn you broke the uptime promise is when the client claims a penalty.",
          example:
            "Short outages of a few minutes each go unnoticed all month. Together they break the 99.9% promise, and the client points it out.",
          gain: "You see reliability slipping in time to act, and you can report uptime with real numbers.",
          owner: "Engineering lead",
          goodEnough:
            "Uptime and response time are measured against the contract targets, reviewed every month, and shared with the client if the contract requires it.",
          howOften: "Measured continuously. Reviewed every month.",
          proof: "The monthly uptime report.",
          onCloud: services(
            "Availability results in Application Insights",
            "Service level objectives in Amazon CloudWatch Application Signals",
            "Service level objectives in Cloud Monitoring",
          ),
        },
      ],
    },
    {
      id: "app-insights",
      title: "See inside the app",
      teaser: "Every request traced, from the browser to the database.",
      intro:
        "Alerts tell you that something is wrong. To see why a page is slow or which call failed, you need to see inside the app while it runs, from the user's browser to the database.",
      outcome: "You can see why the app is slow or failing, not just that it is.",
      points: [
        {
          id: "apm-tracing",
          title: "Every request is traced inside the app",
          summary:
            "An application performance monitoring (APM) tool records how long each request takes, each call it makes to the database and other services, and every error, all linked by one trace ID.",
          why: "When users say the app is slow, you need to know which page, which call, and since when. Tracing answers that in minutes instead of days of guessing.",
          ifMissed:
            "Slowness and errors are chased by guesswork, and the same problem is 'fixed' several times without anyone finding the cause.",
          example:
            "Checkout is slow at random. Tracing shows the payment provider's call takes eight seconds about once in every fifty requests, and a timeout with a retry fixes it.",
          gain: "The cause of slowness and errors is found in minutes.",
          note: "Use OpenTelemetry where you can. It works with every provider's tools, so you are not tied to one.",
          owner: "Engineering lead",
          goodEnough:
            "The backend sends traces, errors, and calls to other services to an APM tool, with sampling on busy paths. Logs carry the trace ID, and one dashboard shows response time, traffic, errors, and how full the app and database are.",
          howOften: "Always on. The dashboard is reviewed every week.",
          proof: "The APM settings, the dashboard, and one example trace from a request to the database.",
          onCloud: services(
            "Application Insights, through the Azure Monitor OpenTelemetry Distro, connected with a connection string",
            "Amazon CloudWatch Application Signals and AWS X-Ray, through the AWS Distro for OpenTelemetry",
            "Cloud Trace, Error Reporting, and Cloud Profiler, through OpenTelemetry",
          ),
        },
        {
          id: "real-user-monitoring",
          title: "Real users' experience is measured",
          summary:
            "The frontend reports page load times and browser errors from real users' devices (real-user monitoring), linked to the backend traces.",
          why: "Server charts can look perfect while users wait. Real-user monitoring shows what people actually experience on their own devices and networks, including errors that never reach the server.",
          ifMissed: "A broken page on one browser, or a slow region, goes unnoticed until users complain or leave.",
          example:
            "After a release, a script error breaks the checkout button on one popular mobile browser. The server charts show nothing, but browser error tracking flags it within minutes.",
          gain: "You see problems the way users see them, including errors the server never sees.",
          note: "Keep personal data out of browser monitoring: mask what users type, and avoid recording page addresses that contain personal details.",
          owner: "Engineering lead",
          goodEnough:
            "The frontend reports page load times and script errors from real users, linked to backend traces, with personal data masked.",
          howOften: "Always on. Reviewed every week, and after every release.",
          proof: "The browser monitoring dashboard, and an example error linked to its backend trace.",
          onCloud: services(
            "The Application Insights JavaScript SDK",
            "Amazon CloudWatch RUM",
            "Firebase Performance Monitoring, or a third-party tool",
          ),
        },
      ],
    },
    {
      id: "logs",
      title: "Be able to see what happened",
      teaser: "Records exist before you need them, and nobody can change them.",
      intro:
        "An alert tells you something is wrong. To fix it, you need to see what happened just before, which means keeping records before you need them.",
      outcome: "You can see what happened.",
      points: [
        {
          id: "central-logs",
          title: "Logs are kept in one place",
          summary:
            "Errors, requests, and platform events from the app, database, storage, and network go to one searchable place, and are kept long enough to investigate.",
          why: "When something breaks, you need to see what happened just before. Logs on a server that restarted or was replaced are gone.",
          ifMissed: "The team guesses at the cause, the fix may be wrong, and the same outage comes back.",
          example:
            "Checkout fails for 20 minutes. The app restarts itself and its local logs are wiped, so nobody can tell why. It happens again the next week.",
          gain: "You can find the real cause, fix it, and show what happened.",
          note: "Logs record what happened, and alerts tell a person that something is wrong. You need both. Watch the cost too: logs are billed by volume, and debug logging left on in production can cost more than the servers.",
          owner: "Engineering lead",
          goodEnough:
            "Logs from the app, database, storage, and network go to one place, stay searchable for 90 days, and are archived for a year. Every system uses the same synced clock, so events line up. Production logs at info level or above, and an alert watches the daily log volume.",
          howOften: "Always on. Coverage and log volume checked every quarter.",
          proof: "The log settings, showing each source and how long its logs are kept.",
          onCloud: services(
            "Azure Monitor Logs, in a Log Analytics workspace, with cheaper table plans for noisy logs",
            "Amazon CloudWatch Logs, with the Infrequent Access class for noisy logs",
            "Cloud Logging, with exclusion filters for noisy logs",
          ),
          avoid: services(
            "Debug logging left on in production, with no alert on log volume",
            "Log groups left on the default retention, which keeps logs forever",
            "Debug logging left on in production, with no exclusion filters",
          ),
        },
        {
          id: "audit-log",
          title: "Changes are recorded: who, what, and when",
          summary:
            "Changes to cloud resources, settings, and access are recorded with who made them and when, and the record is kept where nobody can change it (audit log).",
          why: "Many outages start with a change, such as a setting, a firewall rule, or a deploy. Knowing what changed is often the fastest way to the cause, and it is how you investigate a break-in.",
          ifMissed:
            "You cannot tell whether an outage was a mistake, an attack, or the platform itself, and an intruder can erase their tracks.",
          example:
            "The app suddenly cannot reach the database. The change record shows a network rule was edited ten minutes earlier during unrelated work, and putting it back fixes the outage.",
          gain: "The question of what changed has an answer in minutes.",
          owner: "Security lead",
          goodEnough:
            "The cloud's activity and sign-in logs are kept for at least one year in a locked store that even admins cannot edit or delete.",
          howOften: "Always on. Checked every quarter that logging is still on.",
          proof: "The audit log settings, and the lock on the store.",
          onCloud: services(
            "The Azure activity log and Entra audit logs, exported to immutable storage",
            "An AWS CloudTrail organization trail, stored in Amazon S3 with Object Lock",
            "Cloud Audit Logs, routed to a Cloud Storage bucket with Bucket Lock",
          ),
          avoid: services(
            "Relying on the activity log in the portal, which keeps only 90 days",
            "Relying on CloudTrail event history, which keeps only 90 days, instead of a trail",
            "Leaving Data Access audit logs off for services that hold sensitive data",
          ),
        },
        {
          id: "clean-logs",
          title: "No secrets or personal data in logs",
          summary: "Logs never contain passwords, tokens, card numbers, or more personal data than needed.",
          why: "Logs are copied widely and read by many people. Anything written to them spreads.",
          ifMissed: "Logs become a second, unprotected copy of your most sensitive data.",
          example:
            "Requests are logged in full to debug a sign-in problem, including passwords. Everyone with log access can now read them.",
          gain: "People can use logs freely without exposing users.",
          owner: "Engineering lead",
          goodEnough:
            "Passwords, tokens, and card numbers are never logged, personal data is masked, and a sample of logs is checked for leaks.",
          howOften: "Checked with every change to logging, and sampled every quarter.",
          proof: "The logging rules, and the result of the latest sample check.",
          onCloud: services(
            "Transformations in Azure Monitor data collection rules",
            "Data protection policies in Amazon CloudWatch Logs",
            "Sensitive Data Protection",
          ),
        },
      ],
    },
    {
      id: "threat-detection",
      title: "Watch for attacks",
      teaser: "The cloud's own threat detection is on, and someone acts on it.",
      intro:
        "Your alerts so far tell you when the app is broken. Attacks often look quiet: an unusual login, a new admin, a setting switched off. Turn on the cloud's built-in detection, and make sure someone acts on it.",
      outcome: "Attacks are noticed and acted on.",
      points: [
        {
          id: "threat-detection-on",
          title: "Built-in threat detection is on",
          summary:
            "The cloud provider's threat detection service watches production for signs of attack, such as stolen keys, crypto mining, or logins from unusual places.",
          why: "Providers see attacks across millions of customers and know what they look like. Their detection catches common attacks that your own alerts would miss.",
          ifMissed:
            "An attacker can use stolen access for weeks before anyone notices, usually through the bill or a customer.",
          example:
            "A leaked key is used from another country to start servers in a region the team never uses. Threat detection raises an alert within the hour.",
          gain: "Common attacks are spotted in hours, not months.",
          note: "A full security monitoring system (SIEM) watched day and night is only needed if the contract requires it.",
          owner: "Security lead",
          goodEnough:
            "Threat detection is on for every production subscription, account, or project, and high-severity findings reach a named person the same day.",
          howOften: "Always on. Findings reviewed every week.",
          proof: "The threat detection settings, and how recent findings were handled.",
          onCloud: services(
            "Microsoft Defender for Cloud",
            "Amazon GuardDuty",
            "Event Threat Detection in Security Command Center",
          ),
        },
        {
          id: "security-alerts",
          title: "Risky changes raise an alert",
          summary:
            "A few high-risk events always notify a person: a new admin, two-factor turned off, an emergency login, something made public, or logging switched off.",
          why: "These are the first moves attackers make, and the mistakes behind the biggest leaks. Each one is rare, so an alert on it is almost never noise.",
          ifMissed:
            "An attacker gives themselves admin rights and turns off logging, and nobody finds out until the damage is done.",
          example:
            "At 2 a.m., a new global administrator is added from an unknown location. An alert wakes the on-call person, who removes it within minutes.",
          gain: "The most dangerous changes are seen within minutes, whoever makes them.",
          owner: "Security lead",
          goodEnough:
            "Alerts for admin role changes, two-factor changes, emergency account sign-ins, public access turned on, and logging turned off, each sent to the on-call person.",
          howOften: "Always on. Each alert tested every six months.",
          proof: "The alert rules, and the last test of each one.",
          onCloud: services(
            "Azure Monitor alerts on the activity log, or Microsoft Sentinel",
            "Amazon EventBridge rules on AWS CloudTrail events",
            "Log-based alerts in Cloud Monitoring",
          ),
        },
      ],
    },
    {
      id: "patching",
      title: "Patch and fix on a schedule",
      teaser: "Supported versions, with security fixes applied by a deadline.",
      intro:
        "Software ages. New flaws are found in it every week, and versions go out of support. Keep everything on supported versions, and apply fixes by a deadline.",
      outcome: "Security fixes reach production on time.",
      points: [
        {
          id: "supported-versions",
          title: "Everything runs on supported versions",
          summary:
            "The operating system, language runtime, and database version still receive security updates, and those updates are applied.",
          why: "Once a version is out of support, newly found security holes in it are never fixed. Providers also retire old versions on their own schedule.",
          ifMissed: "Known security holes stay open, and a forced upgrade arrives at the worst time.",
          example:
            "A serious flaw is announced in the runtime version the app uses. The fix exists only for newer versions, so the team has to upgrade in a rush.",
          gain: "Security fixes reach you without a scramble.",
          owner: "Engineering lead",
          goodEnough:
            "Every operating system, runtime, and database version in production is supported, and each upgrade is planned at least three months before support ends.",
          howOften: "Checked every quarter.",
          proof: "The list of versions in production, with their end-of-support dates.",
        },
        {
          id: "patch-deadlines",
          title: "Security fixes are applied by a deadline",
          summary:
            "Security updates for servers and images are applied within a set time, based on how serious they are (patch management).",
          why: "Once a fix is published, attackers study it to find who has not applied it yet. The time between the fix and your patch is your window of exposure.",
          ifMissed:
            "Published flaws stay open for months, and an attack that a routine patch would have stopped succeeds.",
          example:
            "A fix for a critical flaw is released, but servers are only patched when someone remembers. Six weeks later, attackers use that flaw to get in.",
          gain: "Your exposure to known flaws lasts days, not months.",
          note: "If a flaw is being actively exploited, patch it as an emergency. Managed services patch their platform for you, but your own servers and images are still yours to patch.",
          owner: "Cloud lead",
          goodEnough:
            "Critical security updates are applied within 14 days and others within 30, automatically where possible, and any delay is approved in writing.",
          howOften: "Patches applied at least every month. Compliance checked every month.",
          proof: "The patch compliance report for production.",
          onCloud: services(
            "Azure Update Manager",
            "Patch Manager in AWS Systems Manager",
            "OS patch management in VM Manager",
          ),
        },
      ],
    },
    {
      id: "access-reviews",
      title: "Keep access current",
      teaser: "Access follows people as they come and go, and old access does not pile up.",
      intro:
        "People join, change roles, and leave. Access that made sense at launch slowly stops making sense, so it needs regular care.",
      outcome: "Only the right people have access.",
      points: [
        {
          id: "joiners-leavers",
          title: "Access follows people as they join, move, and leave",
          summary:
            "New people get access through a request, people who change roles lose what they no longer need, and leavers lose all access on their last day.",
          why: "Access piles up. Temporary rights become permanent, and the accounts of people who left are an easy way in.",
          ifMissed: "People who no longer work with you can still change production.",
          example:
            "A developer leaves on bad terms. Their company account is disabled, but a separate cloud login they created stays active, and it is used a week later.",
          gain: "Only current team members can touch production.",
          owner: "Engineering manager",
          goodEnough:
            "Leavers lose all access, including the cloud, code, and outside tools, within one working day. A change of role triggers a review of that person's access.",
          howOften: "Every time someone joins, moves, or leaves.",
          proof: "Joiner and leaver records showing when access was granted and removed.",
          onCloud: services(
            "Lifecycle workflows in Microsoft Entra ID Governance",
            "IAM Identity Center with automatic provisioning (SCIM) from your identity provider",
            "Cloud Identity user provisioning from your identity provider",
          ),
        },
        {
          id: "access-review",
          title: "Access is reviewed every quarter",
          summary:
            "Every few months, someone checks who can change production and removes what is no longer needed (access review).",
          why: "Over time, people collect access they no longer use. A regular review keeps the list short, and it is one of the first things auditors ask to see.",
          ifMissed: "Far more people have full control than anyone intended, and nobody notices until something goes wrong.",
          example:
            "A review finds 14 people with full control of production. Only three need it, and two of the accounts belong to people who left last year.",
          gain: "The number of people who can do serious damage stays small.",
          owner: "Security lead",
          goodEnough:
            "Every quarter, each person's production access is confirmed or removed by their manager, including machine accounts and outside tools.",
          howOften: "Every quarter.",
          proof: "The signed-off review, showing what was removed.",
          onCloud: services(
            "Access reviews in Microsoft Entra ID Governance",
            "Unused access findings in IAM Access Analyzer",
            "IAM Recommender and Policy Analyzer",
          ),
        },
      ],
    },
    {
      id: "people",
      title: "Protect the people and their laptops",
      teaser: "Trained people, protected laptops, and checks where the client needs them.",
      intro:
        "Many breaches start with a person: a convincing email, a stolen laptop, a password typed into the wrong page. Protect the people who can reach production, and the devices they use.",
      outcome: "Your team and their devices are protected.",
      points: [
        {
          id: "security-training",
          title: "Everyone is trained to spot attacks",
          summary:
            "Everyone with access to production completes short security training when they join and every year, covering phishing, customer data, and how to report a problem.",
          why: "It is often easier to trick a person than to break a system. Training helps people spot the trick, and know whom to tell.",
          ifMissed:
            "One convincing email is all it takes, and people who suspect something stay quiet because they do not know what to do.",
          example:
            "An engineer gets an urgent message, apparently from the CEO, asking for a cloud key. Training taught them to check first, and the message turns out to be fake.",
          gain: "Your team becomes a line of defense, and incidents get reported early.",
          owner: "Security lead",
          goodEnough:
            "Short training when people join and every year after, covering phishing, handling customer data, and reporting incidents, with completion recorded.",
          howOften: "When people join, and every year.",
          proof: "Training completion records for everyone with production access.",
        },
        {
          id: "endpoints",
          title: "Laptops that reach production are protected",
          summary:
            "Devices used to reach production have an encrypted disk, a screen lock, current updates, and malware protection, and can be wiped if lost (endpoint security).",
          why: "A laptop holds sessions, keys, and code. If it is lost or infected, everything it can reach is at risk.",
          ifMissed: "A stolen or infected laptop hands over live sessions and saved keys to production.",
          example:
            "A laptop is stolen from a car. Its disk is not encrypted, and the browser is still signed in to the cloud portal.",
          gain: "A lost or infected laptop is an inconvenience, not a breach.",
          owner: "Engineering manager",
          goodEnough:
            "Every device that reaches production has disk encryption, a screen lock, automatic updates, and malware protection, checked by a device management tool that can wipe it remotely.",
          howOften: "Checked continuously by the device tool. Reviewed every quarter.",
          proof: "A device report showing each device meets the rules.",
          onCloud: services(
            "Microsoft Intune, with device compliance in Conditional Access",
            "Your device management tool, checked by your identity provider at sign-in",
            "Google endpoint management, with Context-Aware Access",
          ),
        },
        {
          id: "background-checks",
          title: "Background checks where the client requires them",
          summary:
            "People with access to production or sensitive data pass background checks before they get access, as far as local law allows.",
          onlyIf: "Only if the contract or a regulation requires background checks.",
          why: "Some clients, such as banks and healthcare providers, must be able to show that the people handling their data have been checked.",
          ifMissed: "You break a contract term, and may have to remove people from the project at short notice.",
          example:
            "A bank client's audit asks for proof of checks for everyone with production access. Two people have none, and lose access until their checks are done.",
          gain: "You meet the client's requirements for people without last-minute surprises.",
          owner: "Engineering manager",
          goodEnough:
            "Checks are done before access is granted, to the level the contract requires and local law allows, and the records are kept.",
          howOften: "Before anyone is granted access.",
          proof: "Background check records, or a confirmation from HR.",
        },
      ],
    },
    {
      id: "costs",
      title: "Keep costs under control",
      teaser: "Spending alerts, an owner for every cost, and sizes that match real use.",
      intro:
        "Cloud bills grow quietly. Bugs, forgotten resources, and break-ins all show up as cost, so watching spending protects both the budget and the system.",
      outcome: "Costs are watched, owned, and matched to real use.",
      points: [
        {
          id: "spending-alert",
          title: "An alert when spending jumps",
          summary: "A budget alert tells the team when cloud costs rise faster than expected.",
          why: "A bug, a runaway job, or a stolen key can run up a large bill in days, and the cloud keeps charging until someone notices.",
          ifMissed: "The first sign of the problem is the invoice at the end of the month.",
          example:
            "A retry loop in a background job calls a paid service millions of times over a long weekend. Without a budget alert, the team learns about it from the invoice.",
          gain: "Cost spikes are caught within a day, not at the end of the month, and they are often the first sign of a bug or a break-in.",
          owner: "Cloud lead",
          goodEnough:
            "A monthly budget with alerts at 50%, 80%, and 100%, plus an alert for unusual daily spikes, sent to named people.",
          howOften: "Always on. Spending reviewed every month.",
          proof: "The budget and spike alert settings.",
          onCloud: services(
            "Budgets and anomaly alerts in Microsoft Cost Management",
            "AWS Budgets and AWS Cost Anomaly Detection",
            "Cloud Billing budgets and alerts",
          ),
        },
        {
          id: "cost-owners",
          title: "Every cost has an owner",
          summary:
            "Costs are split by team or service using tags, so each owner sees and answers for their part of the bill.",
          why: "A bill nobody owns only grows. When each owner sees their own costs, waste gets noticed and cleaned up.",
          ifMissed: "Forgotten resources run for months, and nobody can say whether a cost is still needed.",
          example:
            "A monthly review finds a large test database that kept running for a year after its project ended. Its tags point to an owner, who confirms it can go.",
          gain: "Waste is found and removed, and costs can be explained to the client.",
          owner: "Cloud lead",
          goodEnough:
            "Most of the bill can be traced to an owner through tags, and each owner reviews their costs every month.",
          howOften: "Every month.",
          proof: "The monthly cost report, broken down by owner.",
          onCloud: services(
            "Cost analysis in Microsoft Cost Management, grouped by tag",
            "AWS Cost Explorer with cost allocation tags",
            "Cloud Billing reports, grouped by label",
          ),
        },
        {
          id: "right-sizing",
          title: "Sizes are adjusted to real use",
          summary:
            "After launch, real usage is compared with the sizing plan, oversized resources are made smaller, and discounts for committing to usage are bought only once usage is steady.",
          why: "The first sizes are always a little wrong. Real traffic shows where you pay for idle capacity, and where you are close to the limit.",
          ifMissed:
            "You pay for oversized servers for years, or lock into a one- or three-year commitment for the wrong size.",
          example:
            "Three months after launch, a review shows the database averages 15% CPU on a size chosen for a peak that never came. One size down halves its cost, and users notice nothing.",
          gain: "You pay for what the app really needs, and commitments save money instead of locking in waste.",
          owner: "Cloud lead",
          goodEnough:
            "Usage is compared with the sizing plan two weeks, one month, and three months after launch, then every quarter. Commitments are bought only after one to three months of steady use, and only for the steady part.",
          howOften: "Two weeks, one month, and three months after launch, then every quarter.",
          proof: "The review notes with the changes made, and any commitments with the usage data behind them.",
          onCloud: services(
            "Azure Advisor, with Azure Reservations or Azure savings plan for compute",
            "AWS Compute Optimizer, with Savings Plans or Reserved Instances",
            "Recommender, with committed use discounts",
          ),
        },
      ],
    },
  ],
};
