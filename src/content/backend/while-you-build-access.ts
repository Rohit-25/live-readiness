import type { Step } from "../types";

const group = "Sign-in and access";

export const accessSteps: Step[] = [
  {
    id: "sign-in",
    title: "Sign people in safely",
    group,
    teaser: "Proven standards, a second factor, limits on guessing, and company sign-in where clients need it.",
    intro:
      "Sign-in is the front door, and attackers try it all day. Build it from proven parts, add a second factor, and make guessing slow and pointless.",
    outcome: "Only the right people get in, and guessing gets attackers nowhere.",
    points: [
      {
        id: "proven-sign-in",
        title: "Sign-in is built on proven standards, not home-made",
        summary:
          "Sign-in uses an established identity service or library and open standards such as OpenID Connect and OAuth 2.0. If you store passwords at all, you store only slow, salted hashes of them.",
        why: "Sign-in looks simple and is full of subtle traps. Proven components have already survived years of attacks that a home-made version will meet for the first time.",
        ifMissed: "A small mistake in a home-made sign-in, token, or password check lets attackers in without a password.",
        example:
          "A team builds its own token check that trusts a setting inside the token saying how to check it. An attacker sets it to 'none' and signs in as any user.",
        gain: "Sign-in is as strong as the best-tested code available, not as strong as your first attempt.",
        note: "Use a slow password hashing method, such as Argon2id, scrypt, or bcrypt, with current recommended settings. Fast hashes, and passwords that can be decrypted, both fail an audit.",
        owner: "Backend lead, with the security lead",
        goodEnough:
          "Sign-in uses an established identity service or library and standard protocols. Tokens are checked for signature, issuer, audience, expiry, and an allowed algorithm. Stored passwords use Argon2id, scrypt, or bcrypt, and new passwords are checked against known leaked passwords instead of forced complexity rules.",
        howOften: "Designed before building. Checked in every yearly penetration test.",
        proof: "The sign-in design, the token check settings, and the password storage settings.",
        avoid:
          "Writing your own token format, password hashing, or encryption, and storing passwords in any form that can be turned back into the password.",
      },
      {
        id: "two-factor",
        title: "A second factor is required for admins and available to everyone",
        summary:
          "Admins, both yours and your clients', must use a second factor such as an authenticator app or a security key. Every other user can turn it on, and client admins can require it for their whole organization.",
        why: "Admin accounts can see and change everything for a client. A stolen password alone should never be enough to get into one.",
        ifMissed:
          "One phished password gives an attacker full control of a client's account, and the client asks why their admin had no second factor.",
        example:
          "A client admin reuses a password that leaked from another website. Attackers sign in, add themselves as an admin, and export the client's customer list before anyone notices.",
        gain: "A leaked password alone cannot take over the accounts that matter most.",
        note: "If clients sign in with their own company login, their identity system usually provides the second factor. Make sure your own admin accounts are covered too.",
        owner: "Backend lead",
        goodEnough:
          "A second factor is required for every admin role, available to all users, and can be made mandatory by a client admin for their organization. Text messages are allowed only as a fallback, and recovery codes work once.",
        howOften: "Set before go-live. Admin coverage checked every quarter.",
        proof: "The second factor settings, and a report showing every admin account uses one.",
      },
      {
        id: "sign-in-abuse",
        title: "Guessing and abuse of sign-in are blocked",
        summary:
          "Repeated failed sign-ins slow down and then pause, messages never reveal whether an account exists, and password reset and invite links work once and expire quickly.",
        why: "Attackers try leaked passwords against every sign-in page they find, and use reset forms to discover who has an account.",
        ifMissed: "Bots try thousands of leaked passwords against your users, and some of them work.",
        example:
          "Overnight, a bot tries 40,000 leaked email and password pairs against the sign-in page. With no limits, 120 accounts are taken over by morning.",
        gain: "Password guessing becomes slow and pointless, and nobody can collect a list of your users.",
        owner: "Backend lead",
        goodEnough:
          "Failed sign-ins are limited per account and per network address, sign-in and reset messages are the same whether or not the account exists, reset links work once and expire within an hour, invite links expire within a few days, and users are emailed when their password or email address changes.",
        howOften: "Set before go-live. Tested in every yearly penetration test.",
        proof: "The limit settings, and a test showing the same response for real and unknown accounts.",
        avoid: "Locking accounts permanently after a few failures, which lets anyone lock your users out on purpose.",
      },
      {
        id: "company-sign-in",
        title: "Clients can sign in with their own company login",
        summary:
          "Each client organization can connect its own identity system, so its staff sign in with their company accounts (single sign-on through SAML or OpenID Connect).",
        onlyIf: "Only if clients want their staff to sign in with their company login.",
        why: "Enterprise clients want to control access from one place, and to cut off leavers instantly. Many will not buy without it.",
        ifMissed:
          "Deals stall in security review, and people who leave a client company keep access to your app with their old password.",
        example:
          "A client's employee leaves. Their company account is disabled the same day, but they still know their separate password for your app, and a week later they download the client's price list for their new employer.",
        gain: "Clients manage access their own way, and leavers lose access when the client disables them.",
        note: "Creating and removing users automatically from the client's directory (SCIM) is worth adding when clients ask for it.",
        owner: "Backend lead, with the delivery lead",
        goodEnough:
          "Each client can connect its identity system and require it for all its users, who then cannot sign in with a separate password. A user disabled in the client's system loses access at the latest when their session next refreshes.",
        howOften: "Set up for each client that needs it. Tested whenever sign-in changes.",
        proof: "The single sign-on settings for each client, and a test showing a disabled user is refused.",
      },
    ],
  },
  {
    id: "sessions",
    title: "Issue sessions and keys you can end",
    group,
    teaser: "Safe cookies, sessions that really end, and client API keys you can cancel.",
    intro:
      "Once someone is signed in, the session is what keeps them in. Issue it safely, end it when it should end, and give machines keys you can cancel.",
    outcome: "Sessions are safe to carry, and you can end any of them.",
    points: [
      {
        id: "session-issue",
        title: "Sessions are issued safely",
        summary:
          "Session cookies are marked Secure, HttpOnly, and SameSite, tokens are short-lived, and requests that change data are refused when another website sends them (cross-site request forgery protection).",
        why: "While it lasts, a session is as good as a password. These settings keep scripts from reading it, keep it off unencrypted connections, and stop other websites from using it.",
        ifMissed:
          "A malicious website makes a signed-in user's browser send a request that changes their email address, and the account is taken over.",
        example:
          "A signed-in user visits a forum post with a hidden form. Their browser sends it to the app along with their session cookie, and their account email changes to the attacker's.",
        gain: "A malicious script or website can neither carry the session away nor use it.",
        note: "The Frontend track's 'Handle sign-in and sessions safely' step relies on this: the browser can only keep a session safe if the server issues it safely.",
        owner: "Backend lead",
        goodEnough:
          "Cookies are Secure, HttpOnly, and SameSite, access tokens last minutes rather than days, session IDs are long random values that change at sign-in, and every request that changes data is checked to come from your own site.",
        howOften: "Set before go-live. Checked in every yearly penetration test.",
        proof: "The cookie and token settings, and a scan of the live site's cookies.",
      },
      {
        id: "session-end",
        title: "Sessions end when they should",
        summary:
          "Signing out ends the session on the server. Changing a password, removing a user, or taking away a role ends their other sessions too, and every session has an idle limit and a maximum lifetime.",
        why: "If a session keeps working after sign-out or after a user is removed, the server is not really in control of who is signed in.",
        ifMissed: "A removed user, or someone holding a stolen session, keeps access for days or weeks.",
        example:
          "A client removes a contractor from its team. The contractor's session lasts 30 days and is never checked again, so they keep reading the client's documents for three more weeks.",
        gain: "Removing someone's access takes effect in minutes, everywhere.",
        owner: "Backend lead",
        goodEnough:
          "Signing out ends the session on the server, password changes and user or role removals end other sessions within five minutes, idle sessions end after an agreed time, and no session outlives an agreed maximum, which is shorter for admins.",
        howOften: "Set before go-live. Tested whenever sign-in changes.",
        proof: "Tests showing a session refused after sign-out, a password change, and user removal.",
        avoid: "Long-lived tokens that are never checked with the server, so nothing can end them early.",
      },
      {
        id: "api-keys",
        title: "Client API keys are limited, stored safely, and can be cancelled",
        summary:
          "Keys that clients' systems use to call the API belong to one client, have only the rights they need, are stored only as hashes, and can be cancelled at once.",
        onlyIf: "Only if clients connect their own systems to your API.",
        why: "API keys work without a person or a second factor. A leaked key with full rights opens all of that client's data.",
        ifMissed:
          "A key pasted into public code gives anyone full access to a client's data, and nobody can tell which key it was or turn it off quickly.",
        example:
          "A client's developer commits an API key to a public code repository. It has admin rights, never expires, and is shared by four integrations, so cancelling it breaks all of them at once.",
        gain: "A leaked key does limited damage, and can be cancelled in minutes without breaking anything else.",
        owner: "Backend lead",
        goodEnough:
          "Keys are long random values shown once, stored only as hashes, tied to one client with chosen rights, able to expire, show when they were last used, and can be cancelled immediately by the client or by you. Keys start with a recognizable prefix so secret scanners can spot them.",
        howOften: "Designed before go-live. Unused keys reviewed every quarter.",
        proof: "The key design, and a test showing a cancelled key is refused.",
      },
    ],
  },
  {
    id: "permissions",
    title: "Check permissions on every request",
    group,
    teaser: "Closed by default, and checked on the server for every record, action, and field.",
    intro:
      "With the permission table agreed, enforce it. Assume anyone can call the API directly with any input, and make the server say no unless the table says yes.",
    outcome: "Every request is allowed only if the permission table says so.",
    points: [
      {
        id: "deny-by-default",
        title: "Every request is checked on the server, and the default is no",
        summary:
          "One shared layer checks every request against the permission table. New endpoints stay closed until a rule is added, and admin actions are checked as strictly as everything else (function-level authorization).",
        why: "Anyone can skip the frontend and call the API directly. If permissions are checked in some places and not others, attackers find the gaps.",
        ifMissed: "An admin-only endpoint forgets its check, and any signed-in user can call it.",
        example:
          "An endpoint for changing users' roles is built for admins, but its check is forgotten. An ordinary user finds it in the frontend code, calls it with their own ID, and makes themselves an admin.",
        gain: "A permission gap cannot appear just because someone forgot a line.",
        note: "The Frontend track's 'Show each user only what is theirs' step hides what users may not use. This is where the rule is actually enforced.",
        owner: "Backend lead",
        goodEnough:
          "Permissions are checked in one shared layer on every request, endpoints with no rule are refused automatically, and a test fails if any endpoint in the contract has no permission rule.",
        howOften: "On every change. The test runs on every build.",
        proof: "The shared permission layer, and the test that finds endpoints without a rule.",
      },
      {
        id: "object-checks",
        title: "Every record and file is checked against the person asking",
        summary:
          "When a request names a record, such as an order, a document, or a user, the server checks that this person may see or change that exact record. A valid ID is never enough (object-level authorization).",
        why: "IDs appear in addresses and requests, and are easy to change. This is the most common serious flaw in APIs, and the first thing testers try.",
        ifMissed: "Any signed-in user can read or change other people's records by changing a number in a request.",
        example:
          "A user sees that their expense claim is number 58213 and tries 58212. It shows a colleague's medical receipt, so they write a script and download 50,000 more claims.",
        gain: "Users can reach only the records they are allowed to, whatever they put in the request.",
        note: "Hard-to-guess IDs help, but they are not protection on their own. File downloads follow the same rule, as in the Cloud track's 'Make file storage private' step.",
        owner: "Backend lead",
        goodEnough:
          "Every read and change of a record checks ownership and permission on the server, lists return only records the user may see, and tests try other users' and other clients' IDs on every endpoint that takes an ID.",
        howOften: "On every change. Tested on every build and in every yearly penetration test.",
        proof: "The automated tests that try other users' IDs, and their latest results.",
      },
      {
        id: "field-checks",
        title: "Users can see and change only the fields they are allowed to",
        summary:
          "Responses include only the fields the caller may see, and updates accept only the fields the caller may change. Everything else is left out or refused (property-level authorization).",
        why: "It is easy to return a whole database record and let the screen hide some fields, or to save whatever fields a request sends. Both are open doors.",
        ifMissed: "Users read fields they should never see in the raw response, or give themselves extra powers by sending extra fields.",
        example:
          "The profile update saves every field it receives. A user adds 'role: admin' to their request and becomes an admin of their organization.",
        gain: "What each user can read and change matches the permission table, field by field.",
        note: "The Frontend track's 'Respect users' privacy' step asks for each screen to get only the fields it needs. The server is what makes that true.",
        owner: "Backend lead",
        goodEnough:
          "Every endpoint has an explicit list of the fields it returns and the fields it accepts, sensitive fields such as roles, prices, and owners can only be changed by the actions meant for them, and tests check responses for fields that should not be there.",
        howOften: "On every change.",
        proof: "The response and input definitions in the contract, and the tests for extra fields.",
        avoid: "Returning database records straight to the caller, and saving whatever fields a request contains.",
      },
    ],
  },
  {
    id: "client-isolation",
    title: "Keep each client's data apart",
    group,
    onlyIf: "Only if several client organizations share one system.",
    teaser: "The client comes from the sign-in, the boundary holds everywhere, and tests prove it.",
    intro:
      "In a shared system, one leak between clients can end the business. Make the boundary automatic, make it hold everywhere data goes, and prove it with tests.",
    outcome: "No client can ever see or change another client's data.",
    points: [
      {
        id: "client-from-sign-in",
        title: "The client always comes from the sign-in, never from the request",
        summary:
          "The server works out which client a request belongs to from the user's session or API key, and applies it to every query automatically. A client ID sent in the request is never trusted.",
        why: "If each developer has to remember to filter by client, someone eventually forgets. If the request can name the client, an attacker can name a different one.",
        ifMissed: "One missing filter, or one changed ID in a request, shows a client another client's data.",
        example:
          "A new report query forgets the client filter. For two days, every client that opens the report sees totals that include every other client's sales.",
        gain: "Client separation does not depend on every developer remembering it every time.",
        note: "Many databases can enforce the client filter themselves (row-level security). It makes a good safety net under the app's own checks.",
        owner: "Backend lead",
        goodEnough:
          "The client is set once per request from the session or API key, one shared mechanism applies it to every query, any query that bypasses it needs a reviewed exception, and client IDs in requests are ignored or checked against the session.",
        howOften: "On every change. Exceptions reviewed every quarter.",
        proof: "The shared client-scoping code, and the list of reviewed exceptions.",
        avoid: "Taking the client ID from the address or the request body because the frontend already sends it.",
      },
      {
        id: "boundary-everywhere",
        title: "The boundary holds in caches, search, files, jobs, and exports",
        summary:
          "Everywhere client data goes, it carries its client: cache keys, search indexes, file paths, background jobs, exports, reports, and anything sent to AI models.",
        why: "Most leaks between clients do not happen in the main database query. They happen in side paths that were added later for speed or convenience.",
        ifMissed: "The database is perfectly separated, but a cache, a search box, or a nightly export mixes clients.",
        example:
          "A dashboard summary is cached under one shared name instead of one per client. For ten minutes, every client who opens the dashboard sees the first client's revenue figures.",
        gain: "Separation holds in every corner of the system, not only in the main database.",
        owner: "Backend lead",
        goodEnough:
          "Cache keys, search queries, file paths, job messages, exports, and reports all include and check the client, and the design review for each new feature asks where its data goes.",
        howOften: "On every change that adds a cache, index, job, export, or report.",
        proof: "Design notes showing the client in each side path, and the tests that cover them.",
        avoid: "Cache keys built from the page address alone, and search queries that rely on the screen to filter by client.",
      },
      {
        id: "isolation-tests",
        title: "Tests prove one client cannot reach another's data",
        summary:
          "Automated tests create two clients and check, endpoint by endpoint, that neither can read, change, or list the other's data.",
        why: "Separation is too important to trust to code review alone. A test suite that tries to cross the boundary catches the mistake the day it is made.",
        ifMissed: "A leak between clients is found by a client instead of by your build.",
        example:
          "A developer adds an endpoint for sharing documents and forgets the client check. The cross-client tests fail on the first build, and the bug never reaches production.",
        gain: "Every release proves the boundary still holds.",
        owner: "Backend lead",
        goodEnough:
          "Tests set up at least two clients with several roles each, try every endpoint in the contract with the other client's IDs, and block merging when any request crosses the boundary. New endpoints are covered automatically from the contract.",
        howOften: "On every build.",
        proof: "The cross-client tests, and their results for recent builds.",
      },
    ],
  },
  {
    id: "staff-access",
    title: "Control your own team's access to client data",
    group,
    teaser: "Support access is limited, expires on its own, and every use is recorded.",
    intro:
      "Clients will ask: can your people see our data, and how would we know? The honest answer must be: only when needed, only what is needed, and every time is recorded.",
    outcome: "Your team reaches client data only when needed, and every time is recorded.",
    points: [
      {
        id: "staff-access-limited",
        title: "Staff access to client data is limited and expires on its own",
        summary:
          "Support and admin tools give your team only the access their role needs. Opening a client's data needs a reason, such as a support ticket, and the access expires on its own.",
        why: "Your own staff, and anyone who steals their sign-in, are already inside the walls. Broad, permanent access turns one phished support agent into a breach of every client.",
        ifMissed: "Every support agent can browse every client's data at any time, and nobody can say who looked at what.",
        example:
          "A support agent's laptop is infected. Their always-on admin access lets the attacker export documents from 60 clients before anyone notices.",
        gain: "Your team can help clients without being able to browse their data at will.",
        note: "People connecting to the database directly are covered in the Cloud track's 'Make the database private' step. This point is about access through the app and its admin tools.",
        owner: "Security lead, with the backend lead",
        goodEnough:
          "Staff roles in the app give only what each job needs, opening a client's data needs a recorded reason and expires within hours, there are no shared admin accounts, and the client can see or approve the access where the contract asks for it.",
        howOften: "Every time staff open client data. Roles reviewed every quarter.",
        proof: "The staff role list, and recent access records with their reasons.",
      },
      {
        id: "staff-access-recorded",
        title: "Every look at client data by your team is recorded",
        summary:
          "When a staff member views a client's data or acts as one of the client's users, the audit trail records who did it, when, why, and what they did.",
        why: "Clients and auditors will ask who at your company accessed their data. Without a record, the only honest answer is 'we don't know'.",
        ifMissed: "A client asks who viewed its payroll records last month, and you cannot answer.",
        example:
          "A client spots a salary change that nobody on its side made. The audit trail shows a support agent made it while acting as the client's admin to fix a ticket, and the change is reversed in minutes.",
        gain: "Every staff access can be explained, and misuse is visible.",
        owner: "Security lead",
        goodEnough:
          "Every staff view of client data and every 'act as user' session is recorded with the staff member, client, reason, time, and actions taken. Actions taken while acting as a user are marked as such, and staff cannot change or delete these records.",
        howOften: "Always on. A sample reviewed every quarter.",
        proof: "Sample audit records of staff access, and the quarterly sample review.",
      },
    ],
  },
];
