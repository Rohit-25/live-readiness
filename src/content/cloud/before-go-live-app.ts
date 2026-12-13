import { services, type Step } from "../types";

const group = "App and data";

export const appSteps: Step[] = [
  {
    id: "compute",
    group,
    title: "Choose production-grade compute",
    teaser: "A managed platform, on a production tier, with healthy instances that scale.",
    intro:
      "Before you create the app instance, decide what it will run on. Many early outages and surprise bills come from this choice: a single server, a tier that cannot scale, or a size that slows down under load.",
    outcome: "Your app runs on compute that is built for production.",
    points: [
      {
        id: "compute-service",
        title: "The app runs on a managed platform",
        summary:
          "The backend runs on a managed app or container platform, where the provider looks after the servers. Virtual machines are used only when the software cannot run any other way.",
        why: "On a managed platform, the provider patches the servers, replaces failed ones, and spreads your instances across zones. Your team spends its time on the app instead of on servers.",
        ifMissed:
          "The team patches, watches, and rebuilds servers by hand, and the one server nobody remembers becomes the weak spot.",
        example:
          "A team runs its API on two hand-built virtual machines. One loses its disk at night, and rebuilding it from memory takes most of the next day.",
        gain: "Fewer things to look after, and failed servers are replaced without anyone waking up.",
        note: "Kubernetes is worth it only if you run many services and have people to look after it. If you do use it, pick a tier with an uptime guarantee (SLA).",
        owner: "Cloud lead",
        goodEnough:
          "The backend runs on a managed platform. Any virtual machines run as a group that replaces failed machines on its own, never as a single server.",
        howOften: "Decided before go-live. Reviewed when the design changes.",
        proof: "The architecture diagram, showing the platform used and, for any virtual machine, why it is needed.",
        onCloud: services(
          "App Service or Azure Container Apps, or Virtual Machine Scale Sets if you need VMs",
          "Amazon ECS on AWS Fargate, or EC2 Auto Scaling groups if you need VMs",
          "Cloud Run, or managed instance groups if you need VMs",
        ),
        avoid: services(
          "A single virtual machine, and AKS on the Free tier, which has no SLA",
          "A single EC2 instance",
          "A single VM, and zonal GKE clusters, which have only one control plane",
        ),
      },
      {
        id: "production-tier",
        title: "Production uses a production tier and size",
        summary:
          "Production runs on a tier with an uptime guarantee, autoscaling, and zone support, using sizes with full-time CPU. Free, shared, burstable, and spot options stay in development and test.",
        why: "Cheap tiers are cheap because something is missing: the uptime guarantee, autoscaling, zones, or CPU that keeps its speed under load. Those gaps rarely show up in testing.",
        ifMissed:
          "The app slows down at the busiest hour, cannot add instances, or is not covered when the provider has an outage.",
        example:
          "A production API runs on a burstable size. It is fast all month, until a month-end report uses up its CPU credits and every request slows down for the rest of the day.",
        gain: "The app is as fast at its peak as it was in testing, and the provider's guarantees really cover it.",
        note: "Burstable sizes (Azure B-series, the AWS T family, and Google's shared-core E2 types) run on CPU credits. When the credits run out, Azure and Google slow the CPU down, while AWS T3 and T4g charge extra by default instead.",
        owner: "Cloud lead",
        goodEnough:
          "Every production compute resource is on a tier with an uptime guarantee, autoscaling, zone support, and private networking, and on sizes with full-time CPU. Burstable, shared, free, and spot capacity is used only outside production.",
        howOften: "Checked before go-live, and whenever a tier or size changes.",
        proof: "The tier and size of every production compute resource.",
        onCloud: services(
          "App Service Premium v3, or Azure Container Apps in a zone-redundant environment",
          "Amazon ECS on AWS Fargate, or general-purpose EC2 families such as M",
          "Cloud Run, or general-purpose machine types such as N2 or E2 standard",
        ),
        avoid: services(
          "App Service Free, Shared, and Basic, B-series VMs, and Spot Virtual Machines",
          "T family instances, such as t3 and t4g, and Spot Instances",
          "Shared-core E2 types (e2-micro, e2-small, e2-medium), and Spot VMs",
        ),
      },
      {
        id: "healthy-instances",
        title: "Instances stay healthy, warm, and stateless",
        summary:
          "The platform checks each instance and replaces broken ones, some instances are always warm, shutdowns let open requests finish, and no instance keeps files or sessions on its own disk.",
        why: "Platforms restart, move, and replace instances all the time. The app has to come through that without users noticing.",
        ifMissed:
          "Users land on broken or cold instances, releases drop requests, and files or sessions disappear when an instance is replaced.",
        example:
          "The app saves profile photos to its local disk. After a routine platform restart, every photo uploaded that week is gone.",
        gain: "Restarts, releases, and scaling happen without users noticing.",
        note: "Keep the health check simple. If it fails whenever the database is briefly slow, the platform restarts every instance at once and turns a short blip into an outage.",
        owner: "Engineering lead",
        goodEnough:
          "A health endpoint is wired to the platform, at least two instances always run, open requests finish on shutdown, files go to file storage, and sessions are kept in a shared store or in tokens, not on one instance.",
        howOften: "Checked before go-live, and when the platform settings change.",
        proof: "The health check and minimum instance settings, and a release that finished with no failed requests.",
        onCloud: services(
          "App Service health check and Always On, or health probes and minimum replicas in Container Apps",
          "Target group health checks on the load balancer, and at least two tasks in the ECS service",
          "Startup and liveness probes, with minimum instances, in Cloud Run",
        ),
        avoid: services(
          "Always On turned off, which unloads the app after 20 idle minutes",
          "Running a single task, or health checks that depend on the database",
          "Zero minimum instances for a user-facing API, unless slow first requests are acceptable",
        ),
      },
      {
        id: "autoscaling",
        title: "The app scales with real demand",
        summary:
          "Instances are added and removed automatically, based on what runs out first under load, between a safe minimum and a capped maximum (autoscaling).",
        why: "Traffic is never flat. Autoscaling adds instances before users feel the slowdown, and removes them when the rush is over, so you stop paying for idle servers.",
        ifMissed:
          "The app slows down at every peak, runs oversized all month, or grows so far that it overloads the database behind it.",
        example:
          "A traffic spike scales the app to 40 instances. Each one opens 20 database connections, the database runs out of connections, and the whole app fails.",
        gain: "Peaks are handled on their own, and quiet hours cost less.",
        owner: "Engineering lead",
        goodEnough:
          "Scaling follows the measure that runs out first in the load test, such as CPU, memory, or requests in progress. The minimum survives losing a zone, and the maximum fits within the database's connections and the budget.",
        howOften: "Set before go-live. Reviewed every quarter against real traffic.",
        proof: "The autoscaling rules, and a chart from a real or test peak showing instances being added.",
        onCloud: services(
          "Automatic scaling or autoscale rules in App Service, or scale rules in Container Apps",
          "ECS Service Auto Scaling, or EC2 Auto Scaling",
          "Cloud Run autoscaling, with minimum and maximum instances",
        ),
      },
    ],
  },
  {
    id: "app-instance",
    group,
    title: "Lock down the app instance",
    teaser: "Only HTTPS is open, and the app reaches your data privately.",
    intro:
      "Now you create the app instance, the server or service where your backend runs. It is the one part users must be able to reach, so make sure they reach it the right way, nothing else is open, and it talks to your data over the private network.",
    outcome: "Your app is reachable only over HTTPS, nothing else is exposed, and it reaches your data privately.",
    points: [
      {
        id: "https-only",
        title: "HTTPS only",
        summary:
          "Users reach the app only over HTTPS. Plain HTTP redirects to HTTPS, and the certificate matches your domain.",
        why: "Sign-ins, session cookies, and personal data travel over this connection. HTTPS encrypts it and proves to the browser that it is talking to your real server.",
        ifMissed:
          "Anyone on the same network, such as public Wi-Fi, can read or change what users send and receive.",
        example:
          "The site still answers on plain HTTP. A user signs in on airport Wi-Fi, their session cookie is captured, and someone uses it to get into their account.",
        gain: "What users send stays private and unchanged on its way to your server.",
        owner: "Cloud lead",
        goodEnough:
          "HTTPS only, with TLS 1.2 or newer. Plain HTTP redirects, browsers are told to always use HTTPS (HSTS), and certificates renew automatically.",
        howOften: "Set once. Certificate expiry is watched by an alert.",
        proof: "The HTTPS and minimum TLS settings, and a scan of the public address showing the result.",
        onCloud: services(
          "Managed certificates and a minimum TLS version on App Service or Azure Front Door",
          "AWS Certificate Manager on Amazon CloudFront or a load balancer",
          "Google-managed certificates through Certificate Manager",
        ),
      },
      {
        id: "no-admin-doors",
        title: "No admin doors open to the internet",
        summary:
          "Remote login (SSH or RDP), admin panels, and deployment endpoints cannot be reached from the public internet.",
        why: "These are the most powerful ways into a server, and bots scan the whole internet for them around the clock.",
        ifMissed:
          "Automated attacks start guessing passwords within hours of the server going online, and one weak password is enough.",
        example:
          "A virtual machine is created with remote desktop open just for setup. Nobody closes it, and its logs soon show thousands of login attempts from around the world.",
        gain: "Attackers cannot even reach the controls of your server, let alone guess a password.",
        note: "If your app runs on a managed service rather than a virtual machine, the same idea applies to its deployment and admin endpoints.",
        owner: "Cloud lead",
        goodEnough:
          "No remote login or admin port is open to the internet. Admin access goes through the provider's secure access service, with two-factor sign-in, and is recorded.",
        howOften: "Checked every month, and after network changes.",
        proof:
          "The network rules showing no open admin ports, and the settings of the access service used instead.",
        onCloud: services(
          "Azure Bastion, or just-in-time VM access in Defender for Cloud",
          "Session Manager in AWS Systems Manager",
          "IAP TCP forwarding, with OS Login",
        ),
        avoid: services(
          "Public IP addresses on VMs with RDP or SSH open",
          "Security groups that allow SSH or RDP from anywhere (0.0.0.0/0)",
          "Firewall rules that allow SSH or RDP from anywhere (0.0.0.0/0)",
        ),
      },
      {
        id: "app-identity",
        title: "The app uses its own identity, not stored passwords",
        summary:
          "The app connects to the database, storage, and secret store with an identity the cloud gives it (often called a managed identity), instead of a password in its settings.",
        why: "A password in the app's settings can be copied by anyone who sees them. A cloud-issued identity has no long-lived password to leak, and the cloud rotates its credentials for you.",
        ifMissed:
          "Database passwords spread into config files, deployment logs, and chat messages, and they rarely get changed.",
        example:
          "To debug an error, a developer pastes the app's settings into a team chat. The database password is in there, and it is never changed afterwards.",
        gain: "There is no password to leak, and the app's access can be removed in one place.",
        note: "If a service does not support this, keep its password in the secret store, covered in 'Keep secrets and keys safe'.",
        owner: "Engineering lead",
        goodEnough:
          "The app reaches the database, storage, and secret store with a cloud-issued identity wherever the service supports it, and that identity has only the rights it needs.",
        howOften: "Checked whenever the app connects to a new service.",
        proof: "The app's identity and its role assignments, and app settings that contain no passwords.",
        onCloud: services(
          "Managed identities",
          "IAM roles, such as Amazon ECS task roles or EC2 instance profiles",
          "Attached service accounts, or Workload Identity Federation for GKE",
        ),
      },
      {
        id: "private-routing",
        title: "The app reaches private services privately",
        summary:
          "The app sends its traffic into your private network, and the names of the database, file storage, and secret store point to their private addresses (private DNS).",
        why: "A private endpoint helps only if the app actually uses it. Without the right routing and private DNS, the app either cannot connect, or keeps going to the public address.",
        ifMissed:
          "The app cannot connect on launch day, or public access gets turned back on to make it work, and stays on.",
        example:
          "The database is moved behind a private endpoint, but the private DNS zone is never linked to the network. The app still finds the public address, so public access is turned back on 'for now'.",
        gain: "The private endpoints work as designed, and you can prove the app uses them.",
        note: "Private endpoints cost a little per hour and per GB on every cloud, and some services offer them only on premium tiers, such as Azure Service Bus and Azure Container Registry. Plan for that in the budget.",
        owner: "Cloud lead",
        goodEnough:
          "The app's outbound traffic goes into the private network, private DNS is linked to that network, and a lookup from the app shows each private service resolving to a private address.",
        howOften: "Checked before go-live, and whenever a private endpoint is added.",
        proof: "The routing and private DNS settings, and the lookup results from the app.",
        onCloud: services(
          "VNet integration for App Service, or a Container Apps environment in your virtual network, with a private DNS zone for each private endpoint",
          "Tasks in private subnets, with private DNS turned on for interface endpoints",
          "Direct VPC egress for Cloud Run, with Cloud DNS private zones",
        ),
        avoid: services(
          "Private DNS zones that are not linked to the app's virtual network",
          "Sending S3 traffic through a NAT gateway, which charges per GB, instead of the free S3 gateway endpoint",
          "Leaving a public IP address on Cloud SQL so that Cloud Run can connect",
        ),
      },
    ],
  },
  {
    id: "frontend-hosting",
    group,
    title: "Host the frontend at the edge",
    teaser: "A CDN in front, releases that never break open pages, and the right rules at the edge.",
    intro:
      "Users load the frontend before anything else. Serve it from a content delivery network (CDN) close to them, release it without breaking pages people already have open, and set the browser's security rules there. Writing secure frontend code belongs to the Frontend track.",
    outcome: "Your frontend loads fast and safely, wherever users are.",
    points: [
      {
        id: "static-hosting",
        title: "The frontend is served by static hosting and a CDN",
        summary:
          "The built frontend files are served by static hosting behind a CDN, from storage that holds nothing else. A frontend rendered on the server (SSR) is really a server, so it runs on compute like the backend.",
        why: "A CDN serves files from locations near each user, takes the load off your servers, and soaks up traffic spikes.",
        ifMissed:
          "Pages load slowly far from your region, and a rush of visitors slows down the API for everyone who is signed in.",
        example:
          "A team serves its React app from the same servers as the API. A marketing email brings a spike of visitors, and the API slows down for every signed-in customer.",
        gain: "Fast pages everywhere, and servers kept free for real work.",
        owner: "Engineering lead",
        goodEnough:
          "Built files are served through a CDN on your own domain with a managed certificate, from storage that holds only those files. On AWS, the bucket stays private behind origin access control. Production never runs a development server.",
        howOften: "Set before go-live. Checked when the hosting changes.",
        proof: "The CDN and storage settings, showing the custom domain and what the storage holds.",
        onCloud: services(
          "Azure Static Web Apps on the Standard plan, or Blob Storage behind Azure Front Door Standard or Premium",
          "A private Amazon S3 bucket behind CloudFront with origin access control, or AWS Amplify Hosting",
          "Firebase Hosting, or Cloud Storage behind an external Application Load Balancer with Cloud CDN",
        ),
        avoid: services(
          "The Static Web Apps Free plan, which has no SLA, and the retiring classic CDN and Front Door tiers",
          "The S3 website endpoint as the public address, because it has no HTTPS, and public buckets",
          "Serving the site from a bucket that also holds other files",
        ),
      },
      {
        id: "cache-and-deploy",
        title: "Caching and releases never break open pages",
        summary:
          "Files with a fingerprint (hash) in their name are cached for a long time, the main page is never cached, and each release keeps the files that open pages still need.",
        why: "Good caching makes repeat visits almost instant. Bad caching serves a page that points to files that are gone, or keeps showing an old version for days.",
        ifMissed:
          "After each release, some users get a blank page or 'failed to load' errors until they refresh, while others keep the old version.",
        example:
          "A release deletes the previous build's files. Everyone who has the app open in a tab gets errors on their next click, because their page asks for files that no longer exist.",
        gain: "Releases go unnoticed by users, and repeat visits load almost instantly.",
        note: "Keep the previous build ready to put back, so you can roll back the frontend in minutes.",
        owner: "Engineering lead",
        goodEnough:
          "Hashed files are cached for a year, the main page is not cached, and the CDN cache is cleared on each release. Old files stay available for at least a week, or the app reloads cleanly when one is missing.",
        howOften: "Every release.",
        proof: "The cache settings, and the release steps in the pipeline.",
        onCloud: services(
          "Caching rules and cache purge in Azure Front Door, or cache headers in the Static Web Apps configuration file",
          "Cache policies and invalidations in Amazon CloudFront",
          "Cache settings and invalidation in Cloud CDN, or Firebase Hosting, which clears its cache on each release",
        ),
      },
      {
        id: "edge-rules",
        title: "Security headers and routing are set at the edge",
        summary:
          "The CDN adds security headers to every page, sends unknown page addresses to the app, routes the API through the same domain, and compresses files.",
        why: "Security headers switch on the browser's own protections, such as always using HTTPS and refusing to show your site inside someone else's. Serving the API from the same domain removes a whole class of cross-site (CORS) and cookie problems.",
        ifMissed:
          "Browsers fall back to their weakest defaults, links that users share return errors, and cross-site settings get loosened until they are unsafe.",
        example:
          "To fix a CORS error before a demo, the API is set to accept requests from any website, with cookies. The setting stays, and any site a user visits can now make signed-in requests to the API in their name.",
        gain: "The browser's protections are switched on, and the frontend and API work together without risky workarounds.",
        note: "Writing the content security policy (CSP) itself belongs to the Frontend track. Here you make sure the edge sends it.",
        owner: "Engineering lead",
        goodEnough:
          "Every page is sent with HSTS, a content security policy that limits framing (frame-ancestors), X-Content-Type-Options, and Referrer-Policy. Unknown page addresses return the app, except under /api. The API is on the same domain, or CORS allows only your own sites. Files are compressed.",
        howOften: "Set before go-live. Headers checked after every CDN change.",
        proof: "A header scan of the live site, and the CDN routing rules.",
        onCloud: services(
          "Rule sets in Azure Front Door, or routes and global headers in Static Web Apps",
          "Response headers policies and cache behaviors in Amazon CloudFront",
          "Custom response headers on the load balancer, or headers and rewrites in Firebase Hosting",
        ),
      },
    ],
  },
];
