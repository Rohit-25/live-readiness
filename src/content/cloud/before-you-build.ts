import { services, type Stage } from "../types";

export const beforeYouBuild: Stage = {
  id: "before-you-build",
  label: "Before you build",
  title: "Know what you are protecting",
  intro:
    "Before anything is created, agree on three things: who owns what, what you are protecting, and what you have promised. Most audit findings start here, not in the technology.",
  steps: [
    {
      id: "owners",
      title: "Name the owners",
      teaser: "Every area has one named person, and the split with your provider is written down.",
      intro:
        "A client will ask who is responsible for security, for backups, and for incidents. If the answer is the team, nobody is. Start by putting a name next to each area.",
      outcome: "Every area has an owner.",
      points: [
        {
          id: "named-owners",
          title: "Each area has one named owner",
          summary:
            "Cloud, security, data, releases, and incidents each have one named person who keeps them on track. One person can hold several areas, but each area has one name.",
          why: "Work that belongs to everyone gets done by no one. A named owner makes sure checks happen, and someone can answer when the client asks.",
          ifMissed:
            "Reviews get skipped, alerts go unanswered, and nobody can answer the client's security questions with authority.",
          example:
            "An auditor asks who reviews production access. Three people each say it is someone else's job, and no review has happened in a year.",
          gain: "Every control in this tracker has someone who keeps it true.",
          owner: "Engineering lead",
          goodEnough:
            "A one-page list of areas, each with a named owner and a backup person, agreed by the team and shared with the client.",
          howOften: "Reviewed every quarter, and whenever someone joins or leaves the team.",
          proof: "The dated owner list, and the client's acknowledgement of it.",
        },
        {
          id: "shared-responsibility",
          title: "The split with the provider and the client is written down",
          summary:
            "A short document says what the cloud provider handles, what your team handles, and what the client handles (the shared responsibility model).",
          why: "The provider secures its data centers and hardware, not your settings, your data, or your users. Gaps appear where each side assumes the other is covering something.",
          ifMissed:
            "Something important, such as backups or user access, falls between you and the client because each side thought the other owned it.",
          example:
            "The client assumed the vendor backed up the file storage. The vendor assumed the provider did. When files were deleted, nobody had a copy.",
          gain: "Everyone knows where their responsibility starts and ends before anything goes wrong.",
          owner: "Delivery lead",
          goodEnough:
            "Covers at least access, data, backups, monitoring, incidents, and patching, and is signed off by the client.",
          howOften: "Reviewed every year, and when the architecture changes.",
          proof: "The signed responsibility document.",
          onCloud: services(
            "Microsoft's shared responsibility in the cloud",
            "AWS Shared Responsibility Model",
            "Google Cloud shared responsibility and shared fate",
          ),
        },
      ],
    },
    {
      id: "data-and-promises",
      title: "Know your data and your promises",
      teaser: "What data you hold, which rules apply, and what the contract promises.",
      intro:
        "Next, write down what you are protecting and what you have promised. Every later step depends on it: how private a database must be, how long you may be down, and how fast you must report a breach.",
      outcome: "You know what you are protecting and what you have promised.",
      points: [
        {
          id: "data-classification",
          title: "Every kind of data has a sensitivity level",
          summary:
            "You list the kinds of data the app holds, such as accounts, payments, documents, and logs, and label each one public, internal, confidential, or personal (data classification).",
          why: "You cannot protect everything at the highest level, and some things you must protect very well. Labels tell everyone which data needs the strongest care.",
          ifMissed:
            "Sensitive data gets treated like ordinary data: copied into test, kept forever, or sent to tools that should never see it.",
          example:
            "Passport scans were stored next to product images with the same settings, because nobody had marked them as more sensitive.",
          gain: "Every later decision, such as encryption, access, retention, and location, has a clear basis.",
          owner: "Delivery lead, with the client's data owner",
          goodEnough:
            "A table of data types, each with a label, where it is stored, and who may see it. Personal data is marked as such.",
          howOften: "Reviewed every year, and whenever a new kind of data is added.",
          proof:
            "The labeled data inventory, and tags on the resources that hold confidential or personal data.",
          onCloud: services(
            "Microsoft Purview data classification and labels",
            "Amazon Macie, which finds sensitive data in S3",
            "Sensitive Data Protection (formerly Cloud DLP)",
          ),
        },
        {
          id: "compliance-scope",
          title: "You know which laws and standards apply",
          summary:
            "You have written down which laws and standards apply, for example GDPR for EU personal data, HIPAA for US health data, PCI DSS for card data, and SOC 2 or ISO 27001 when clients require them.",
          why: "Each one adds specific duties, such as breach deadlines, where data may live, and what must be logged. Finding out after go-live means rework under pressure.",
          ifMissed:
            "You promise a client something you cannot deliver, or miss a legal duty you did not know you had.",
          example:
            "A new enterprise client asks for a SOC 2 report during procurement. The team learns it takes months of collected evidence, and the deal stalls.",
          gain: "You build to the right rules from the first day, and you can answer client questions honestly.",
          note: "Never claim compliance you do not have. Designed with ISO 27001 in mind is not the same as certified.",
          owner: "Delivery lead",
          goodEnough:
            "A short list of the laws and standards that apply, why each applies, and what each requires of you.",
          howOften:
            "Reviewed every year, and when you enter a new market or sign a new kind of client.",
          proof:
            "The compliance scope document, and any certificates or reports you actually hold.",
          onCloud: services(
            "Service Trust Portal for Microsoft's own audit reports",
            "AWS Artifact for AWS's own audit reports",
            "Compliance Reports Manager for Google's own audit reports",
          ),
        },
        {
          id: "contract-promises",
          title: "What you build matches what the contract promises",
          summary:
            "The uptime promise, support hours, breach notice time, data location, and data return at the end of the contract are written down, and the design can actually meet them.",
          why: "Contracts are often signed before the system is designed. A 99.9% uptime promise needs a different setup from a 99% one.",
          ifMissed:
            "You break the contract on the first bad day, and pay penalties or lose the client.",
          example:
            "The contract promised 99.95% uptime, which allows about 22 minutes of downtime a month. The app ran on a single server, and one platform restart used up most of that allowance.",
          gain: "Your promises and your design match, so you can keep them.",
          note: "Your promise cannot be higher than the provider's own guarantee for the services you use, unless you add redundancy on top.",
          owner: "Delivery lead, with the engineering lead",
          goodEnough:
            "Each promise is listed next to the part of the design that meets it. Anything the design cannot meet is renegotiated before go-live.",
          howOften:
            "Before signing, before go-live, and whenever the contract or the architecture changes.",
          proof: "The list of promises mapped to the design, signed off by the engineering lead.",
          onCloud: services(
            "Service Level Agreements for Microsoft Online Services",
            "AWS service level agreements for each service",
            "Google Cloud service level agreements for each service",
          ),
        },
        {
          id: "data-residency",
          title: "Data stays in the places you agreed",
          summary:
            "Production data, backups, and logs are stored only in the regions the contract or the law allows.",
          onlyIf: "Only if a law or the contract says where data must be stored.",
          why: "Some clients and some laws require data to stay in a particular country or region. Backups and logs count too.",
          ifMissed:
            "You break the contract or the law without knowing it, often through a backup copy or a logging tool in another region.",
          example:
            "The database was in the agreed region, but its backups were copied automatically to a region in another country.",
          gain: "You can show exactly where every copy of the data lives.",
          owner: "Cloud lead",
          goodEnough:
            "Allowed regions are enforced by a policy, and backups, logs, and outside tools are included in the check.",
          howOften: "Enforced continuously by policy, and reviewed every year.",
          proof:
            "The policy that restricts regions, and a list of where each data store, backup, and log lives.",
          onCloud: services(
            "Azure Policy with the Allowed locations rule",
            "Service control policies in AWS Organizations that deny other regions",
            "Organization Policy with the resource locations constraint",
          ),
        },
      ],
    },
    {
      id: "risks-rules-vendors",
      title: "Write down risks, rules, and vendors",
      teaser: "Your biggest risks, a few short rules, and who else touches your data.",
      intro:
        "Last before building: write down what worries you most, the few rules everyone follows, and which outside companies will handle your data. These are the first documents an enterprise client asks for.",
      outcome: "Your risks, rules, and vendors are on paper.",
      points: [
        {
          id: "risk-register",
          title: "The main risks are listed, with owners",
          summary:
            "A short list of the biggest risks, such as a data leak, a long outage, or a key person leaving, each with an owner and a decision about what to do (risk register).",
          why: "You cannot fix everything at once. A risk list shows what matters most, and proves you chose on purpose which risks to accept.",
          ifMissed:
            "Big risks stay invisible until they happen, and you cannot show a client that you ever thought about them.",
          example:
            "Only one engineer knew how to deploy. Nobody wrote that down as a risk, and when they left, releases stopped for three weeks.",
          gain: "The team works on the risks that matter, and can explain its choices.",
          owner: "Security lead",
          goodEnough:
            "Ten to twenty risks, each with likelihood, impact, an owner, and a decision: fix, reduce, accept, or transfer.",
          howOften: "Reviewed every quarter, and after every serious incident.",
          proof: "The dated risk register, with its review history.",
        },
        {
          id: "policies",
          title: "A few short written rules",
          summary:
            "One-page rules for access, changes, incidents, backups, and acceptable use, which every team member has read (security policies).",
          why: "Clients and auditors ask for written policies first. Short rules are also how new people learn what is expected.",
          ifMissed:
            "Everyone follows their own habits, and you fail the first page of a client's security questionnaire.",
          example:
            "A client's questionnaire asks for the access control policy. The team writes one overnight, and it describes things they do not actually do.",
          gain: "Clear expectations for the team, and ready answers for clients.",
          note: "Write rules you actually follow. In an audit, a policy that does not match practice is worse than no policy.",
          owner: "Security lead",
          goodEnough:
            "Five or six policies of one or two pages each, approved, dated, and acknowledged by every team member.",
          howOften: "Reviewed every year. New joiners read them in their first week.",
          proof: "The approved policies with version dates, and each person's acknowledgement.",
        },
        {
          id: "vendors",
          title: "Every outside service that touches data is known",
          summary:
            "A list of every outside company that handles your data, such as email, payments, monitoring, support, and AI services, with what data each one receives (subprocessors).",
          why: "Your security is only as strong as the companies you send data to. Enterprise clients and GDPR expect you to know and disclose them.",
          ifMissed:
            "Customer data flows to tools nobody approved, and a leak at a vendor becomes your leak.",
          example:
            "A developer added a free error-tracking tool that captured full requests, including customer addresses. The client learned about it from that vendor's breach notice.",
          gain: "You control where data goes, and you can give the client an accurate subprocessor list.",
          owner: "Delivery lead",
          goodEnough:
            "Each vendor has an owner, a note of the data it receives, a data processing agreement where personal data is involved, and a current security report such as SOC 2 or ISO 27001.",
          howOften: "Reviewed every year, and before any new vendor is added.",
          proof:
            "The vendor list, the signed data processing agreements, and the latest security reports.",
        },
      ],
    },
  ],
};
