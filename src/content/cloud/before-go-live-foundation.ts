import { services, type Step } from "../types";

const group = "Foundation";

export const foundationSteps: Step[] = [
  {
    id: "sign-in",
    group,
    title: "Secure how people sign in",
    teaser: "Two-factor for everyone, one company login, and a locked-away emergency account.",
    intro:
      "You have created the cloud account. Everything you build will live inside it, so the first job is deciding how people get in.",
    outcome: "Your account is secure now.",
    points: [
      {
        id: "two-factor",
        title: "Two-factor sign-in for everyone",
        summary:
          "Every person who can sign in to the cloud account uses a second factor, such as an authenticator app or a security key, as well as a password (MFA).",
        why: "Passwords leak through phishing, reuse, and breaches of other websites. With a second factor, a stolen password on its own is not enough to get in.",
        ifMissed:
          "One phished or reused password gives a stranger the same control over production as your team. They can delete servers, read data, or run up a bill.",
        example:
          "A developer reuses a password that leaked from another website. Someone signs in with it at night and starts dozens of large servers to mine cryptocurrency. The team finds out when the bill arrives.",
        gain: "A leaked password alone cannot get anyone into production.",
        owner: "Cloud lead",
        goodEnough:
          "Every human login requires it, enforced by a policy rather than by asking people. Admins use an authenticator app or a security key, not text messages.",
        howOften: "Checked every month, and whenever someone joins.",
        proof: "The policy that enforces it, and an export of all users showing two-factor is on.",
        onCloud: services(
          "Microsoft Entra multifactor authentication, enforced with Conditional Access",
          "MFA in IAM Identity Center, and on the root user",
          "2-Step Verification in Cloud Identity or Google Workspace",
        ),
      },
      {
        id: "single-sign-on",
        title: "Everyone signs in as themselves, with the company login",
        summary:
          "No shared logins. Each person signs in to the cloud with their own company account (single sign-on), so every action belongs to a name.",
        why: "With one shared login, you cannot tell who did what, and you cannot remove one person without changing the password for everyone. With the company login, disabling one account removes that person's cloud access too.",
        ifMissed:
          "When something is deleted, nobody can say who did it. When someone leaves, they still know the shared password, or keep a cloud login nobody remembered to remove.",
        example:
          "A contractor's work ends, but the shared admin password stays the same because changing it would disrupt the team. Months later, it still works for them.",
        gain: "Every change can be traced to a person, and removing one person's access affects nobody else.",
        owner: "Cloud lead",
        goodEnough:
          "No shared human accounts in production. People sign in through the company identity provider, and the only separate cloud logins are the emergency accounts.",
        howOften: "Checked every quarter, during the access review.",
        proof:
          "The list of cloud users, each matching a named person in the company directory, and the single sign-on settings.",
        onCloud: services(
          "Microsoft Entra ID as the company login for Azure",
          "IAM Identity Center, connected to your identity provider",
          "Cloud Identity, or Workforce Identity Federation with your identity provider",
        ),
      },
      {
        id: "emergency-login",
        title: "An emergency login is locked away",
        summary:
          "Two emergency accounts can get in if normal sign-in fails (break-glass accounts). They are protected with security keys, stored safely, and never used for daily work.",
        why: "If the company login has an outage, or a new sign-in rule locks everyone out by mistake, you still need a way in. That way in is also your most powerful login, so it must be well protected and watched.",
        ifMissed:
          "Either the team is locked out of production during an outage, or the most powerful login sits in a shared password file with no alert on it.",
        example:
          "A new sign-in rule is rolled out with a mistake and blocks every admin. Without an emergency account outside that rule, the team waits two days for the provider's support to restore access.",
        gain: "You can always get back in, and any use of the emergency login is noticed at once.",
        note: "The very first account that created the cloud, such as the AWS root user or the first global administrator, belongs here too: protect it, then put it away.",
        owner: "Cloud lead",
        goodEnough:
          "Two emergency accounts, left out of normal sign-in rules but protected with security keys. Their credentials are stored safely, and any sign-in raises an alert.",
        howOften: "Tested every six months, and reviewed whenever an admin leaves.",
        proof:
          "The date and result of the last test, and the alert that fires when an emergency account signs in.",
        onCloud: services(
          "Emergency access accounts in Microsoft Entra ID",
          "The root user with MFA, plus a break-glass role",
          "A dedicated super admin account protected with security keys",
        ),
      },
    ],
  },
  {
    id: "permissions",
    group,
    title: "Limit what each person and machine can do",
    teaser: "Only the access each job needs, full control for a few, and no long-lived keys.",
    intro:
      "People can sign in safely now. Next, decide what each of them can do, and do the same for the scripts and services that act on their own.",
    outcome: "Each person and machine has only the access it needs.",
    points: [
      {
        id: "few-owners",
        title: "Full control stays with a few people",
        summary:
          "Most people get only the access their work needs (least privilege). Full control, such as owner or admin, is limited to two or three trusted people.",
        why: "Every account with full control is another way for an attacker to take everything, and another chance for an honest mistake to reach production.",
        ifMissed: "One careless or compromised account can delete anything, including the backups.",
        example:
          "A developer who only needed to read logs has full rights. A cleanup script meant for the test environment runs against production and deletes the live database.",
        gain: "A mistake or a stolen login can only damage what that one person was allowed to touch.",
        owner: "Cloud lead",
        goodEnough:
          "At most three people have full control of production, each with a written reason. Everyone else has a role that matches their job, and nobody uses an admin account for daily work.",
        howOften: "Checked every quarter, and whenever someone changes role.",
        proof:
          "An export of who holds which role in production, with each full-control holder named and approved.",
        onCloud: services(
          "Role assignments in Azure role-based access control (Azure RBAC)",
          "Permission sets in IAM Identity Center",
          "IAM roles and allow policies",
        ),
      },
      {
        id: "machine-accounts",
        title: "Machines use short-lived access, not stored keys",
        summary:
          "Scripts, pipelines, and services sign in with identities the cloud manages, instead of long-lived keys copied into files (workload identities).",
        why: "A key copied into a file, a pipeline setting, or a laptop can be copied again by anyone who sees it, and it keeps working until someone remembers to change it. Short-lived access expires on its own.",
        ifMissed:
          "Old keys with broad rights pile up in scripts and build settings, and nobody knows which are still in use or who could have copied them.",
        example:
          "A key created three years ago for a one-off migration still has full access. It turns up in a backup of an old laptop after the laptop is stolen.",
        gain: "Machine access expires on its own and can be removed in one place.",
        note: "Where a long-lived key cannot be avoided, keep it in the secret store, give it the fewest rights possible, and replace it on a schedule.",
        owner: "Cloud lead",
        goodEnough:
          "No long-lived keys where the cloud offers a managed identity. Every machine identity has a named owner, and any key that must exist has minimal rights and is replaced at least every 90 days.",
        howOften: "Checked every quarter.",
        proof:
          "The list of machine identities and keys with their owners, and the age of each remaining key.",
        onCloud: services(
          "Managed identities and workload identity federation",
          "IAM roles, checked with IAM Access Analyzer",
          "Service accounts with Workload Identity Federation",
        ),
        avoid: services(
          "Service principals that sign in with long-lived client secrets",
          "IAM users with long-lived access keys",
          "Downloaded service account key files",
        ),
      },
    ],
  },
  {
    id: "production-space",
    group,
    title: "Give production its own space",
    teaser: "Production gets its own space, in the right region, and you know what runs there.",
    intro:
      "Before you create any servers, decide where things will live. Production should have its own space, so tests and experiments can never touch real users or real data, and it should sit in a region that can carry it.",
    outcome: "Production has its own space, in the right region.",
    points: [
      {
        id: "separate-production",
        title: "Production is separate from test",
        summary:
          "Production runs in its own environment, for example its own subscription, account, or project, apart from development and test.",
        why: "People need a safe place to try things. If that place sits next to production, one wrong click or script reaches real users.",
        ifMissed:
          "A test script, a wrong setting, or a cleanup job hits the live system because it was one dropdown away.",
        example:
          "Someone runs a script to clear old test orders. The live database has a similar name in the same list, and that is the one they pick.",
        gain: "The team can experiment freely while real users and real data stay out of reach.",
        owner: "Cloud lead",
        goodEnough:
          "Production is in its own subscription, account, or project, with its own access list. Most of the team cannot change it directly.",
        howOften: "Set once, and checked whenever a new environment is created.",
        proof:
          "The account or subscription structure showing production on its own, and who has access to it.",
        onCloud: services(
          "Separate subscriptions under management groups",
          "Separate accounts in AWS Organizations",
          "Separate projects under folders in your organization",
        ),
      },
      {
        id: "no-real-data-in-test",
        title: "Test does not hold real customer data",
        summary: "Test environments use made-up or masked data, not copies of production.",
        why: "Test environments are less protected. More people can open them and fewer controls watch them, so real data there is much easier to leak.",
        ifMissed: "Copies of customer records sit in places that many people, including contractors, can open.",
        example:
          "To debug an issue, someone copies the live database into test. Six months later the copy is still there, readable by the whole team and two contractors.",
        gain: "A mistake or a leak in test does not expose real customers.",
        owner: "Engineering lead",
        goodEnough:
          "Test uses made-up or masked data. Any exception is approved, limited in time, and deleted afterwards.",
        howOften: "Checked every quarter.",
        proof: "The rule in your data policy, and a record of any approved exceptions and their deletion.",
      },
      {
        id: "tags-inventory",
        title: "Every resource has an owner tag",
        summary:
          "Every resource carries a few tags, such as owner, environment, and data sensitivity, so you can always list what you run and who it belongs to (asset inventory).",
        why: "You cannot secure, pay for, or clean up what you cannot find. Tags turn a long list of resources into a map of who owns what.",
        ifMissed:
          "Forgotten servers and storage keep running, unpatched and unowned, and nobody knows whether they can be deleted.",
        example:
          "A security scan flags an old public server. Nobody knows whose it is or what it does, so it keeps running for months because people are afraid to turn it off.",
        gain: "Every resource has an owner to ask, and costs and risks can be traced to a team.",
        owner: "Cloud lead",
        goodEnough:
          "Owner, environment, and data sensitivity tags are required by a policy on new resources, and an up-to-date inventory can be exported at any time.",
        howOften: "Enforced continuously. Untagged resources reviewed every month.",
        proof: "The tagging policy, and an inventory export showing tags on production resources.",
        onCloud: services(
          "Azure Policy to require tags, and Azure Resource Graph for the inventory",
          "Tag policies, and AWS Config for the inventory",
          "Labels and tags, and Cloud Asset Inventory",
        ),
      },
      {
        id: "region-and-quotas",
        title: "The region is chosen, and limits are checked",
        summary:
          "Production runs in a region close to your users that has availability zones and every service you need, and the account's limits (quotas) allow everything you plan to run.",
        why: "The region decides how fast the app feels, what it costs, which services and zones you get, and where the data lives. Quotas cap how much you can create, and raising them can take days.",
        ifMissed:
          "You find out late that a service or zone is missing in your region, or that you cannot add servers because a quota is full.",
        example:
          "On launch day, autoscaling tries to add servers and fails, because the account's CPU quota for the region is still at its default. The increase takes two days to approve.",
        gain: "The app runs where it should, and it can grow the moment traffic arrives.",
        note: "Not every region has availability zones or every service. Check before you commit, because moving regions later means moving everything.",
        owner: "Cloud lead",
        goodEnough:
          "The region is near most users, has availability zones and every service in the design, and meets any data residency rules. Quotas cover the planned peak with room to spare, and increases are requested weeks before launch.",
        howOften: "Region chosen once. Quotas checked before launch and every quarter.",
        proof: "The region decision with its reasons, and the current quotas next to the planned peak.",
        onCloud: services(
          "Azure regions with availability zones, and Quotas in the Azure portal",
          "AWS Regions and Availability Zones, and Service Quotas",
          "Google Cloud regions and zones, and Cloud Quotas",
        ),
      },
    ],
  },
  {
    id: "network",
    group,
    title: "Control the network edge",
    teaser: "A private network inside, and one guarded front door to the internet.",
    intro:
      "Now set up the network your services will live in. Decide what stays private, what faces the internet, and where traffic may go out.",
    outcome: "Your network has one guarded front door.",
    points: [
      {
        id: "private-network",
        title: "Production has a private network",
        summary:
          "Production gets its own private network. The database, file storage, and secret store will connect to the app through it instead of the public internet.",
        why: "Private endpoints, which our baseline requires for the database, file storage, and secret store, need a private network to sit in. Planning it now is far easier than moving live services later.",
        ifMissed:
          "Services end up on public addresses by default, and making them private later means downtime and changes to the app.",
        example:
          "A team launches with everything public for now. A year later, making the database private needs a maintenance window, DNS changes, and an app release, all on the same night.",
        gain: "Every service you add can be private from the first day.",
        note: "Our production baseline: the database, file storage, and secret store are reached only through private endpoints. Users still reach the app itself over public HTTPS.",
        owner: "Cloud lead",
        goodEnough:
          "Production has its own private network, with separate zones (subnets) for the app and the data, and rules that allow only the traffic each part needs.",
        howOften: "Reviewed every quarter, and with every network change.",
        proof: "A simple network diagram, and the network rules for production.",
        onCloud: services(
          "A virtual network with subnets and network security groups",
          "A VPC with private subnets and security groups",
          "A VPC network with subnets and firewall rules",
        ),
      },
      {
        id: "waf-ddos",
        title: "A filter stands in front of the app",
        summary:
          "Public traffic reaches the app through a filter that blocks common attacks (a web application firewall, or WAF), with protection against floods of traffic (DDoS).",
        why: "Bots probe every public app for known weak spots all day. A filter at the edge blocks the common attacks and absorbs traffic floods before they reach your servers.",
        ifMissed:
          "Every known attack pattern reaches your code directly, and a flood of fake traffic can take the app down or run up the bill.",
        example:
          "On launch day, a wave of bot traffic hits a ticket sales site. Without protection at the edge, the servers scale up, the bill spikes, and real buyers still cannot get in.",
        gain: "Common attacks are stopped at the door, and traffic floods hit the provider's edge instead of your app.",
        note: "A firewall reduces risk but does not replace secure code. Security inside the app belongs to the Backend track.",
        owner: "Cloud lead",
        goodEnough:
          "All public traffic passes through a WAF with the provider's managed rules in blocking mode, and the app sits behind the provider's DDoS protection.",
        howOften: "Blocked traffic reviewed every month. Rules updated when the app changes.",
        proof: "The WAF settings in blocking mode, and a recent report of blocked requests.",
        onCloud: services(
          "Azure Web Application Firewall on Azure Front Door or Application Gateway, with Azure DDoS Protection",
          "AWS WAF on Amazon CloudFront or an Application Load Balancer, with AWS Shield",
          "Google Cloud Armor on Cloud Load Balancing",
        ),
        avoid: services(
          "A WAF policy left in detection mode, and the retiring classic Front Door tier",
          "Managed rules left in count mode",
          "Security policy rules left in preview mode",
        ),
      },
      {
        id: "egress",
        title: "Outbound traffic is limited",
        summary:
          "Production servers reach the internet only through one known exit point, and only for what they need (egress control). Databases and storage cannot reach the internet at all.",
        why: "Attackers who get in try to send data out or download more tools. If servers can only talk to a few places, both get much harder, and unusual traffic stands out.",
        ifMissed:
          "A compromised server can send your data anywhere, and nobody notices because outbound traffic is never checked.",
        example:
          "Malware on a server quietly sends database exports to an unknown address for weeks. Outbound rules that allowed only the payment and email providers would have blocked it.",
        gain: "Stolen data has a hard time leaving, and unexpected connections are easy to spot.",
        note: "Blocking everything except an approved list is only needed for highly sensitive data. The minimum is one known exit point and rules that block what you clearly do not need.",
        owner: "Cloud lead",
        goodEnough:
          "Outbound traffic leaves through a known exit point with fixed addresses, rules block what is clearly not needed, and data services have no internet access.",
        howOften: "Reviewed every quarter.",
        proof: "The outbound network rules, and the list of outside services production is allowed to reach.",
        onCloud: services(
          "NAT Gateway and outbound security rules, with Azure Firewall where needed",
          "A NAT gateway and security group outbound rules, with AWS Network Firewall where needed",
          "Cloud NAT and VPC firewall egress rules",
        ),
      },
      {
        id: "domain-dns",
        title: "The domain and email are protected",
        summary:
          "Your domain is locked at the registrar and renews automatically, and email records stop others from sending mail in your name (SPF, DKIM, and DMARC).",
        why: "Whoever controls the domain controls where users go and who receives your email. Without email records, anyone can send phishing mail that looks like it comes from you.",
        ifMissed:
          "The domain expires or is taken over and the app disappears, or attackers email your users from your address.",
        example:
          "The company's domain lapses because the card used for renewal expired. Within a day, someone else registers it and puts up a fake sign-in page.",
        gain: "Users reach the real app, and mail in your name really comes from you.",
        owner: "Cloud lead",
        goodEnough:
          "The registrar account uses two-factor, the domain is locked and renews automatically, only a few people can change DNS, and SPF, DKIM, and DMARC are set up for your email.",
        howOften: "Checked every year, and before the renewal date.",
        proof:
          "The registrar settings showing the lock and automatic renewal, and a check showing your email records pass.",
        onCloud: services("Azure DNS", "Amazon Route 53", "Cloud DNS"),
      },
    ],
  },
  {
    id: "infrastructure-as-code",
    group,
    title: "Build from code, with guardrails",
    teaser: "Everything is created from reviewed code, and rules block unsafe settings.",
    intro:
      "Before you create many resources by hand, describe them in code. Then add a few rules that stop anyone, including you, from creating something unsafe.",
    outcome: "Production is built from code, and unsafe settings are blocked.",
    points: [
      {
        id: "iac",
        title: "Production is created from code",
        summary:
          "Networks, databases, storage, and settings are described in code and created by running that code (infrastructure as code), not by clicking in the portal.",
        why: "Code can be reviewed before it runs, records every change, and can build the same setup again. Clicks leave no review and are hard to repeat.",
        ifMissed:
          "Nobody knows exactly how production was set up, and rebuilding it after a disaster depends on someone's memory.",
        example:
          "After an accidental deletion, the team must rebuild a network by hand. It takes two days to rediscover all the settings, and one firewall rule is still missed.",
        gain: "Production can be reviewed, repeated, and rebuilt.",
        owner: "Cloud lead",
        goodEnough:
          "All production resources are created from code kept in a repository. Changes are reviewed before they are applied, and applied by the pipeline.",
        howOften: "Every change.",
        proof: "The infrastructure code repository, and its history of reviewed changes.",
        onCloud: services(
          "Bicep or Terraform",
          "AWS CloudFormation, AWS CDK, or Terraform",
          "Terraform, or Infrastructure Manager",
        ),
      },
      {
        id: "drift",
        title: "Changes made by hand are caught",
        summary:
          "A regular check compares what is running with what the code says, and flags any difference (drift detection).",
        why: "In a hurry, people change things by hand. Those changes skip review, and they either get overwritten or quietly weaken security.",
        ifMissed:
          "A setting changed by hand during an incident stays that way for months, and the next deploy may undo a fix or keep a hole open.",
        example:
          "During an outage, someone opens a database firewall rule to everyone to test a theory. It is never closed, because the code still shows the rule as closed.",
        gain: "What is running matches what was reviewed.",
        owner: "Cloud lead",
        goodEnough:
          "A daily automated check reports any difference between the code and production, and each difference is fixed or added to the code within a week.",
        howOften: "Checked daily. Differences resolved within a week.",
        proof: "The drift reports, and how each difference was resolved.",
        onCloud: services(
          "A scheduled Terraform plan or Bicep what-if run",
          "CloudFormation drift detection, with AWS Config",
          "A scheduled Terraform plan, with Cloud Asset Inventory",
        ),
      },
      {
        id: "guardrails",
        title: "Rules block unsafe settings",
        summary:
          "Rules across the whole organization stop unsafe resources from being created at all, such as public storage, databases open to the internet, unencrypted disks, or resources in unapproved regions (guardrails).",
        why: "Reviews miss things, and people make mistakes under pressure. A guardrail blocks the worst mistakes automatically, every time, for everyone.",
        ifMissed: "One rushed setting, such as a public storage container, goes live, and nobody notices until data leaks.",
        example:
          "A developer makes a storage container public for a quick demo. A guardrail would have blocked it. Without one, it stays public and is found by a scanning tool within days.",
        gain: "The most dangerous mistakes cannot happen, even by accident.",
        note: "Start with the few rules that block real damage. A full security benchmark, such as CIS, can come later.",
        owner: "Security lead",
        goodEnough:
          "Rules that block public storage and public databases, require encryption, and restrict regions apply to production. The provider's security recommendations are reviewed, and high findings fixed.",
        howOften: "Enforced continuously. Recommendations reviewed every month.",
        proof: "The list of applied rules, and the current security recommendations report.",
        onCloud: services(
          "Azure Policy, with Microsoft Defender for Cloud recommendations",
          "Service control policies, AWS Config rules, and AWS Security Hub",
          "Organization Policy, with Security Command Center",
        ),
      },
    ],
  },
];
