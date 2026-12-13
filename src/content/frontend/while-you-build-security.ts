import type { Step } from "../types";

const group = "Security and sign-in";

export const securitySteps: Step[] = [
  {
    id: "browser-security",
    group,
    title: "Keep the browser safe",
    teaser: "No injected scripts, a strict content policy, controlled third parties, and nothing secret shipped.",
    intro:
      "Everything you send to the browser can be read and changed by the person using it, and by any script that gets onto the page. Protect the page itself.",
    outcome: "Attackers cannot run their code on your pages, and nothing secret is shipped.",
    points: [
      {
        id: "no-injection",
        title: "Untrusted content never runs as code",
        summary:
          "Anything from users or outside sources is shown as text, never run. Rich text is cleaned first, and links and redirects are checked.",
        why: "If an attacker can get their script onto your page, it runs as the signed-in user, and can read data, take actions, or steal sessions (cross-site scripting).",
        ifMissed:
          "One comment box that shows raw content lets an attacker take over the account of every user who views it.",
        example:
          "A user puts a script in their display name. Every admin who opens the user list runs it, and it quietly sends their session to the attacker.",
        gain: "Content from users stays content, and cannot act on anyone's behalf.",
        owner: "Frontend lead",
        goodEnough:
          "Content is shown as text by default, every place that inserts raw markup cleans it with a maintained sanitizer and is reviewed, code is never built from strings, links allow only safe schemes, and redirects go only to your own pages.",
        howOften: "Checked in every code review. Tested in the yearly penetration test.",
        proof: "The list of places that insert raw markup, with review notes, and the penetration test result.",
      },
      {
        id: "content-policy",
        title: "A strict content security policy is enforced",
        summary:
          "Every page tells the browser which scripts, styles, and connections are allowed, and the browser blocks everything else (content security policy).",
        why: "Even with careful code, mistakes happen. This policy is a second wall: injected scripts are blocked even if they get onto the page.",
        ifMissed: "A single injection bug becomes a full account takeover, with nothing to stop it.",
        example:
          "A third-party widget is compromised and starts loading a script from an unknown address. The policy blocks it, and the violation reports show the team exactly what happened.",
        gain: "Many attacks fail even when a bug slips through, and you are told when something tries.",
        note: "Sending the policy with every page is set up in the Cloud track's 'Host the frontend at the edge' step.",
        owner: "Frontend lead, with the security lead",
        goodEnough:
          "The policy is enforced, not only reported, allows scripts only from your own site and approved sources, allows no inline or string-built scripts, blocks framing by other sites, and sends violation reports to the team.",
        howOften: "Checked on every release. Reports reviewed every week.",
        proof: "The policy sent by the live site, and recent violation reports.",
      },
      {
        id: "third-party-scripts",
        title: "Third-party scripts are few and controlled",
        summary:
          "Every outside script, such as analytics, chat, or payments, is approved, listed with an owner, locked to a known version, and removed when no longer needed.",
        why: "An outside script runs with the same power as your own code. If its provider is hacked, your users are too.",
        ifMissed:
          "Marketing tags pile up, nobody knows what each one does, and one compromised script can read every form on the site.",
        example:
          "A chat widget's provider is breached, and its script starts copying card details from the checkout page of every site that loads it.",
        gain: "You know exactly what runs on your pages, and the risk from outside code stays small.",
        owner: "Security lead",
        goodEnough:
          "Each outside script is approved with an owner and purpose, loaded at a fixed version with an integrity check where possible (Subresource Integrity), kept off sign-in and payment pages unless required, and reviewed every quarter.",
        howOften: "On every new script. Reviewed every quarter.",
        proof: "The third-party script list with owners, and the latest review.",
      },
      {
        id: "nothing-secret-shipped",
        title: "Nothing secret is shipped to the browser",
        summary:
          "Everything in the frontend build is public. It holds no secret keys, private addresses, or hidden admin features, and source maps are not public.",
        why: "Anyone can open the browser's tools and read every file you send. Settings baked into the build are not hidden, just slightly harder to find.",
        ifMissed: "A secret API key in the build is found within days, and used to run up bills or read data.",
        example:
          "A build setting holds the key for a paid mapping service. Someone copies it from the site's code, and the bill jumps by thousands in a week.",
        gain: "There is nothing worth stealing in the code you ship.",
        owner: "Frontend lead",
        goodEnough:
          "Builds contain only public settings, every build is scanned for secrets, source maps are uploaded to error tracking but not served publicly, and admin-only features are protected by the server, not hidden in the code.",
        howOften: "Scanned on every build.",
        proof: "The secret scan results, and a check that the live site serves no source maps.",
      },
    ],
  },
  {
    id: "sessions",
    group,
    title: "Handle sign-in and sessions safely",
    teaser: "Tokens kept out of reach, gentle session expiry, and sign-out that clears everything.",
    intro:
      "The session is the key to the user's account. Keep it where scripts cannot read it, end it cleanly, and handle expiry without losing the user's work.",
    outcome: "Sessions are hard to steal, and end cleanly.",
    points: [
      {
        id: "token-storage",
        title: "Session tokens are kept out of scripts' reach",
        summary:
          "The session lives in a secure cookie that scripts cannot read, or only in memory. Long-lived tokens are never kept in browser storage or put in addresses.",
        why: "Anything stored where scripts can read it can be stolen by one injected script. Tokens in addresses leak into history, logs, and shared links.",
        ifMissed: "A single injection bug lets an attacker copy sessions and use them from anywhere.",
        example:
          "The app keeps a long-lived token in browser storage. A compromised analytics script reads it, and the attacker signs in as hundreds of users.",
        gain: "Even if a script gets onto the page, it cannot carry the session away.",
        note: "Issuing tokens and cookies correctly is the server's job, covered in the Backend track's 'Issue sessions and keys you can end' step.",
        owner: "Frontend lead, with the security lead",
        goodEnough:
          "Sessions use cookies marked Secure, HttpOnly, and SameSite, or short-lived tokens kept only in memory. No long-lived token sits in browser storage, and no token ever appears in an address.",
        howOften: "Set up once. Checked in the yearly penetration test.",
        proof: "The session design, and a check of the live site's cookies and storage.",
      },
      {
        id: "session-expiry",
        title: "Session expiry is handled gently",
        summary:
          "Users are warned before their session runs out, and when it does, they sign in again and return to the same place without losing their input.",
        why: "Sessions must expire for safety, but a sudden expiry in the middle of a task feels like the app ate the user's work.",
        ifMissed:
          "Users lose forms when their session ends, or the app half-works with an expired session and shows confusing errors.",
        example:
          "A user spends twenty minutes on a claim form. The session expires, the save fails with a technical error, and the form is gone.",
        gain: "Security stays tight without punishing users.",
        owner: "Frontend lead",
        goodEnough:
          "Users are warned before an idle session ends, an expired session sends the user to sign in and back to the same page, and unsaved input is kept, or the user is told before it is lost.",
        howOften: "Checked before go-live, and when sign-in changes.",
        proof: "A test of a session expiring in the middle of a form.",
      },
      {
        id: "sign-out",
        title: "Signing out clears everything, in every tab",
        summary:
          "Sign-out ends the session on the server, clears the user's data from the browser, and signs out every open tab.",
        why: "Shared and public computers are common. After sign-out, the next person must not see the last user's data, even with the back button.",
        ifMissed: "The next person at a shared computer presses back and sees the previous user's account.",
        example:
          "A nurse signs out on a ward computer. A colleague presses back and sees the patient list, because it was still in the browser's memory and storage.",
        gain: "Signing out really means signed out.",
        owner: "Frontend lead",
        goodEnough:
          "Sign-out ends the server session, clears the user's data from memory, storage, and caches, signs out other open tabs, and the back button does not show private pages.",
        howOften: "Checked before go-live, and when sign-in or caching changes.",
        proof: "A test that signs out, presses back, and checks the browser's storage.",
      },
    ],
  },
  {
    id: "user-boundaries",
    group,
    title: "Show each user only what is theirs",
    teaser: "Hiding a button is a convenience. The server decides, and customers' data never mixes.",
    intro:
      "The interface should match what each user may do, and never mix one customer's data with another's. But the browser is never the guard.",
    outcome: "Each user sees only their own data, and the server stays in charge.",
    points: [
      {
        id: "server-decides",
        title: "The interface hides, the server decides",
        summary:
          "Buttons and pages a user may not use are hidden, but every action is still checked by the server. Hiding is never the protection.",
        why: "Anyone can change what their browser does, and call the API directly. If only the interface checks roles, the rules can be skipped in minutes.",
        ifMissed: "A user without rights finds the hidden button in the code, or calls the API directly, and it works.",
        example:
          "The delete button is hidden for viewers. A viewer sends the delete request by hand from the browser's tools, and the server accepts it.",
        gain: "The interface stays clean, and permissions hold even against someone who skips it.",
        note: "Checking permissions on every request belongs to the Backend track's 'Check permissions on every request' step. This point makes sure the frontend never relies on hiding alone.",
        owner: "Frontend lead, with the backend lead",
        goodEnough:
          "The roles the interface uses come from the server, and a test calls hidden actions directly as a user without the right role and gets refused.",
        howOften: "Tested for every new role or protected action.",
        proof: "The test results for direct calls to protected actions.",
      },
      {
        id: "tenant-separation",
        title: "One customer's data never shows up for another",
        summary:
          "Data kept in the browser is tied to the current user and organization, and switching account or organization clears it.",
        onlyIf: "Only if one app serves several client organizations.",
        why: "Browsers keep copies of data for speed. If those copies are not tied to the right customer, one customer can see another's data after a switch.",
        ifMissed:
          "A user who belongs to two organizations switches between them and briefly sees the first one's records in the second.",
        example:
          "A consultant switches from Client A to Client B. The customer list still shows A's customers from the cache for a few seconds, just as the screen is shared in B's meeting.",
        gain: "Customers' data never leaks into each other's screens, even for a moment.",
        owner: "Frontend lead",
        goodEnough:
          "Cached and stored data is tied to user and organization, switching either clears it before anything is shown, and a test proves nothing from the first organization remains.",
        howOften: "Tested before go-live, and when caching changes.",
        proof: "The test that switches organizations and checks the screens and storage.",
      },
    ],
  },
];
