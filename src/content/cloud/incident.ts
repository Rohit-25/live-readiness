import { services, type Stage } from "../types";

export const incident: Stage = {
  id: "incident",
  label: "When something goes wrong",
  title: "Be ready to respond",
  intro:
    "Sooner or later something will go wrong: an outage, a bad release, a leaked key. Set up the basics now, so nobody has to invent a process during the incident.",
  steps: [
    {
      id: "incident-plan",
      title: "Have a written plan",
      teaser: "One short plan, and a shared idea of how serious is serious.",
      intro:
        "In the first minutes of an incident, people need to know what to do, not debate it. A short plan, agreed on a calm day, gives them that.",
      outcome: "Everyone knows the plan before it is needed.",
      points: [
        {
          id: "incident-plan-doc",
          title: "A short incident plan exists",
          summary:
            "A one or two page plan says how an incident is declared, who is called, who decides, how the client is told, and when the incident is closed (incident response plan).",
          why: "Under stress, people forget steps and argue about process. A plan agreed in advance lets them focus on the problem.",
          ifMissed:
            "Every incident is handled differently, and important steps, such as telling the client or keeping evidence, get missed.",
          example:
            "During a suspected breach, the team argues for an hour about whether to tell the client yet. The contract required notice within 24 hours, and the clock was already running.",
          gain: "Incidents start with action instead of debate.",
          owner: "Security lead",
          goodEnough:
            "A short plan covering how to declare an incident, the roles, the contacts, the client's notice requirements, and how to close it, approved and known to everyone on call.",
          howOften: "Reviewed every year, and after every serious incident.",
          proof: "The approved incident plan, with its review date.",
        },
        {
          id: "severity-levels",
          title: "Everyone agrees how serious is serious",
          summary:
            "Three or four severity levels, each with an example, say how fast to respond and whom to tell.",
          why: "Without agreed levels, one person wakes the whole team for a small glitch, and another sits on a data leak until morning.",
          ifMissed: "Serious incidents are treated as minor, and minor ones wear people out.",
          example:
            "A customer reports seeing another customer's invoice. Support logs it as a normal bug, and engineering sees it three days later. With agreed levels, it would have been top severity at once.",
          gain: "The response matches the problem, every time.",
          owner: "Security lead",
          goodEnough:
            "Three or four levels, each with examples, a response time, and who to inform. Any possible exposure of customer data is always top severity.",
          howOften: "Reviewed every year.",
          proof: "The severity table in the incident plan.",
        },
      ],
    },
    {
      id: "responders",
      title: "Know who responds",
      teaser: "Every alert has an owner, and one person leads.",
      intro:
        "When something breaks, the first minutes are often lost to confusion: who is looking, who decides, who tells customers. Settle that before it happens.",
      outcome: "Everyone knows their role when something breaks.",
      points: [
        {
          id: "on-call",
          title: "Someone is on call, and knows it",
          summary:
            "At any time, one named person is responsible for responding to alerts, and they know it is them.",
          why: "An alert sent to everyone is often handled by no one.",
          ifMissed: "Everyone assumes someone else is on it.",
          example:
            "An alert lands in a shared channel at 11 p.m. Five people see it, and each assumes someone else is handling it. It is fixed at 8 a.m.",
          gain: "Every alert has an owner from the first minute.",
          owner: "Engineering manager",
          goodEnough:
            "A written on-call schedule with a named person and a backup at all times, and alerts that reach their phones.",
          howOften: "Schedule published in advance. Alert routing tested every quarter.",
          proof: "The on-call schedule, and the last alert routing test.",
          onCloud: services(
            "Azure Monitor action groups, or a dedicated on-call tool",
            "Amazon SNS, or a dedicated on-call tool",
            "Notification channels in Cloud Monitoring, or a dedicated on-call tool",
          ),
        },
        {
          id: "incident-lead",
          title: "One person leads the incident",
          summary:
            "During an incident, one person coordinates. They decide what to try next and keep everyone updated, while others do the fixing.",
          why: "When several people change things at once, they undo each other's work and lose track of what was tried.",
          ifMissed: "The incident lasts longer, and fixes create new problems.",
          example:
            "During an outage, two engineers restart different services and a third rolls back a release, all at once. Nobody knows which action fixed it, or which one caused the second outage an hour later.",
          gain: "The team works calmly, one change at a time, and always knows where things stand.",
          owner: "Engineering manager",
          goodEnough:
            "Every serious incident has one named lead from the start, and any handover to a new lead is announced.",
          howOften: "Every serious incident.",
          proof: "Incident records showing who led each one.",
        },
        {
          id: "access-ready",
          title: "Responders can get in when it matters",
          summary:
            "The person on call already has the access they need, and a protected emergency login exists for when normal sign-in fails.",
          why: "Waiting for access during an outage wastes the most expensive minutes.",
          ifMissed: "The person who could fix it is stuck waiting for a permission or a password.",
          example:
            "The engineer on call can see the alert but has no access to production logs. It takes 40 minutes to find someone who can grant it.",
          gain: "The responder can start fixing within minutes.",
          owner: "Cloud lead",
          goodEnough:
            "On-call people have the access they need to read production logs and recover the app before their shift starts, and the emergency login has been tested.",
          howOften: "Checked whenever the on-call schedule changes, and with the emergency login test every six months.",
          proof: "The on-call access list, and the last emergency login test.",
        },
      ],
    },
    {
      id: "contain",
      title: "Contain the damage",
      teaser: "The fastest moves are written down, and evidence is kept.",
      intro:
        "In an incident, the first goal is not finding the root cause. It is stopping the harm, without destroying what you will need to understand it later.",
      outcome: "You can stop the damage quickly.",
      points: [
        {
          id: "revoke-fast",
          title: "A leaked key can be replaced quickly",
          summary:
            "For every secret and admin login, the team knows who owns it, where it is used, and how to cancel and replace it.",
          why: "Once a secret leaks, every minute it still works is a minute someone can use it.",
          ifMissed:
            "The team knows a key has leaked but spends hours working out where it is used and what will break when they change it.",
          example:
            "A storage key is pasted into a public forum by mistake. Changing it takes a day, because six services use it and nobody has a list.",
          gain: "A leak is contained in minutes, without surprise breakage.",
          owner: "Security lead",
          goodEnough:
            "A list of every secret and admin login, with its owner, where it is used, and how to replace it. Any of them can be replaced within an hour.",
          howOften: "The list is updated with every new secret. Replacement practiced every year.",
          proof: "The secrets list, and a record of the last practice replacement.",
        },
        {
          id: "runbooks",
          title: "Written steps for the likely emergencies",
          summary:
            "For the few things most likely to go wrong, such as a bad release, a database outage, or a leaked key, there is a short checklist the person on call can follow.",
          why: "Under stress, people skip steps and make mistakes. A checklist written on a calm day beats memory at 3 a.m.",
          ifMissed: "Only one person knows how to fix it, and they are unavailable.",
          example:
            "The database needs a restore. The only person who has done one is on a flight, and the rest of the team takes four hours to work it out.",
          gain: "Anyone on call can handle the common emergencies quickly and safely.",
          owner: "Engineering lead",
          goodEnough:
            "Short checklists for the five or so most likely emergencies, such as a bad release, a database outage, a restore, a leaked key, and a regional outage, each one tried at least once.",
          howOften: "Reviewed every year, and after each incident that used one.",
          proof: "The checklists, with the date each was last tried.",
        },
        {
          id: "keep-evidence",
          title: "Evidence is kept before things are fixed",
          summary:
            "In a suspected attack, the team saves logs and copies of the affected systems before cleaning them up, so the cause can be found later.",
          why: "The quickest fix, such as rebuilding a server, can destroy the only record of how the attacker got in. Without it, you cannot tell the client what was taken, or be sure the hole is closed.",
          ifMissed: "The attacker's way in is wiped along with the damage, and they come back the same way.",
          example:
            "A compromised server is deleted and rebuilt within minutes. Nobody can now tell which data was copied, so the client has to treat all of it as leaked.",
          gain: "You can find the cause, tell the client exactly what happened, and close the door for good.",
          owner: "Security lead",
          goodEnough:
            "The incident plan says to take disk snapshots and secure the logs before cleaning up, and the logs are already kept where an attacker cannot delete them.",
          howOften: "Every suspected security incident.",
          proof: "The evidence steps in the incident plan, and the records kept from past incidents.",
          onCloud: services(
            "Managed disk snapshots, and immutable storage for logs",
            "Amazon EBS snapshots, and S3 Object Lock for logs",
            "Persistent disk snapshots, and Bucket Lock for logs",
          ),
        },
      ],
    },
    {
      id: "communicate-learn",
      title: "Communicate and learn",
      teaser: "Users hear from you, deadlines are met, and each incident makes the system stronger.",
      intro:
        "While an incident runs, users and the client want to know what is happening. After it ends, the team should make sure it does not happen the same way again.",
      outcome: "Users stay informed, and each incident leaves the system stronger.",
      points: [
        {
          id: "tell-users",
          title: "Users hear from you first",
          summary:
            "There is a ready way to tell users about an outage, such as a status page, an in-app banner, or an email, and someone is assigned to update it.",
          why: "Users forgive outages more easily than silence. Clear updates also cut the flood of support requests.",
          ifMissed:
            "Users guess, complain in public, and support is overwhelmed while engineers try to fix things.",
          example:
            "During a two-hour outage there is no status page. Support receives 300 tickets, and engineers keep getting interrupted for updates.",
          gain: "Users stay informed and trust you more, and engineers can focus on the fix.",
          owner: "Delivery lead",
          goodEnough:
            "A status page or another ready channel, a named person to update it, and message templates, with the first update sent within 30 minutes of a serious incident.",
          howOften: "Every serious incident. Templates reviewed every year.",
          proof: "The status page or channel, the templates, and updates from past incidents.",
        },
        {
          id: "breach-deadlines",
          title: "Breach notice deadlines are known",
          summary:
            "Everyone on the incident team knows how quickly the client, and in some cases a regulator, must be told about a data breach.",
          why: "Laws and contracts set strict clocks. Under GDPR, the company that owns the data has 72 hours to tell the regulator, so the contract usually gives you even less time to tell them.",
          ifMissed:
            "You miss the deadline while still investigating, and one problem becomes two: a breach and a broken promise or law.",
          example:
            "A team spends four days investigating a leaked database before telling the client. The contract required notice within 24 hours, and the client ends the contract over the delay, not the leak.",
          gain: "You report on time, with the facts you have, and keep the client's trust.",
          owner: "Delivery lead",
          goodEnough:
            "The notice deadlines from the contract and the law are written in the incident plan, with the client's contacts and who is allowed to send the notice.",
          howOften: "Reviewed every year, and when a contract changes.",
          proof: "The deadlines and contacts in the incident plan.",
        },
        {
          id: "review",
          title: "Every serious incident gets a short review",
          summary:
            "After a serious incident, the team writes down what happened, why, and what will change, without blaming individuals.",
          why: "Without a review, the same weakness causes the same outage again. Blame makes people hide mistakes, so the real causes stay hidden.",
          ifMissed: "The same incident keeps coming back, and the team is always firefighting.",
          example:
            "The disk fills up three times in six months, and each time someone clears it by hand. A 30-minute review after the first time would have added an alert and an automatic cleanup.",
          gain: "Each incident makes the system stronger instead of just being survived.",
          owner: "Engineering lead",
          goodEnough:
            "A blameless review within a week of each serious incident, with actions that have owners and due dates, tracked until done.",
          howOften: "After every serious incident.",
          proof: "The incident reviews, and the status of their actions.",
        },
        {
          id: "practice-run",
          title: "The team practices once a year",
          summary:
            "Once a year, the team talks through a realistic incident, such as a leaked key or a regional outage, step by step, to test the plan (tabletop exercise).",
          why: "Plans that are never tried hide gaps: wrong phone numbers, missing access, unclear decisions. A practice run finds them on a calm day.",
          ifMissed: "The first test of the plan is a real incident, and the gaps show up when they cost the most.",
          example:
            "In a practice run, the team finds that the client contact in the plan left six months ago, and that the restore steps need access nobody on call has.",
          gain: "The plan works when it is needed, because it has already been tried.",
          owner: "Security lead",
          goodEnough:
            "A yearly walkthrough of one to two hours with everyone on call, using a realistic scenario, with the gaps found written down and fixed.",
          howOften: "Every year.",
          proof: "The exercise notes, and the actions that came out of it.",
        },
      ],
    },
  ],
};
