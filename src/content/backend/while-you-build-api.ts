import type { Step } from "../types";

const group = "The API";

export const apiSteps: Step[] = [
  {
    id: "validation",
    title: "Check everything that comes in",
    group,
    teaser: "Every input checked on the server, nothing trusted that the server can work out, and no input run as a command.",
    intro:
      "Every request is a stranger at the door. Check what it carries, ignore anything it should not decide, and make sure no input can ever turn into a command.",
    outcome: "Only valid, expected input reaches your business logic.",
    points: [
      {
        id: "validate-input",
        title: "Every input is checked on the server against what is allowed",
        summary:
          "Every field is checked for type, length, range, and format against the contract, unknown fields are refused, and uploaded files are checked by their real content and size, not by their name (input validation).",
        why: "Checks in the browser are a convenience, because anyone can skip the browser. The server is the only place where checks are guaranteed to run.",
        ifMissed: "Bad data fills the database, unexpected input breaks features, and attackers probe for input that does damage.",
        example:
          "A file named 'invoice.pdf' is really a web page with a script inside. The server stores and serves it as it is, and the script runs in the browser of every staff member who opens it.",
        gain: "Your business logic only ever sees data in the shape it expects.",
        note: "The Frontend track's 'Make forms safe to use' step repeats these rules in the browser for convenience. The server's rules are the ones that count.",
        owner: "Backend lead",
        goodEnough:
          "Every endpoint checks its input against the contract on the server and allows only expected values, unknown fields are refused, and uploads are limited in size, checked by their content, stored under names the server chooses, and served so they cannot run as a web page.",
        howOften: "On every change.",
        proof: "The input rules in the contract, and tests with invalid and oversized input.",
      },
      {
        id: "trust-nothing",
        title: "The server never trusts what it can work out itself",
        summary:
          "Prices, totals, discounts, roles, owners, and the client are looked up or calculated on the server, never taken from the request.",
        why: "Anything the browser sends can be edited first. If the server accepts a price or a role from a request, users can choose their own.",
        ifMissed: "Users change the price, the discount, or the owner in a request, and the server accepts it.",
        example:
          "The checkout request includes the order total. A user changes it from 1,200 to 12 in the browser's developer tools, and the order is accepted and shipped.",
        gain: "Business rules hold even against users who edit every request.",
        owner: "Backend lead",
        goodEnough:
          "Prices, totals, discounts, permissions, owners, and the client are always set by the server, values for them in requests are ignored, and tests send changed values for each one.",
        howOften: "On every change that touches money, roles, or ownership.",
        proof: "Tests showing that changed prices, roles, and owners in requests are ignored.",
      },
      {
        id: "no-injection",
        title: "Input can never become a command",
        summary:
          "Database queries use parameters, input is never pasted into commands, queries, or templates, and anything the server writes into emails, documents, or spreadsheet exports is made safe for that format first (injection prevention).",
        why: "Injection is one of the oldest and most damaging attacks: input that the server mistakes for its own instructions.",
        ifMissed: "A search box or a file name lets an attacker read or wipe the database, or run commands on the server.",
        example:
          "A client exports its contact list to a spreadsheet. One contact's name is really a formula, and when the client's finance manager opens the file, it tries to send the sheet's data to an outside address.",
        gain: "Input stays data, wherever it ends up.",
        note: "Spreadsheet formulas are easy to miss: in exported files, values that start with =, +, -, or @ must be escaped.",
        owner: "Backend lead",
        goodEnough:
          "Every database query uses parameters or a safe query builder, no input is joined into commands, queries, file paths, or templates, uploaded files are read with risky features such as external references turned off, and values in exports, emails, and documents are escaped for their format.",
        howOften: "On every change. Checked by the code scanner on every build.",
        proof: "The code scanner results, and tests that try injection on the key inputs.",
        avoid: "Building queries by joining strings, even for 'just one internal report'.",
      },
    ],
  },
  {
    id: "errors",
    title: "Fail clearly and safely",
    group,
    teaser: "One error format with a reference, nothing internal revealed, and failures that refuse instead of allow.",
    intro:
      "Things will go wrong. When they do, the API should give callers a clear, consistent answer, tell attackers nothing useful, and never fail open.",
    outcome: "Errors are clear for callers, useless to attackers, and always safe.",
    points: [
      {
        id: "error-format",
        title: "Errors use one format, with a reference and nothing internal",
        summary:
          "Every error has the same structure: a standard status code, a plain message, field-level details where useful, and a reference ID that also appears in the logs. Stack traces and internal details never leave the server.",
        why: "The frontend can only turn errors into clear messages if they are consistent. Internal details in errors are a map for attackers.",
        ifMissed:
          "Each endpoint fails differently, users see technical gibberish, and error messages reveal table names, file paths, and library versions.",
        example:
          "A malformed request returns a full stack trace showing the database type, its table names, and an outdated library version. An attacker uses it to find a known flaw in that version within an hour.",
        gain: "Callers know what went wrong and what to do, and attackers learn nothing.",
        note: "The Frontend track's 'Call the API safely' step turns these errors into messages, and shows the reference ID so support can find the matching logs. A standard format such as Problem Details (RFC 9457) works well.",
        owner: "Backend lead",
        goodEnough:
          "One documented error format used by every endpoint, correct status codes for not signed in, not allowed, not found, conflict, invalid input, too many requests, and server error, a reference ID in every error that matches the logs, and no stack traces, queries, or internal names in any response.",
        howOften: "On every change. Checked by the contract tests on every build.",
        proof: "The error format in the contract, and a sample error response with its matching log entry.",
        avoid: "Answering errors with a success status and an error message inside, which hides failures from callers and from monitoring.",
      },
      {
        id: "fail-closed",
        title: "When something unexpected happens, the answer is no",
        summary:
          "If a permission check fails with an error, a required setting is missing, or a security service cannot be reached, the request is refused. Errors are never silently ignored (failing closed).",
        why: "Code written for the normal path often lets requests through when something breaks. Attackers deliberately cause those breaks.",
        ifMissed: "An error inside a permission check is caught and ignored, and the request goes through as if it were allowed.",
        example:
          "The permission service times out during a busy hour. The code treats the timeout as 'no restriction found', and for 20 minutes every user can open every page.",
        gain: "Failures cause refused requests, never open doors.",
        owner: "Backend lead",
        goodEnough:
          "Sign-in and permission checks refuse the request on any error, the app will not start without its required security settings, no error is caught and ignored without being logged, and tests cover a permission check that fails.",
        howOften: "On every change. Checked in code review.",
        proof: "Tests showing requests are refused when permission checks fail.",
      },
    ],
  },
  {
    id: "load",
    title: "Stay fast and fair under load",
    group,
    teaser: "Size and time limits on every request, fair rate limits, and queries that stay fast as data grows.",
    intro:
      "An API without limits lets one user, one bug, or one bot take everything: memory, database time, and your budget. Set limits everywhere, and keep the heavy work efficient as data grows.",
    outcome: "No single caller, and no growing client, can slow the app down for everyone else.",
    points: [
      {
        id: "request-limits",
        title: "Every request has size and time limits",
        summary:
          "Requests and uploads have a maximum size, every list is paged with a maximum page size, and requests, database queries, and calls to other services all have time limits.",
        why: "A single huge request, an unlimited list, or a query that runs for minutes can tie up the server for everyone.",
        ifMissed: "One request for 'all records', or one runaway query, slows the app for every client.",
        example:
          "A client's integration asks for a page size of 1,000,000. The server loads 2 million rows into memory, runs out of it, and restarts, failing every other user's requests along the way.",
        gain: "One bad request can only use its fair share.",
        owner: "Backend lead",
        goodEnough:
          "Maximum sizes for requests and uploads, a maximum page size on every list, time limits on requests and database queries, and heavy work, such as large exports, moved to the background.",
        howOften: "On every new endpoint.",
        proof: "The limit settings, and tests with oversized requests and page sizes.",
      },
      {
        id: "rate-limits",
        title: "Rate limits protect users, clients, and your bill",
        summary:
          "Each user, client, and API key can make only so many requests in a period, with tighter limits on sign-in, password reset, and anything that costs money per use, such as text messages, email, or AI.",
        why: "The network edge sees addresses, not clients. Only the app knows that one client's bulk import is drowning everyone else, or that someone is triggering thousands of paid text messages.",
        ifMissed: "One busy client slows the app for all the others, and bots run up costs through features that send messages.",
        example:
          "Bots use the sign-up form to send verification texts to premium-rate phone numbers. Over one weekend the app sends 80,000 texts, and the bill is bigger than a month of hosting.",
        gain: "Every client gets a fair share, and abuse cannot run up the bill.",
        note: "The Cloud track's 'Control the network edge' step adds broad protection at the edge. These limits work per user and per client, inside the app.",
        owner: "Backend lead",
        goodEnough:
          "Limits per user, per client, and per API key, tighter limits on sign-in, reset, and paid actions, a daily cap on each paid action, and a 'too many requests' answer that says when to try again.",
        howOften: "Set before go-live. Reviewed every quarter against real traffic.",
        proof: "The rate limit settings, and a test that reaches each limit.",
        avoid: "Limiting only by network address, which blocks whole offices that share one address and misses bots that keep changing theirs.",
      },
      {
        id: "efficient-queries",
        title: "Lists stay fast as data grows",
        summary:
          "Pages and lists load their data in a few queries rather than one per row, every common filter and sort has an index, and speed is tested with realistic amounts of data.",
        why: "Code that is fast with 100 test records can be painfully slow with a client's 2 million. The problem only shows once real data arrives.",
        ifMissed: "The app gets slower month by month as data grows, and the largest clients, who usually pay the most, suffer first.",
        example:
          "The orders page runs one query per order to fetch its customer. With 50 test orders it is instant. A large client with 20,000 orders waits 30 seconds.",
        gain: "The app stays fast for your biggest clients, not only in testing.",
        note: "The Cloud track's 'Run the database for production' step shows which queries are slow in production. This point keeps them fast in the first place.",
        owner: "Backend lead",
        goodEnough:
          "No list runs a query per row, indexes back every common filter and sort, the key endpoints are tested against data the size of your largest client, and each has a response time target.",
        howOften: "On every new list or report. Tested before major releases.",
        proof: "The test results with realistic amounts of data, and the response time targets.",
      },
    ],
  },
];
