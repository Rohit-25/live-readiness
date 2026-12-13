import type { Step } from "../types";

const group = "Integrations and background work";

export const workSteps: Step[] = [
  {
    id: "background-jobs",
    title: "Make background work safe to repeat",
    group,
    teaser: "Jobs that can run twice, scheduled tasks that run once, and saved data and messages that never disagree.",
    intro:
      "Much of the real work happens outside any request: emails, imports, billing runs, and reports. Nobody is watching while it runs, so it must be safe to retry and impossible to lose.",
    outcome: "Background work runs exactly as intended, even when things fail.",
    points: [
      {
        id: "jobs-repeatable",
        title: "Every job is safe to run twice, and has a time limit",
        summary:
          "Each job checks whether its work is already done before doing it, carries the client and user it belongs to, and gives up after a time limit instead of running forever.",
        why: "Queues deliver some messages more than once, and failed jobs are retried. A job that is not safe to repeat turns every retry into a duplicate.",
        ifMissed: "Retries send emails twice, charge cards twice, or import a file twice, and stuck jobs hold up everything behind them.",
        example:
          "A payslip job times out after sending 600 of 620 emails and is retried. It does not check what it already sent, so 600 employees get their payslip twice, and the client's HR team spends the morning answering questions.",
        gain: "Retries are harmless, so failed work can simply be run again.",
        note: "The queue and its dead-letter queue are set up in the Cloud track's 'Put supporting services on production tiers' step. This point is about the code that handles each message.",
        owner: "Backend lead",
        goodEnough:
          "Every job records what it has done and skips work already done, carries the client and user and runs with their permissions, has a time limit, and on failure goes to the dead-letter queue with enough detail to retry it.",
        howOften: "On every new job.",
        proof: "Tests that run each job twice and get one result.",
        avoid: "Counting on the queue to deliver each message exactly once. Most queues only promise at least once.",
      },
      {
        id: "scheduled-once",
        title: "Scheduled jobs run once, and you hear when they don't",
        summary:
          "Tasks that run on a schedule, such as nightly billing or reminders, run once however many servers there are, never overlap with their own previous run, and raise an alert if they do not finish on time.",
        why: "When the app runs on several servers, a scheduler on each one runs every task several times. And a scheduled job that silently stops is often noticed only weeks later.",
        ifMissed: "Reminders go out once per server, or the nightly billing run stops and nobody notices until the money is missing.",
        example:
          "The nightly billing job crashes after a library update. Nothing alerts, and three weeks pass before finance asks why no invoices went out, by which time 1,400 invoices are late.",
        gain: "Scheduled work happens exactly once, and a missed run is noticed the same day.",
        owner: "Backend lead",
        goodEnough:
          "Each scheduled job runs on one server at a time, through a lock or a single scheduler, cannot start while its last run is still going, and alerts a named person if it has not finished successfully by an agreed time.",
        howOften: "On every new scheduled job. Alerts tested every quarter.",
        proof: "The schedule settings, and the alert for each scheduled job.",
      },
      {
        id: "save-and-send",
        title: "Saving a change and sending its message cannot disagree",
        summary:
          "When a change must be followed by a message, such as an event, a webhook, or an important email, the message is saved in the same transaction as the change and sent from there (the outbox pattern).",
        onlyIf: "Only if other systems or people must reliably hear about changes.",
        why: "If the app saves first and then sends, a crash in between loses the message. If it sends first, a failed save leaves a message about something that never happened.",
        ifMissed: "Other systems miss events, or receive events for orders that were never saved, and the two sides slowly drift apart.",
        example:
          "The app saves an order, then crashes before telling the warehouse system. The customer has a confirmed order, the warehouse never hears about it, and nothing ships.",
        gain: "Every saved change sends its message, and no message describes something that did not happen.",
        owner: "Backend lead",
        goodEnough:
          "Messages that must not be lost are written in the same transaction as the change and sent by a background worker that retries until it succeeds. Each message has an ID so that receivers can ignore repeats.",
        howOften: "On every new message that other systems depend on.",
        proof: "The outbox design, and a test that stops the app between saving and sending.",
      },
    ],
  },
  {
    id: "integrations",
    title: "Treat outside services as unreliable and untrusted",
    group,
    teaser: "Time limits and a fallback for every outside call, verified webhooks, and no fetching of addresses you should not reach.",
    intro:
      "Payment providers, email services, identity systems, and partner APIs all fail sometimes, and some can be faked. Plan for their failures, and check everything they send.",
    outcome: "Outside services can fail or be faked without taking the app down.",
    points: [
      {
        id: "outbound-calls",
        title: "Every outside call has a time limit and a fallback",
        summary:
          "Calls to other services have a time limit, are retried only when that is safe, a few times with growing waits, and the app keeps working with less when a non-essential service is down. Their answers are checked like any other input.",
        why: "An outside service that hangs can tie up all your servers while they wait. One that is down should cost you one feature, not the whole app.",
        ifMissed: "One slow outside service makes the whole app hang, because every server is stuck waiting for it.",
        example:
          "A postcode lookup service starts taking 60 seconds to answer. With no time limit, every server fills up with waiting requests, and the whole app goes down, not just the address field.",
        gain: "Outside problems stay small: one feature degrades, and the rest keeps working.",
        note: "A full circuit breaker is rarely needed at this scale. Time limits, a few careful retries, and a fallback cover most cases.",
        owner: "Backend lead",
        goodEnough:
          "Every outside call has a time limit of a few seconds unless there is a written reason, only safe calls are retried, at most three times with growing, randomized waits, payment calls use the provider's own protection against duplicates, certificates are always verified, and each integration has a written fallback.",
        howOften: "On every new integration. Reviewed every year.",
        proof: "The time limit and retry settings for each integration, and the written fallbacks.",
        avoid: "Turning off certificate checks to get past a connection error, and retry loops with no limit.",
      },
      {
        id: "webhooks-in",
        title: "Incoming webhooks are verified and handled once",
        summary:
          "Messages that outside services send you, such as 'payment succeeded', are checked for a valid signature and a recent timestamp, recorded by their event ID so repeats are ignored, and processed in the background.",
        onlyIf: "Only if outside services, such as payment providers, send you webhooks.",
        why: "A webhook address is public. Without a signature check, anyone can send a fake 'payment succeeded'. And providers resend events, so the same one will arrive more than once.",
        ifMissed: "Attackers fake payment confirmations to get goods or upgrades for free, and resent events are processed twice.",
        example:
          "A webhook endpoint accepts any request that looks right. Someone reads the payment provider's documentation, sends a fake 'payment succeeded' for their own account, and gets a year's subscription for free.",
        gain: "Only real events from real providers change anything, and each one changes it once.",
        owner: "Backend lead",
        goodEnough:
          "Every webhook's signature is verified with the provider's secret, events older than a few minutes are refused, each event ID is processed only once, the endpoint answers quickly and does the work in the background, and the secret can be replaced without downtime.",
        howOften: "On every new webhook. Secrets replaced as the provider recommends.",
        proof: "The signature check, and tests with forged, old, and repeated events.",
        avoid:
          "Checking the signature against a reformatted copy of the message instead of the exact bytes received, which makes real events fail and tempts the team to switch the check off.",
      },
      {
        id: "user-urls",
        title: "The server only fetches the addresses it should",
        summary:
          "When the app fetches an address a user gave it, such as a webhook destination, an import link, or an image, it allows only public web addresses and refuses internal ones (server-side request forgery protection).",
        onlyIf: "Only if the app fetches web addresses that users provide.",
        why: "Your server can reach places the internet cannot, such as internal services and the cloud's own metadata service, which hands out credentials. A user-supplied address can point there.",
        ifMissed: "An attacker gives the app an internal address, and the server fetches your cloud credentials for them.",
        example:
          "An 'import from link' feature fetches any address. A tester enters the cloud's internal metadata address, and the import screen shows the server's temporary cloud keys.",
        gain: "User-supplied addresses can only reach the public internet.",
        note: "The Cloud track's 'Control the network edge' step limits where servers can connect. This check in the app is the first line of defense.",
        owner: "Backend lead, with the security lead",
        goodEnough:
          "Only https addresses are allowed, internal, private, and metadata addresses are refused after the name is looked up, redirects are checked the same way, and every fetch has a time and size limit.",
        howOften: "On every feature that fetches user-supplied addresses.",
        proof: "Tests showing internal and metadata addresses are refused.",
      },
    ],
  },
  {
    id: "ai-features",
    title: "Keep AI features inside the lines",
    group,
    onlyIf: "Only if the app uses AI models.",
    teaser: "AI sees only what the user may see, and its answers are never trusted blindly.",
    intro:
      "AI features add a new kind of input that anyone can steer by writing text the model reads. Treat the model like a capable but gullible colleague: give it only what the user may see, and check what it does.",
    outcome: "AI features respect permissions, and cannot be turned against users.",
    points: [
      {
        id: "ai-data-scope",
        title: "AI features see only what the user may see",
        summary:
          "Documents and records given to an AI model are fetched with the user's own permissions and client, and the AI provider has agreed not to train on your clients' data.",
        why: "An AI feature that searches all data, rather than the user's data, becomes a way around every permission you built.",
        ifMissed: "A user asks the assistant a question and gets an answer drawn from another client's documents.",
        example:
          "An assistant searches one shared index of every client's documents. A user at one client asks about 'salary bands', and the answer quotes another client's confidential pay policy.",
        gain: "AI features obey the same boundaries as the rest of the app.",
        note: "AI providers are outside services that receive client data, so they belong on the vendor list in the Cloud track's 'Write down risks, rules, and vendors' step.",
        owner: "Backend lead, with the security lead",
        goodEnough:
          "Every search that feeds an AI feature applies the user's permissions and client, the provider's contract or settings rule out training on your data and limit how long it is kept, and clients are told which features send their data to an AI provider.",
        howOften: "On every new AI feature. Provider terms reviewed every year.",
        proof: "Tests showing AI searches respect permissions and clients, and the provider's data terms.",
      },
      {
        id: "ai-output-untrusted",
        title: "AI output is treated as untrusted input",
        summary:
          "What a model writes is checked before it is shown or used, actions it suggests run with the user's permissions and need the user's confirmation when they matter, and use is limited per user and per client (prompt injection protection).",
        why: "Text the model reads, such as an email or a document, can contain hidden instructions. If the model's output can trigger actions directly, whoever wrote that text controls them.",
        ifMissed: "A document with hidden instructions makes the assistant send data out, change records, or show harmful content to users.",
        example:
          "A supplier's invoice contains hidden text telling the assistant to forward all open invoices to an outside address. The assistant has an email tool with no confirmation step, and does it.",
        gain: "AI can help users without becoming a way to act against them.",
        owner: "Backend lead, with the security lead",
        goodEnough:
          "Model output is made safe before display and checked before use, tools the model can call run with the user's permissions, any action that sends data out or changes records needs the user's confirmation, and each user and client has a usage limit.",
        howOften: "On every new AI feature or tool.",
        proof: "The list of tools each AI feature can call, with their permission and confirmation rules.",
      },
    ],
  },
];
