import { services, type Step } from "../types";

const group = "App and data";

export const dataSteps: Step[] = [
  {
    id: "secrets",
    group,
    title: "Keep secrets and keys safe",
    teaser: "Secrets live in a private store, and every key has an expiry date.",
    intro:
      "Your app still needs some secrets, such as keys for payment or email providers. Decide where they live before the first one gets pasted into the code, and when each one will be replaced.",
    outcome: "Your secrets are stored safely and replaced on time.",
    points: [
      {
        id: "secret-store",
        title: "Secrets live in a secret store",
        summary:
          "API keys and passwords are kept in a secret store, and the app reads them when it runs. They are never in the code, in config files in the repository, or in the frontend.",
        why: "Code is copied to laptops and build servers, and sometimes made public by mistake. Anything written in it should be treated as already seen.",
        ifMissed: "Anyone with the code, an old build, or a leaked repository can use your keys.",
        example:
          "A cloud access key is committed to the repository. The repository is made public by mistake for an hour, and bots that scan public code find the key and start servers with it within minutes.",
        gain: "Code can be shared and reviewed without handing out the keys to your systems.",
        note: "Deleting a key from the code later is not enough, because it stays in the history. A key that was ever committed should be replaced.",
        owner: "Engineering lead",
        goodEnough:
          "Every secret is in the secret store and none are in code, config files, or the frontend. Every push to the repository is scanned for secrets.",
        howOften: "Scanned on every push. Reviewed every quarter.",
        proof: "The secret scanning results, and the list of secrets in the store with their owners.",
        onCloud: services("Azure Key Vault", "AWS Secrets Manager", "Secret Manager"),
        avoid: services(
          "Secrets typed straight into app settings instead of Key Vault references",
          "Secrets in plain environment variables, or Parameter Store values saved as String instead of SecureString",
          "Secrets in plain environment variables instead of Secret Manager references",
        ),
      },
      {
        id: "private-secret-store",
        title: "The secret store is private",
        summary:
          "The secret store has public access turned off and is reached through a private endpoint. Only the app and a few named operators can read from it.",
        why: "The secret store holds the keys to everything else. If it accepts connections from anywhere, one stolen login is enough to empty it.",
        ifMissed: "The most valuable target in your system is one phished password away from the internet.",
        example:
          "An operator's login is phished. Because the secret store accepts connections from anywhere, the attacker reads every key from their own computer.",
        gain: "Even with a stolen login, secrets can only be read from inside your private network.",
        owner: "Cloud lead",
        goodEnough:
          "Public network access is off, the store is reached through a private endpoint, and only the app's identity and a few named people can read secrets.",
        howOften: "Checked every quarter, during the access review.",
        proof: "The network settings showing public access off, and the list of who can read secrets.",
        onCloud: services(
          "Key Vault with a private endpoint (Azure Private Link)",
          "Secrets Manager through a VPC interface endpoint (AWS PrivateLink)",
          "Secret Manager inside a VPC Service Controls perimeter, reached through Private Service Connect",
        ),
      },
      {
        id: "rotation",
        title: "Keys and secrets are replaced on a schedule",
        summary:
          "Every secret and encryption key has an owner and an expiry date, and is replaced before it expires, automatically where possible (rotation).",
        why: "The longer a secret lives, the more places it has been copied to. Regular replacement limits how long a leak stays useful, and makes replacing one routine for the day you need it in a hurry.",
        ifMissed:
          "Keys stay valid for years, and the first replacement happens during an incident, when nobody knows what will break.",
        example:
          "A payment provider key was created at launch and never changed. When a former employee is suspected of misusing it, nobody can say what replacing it will break, so it stays valid for another week.",
        gain: "A leaked secret stops working on its own, and replacing one is a routine job, not an emergency.",
        note: "Keys you manage yourself (customer-managed keys) are only needed if the contract or a regulation requires them. Otherwise, the provider's default encryption is fine.",
        owner: "Security lead",
        goodEnough:
          "Every secret has an owner and an expiry of at most one year, and is rotated automatically where the service supports it. Deleted secrets can be recovered for a period (soft delete).",
        howOften: "Expiry dates checked every month. Each secret replaced at least once a year.",
        proof: "The list of secrets with owners and expiry dates, and the rotation history.",
        onCloud: services(
          "Key Vault rotation policies, with soft delete and purge protection",
          "Secrets Manager rotation, and AWS KMS key rotation",
          "Secret Manager rotation schedules, and Cloud KMS key rotation",
        ),
      },
    ],
  },
  {
    id: "database",
    group,
    title: "Make the database private",
    teaser: "Only the app, and a few named people, can reach customer data.",
    intro:
      "Next comes the database, where your customers' records live. Treat it as the most protected part of the system: only your app should talk to it.",
    outcome: "Your database is private.",
    points: [
      {
        id: "database-private-endpoint",
        title: "No public access, only a private endpoint",
        summary:
          "Public network access is turned off. The app reaches the database through a private endpoint inside your private network.",
        why: "A database with a public address can be found and attacked by anyone, however strong its password.",
        ifMissed:
          "Bots try to log in all day. A weak password, a leaked connection string, or an unpatched flaw is then enough for a breach.",
        example:
          "A database is opened to every address so a developer can connect from home. Its password was reused from test. A scanner finds it, and the customer table is downloaded overnight.",
        gain: "The database cannot be reached from the internet at all, so a leaked password alone is not enough.",
        owner: "Cloud lead",
        goodEnough:
          "Public network access is off, the database is reachable only through a private endpoint or private address, and only the app's network can connect.",
        howOften: "Blocked continuously by a guardrail. Reviewed every quarter.",
        proof: "The database network settings showing public access off, and its private endpoint.",
        onCloud: services(
          "Azure SQL Database or Azure Database for PostgreSQL, with a private endpoint",
          "Amazon RDS in private subnets, with public access turned off",
          "Cloud SQL with a private IP address only",
        ),
        avoid: services(
          "The setting that allows access from any Azure service, which also lets in other customers' resources",
          "Setting the database to publicly accessible",
          "Authorized networks that allow 0.0.0.0/0",
        ),
      },
      {
        id: "database-least-access",
        title: "The app and people get only the access they need",
        summary:
          "The app has its own database login with only the rights it needs. People get access by name, and only when their work requires it.",
        why: "If everything uses one all-powerful database login, any bug or leak anywhere in the system can read or delete everything.",
        ifMissed:
          "A bug that should expose one page's data can be used to delete whole tables, and nobody can tell which person ran a query.",
        example:
          "The app connects as the database administrator. A SQL injection bug that should have leaked one report lets an attacker delete the orders table.",
        gain: "A bug or a stolen login can only do what that one account was allowed to do.",
        owner: "Engineering lead",
        goodEnough:
          "The app has its own login with only the rights it needs, not the admin login. People sign in with their own named accounts, through the company login where the database supports it.",
        howOften: "Reviewed every quarter, during the access review.",
        proof: "The list of database logins and the rights each one has.",
        onCloud: services(
          "Microsoft Entra authentication for Azure SQL or PostgreSQL",
          "IAM database authentication for Amazon RDS",
          "IAM database authentication for Cloud SQL",
        ),
      },
      {
        id: "database-encrypted",
        title: "Data is encrypted at rest",
        summary:
          "The database storage and its backups are encrypted, so a copied disk or backup file cannot be read.",
        why: "HTTPS protects data while it moves. Encryption at rest protects it where it is stored, including disks, snapshots, and backups.",
        ifMissed:
          "Anyone who gets a copy of a disk or backup can open it, and large customers will ask about this before they sign.",
        example:
          "A large customer's security review asks whether data is encrypted at rest. The team finds the database was created without it, and on their service it can only be added by moving everything into a new database.",
        gain: "Stolen or misplaced copies of the data stay unreadable, and you can answer yes when customers ask.",
        note: "Many cloud databases turn this on by default. Check anyway, because some services only allow it when the database is created.",
        owner: "Cloud lead",
        goodEnough:
          "Storage, backups, and snapshots are encrypted, with the provider's managed keys at minimum, and connections to the database require TLS.",
        howOften: "Set when the database is created. Checked continuously by a guardrail.",
        proof: "The encryption settings of the database and its backups.",
        onCloud: services(
          "Transparent data encryption, on by default in Azure SQL",
          "Amazon RDS encryption with AWS KMS, chosen when the database is created",
          "Cloud SQL encryption, on by default",
        ),
      },
    ],
  },
  {
    id: "database-production",
    group,
    title: "Run the database for production",
    teaser: "The right tier and version, pooled connections, room to grow, and slow queries in view.",
    intro:
      "The database is private now. Next, set it up to run well for years: the right size class, connections that cannot run out, storage that cannot fill up, and a clear view of what is slow. The examples use PostgreSQL, but the same ideas apply to any database.",
    outcome: "Your database is set up to run well in production.",
    points: [
      {
        id: "database-tier",
        title: "The database uses a production tier and a supported version",
        summary:
          "The database runs on a general-purpose or memory-optimized size, never a burstable or shared-core one, on an engine version that still gets fixes, with the next upgrade planned.",
        why: "Database sizes that run on CPU credits slow down exactly when the load is highest, and some providers leave them out of their guarantees or standby options. Old versions stop getting security fixes, and some providers charge extra to keep running them.",
        ifMissed:
          "The database crawls at the busiest hour, the standby you counted on is not available on that tier, or a forced upgrade arrives at a bad time.",
        example:
          "A production database runs on a burstable size to save money. A large import uses up its CPU credits, and every page that reads from the database takes seconds to load for the rest of the day.",
        gain: "The database is as fast at its peak as it was in testing, and upgrades happen on your schedule.",
        note: "The providers say this themselves: Azure's Burstable tier offers no high-availability standby, AWS recommends its T classes only for development and test, and Cloud SQL's SLA does not cover shared-core machines.",
        owner: "Cloud lead",
        goodEnough:
          "A general-purpose size, or memory-optimized if the data used most is large. A supported major version, the extensions you need confirmed as supported, and the next major upgrade planned within a year.",
        howOften: "Checked before go-live, then every year when planning the upgrade.",
        proof: "The database tier, size, and version, and the dated upgrade plan.",
        onCloud: services(
          "Azure Database for PostgreSQL flexible server, on General Purpose or Memory Optimized",
          "Amazon RDS for PostgreSQL or Aurora PostgreSQL, on general-purpose (M) or memory-optimized (R) classes",
          "Cloud SQL for PostgreSQL, on dedicated-core machines",
        ),
        avoid: services(
          "The Burstable tier, and the retired Single Server",
          "T classes (db.t3, db.t4g), and versions past standard support, which move to paid Extended Support",
          "Shared-core machines (db-f1-micro, db-g1-small)",
        ),
      },
      {
        id: "connection-pooling",
        title: "Database connections are pooled and budgeted",
        summary:
          "The app reuses database connections through a pool, and even at the maximum number of app instances, the total stays below what the database allows.",
        why: "Each PostgreSQL connection uses memory on the server. When autoscaling adds instances, connections can run out long before the CPU does.",
        ifMissed:
          "At the busiest moment, new requests fail with 'too many connections', and adding app instances makes it worse.",
        example:
          "A sale doubles traffic, autoscaling doubles the app instances, and each new one opens its own connections. The database hits its limit, and checkout fails for every customer.",
        gain: "Traffic spikes add app instances without overwhelming the database.",
        owner: "Engineering lead",
        goodEnough:
          "Connections are pooled in the app, and go through a pooler when the app autoscales. At the maximum number of instances, the connections reaching the database stay below its limit, with room left for admins and maintenance.",
        howOften: "Set before go-live. Checked whenever the autoscaling limits change.",
        proof: "The pooler settings, and the connection budget at the maximum number of instances.",
        onCloud: services(
          "The built-in PgBouncer in Azure Database for PostgreSQL flexible server",
          "Amazon RDS Proxy",
          "PgBouncer next to Cloud SQL, or managed connection pooling where your edition offers it",
        ),
      },
      {
        id: "database-storage",
        title: "Storage cannot fill up, and maintenance runs at a set time",
        summary:
          "Database storage grows automatically, an alert fires well before it is full, disks are fast enough for the load, and the provider's maintenance runs in a window you chose.",
        why: "When database storage fills up, writes stop. Maintenance restarts are normal, but they should happen when few users are online, not at a time the provider picks.",
        ifMissed: "The app suddenly cannot save anything, or a patch restart lands in the middle of the working day.",
        example:
          "A logging table grows faster than expected. The database fills up on a Sunday, stops accepting writes, and no orders can be saved until someone adds space.",
        gain: "No surprise outages from a full disk or an unplanned restart.",
        note: "In the services listed here, storage can grow but never shrink, so let it grow as needed instead of buying far more up front.",
        owner: "Cloud lead",
        goodEnough:
          "Automatic storage growth is on, an alert fires at 80% full, disk speed (IOPS) covers the load test peak, and a maintenance window is set in the quietest hours.",
        howOften: "Set before go-live. The storage trend is reviewed every month.",
        proof: "The storage growth, alert, and maintenance window settings.",
        onCloud: services(
          "Storage autogrow and a custom maintenance window in flexible server",
          "RDS storage autoscaling on gp3, and the RDS maintenance window",
          "Automatic storage increases, and a maintenance window, in Cloud SQL",
        ),
        avoid: services(
          "Leaving storage autogrow off, because a nearly full server switches to read-only",
          "gp2 storage, where speed depends on size, instead of gp3",
          "Leaving the maintenance window unset",
        ),
      },
      {
        id: "query-insights",
        title: "Slow queries are visible",
        summary:
          "The database records query statistics and slow queries, so the team can see which queries take the most time.",
        why: "Most database slowdowns come from a few bad queries or a missing index. You can only fix what you can see.",
        ifMissed:
          "The team pays for a bigger database to hide one slow query, and the slowness comes back as the data grows.",
        example:
          "Pages slow down every afternoon. Query statistics show one report reading the whole orders table every minute, and a single index fixes it.",
        gain: "Slowness is fixed at its cause, not by paying for a bigger server.",
        note: "If reports or analytics put heavy load on the database, run them on a read-only copy (a read replica) instead.",
        owner: "Engineering lead",
        goodEnough:
          "Query statistics (pg_stat_statements) are on, queries slower than an agreed time are logged, and the slowest queries are reviewed every month.",
        howOften: "Always on. The slowest queries are reviewed every month.",
        proof: "The query statistics settings, and the latest list of slowest queries with the actions taken.",
        onCloud: services(
          "Query Store and Query Performance Insight in flexible server",
          "Amazon CloudWatch Database Insights",
          "Query insights in Cloud SQL",
        ),
      },
    ],
  },
  {
    id: "file-storage",
    group,
    title: "Make file storage private",
    teaser: "Each file opens only for the people it belongs to, and nothing gets lost.",
    intro:
      "If your app stores files, such as uploads, invoices, or reports, they go into file storage. These files are often more sensitive than the database: ID documents, contracts, photos.",
    onlyIf: "Only if your app stores files.",
    outcome: "Your files are private, and safe from loss.",
    points: [
      {
        id: "storage-private",
        title: "No public links, only a private endpoint",
        summary:
          "Public access is turned off, files have no public links, and the app reaches storage through a private endpoint.",
        why: "A storage link works for anyone who has it. Links get forwarded, logged, and guessed, and a public container can list every file in it.",
        ifMissed:
          "Anyone with a link, or a tool that searches for public storage, can download customer files without signing in.",
        example:
          "A storage container is made public so product images load easily. It also holds customers' ID scans, and a scanning tool lists and downloads all of them.",
        gain: "Files can be reached only through your app, never by a link alone.",
        owner: "Cloud lead",
        goodEnough:
          "Public access is blocked for the whole storage account or bucket, nothing in it is public, and the app reaches it through a private endpoint.",
        howOften: "Blocked continuously by a guardrail. Reviewed every quarter.",
        proof: "The storage settings showing public access blocked, and the private endpoint.",
        onCloud: services(
          "Blob Storage with anonymous access disabled, and a private endpoint",
          "Amazon S3 Block Public Access, with a VPC endpoint",
          "Cloud Storage public access prevention, with Private Service Connect",
        ),
        avoid: services(
          "Allowing anonymous blob access, even for one container",
          "Bucket policies or ACLs that grant access to everyone",
          "Granting access to allUsers or allAuthenticatedUsers",
        ),
      },
      {
        id: "storage-per-file-check",
        title: "The app checks who may open each file",
        summary:
          "When someone asks for a file, the app first checks that it belongs to them, then serves it or gives a link that expires within minutes.",
        why: "Being signed in is not the same as being allowed. One customer must never open another customer's file by changing a name or number in the address.",
        ifMissed: "Any signed-in user can download other customers' files by guessing or changing file names.",
        example:
          "Invoice addresses end in invoice-1042.pdf. A customer changes it to invoice-1041.pdf and downloads another company's invoice.",
        gain: "Each file is shown only to the people it belongs to, and shared links stop working quickly.",
        owner: "Engineering lead",
        goodEnough:
          "Every file request is checked against the signed-in user, and download links expire within 15 minutes.",
        howOften: "Checked with every change to file handling, and in the yearly penetration test.",
        proof: "The link expiry setting, and a test showing one user cannot open another user's file.",
        onCloud: services(
          "User delegation SAS links with a short expiry",
          "Amazon S3 presigned URLs with a short expiry",
          "Cloud Storage signed URLs with a short expiry",
        ),
      },
      {
        id: "storage-redundancy",
        title: "Files survive a zone failure and a mistake",
        summary:
          "File storage keeps copies in more than one zone, and deleted or overwritten files can be recovered for a while (soft delete and versioning).",
        why: "Files that users upload often cannot be recreated. Storage must survive a data center failure, and a bad script or a wrong delete must be reversible.",
        ifMissed:
          "A data center problem makes files unavailable, or a cleanup script deletes thousands of customer files with no way back.",
        example:
          "A cleanup job with a wrong path deletes every file under uploads/. With soft delete on, they are restored within the hour. Without it, they would be gone.",
        gain: "Neither a failed data center nor a bad command loses customer files.",
        owner: "Cloud lead",
        goodEnough:
          "Files are stored across zones, deleted and overwritten files can be recovered for at least 14 days, and nothing that cannot be recreated is kept in single-zone storage.",
        howOften: "Set when the storage is created. Checked every quarter.",
        proof: "The storage redundancy and recovery settings.",
        onCloud: services(
          "Zone-redundant storage (ZRS), with blob soft delete and versioning",
          "Amazon S3 Standard, which spans zones, with S3 Versioning",
          "Regional or multi-region Cloud Storage, with soft delete and Object Versioning",
        ),
        avoid: services(
          "Locally redundant storage (LRS), which keeps every copy in one data center",
          "S3 One Zone-IA for files that cannot be recreated",
          "Turning soft delete off to save on storage",
        ),
      },
      {
        id: "storage-malware-scan",
        title: "Uploads are scanned for malware",
        summary: "Files that users upload are scanned before your team or other customers open them.",
        onlyIf: "Only if users can upload files.",
        why: "Users can upload anything. A file that staff or other customers later open can carry malware.",
        ifMissed: "Your app becomes a way to deliver malware to your staff and customers, under your company's name.",
        example:
          "A user uploads an invoice that is really malware. A support agent opens it to help with a ticket, and their laptop is infected.",
        gain: "Dangerous files are caught before anyone opens them.",
        owner: "Engineering lead",
        goodEnough:
          "Every upload is scanned automatically, and infected files are blocked or moved aside before anyone can open them.",
        howOften: "On every upload. Tested every quarter.",
        proof: "The scanning settings, and a test with a harmless test file (EICAR) showing it is caught.",
        onCloud: services(
          "Malware scanning in Microsoft Defender for Storage",
          "Amazon GuardDuty Malware Protection for S3",
          "A scanner such as ClamAV on Cloud Run, triggered by each upload, following Google's published design",
        ),
      },
    ],
  },
  {
    id: "supporting-services",
    group,
    title: "Put supporting services on production tiers",
    teaser: "Cache, queue, email, and image registry, each on a tier that will not let you down.",
    intro:
      "Most apps soon need a few helpers: a cache, a queue for background work, a way to send email, and a registry for container images. Each one has a cheap tier that becomes a trap in production. Skip the ones you do not use.",
    outcome: "Every supporting service you use is ready for production.",
    points: [
      {
        id: "cache",
        title: "The cache has a replica",
        summary:
          "The cache, often Redis, keeps a copy in another zone that takes over on its own, on a tier with an uptime guarantee.",
        onlyIf: "Only if your app uses a cache.",
        why: "Once the cache holds sessions or takes load off the database, losing it is an outage. A cache with one node loses everything when that node restarts.",
        ifMissed: "A routine restart of the cache signs out every user, or sends all the traffic to the database at once.",
        example:
          "The provider patches a single-node cache at noon. Every user is signed out, and the load from the empty cache slows the database for an hour.",
        gain: "Cache restarts and failures pass without users noticing.",
        owner: "Engineering lead",
        goodEnough:
          "A replicated, zone-redundant cache on a tier with an SLA, reachable only from your private network. The app keeps working, more slowly, if the cache is empty.",
        howOften: "Set before go-live. Failover tested every year.",
        proof: "The cache tier and replication settings, and the result of the last failover test.",
        onCloud: services(
          "Azure Managed Redis, with high availability turned on",
          "Amazon ElastiCache with Multi-AZ replicas, or ElastiCache Serverless",
          "Memorystore for Redis on the Standard tier",
        ),
        avoid: services(
          "High availability turned off, and the Basic tier of Azure Cache for Redis, which is a single node with no SLA",
          "A single node with no replica",
          "The Basic tier, which has no replica and no SLA",
        ),
      },
      {
        id: "background-jobs",
        title: "Long work runs in the background",
        summary:
          "Exports, reports, bulk emails, and calls to slow outside services go into a queue and are handled by background workers, instead of keeping the user's request waiting.",
        onlyIf: "Only if your app has work that takes more than a few seconds.",
        why: "Platforms cut off long requests, users give up waiting, and their retries pile up. A queue lets the work finish reliably in the background, and tries again when something fails.",
        ifMissed:
          "Long requests are cut off halfway, users click again and start the same job twice, and failed work is lost without anyone knowing.",
        example:
          "A yearly report takes five minutes. The platform cuts the request off after about four, the user tries three more times, and the database runs four copies of the same heavy query.",
        gain: "Slow work finishes reliably, and the app stays fast for everyone else.",
        note: "Platforms cut long requests off: App Service after about 230 seconds, and an AWS Application Load Balancer or Azure Front Door after 60 seconds by default.",
        owner: "Engineering lead",
        goodEnough:
          "Work that takes more than a few seconds goes to a queue. Messages that keep failing go to a dead-letter queue that someone watches, and each job is safe to run twice.",
        howOften: "Designed before go-live. The dead-letter queue is checked every week.",
        proof: "The queue and dead-letter settings, and the alert on dead-letter messages.",
        onCloud: services(
          "Azure Service Bus on Standard, or Premium for private endpoints",
          "Amazon SQS, with a dead-letter queue",
          "Pub/Sub with a dead-letter topic, or Cloud Tasks",
        ),
        avoid: services(
          "The Service Bus Basic tier, which has no topics",
          "SQS queues with no dead-letter queue",
          "Pub/Sub subscriptions with no dead-letter topic",
        ),
      },
      {
        id: "email-sending",
        title: "Email goes through a proper sending service",
        summary:
          "The app sends email, such as sign-in links and receipts, through an email sending service, from your own domain, with SPF, DKIM, and DMARC set up.",
        onlyIf: "Only if your app sends email.",
        why: "Email sent straight from servers lands in spam or is blocked. A sending service looks after reputation, bounces, and complaints, and SPF, DKIM, and DMARC prove the email really comes from you.",
        ifMissed: "Password reset and sign-in emails land in spam or never arrive, and users cannot get into the app.",
        example:
          "On launch day, sign-up emails never arrive. The email account is still in the provider's test mode, which only sends to approved addresses, and getting out of it takes a day.",
        gain: "Important emails reach the inbox, and your domain's reputation stays clean.",
        note: "All three clouds limit outgoing email on port 25: Google Cloud always blocks it, AWS restricts it by default, and Azure blocks it on most subscription types. Send through the service's API or port 587 instead.",
        owner: "Engineering lead",
        goodEnough:
          "A sending service on your own domain, with SPF, DKIM, and DMARC passing, production sending limits approved before launch, and bounces and complaints monitored.",
        howOften: "Set before go-live. Bounce and complaint rates reviewed every month.",
        proof: "The domain checks, the approved sending limits, and the latest bounce and complaint rates.",
        onCloud: services(
          "Azure Communication Services Email",
          "Amazon Simple Email Service (SES), with production access",
          "A third-party email service, because Google Cloud has none of its own",
        ),
        avoid: services(
          "Sending straight from servers over port 25",
          "Going live while SES is still in its sandbox",
          "Sending straight from servers, which cannot use port 25",
        ),
      },
      {
        id: "container-registry",
        title: "Container images come from your own private registry",
        summary:
          "The images your app runs are stored, scanned, and pulled from a private registry in your cloud, including copies of the public base images you build on.",
        onlyIf: "Only if your app runs in containers.",
        why: "Pulling from public registries at release time ties your releases to someone else's limits and outages, and makes it harder to know exactly what is running.",
        ifMissed:
          "Releases fail when a public registry limits your downloads or goes down, and an image changed by someone else can reach production unnoticed.",
        example:
          "During an incident, the team needs to add instances fast. The new ones fail to start, because the public registry has hit its download limit for the shared address.",
        gain: "Releases and scaling depend only on your own cloud, and every running image is known and scanned.",
        owner: "Engineering lead",
        goodEnough:
          "Production pulls images only from a private registry in the same cloud, base images are copied there, images are scanned, and releases use a fixed version or digest, never 'latest'.",
        howOften: "Every release. Base image copies refreshed every month.",
        proof: "The registry settings, and release settings showing fixed image versions.",
        onCloud: services(
          "Azure Container Registry, on Premium for private endpoints",
          "Amazon ECR, with pull through cache for public images",
          "Artifact Registry, with remote repositories for public images",
        ),
        avoid: services(
          "Basic or Standard registries when you need a private endpoint",
          "Pulling from Docker Hub at release time",
          "The old Container Registry (gcr.io), which Google has retired",
        ),
      },
    ],
  },
  {
    id: "data-lifecycle",
    group,
    title: "Handle data through its whole life",
    teaser: "Data is kept only as long as needed, and deleted properly.",
    intro:
      "Data needs care for its whole life, not only while you use it. Decide how long each kind is kept, and how it is removed when its time is up or a customer asks.",
    outcome: "Data is kept only as long as it is needed.",
    points: [
      {
        id: "retention",
        title: "Each kind of data has a time limit",
        summary:
          "Records, files, logs, and backups each have a set time they are kept, and are removed automatically after that (retention).",
        why: "Data you no longer need still has to be protected, and can still leak. Privacy laws such as GDPR also say personal data must not be kept longer than needed.",
        ifMissed:
          "Old data piles up forever, storage costs grow, and a breach exposes years of records you never needed to keep.",
        example:
          "A breach exposes ten years of customer records, although the business only needed the last two. The fines and notices cover all ten years.",
        gain: "Less data to protect, lower storage costs, and a clear answer when a client asks how long you keep their data.",
        owner: "Engineering lead",
        goodEnough:
          "Every kind of data in the inventory has a time limit that matches the contract and the law, and removal is automatic wherever the platform allows it.",
        howOften: "Set for each kind of data. Reviewed every year.",
        proof: "The retention table, and the lifecycle and retention rules that enforce it.",
        onCloud: services(
          "Blob Storage lifecycle management, and Log Analytics retention settings",
          "Amazon S3 Lifecycle, and CloudWatch Logs retention",
          "Object Lifecycle Management, and Cloud Logging retention",
        ),
      },
      {
        id: "deletion",
        title: "Data can be deleted on request",
        summary:
          "When a customer or the client asks for their data to be deleted, the team can find it everywhere it lives, remove it, and confirm it is gone.",
        why: "Privacy laws give people the right to have their personal data deleted, and contracts often require it. You can only do this if you know every place the data lives.",
        ifMissed: "You promise deletion, but copies stay in old exports, test databases, and outside tools.",
        example:
          "A customer asks to be forgotten. Their record is removed from the database, but their details remain in a support tool and in exported spreadsheets, and they complain to the regulator.",
        gain: "You can carry out deletion requests within the legal deadline, and show that you did.",
        note: "Backups do not have to be edited. It is enough that they expire on schedule, and that deleted data is never restored back into use.",
        owner: "Engineering lead",
        goodEnough:
          "A written process finds and deletes one person's data in every system, including outside tools, within one month, and records each request.",
        howOften: "For every request. The process is tested every year.",
        proof: "The deletion process, and the log of requests with completion dates.",
      },
    ],
  },
  {
    id: "backups",
    group,
    title: "Back up data and set recovery targets",
    teaser: "If data is deleted or damaged, you can get it back in time.",
    intro:
      "Your system can now hold real data. Before users trust you with it, agree how long you could be down and how much you could lose, then make sure you can get the data back.",
    outcome: "You can get your data back, within the time you promised.",
    points: [
      {
        id: "recovery-targets",
        title: "Recovery targets are agreed",
        summary:
          "The business has agreed how long the app may be down after a disaster (RTO) and how much recent data it may lose (RPO).",
        why: "These two numbers decide how often you back up, how fast you must restore, and whether you need a second region. Without them, nobody knows whether your backups are good enough.",
        ifMissed:
          "Backups are left at the default settings, and during an outage the team learns the business expected something very different.",
        example:
          "Backups ran once a day, so up to 24 hours of orders could be lost. Sales had promised clients no more than one hour.",
        gain: "Backup and recovery are built to numbers everyone agreed, and you only promise clients what you can deliver.",
        owner: "Delivery lead, with the engineering lead",
        goodEnough:
          "Written targets for how long the app may be down (RTO) and how much data may be lost (RPO), signed off by the business and matching the contract.",
        howOften: "Reviewed every year, and when the contract changes.",
        proof: "The signed recovery targets.",
      },
      {
        id: "backups-protected",
        title: "Backups are automatic and cannot be deleted",
        summary:
          "The database, and file storage if you have it, are backed up automatically into a locked vault where nobody, not even an admin, can delete them early (immutable backups).",
        why: "Bad scripts, bugs, and attacks delete or damage data. A backup is the copy you return to, and attackers often go after it first, so it must be out of their reach.",
        ifMissed:
          "Lost data is gone for good, the newest copy turns out to be weeks old, or an attacker deletes the backups along with the data.",
        example:
          "Attackers use a stolen admin login to delete the backups first, then lock the database for ransom. The only copy left is a month-old export on a laptop.",
        gain: "Even an attacker with admin rights cannot take away your way back.",
        owner: "Cloud lead",
        goodEnough:
          "Backups run often enough to meet the agreed data loss target (RPO), are kept for at least 30 days, and are stored in a locked vault that production admins cannot delete.",
        howOften: "Automatic. Backup success checked every week.",
        proof: "The backup policy and lock settings, and the backup job history.",
        onCloud: services(
          "Azure Backup with soft delete and immutable vaults, plus point-in-time restore for databases",
          "AWS Backup with Vault Lock, plus Amazon RDS automated backups",
          "Backup and DR Service with backup vaults, plus Cloud SQL backups",
        ),
      },
      {
        id: "restore-tested",
        title: "A restore has been tested",
        summary: "Someone has restored a backup into a separate place and checked that the data came back.",
        why: "A backup you have never restored is a hope, not a plan. Restores fail for ordinary reasons: missing permissions, missing files, or steps nobody remembers.",
        ifMissed: "You discover the backup does not work on the worst possible day.",
        example:
          "Nightly backups ran for a year. On the first real restore, the team learns file storage was never included, and the database takes nine hours to restore instead of one.",
        gain: "You know the restore works and how long it takes, so you can give users an honest answer during an outage.",
        note: "A restore brings data back. Surviving the loss of a whole cloud region is a separate question, covered by the disaster recovery plan.",
        owner: "Cloud lead",
        goodEnough:
          "A full restore of the database, and file storage if you have it, into a separate environment, timed and checked against the recovery targets.",
        howOften: "Every six months, and after major changes to how data is stored.",
        proof: "The restore test record: the date, what was restored, how long it took, and the result.",
      },
    ],
  },
];
