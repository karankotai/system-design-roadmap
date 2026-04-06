import type { RoadmapNode } from "@/types";

export const roadmapNodes: RoadmapNode[] = [
  {
    id: "introduction",
    label: "Introduction",
    depth: 0,
    videos: [
      { title: "System Design Course for Beginners", url: "https://www.youtube.com/results?search_query=freeCodeCamp+system+design+for+beginners+Gaurav+Sen", channel: "freeCodeCamp" },
    ],
    articles: [],
  },
  {
    id: "what-is-sd",
    label: "What is System Design?",
    depth: 1,
    parentId: "introduction",
    videos: [
      { title: "What is System Design?", url: "https://www.youtube.com/results?search_query=Gaurav+Sen+what+is+system+design", channel: "Gaurav Sen" },
    ],
    articles: [
      { title: "System Design: Complete Guide with Patterns, Examples, and Techniques", url: "https://swimm.io/learn/system-design/system-design-complete-guide-with-patterns-examples-and-techniques" },
      { title: "A comprehensive guide to system design", url: "https://www.crio.do/blog/a-comprehensive-guide-to-system-design/" },
    ],
  },
  {
    id: "how-to-approach",
    label: "How to approach SD?",
    depth: 1,
    parentId: "introduction",
    videos: [
      { title: "System Design Interview – Step By Step Guide", url: "https://www.youtube.com/results?search_query=ByteByteGo+system+design+interview+step+by+step", channel: "ByteByteGo" },
      { title: "Intro to Architecture and Systems Design Interviews", url: "https://www.youtube.com/watch?v=ZgdS0EUmn70" },
    ],
    articles: [
      { title: "How to approach System Design?", url: "https://github.com/donnemartin/system-design-primer#how-to-approach-a-system-design-interview-question" },
      { title: "What are system design questions?", url: "https://www.hiredintech.com/system-design" },
      { title: "My System Design Template", url: "https://leetcode.com/discuss/career/229177/My-System-Design-Template" },
    ],
  },
  {
    id: "perf-vs-scale",
    label: "Performance vs Scalability",
    depth: 1,
    parentId: "introduction",
    videos: [
      { title: "Performance vs Scalability", url: "https://www.youtube.com/results?search_query=Gaurav+Sen+performance+vs+scalability+system+design", channel: "Gaurav Sen" },
    ],
    articles: [
      { title: "Scalability, Availability & Stability Patterns", url: "https://www.slideshare.net/jboner/scalability-availability-stability-patterns/" },
      { title: "A Word on Scalability", url: "https://www.allthingsdistributed.com/2006/03/a_word_on_scalability.html" },
      { title: "Performance vs Scalability", url: "https://blog.professorbeekums.com/performance-vs-scalability/" },
    ],
  },
  {
    id: "latency-vs-throughput",
    label: "Latency vs Throughput",
    depth: 1,
    parentId: "introduction",
    videos: [
      { title: "Latency vs Throughput — System Design", url: "https://www.youtube.com/results?search_query=ByteByteGo+latency+vs+throughput", channel: "ByteByteGo" },
      { title: "Latency and Throughput - MIT", url: "https://www.youtube.com/watch?v=3HIV4MnLGCw" },
    ],
    articles: [
      { title: "System Design: Latency vs Throughput", url: "https://cs.fyi/guide/latency-vs-throughput/" },
      { title: "Understanding Latency versus Throughput", url: "https://community.cadence.com/cadence_blogs_8/b/fv/posts/understanding-latency-vs-throughput" },
    ],
  },
  {
    id: "avail-vs-consistency",
    label: "Availability vs Consistency",
    depth: 1,
    parentId: "introduction",
    videos: [
      { title: "Consistency vs Availability", url: "https://www.youtube.com/results?search_query=Gaurav+Sen+consistency+vs+availability", channel: "Gaurav Sen" },
      { title: "CAP Theorem", url: "https://www.youtube.com/watch?v=_RbsFXWRZ10&t=1s" },
    ],
    articles: [
      { title: "CAP FAQ", url: "https://github.com/henryr/cap-faq" },
      { title: "CAP Theorem Revisited", url: "https://robertgreiner.com/cap-theorem-revisited/" },
      { title: "A plain english introduction to CAP Theorem", url: "http://ksat.me/a-plain-english-introduction-to-cap-theorem" },
    ],
  },
  {
    id: "cap-theorem",
    label: "CAP Theorem",
    depth: 2,
    parentId: "avail-vs-consistency",
    videos: [
      { title: "CAP Theorem Simplified", url: "https://www.youtube.com/results?search_query=ByteByteGo+CAP+theorem+simplified", channel: "ByteByteGo" },
      { title: "The CAP theorem", url: "https://www.youtube.com/watch?v=k-Yaq8AHlFA" },
    ],
    articles: [
      { title: "CAP FAQ", url: "https://github.com/henryr/cap-faq" },
      { title: "CAP theorem revisited", url: "http://robertgreiner.com/2014/08/cap-theorem-revisited/" },
      { title: "A plain english introduction to CAP theorem", url: "http://ksat.me/a-plain-english-introduction-to-cap-theorem" },
    ],
  },
  {
    id: "consistency-patterns",
    label: "Consistency Patterns",
    depth: 1,
    parentId: "introduction",
    videos: [
      { title: "Consistency Patterns in Distributed Systems", url: "https://www.youtube.com/results?search_query=Gaurav+Sen+consistency+patterns+distributed+systems", channel: "Gaurav Sen" },
    ],
    articles: [
      { title: "Consistency Patterns in Distributed Systems", url: "https://cs.fyi/guide/consistency-patterns-week-strong-eventual/" },
    ],
  },
  {
    id: "weak-consistency",
    label: "Weak Consistency",
    depth: 2,
    parentId: "consistency-patterns",
    videos: [],
    articles: [
      { title: "Consistency Patterns in Distributed Systems", url: "https://cs.fyi/guide/consistency-patterns-week-strong-eventual/" },
    ],
  },
  {
    id: "eventual-consistency",
    label: "Eventual Consistency",
    depth: 2,
    parentId: "consistency-patterns",
    videos: [],
    articles: [
      { title: "Consistency Patterns in Distributed Systems", url: "https://cs.fyi/guide/consistency-patterns-week-strong-eventual/" },
    ],
  },
  {
    id: "strong-consistency",
    label: "Strong Consistency",
    depth: 2,
    parentId: "consistency-patterns",
    videos: [],
    articles: [
      { title: "Consistency Patterns in Distributed Systems", url: "https://cs.fyi/guide/consistency-patterns-week-strong-eventual/" },
    ],
  },
  {
    id: "availability-patterns",
    label: "Availability Patterns",
    depth: 1,
    parentId: "introduction",
    videos: [
      { title: "Availability Patterns — Failover & Replication", url: "https://www.youtube.com/results?search_query=ByteByteGo+availability+patterns+failover+replication", channel: "ByteByteGo" },
      { title: "Design Patterns for High Availability: What gets you 99.999% uptime?", url: "https://www.youtube.com/watch?v=LdvduBxZRLs" },
    ],
    articles: [
      { title: "High Availability in System Design – 15 Strategies for Always-On Systems", url: "https://www.designgurus.io/blog/high-availability-system-design-basics" },
      { title: "System Design: Availability Patterns", url: "https://dev.to/decoders_lord/system-design-availability-patterns-104i" },
    ],
  },
  {
    id: "fail-over",
    label: "Fail-Over",
    depth: 2,
    parentId: "availability-patterns",
    videos: [],
    articles: [
      { title: "Fail Over", url: "https://github.com/donnemartin/system-design-primer?tab=readme-ov-file#fail-over" },
      { title: "Active-Passive vs. Active-Active Failover", url: "https://www.serverion.com/uncategorized/active-passive-vs-active-active-failover/" },
    ],
  },
  {
    id: "replication-ap",
    label: "Replication",
    depth: 2,
    parentId: "availability-patterns",
    videos: [],
    articles: [
      { title: "Replication: Availability Pattern", url: "https://github.com/donnemartin/system-design-primer#replication" },
      { title: "Database Replication Introduction: Types and Advantages", url: "https://www.enjoyalgorithms.com/blog/introduction-to-database-replication-system-design" },
    ],
  },
  {
    id: "avail-in-numbers",
    label: "Availability in Numbers",
    depth: 2,
    parentId: "availability-patterns",
    videos: [],
    articles: [
      { title: "Availability in System Design", url: "https://www.enjoyalgorithms.com/blog/availability-system-design-concept/" },
      { title: "Uptime calculator: How much downtime corresponds to 99.9 % uptime", url: "https://uptime.is/" },
    ],
  },
  {
    id: "background-jobs",
    label: "Background Jobs",
    depth: 1,
    parentId: "introduction",
    videos: [
      { title: "Background Jobs & Task Queues", url: "https://www.youtube.com/results?search_query=Gaurav+Sen+background+jobs+task+queues", channel: "Gaurav Sen" },
    ],
    articles: [
      { title: "Background Jobs - Best Practices", url: "https://learn.microsoft.com/en-us/azure/architecture/best-practices/background-jobs" },
    ],
  },
  {
    id: "event-driven",
    label: "Event-Driven",
    depth: 2,
    parentId: "background-jobs",
    videos: [],
    articles: [
      { title: "Background Jobs - Event Driven Triggers", url: "https://learn.microsoft.com/en-us/azure/architecture/best-practices/background-jobs#event-driven-triggers" },
    ],
  },
  {
    id: "schedule-driven",
    label: "Schedule Driven",
    depth: 2,
    parentId: "background-jobs",
    videos: [],
    articles: [
      { title: "Schedule Driven - Background Jobs", url: "https://learn.microsoft.com/en-us/azure/architecture/best-practices/background-jobs#schedule-driven-triggers" },
    ],
  },
  {
    id: "returning-results",
    label: "Returning Results",
    depth: 2,
    parentId: "background-jobs",
    videos: [],
    articles: [
      { title: "Returning Results - Background Jobs", url: "https://learn.microsoft.com/en-us/azure/architecture/best-practices/background-jobs#returning-results" },
    ],
  },
  {
    id: "dns",
    label: "Domain Name System",
    depth: 0,
    videos: [
      { title: "DNS — How Domain Name System Works", url: "https://www.youtube.com/results?search_query=ByteByteGo+DNS+how+domain+name+system+works", channel: "ByteByteGo" },
      { title: "DNS in 100 Seconds", url: "https://www.youtube.com/watch?v=72snZctFFtA", channel: "Fireship" },
    ],
    articles: [
      { title: "Getting started with Domain Name System", url: "https://github.com/donnemartin/system-design-primer#domain-name-system" },
      { title: "What is DNS?", url: "https://www.cloudflare.com/learning/dns/what-is-dns/" },
      { title: "Latency Based", url: "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy.html#routing-policy-latency" },
      { title: "Geolocation Based", url: "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy.html#routing-policy-geo" },
      { title: "Weighted Round Robin", url: "https://www.jscape.com/blog/load-balancing-algorithms" },
    ],
  },
  {
    id: "cdn",
    label: "Content Delivery Networks",
    depth: 0,
    videos: [
      { title: "What is a CDN? How Does It Work?", url: "https://www.youtube.com/results?search_query=ByteByteGo+CDN+content+delivery+network", channel: "ByteByteGo" },
    ],
    articles: [
      { title: "Introduction to CDNs", url: "https://github.com/donnemartin/system-design-primer#content-delivery-network" },
      { title: "The Differences Between Push And Pull CDNs", url: "http://www.travelblogadvice.com/technical/the-differences-between-push-and-pull-cdns/" },
      { title: "Brief about Content delivery network", url: "https://en.wikipedia.org/wiki/Content_delivery_network" },
    ],
  },
  {
    id: "push-cdns",
    label: "Push CDNs",
    depth: 1,
    parentId: "cdn",
    videos: [],
    articles: [
      { title: "Introduction to CDNs", url: "https://github.com/donnemartin/system-design-primer#content-delivery-network" },
    ],
  },
  {
    id: "pull-cdns",
    label: "Pull CDNs",
    depth: 1,
    parentId: "cdn",
    videos: [],
    articles: [
      { title: "Introduction to CDNs", url: "https://github.com/donnemartin/system-design-primer#content-delivery-network" },
      { title: "The Differences Between Push And Pull CDNs", url: "http://www.travelblogadvice.com/technical/the-differences-between-push-and-pull-cdns/" },
    ],
  },
  {
    id: "load-balancers",
    label: "Load Balancers",
    depth: 0,
    videos: [
      { title: "Load Balancers Explained", url: "https://www.youtube.com/results?search_query=ByteByteGo+load+balancer+explained", channel: "ByteByteGo" },
    ],
    articles: [
      { title: "Scalability", url: "https://cs.fyi/guide/scalability-for-dummies" },
      { title: "NGINX Architecture", url: "https://www.nginx.com/blog/inside-nginx-how-we-designed-for-performance-scale/" },
      { title: "HAProxy Architecture Guide", url: "http://www.haproxy.org/download/1.2/doc/architecture.txt" },
    ],
  },
  {
    id: "lb-vs-rp",
    label: "LB vs Reverse Proxy",
    depth: 1,
    parentId: "load-balancers",
    videos: [],
    articles: [
      { title: "Reverse Proxy vs Load Balancer", url: "https://www.nginx.com/resources/glossary/reverse-proxy-vs-load-balancer/" },
      { title: "NGINX Architecture", url: "https://www.nginx.com/blog/inside-nginx-how-we-designed-for-performance-scale/" },
      { title: "HAProxy Architecture Guide", url: "http://www.haproxy.org/download/1.2/doc/architecture.txt" },
      { title: "Reverse Proxy", url: "https://en.wikipedia.org/wiki/Reverse_proxy" },
    ],
  },
  {
    id: "lb-algorithms",
    label: "Load Balancing Algorithms",
    depth: 1,
    parentId: "load-balancers",
    videos: [
      { title: "6 Load Balancing Algorithms", url: "https://www.youtube.com/results?search_query=ByteByteGo+6+load+balancing+algorithms", channel: "ByteByteGo" },
    ],
    articles: [
      { title: "Types of Load Balancing Algorithms", url: "https://www.cloudflare.com/learning/performance/types-of-load-balancing-algorithms/" },
    ],
  },
  {
    id: "layer7-lb",
    label: "Layer 7 Load Balancing",
    depth: 1,
    parentId: "load-balancers",
    videos: [],
    articles: [],
  },
  {
    id: "layer4-lb",
    label: "Layer 4 Load Balancing",
    depth: 1,
    parentId: "load-balancers",
    videos: [],
    articles: [
      { title: "Layer 4 Load Balancing", url: "https://www.f5.com/glossary/layer-4-load-balancing" },
    ],
  },
  {
    id: "horizontal-scaling",
    label: "Horizontal Scaling",
    depth: 1,
    parentId: "load-balancers",
    videos: [
      { title: "Horizontal vs Vertical Scaling", url: "https://www.youtube.com/results?search_query=Gaurav+Sen+horizontal+vs+vertical+scaling", channel: "Gaurav Sen" },
    ],
    articles: [],
  },
  {
    id: "application-layer",
    label: "Application Layer",
    depth: 0,
    videos: [
      { title: "Monolith vs Microservices", url: "https://www.youtube.com/results?search_query=Fireship+microservices+vs+monolith", channel: "Fireship" },
    ],
    articles: [
      { title: "Intro to architecting systems for scale", url: "http://lethain.com/introduction-to-architecting-systems-for-scale/#platform_layer" },
    ],
  },
  {
    id: "microservices",
    label: "Microservices",
    depth: 1,
    parentId: "application-layer",
    videos: [
      { title: "Microservices Explained in 5 Minutes", url: "https://www.youtube.com/results?search_query=ByteByteGo+microservices+explained", channel: "ByteByteGo" },
    ],
    articles: [
      { title: "Introduction to Microservices", url: "https://aws.amazon.com/microservices/" },
      { title: "Microservices - Wikipedia", url: "https://en.wikipedia.org/wiki/Microservices" },
      { title: "Microservices", url: "https://martinfowler.com/articles/microservices.html" },
    ],
  },
  {
    id: "service-discovery",
    label: "Service Discovery",
    depth: 1,
    parentId: "application-layer",
    videos: [],
    articles: [
      { title: "Intro to Service Discovery", url: "https://github.com/donnemartin/system-design-primer#Service-Discovery" },
      { title: "What is Service-oriented architecture?", url: "https://en.wikipedia.org/wiki/Service-oriented_architecture" },
    ],
  },
  {
    id: "databases",
    label: "Databases",
    depth: 0,
    videos: [
      { title: "7 Database Paradigms", url: "https://www.youtube.com/watch?v=W2Z7fbCLSTw", channel: "Fireship" },
      { title: "Scaling up to your first 10 million users", url: "https://www.youtube.com/watch?v=kKjm4ehYiMs" },
    ],
    articles: [],
  },
  {
    id: "sql-vs-nosql",
    label: "SQL vs NoSQL",
    depth: 1,
    parentId: "databases",
    videos: [
      { title: "SQL vs NoSQL — Which to Use?", url: "https://www.youtube.com/watch?v=ZS_kXvOeQ5Y", channel: "Fireship" },
    ],
    articles: [
      { title: "SQL vs NoSQL: The Differences", url: "https://www.sitepoint.com/sql-vs-nosql-differences/" },
      { title: "SQL vs. NoSQL Databases: What’s the Difference?", url: "https://www.ibm.com/blog/sql-vs-nosql/" },
      { title: "NoSQL vs. SQL Databases", url: "https://www.mongodb.com/nosql-explained/nosql-vs-sql" },
    ],
  },
  {
    id: "replication-db",
    label: "Replication",
    depth: 1,
    parentId: "databases",
    videos: [
      { title: "Master-Slave Replication Explained", url: "https://www.youtube.com/results?search_query=Gaurav+Sen+database+replication+master+slave", channel: "Gaurav Sen" },
    ],
    articles: [
      { title: "Replication: Availability Pattern", url: "https://github.com/donnemartin/system-design-primer#replication" },
      { title: "Database Replication Introduction: Types and Advantages", url: "https://www.enjoyalgorithms.com/blog/introduction-to-database-replication-system-design" },
    ],
  },
  {
    id: "sharding",
    label: "Sharding",
    depth: 1,
    parentId: "databases",
    videos: [
      { title: "Database Sharding Explained", url: "https://www.youtube.com/results?search_query=ByteByteGo+database+sharding+explained", channel: "ByteByteGo" },
    ],
    articles: [
      { title: "The coming of the Shard", url: "http://highscalability.com/blog/2009/8/6/an-unorthodox-approach-to-database-design-the-coming-of-the.html" },
      { title: "Shard (database architecture)", url: "https://en.wikipedia.org/wiki/Shard_(database_architecture" },
    ],
  },
  {
    id: "federation",
    label: "Federation",
    depth: 1,
    parentId: "databases",
    videos: [],
    articles: [],
  },
  {
    id: "denormalization",
    label: "Denormalization",
    depth: 1,
    parentId: "databases",
    videos: [],
    articles: [
      { title: "Denormalization", url: "https://en.wikipedia.org/wiki/Denormalization" },
    ],
  },
  {
    id: "sql-tuning",
    label: "SQL Tuning",
    depth: 1,
    parentId: "databases",
    videos: [],
    articles: [
      { title: "Query Optimization for Mere Humans in PostgreSQL", url: "https://towardsdatascience.com/query-optimization-for-mere-humans-in-postgresql-875ab864390a/" },
    ],
  },
  {
    id: "key-value-store",
    label: "Key-Value Store",
    depth: 1,
    parentId: "databases",
    videos: [
      { title: "Design a Key-Value Store", url: "https://www.youtube.com/results?search_query=ByteByteGo+design+key+value+store", channel: "ByteByteGo" },
    ],
    articles: [
      { title: "Key–value database", url: "https://en.wikipedia.org/wiki/Key%E2%80%93value_database" },
      { title: "What are the disadvantages of using a key/value table?", url: "https://stackoverflow.com/questions/4056093/what-are-the-disadvantages-of-using-a-key-value-table-over-nullable-columns-or" },
    ],
  },
  {
    id: "document-store",
    label: "Document Store",
    depth: 1,
    parentId: "databases",
    videos: [],
    articles: [
      { title: "Document-oriented database", url: "https://en.wikipedia.org/wiki/Document-oriented_database" },
    ],
  },
  {
    id: "wide-column-store",
    label: "Wide Column Store",
    depth: 1,
    parentId: "databases",
    videos: [],
    articles: [
      { title: "Bigtable architecture", url: "https://www.read.seas.harvard.edu/~kohler/class/cs239-w08/chang06bigtable.pdf" },
    ],
  },
  {
    id: "graph-databases",
    label: "Graph Databases",
    depth: 1,
    parentId: "databases",
    videos: [
      { title: "Introduction to NoSQL", url: "https://www.youtube.com/watch?v=qI_g07C_Q5I" },
    ],
    articles: [
      { title: "Graph database", url: "https://en.wikipedia.org/wiki/Graph_database" },
    ],
  },
  {
    id: "caching",
    label: "Caching",
    depth: 0,
    videos: [
      { title: "Caching Pitfalls Every Developer Should Know", url: "https://www.youtube.com/results?search_query=ByteByteGo+caching+pitfalls+every+developer", channel: "ByteByteGo" },
    ],
    articles: [
      { title: "Caching Strategies", url: "https://medium.com/@mmoshikoo/cache-strategies-996e91c80303" },
    ],
  },
  {
    id: "refresh-ahead",
    label: "Refresh Ahead",
    depth: 1,
    parentId: "caching",
    videos: [],
    articles: [
      { title: "From cache to in-memory data grid", url: "http://www.slideshare.net/tmatyashovsky/from-cache-to-in-memory-data-grid-introduction-to-hazelcast" },
      { title: "Caching Strategy: Refresh Ahead Pattern", url: "https://www.enjoyalgorithms.com/blog/refresh-ahead-caching-pattern" },
    ],
  },
  {
    id: "write-behind",
    label: "Write-behind",
    depth: 1,
    parentId: "caching",
    videos: [],
    articles: [
      { title: "Scalability, availability, stability, patterns", url: "http://www.slideshare.net/jboner/scalability-availability-stability-patterns/" },
    ],
  },
  {
    id: "write-through",
    label: "Write-through",
    depth: 1,
    parentId: "caching",
    videos: [],
    articles: [
      { title: "Scalability, availability, stability, patterns", url: "http://www.slideshare.net/jboner/scalability-availability-stability-patterns/" },
    ],
  },
  {
    id: "cache-aside",
    label: "Cache Aside",
    depth: 1,
    parentId: "caching",
    videos: [
      { title: "Caching Strategies Explained", url: "https://www.youtube.com/results?search_query=ByteByteGo+caching+strategies+explained", channel: "ByteByteGo" },
    ],
    articles: [
      { title: "Cache-Aside pattern", url: "https://learn.microsoft.com/en-us/azure/architecture/patterns/cache-aside" },
    ],
  },
  {
    id: "client-caching",
    label: "Client Caching",
    depth: 1,
    parentId: "caching",
    videos: [],
    articles: [
      { title: "HTTP Caching", url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Caching" },
    ],
  },
  {
    id: "cdn-caching",
    label: "CDN Caching",
    depth: 1,
    parentId: "caching",
    videos: [],
    articles: [],
  },
  {
    id: "web-server-caching",
    label: "Web Server Caching",
    depth: 1,
    parentId: "caching",
    videos: [],
    articles: [],
  },
  {
    id: "database-caching",
    label: "Database Caching",
    depth: 1,
    parentId: "caching",
    videos: [],
    articles: [
      { title: "Database Caching", url: "https://aws.amazon.com/caching/database-caching/" },
      { title: "Introduction to database caching", url: "https://www.prisma.io/dataguide/managing-databases/introduction-database-caching" },
      { title: "Database Caching Strategies", url: "https://medium.com/@sesmiat/database-caching-strategies-f5e40c3c9b74" },
    ],
  },
  {
    id: "application-caching",
    label: "Application Caching",
    depth: 1,
    parentId: "caching",
    videos: [],
    articles: [
      { title: "Intro to Application Caching", url: "https://github.com/donnemartin/system-design-primer#application-caching" },
    ],
  },
  {
    id: "asynchronism",
    label: "Asynchronism",
    depth: 0,
    videos: [
      { title: "Message Queues — System Design", url: "https://www.youtube.com/results?search_query=Gaurav+Sen+message+queues+system+design", channel: "Gaurav Sen" },
      { title: "It's all a numbers game", url: "https://www.youtube.com/watch?v=1KRYH75wgy4" },
    ],
    articles: [
      { title: "Patterns for microservices - Sync vs Async", url: "https://medium.com/inspiredbrilliance/patterns-for-microservices-e57a2d71ff9e" },
      { title: "Applying back pressure when overloaded", url: "http://mechanical-sympathy.blogspot.com/2012/05/apply-back-pressure-when-overloaded.html" },
      { title: "Little's law", url: "https://en.wikipedia.org/wiki/Little%27s_law" },
      { title: "What is the difference between a message queue and a task queue?", url: "https://www.quora.com/What-is-the-difference-between-a-message-queue-and-a-task-queue-Why-would-a-task-queue-require-a-message-broker-like-RabbitMQ-Redis-Celery-or-IronMQ-to-function" },
    ],
  },
  {
    id: "back-pressure",
    label: "Back Pressure",
    depth: 1,
    parentId: "asynchronism",
    videos: [
      { title: "Back Pressure — Scalability Concept", url: "https://www.youtube.com/results?search_query=Gaurav+Sen+back+pressure+scalability", channel: "Gaurav Sen" },
    ],
    articles: [],
  },
  {
    id: "task-queues",
    label: "Task Queues",
    depth: 1,
    parentId: "asynchronism",
    videos: [],
    articles: [
      { title: "Celery - Distributed Task Queue", url: "https://docs.celeryq.dev/en/stable/" },
    ],
  },
  {
    id: "message-queues",
    label: "Message Queues",
    depth: 1,
    parentId: "asynchronism",
    videos: [
      { title: "Kafka in 100 Seconds", url: "https://www.youtube.com/watch?v=OtDxDvCpPL4", channel: "Fireship" },
    ],
    articles: [
      { title: "What is Redis?", url: "https://redis.io/" },
      { title: "RabbitMQ in Message Queues", url: "https://www.rabbitmq.com/" },
      { title: "Overview of Amazon SQS", url: "https://aws.amazon.com/sqs/" },
      { title: "Apache Kafka", url: "https://kafka.apache.org/" },
      { title: "RabbitMQ for beginners", url: "https://www.cloudamqp.com/blog/part1-rabbitmq-for-beginners-what-is-rabbitmq.html" },
    ],
  },
  {
    id: "idempotent-operations",
    label: "Idempotent Operations",
    depth: 0,
    videos: [
      { title: "Idempotency — What It Is and Why It Matters", url: "https://www.youtube.com/results?search_query=ByteByteGo+idempotency+what+why", channel: "ByteByteGo" },
    ],
    articles: [
      { title: "What is an idempotent operation?", url: "https://stackoverflow.com/questions/1077412/what-is-an-idempotent-operation" },
      { title: "Overview of Idempotent Operation", url: "https://www.baeldung.com/cs/idempotent-operations" },
    ],
  },
  {
    id: "communication",
    label: "Communication",
    depth: 0,
    videos: [
      { title: "HTTP vs WebSocket vs gRPC", url: "https://www.youtube.com/results?search_query=ByteByteGo+HTTP+vs+WebSocket+vs+gRPC", channel: "ByteByteGo" },
    ],
    articles: [],
  },
  {
    id: "http",
    label: "HTTP",
    depth: 1,
    parentId: "communication",
    videos: [
      { title: "HTTP in 100 Seconds", url: "https://www.youtube.com/results?search_query=Fireship+HTTP+in+100+seconds", channel: "Fireship" },
    ],
    articles: [
      { title: "Everything you need to know about HTTP", url: "https://cs.fyi/guide/http-in-depth" },
      { title: "What Is HTTP?", url: "https://www.nginx.com/resources/glossary/http/" },
      { title: "What is the difference between HTTP protocol and TCP protocol?", url: "https://www.quora.com/What-is-the-difference-between-HTTP-protocol-and-TCP-protocol" },
    ],
  },
  {
    id: "tcp",
    label: "TCP",
    depth: 1,
    parentId: "communication",
    videos: [],
    articles: [
      { title: "What Is TCP?", url: "https://github.com/donnemartin/system-design-primer#transmission-control-protocol-tcp" },
      { title: "What is the difference between HTTP protocol and TCP protocol?", url: "https://www.quora.com/What-is-the-difference-between-HTTP-protocol-and-TCP-protocol" },
      { title: "Networking for game programming", url: "http://gafferongames.com/networking-for-game-programmers/udp-vs-tcp/" },
      { title: "Key differences between TCP and UDP protocols", url: "http://www.cyberciti.biz/faq/key-differences-between-tcp-and-udp-protocols/" },
      { title: "Difference between TCP and UDP", url: "http://stackoverflow.com/questions/5970383/difference-between-tcp-and-udp" },
      { title: "Transmission control protocol", url: "https://en.wikipedia.org/wiki/Transmission_Control_Protocol" },
      { title: "User datagram protocol", url: "https://en.wikipedia.org/wiki/User_Datagram_Protocol" },
      { title: "Scaling memcache at Facebook", url: "http://www.cs.bu.edu/~jappavoo/jappavoo.github.com/451/papers/memcache-fb.pdf" },
    ],
  },
  {
    id: "udp",
    label: "UDP",
    depth: 1,
    parentId: "communication",
    videos: [],
    articles: [
      { title: "Networking for game programming", url: "http://gafferongames.com/networking-for-game-programmers/udp-vs-tcp/" },
      { title: "Key differences between TCP and UDP protocols", url: "http://www.cyberciti.biz/faq/key-differences-between-tcp-and-udp-protocols/" },
      { title: "Difference between TCP and UDP", url: "http://stackoverflow.com/questions/5970383/difference-between-tcp-and-udp" },
      { title: "Transmission control protocol", url: "https://en.wikipedia.org/wiki/Transmission_Control_Protocol" },
      { title: "User datagram protocol", url: "https://en.wikipedia.org/wiki/User_Datagram_Protocol" },
      { title: "Scaling memcache at Facebook", url: "http://www.cs.bu.edu/~jappavoo/jappavoo.github.com/451/papers/memcache-fb.pdf" },
    ],
  },
  {
    id: "rpc",
    label: "RPC",
    depth: 1,
    parentId: "communication",
    videos: [],
    articles: [
      { title: "What Is RPC?", url: "https://github.com/donnemartin/system-design-primer#remote-procedure-call-rpc" },
    ],
  },
  {
    id: "rest",
    label: "REST",
    depth: 1,
    parentId: "communication",
    videos: [
      { title: "RESTful APIs in 100 Seconds", url: "https://www.youtube.com/watch?v=-MTSQjw5DrM", channel: "Fireship" },
    ],
    articles: [
      { title: "What Is REST?", url: "https://github.com/donnemartin/system-design-primer#representational-state-transfer-rest" },
      { title: "What are the drawbacks of using RESTful APIs?", url: "https://www.quora.com/What-are-the-drawbacks-of-using-RESTful-APIs" },
    ],
  },
  {
    id: "grpc",
    label: "gRPC",
    depth: 1,
    parentId: "communication",
    videos: [
      { title: "What is RPC? gRPC Introduction", url: "https://www.youtube.com/watch?v=gnchfOojMk4", channel: "ByteByteGo" },
    ],
    articles: [
      { title: "What Is gRPC?", url: "https://www.wallarm.com/what/the-concept-of-grpc" },
    ],
  },
  {
    id: "graphql",
    label: "GraphQL",
    depth: 1,
    parentId: "communication",
    videos: [
      { title: "GraphQL in 100 Seconds", url: "https://www.youtube.com/watch?v=eIQh02xuVw4", channel: "Fireship" },
    ],
    articles: [
      { title: "GraphQL Server", url: "https://www.howtographql.com/basics/3-big-picture/" },
      { title: "What is GraphQL?", url: "https://www.redhat.com/en/topics/api/what-is-graphql" },
    ],
  },
  {
    id: "perf-antipatterns",
    label: "Performance Antipatterns",
    depth: 0,
    videos: [
      { title: "Cloud Performance Anti-Patterns", url: "https://www.youtube.com/results?search_query=Microsoft+Azure+cloud+performance+anti+patterns", channel: "Microsoft Azure" },
    ],
    articles: [
      { title: "Performance antipatterns for cloud applications", url: "https://learn.microsoft.com/en-us/azure/architecture/antipatterns/" },
    ],
  },
  {
    id: "busy-database",
    label: "Busy Database",
    depth: 1,
    parentId: "perf-antipatterns",
    videos: [],
    articles: [
      { title: "Busy Database antipattern", url: "https://learn.microsoft.com/en-us/azure/architecture/antipatterns/busy-database/" },
    ],
  },
  {
    id: "busy-frontend",
    label: "Busy Frontend",
    depth: 1,
    parentId: "perf-antipatterns",
    videos: [],
    articles: [
      { title: "Busy Front End antipattern", url: "https://learn.microsoft.com/en-us/azure/architecture/antipatterns/busy-front-end/" },
    ],
  },
  {
    id: "chatty-io",
    label: "Chatty I/O",
    depth: 1,
    parentId: "perf-antipatterns",
    videos: [],
    articles: [
      { title: "Chatty I/O antipattern", url: "https://learn.microsoft.com/en-us/azure/architecture/antipatterns/chatty-io/" },
    ],
  },
  {
    id: "extraneous-fetching",
    label: "Extraneous Fetching",
    depth: 1,
    parentId: "perf-antipatterns",
    videos: [],
    articles: [
      { title: "Extraneous Fetching antipattern", url: "https://learn.microsoft.com/en-us/azure/architecture/antipatterns/extraneous-fetching/" },
    ],
  },
  {
    id: "improper-instantiation",
    label: "Improper Instantiation",
    depth: 1,
    parentId: "perf-antipatterns",
    videos: [],
    articles: [
      { title: "Improper Instantiation antipattern", url: "https://learn.microsoft.com/en-us/azure/architecture/antipatterns/improper-instantiation/" },
    ],
  },
  {
    id: "monolithic-persistence",
    label: "Monolithic Persistence",
    depth: 1,
    parentId: "perf-antipatterns",
    videos: [],
    articles: [
      { title: "Monolithic Persistence antipattern", url: "https://learn.microsoft.com/en-us/azure/architecture/antipatterns/monolithic-persistence/" },
    ],
  },
  {
    id: "no-caching",
    label: "No Caching",
    depth: 1,
    parentId: "perf-antipatterns",
    videos: [],
    articles: [
      { title: "No Caching antipattern", url: "https://learn.microsoft.com/en-us/azure/architecture/antipatterns/no-caching/" },
    ],
  },
  {
    id: "noisy-neighbor",
    label: "Noisy Neighbor",
    depth: 1,
    parentId: "perf-antipatterns",
    videos: [],
    articles: [
      { title: "Noisy Neighbor antipattern", url: "https://learn.microsoft.com/en-us/azure/architecture/antipatterns/noisy-neighbor/noisy-neighbor" },
    ],
  },
  {
    id: "retry-storm",
    label: "Retry Storm",
    depth: 1,
    parentId: "perf-antipatterns",
    videos: [],
    articles: [
      { title: "Retry Storm antipattern", url: "https://learn.microsoft.com/en-us/azure/architecture/antipatterns/retry-storm/" },
      { title: "How To Avoid Retry Storms In Distributed Systems", url: "https://faun.pub/how-to-avoid-retry-storms-in-distributed-systems-91bf34f43c7f" },
    ],
  },
  {
    id: "synchronous-io",
    label: "Synchronous I/O",
    depth: 1,
    parentId: "perf-antipatterns",
    videos: [],
    articles: [
      { title: "What is Synchronous I/O antipattern?", url: "https://learn.microsoft.com/en-us/azure/architecture/antipatterns/synchronous-io/" },
    ],
  },
  {
    id: "monitoring",
    label: "Monitoring",
    depth: 0,
    videos: [
      { title: "Monitoring and Observability Explained", url: "https://www.youtube.com/results?search_query=IBM+Technology+monitoring+observability+explained", channel: "IBM Technology" },
    ],
    articles: [
      { title: "Monitoring and Diagnostics Guidance", url: "https://learn.microsoft.com/en-us/azure/architecture/best-practices/monitoring" },
    ],
  },
  {
    id: "health-monitoring",
    label: "Health Monitoring",
    depth: 1,
    parentId: "monitoring",
    videos: [],
    articles: [
      { title: "Health Monitoring of a System", url: "https://learn.microsoft.com/en-us/azure/architecture/best-practices/monitoring#health-monitoring" },
    ],
  },
  {
    id: "availability-monitoring",
    label: "Availability Monitoring",
    depth: 1,
    parentId: "monitoring",
    videos: [],
    articles: [
      { title: "Availability Monitoring", url: "https://learn.microsoft.com/en-us/azure/architecture/best-practices/monitoring#availability-monitoring" },
    ],
  },
  {
    id: "performance-monitoring",
    label: "Performance Monitoring",
    depth: 1,
    parentId: "monitoring",
    videos: [],
    articles: [
      { title: "Performance Monitoring", url: "https://learn.microsoft.com/en-us/azure/architecture/best-practices/monitoring#performance-monitoring" },
    ],
  },
  {
    id: "security-monitoring",
    label: "Security Monitoring",
    depth: 1,
    parentId: "monitoring",
    videos: [],
    articles: [
      { title: "Security Monitoring", url: "https://learn.microsoft.com/en-us/azure/architecture/best-practices/monitoring#security-monitoring" },
    ],
  },
  {
    id: "usage-monitoring",
    label: "Usage Monitoring",
    depth: 1,
    parentId: "monitoring",
    videos: [],
    articles: [
      { title: "Usage Monitoring", url: "https://learn.microsoft.com/en-us/azure/architecture/best-practices/monitoring#usage-monitoring" },
    ],
  },
  {
    id: "instrumentation",
    label: "Instrumentation",
    depth: 1,
    parentId: "monitoring",
    videos: [],
    articles: [
      { title: "Instrumenting an application", url: "https://learn.microsoft.com/en-us/azure/architecture/best-practices/monitoring#instrumenting-an-application" },
      { title: "Instrumenting using Open Telemetry", url: "https://opentelemetry.io/docs/concepts/what-is-opentelemetry" },
    ],
  },
  {
    id: "visualization-alerts",
    label: "Visualization & Alerts",
    depth: 1,
    parentId: "monitoring",
    videos: [],
    articles: [
      { title: "Visualize Data and Raise Alerts", url: "https://learn.microsoft.com/en-us/azure/architecture/best-practices/monitoring#visualizing-data-and-raising-alerts" },
    ],
  },
  {
    id: "cloud-design-patterns",
    label: "Cloud Design Patterns",
    depth: 0,
    videos: [
      { title: "Top 7 Cloud Design Patterns", url: "https://www.youtube.com/results?search_query=ByteByteGo+cloud+design+patterns", channel: "ByteByteGo" },
    ],
    articles: [
      { title: "Cloud Design Patterns", url: "https://learn.microsoft.com/en-us/azure/architecture/patterns/" },
    ],
  },
  {
    id: "messaging",
    label: "Messaging",
    depth: 0,
    videos: [],
    articles: [
      { title: "Messaging Cloud Patterns", url: "https://learn.microsoft.com/en-us/azure/architecture/patterns/category/messaging" },
    ],
  },
  {
    id: "sequential-convoy",
    label: "Sequential Convoy",
    depth: 1,
    parentId: "messaging",
    videos: [],
    articles: [
      { title: "What is Sequential Convoy?", url: "https://learn.microsoft.com/en-us/biztalk/core/sequential-convoys" },
      { title: "Overview - Sequential Convoy pattern", url: "https://learn.microsoft.com/en-us/azure/architecture/patterns/sequential-convoy" },
    ],
  },
  {
    id: "scheduling-agent-supervisor",
    label: "Scheduling Agent Supervisor",
    depth: 1,
    parentId: "messaging",
    videos: [],
    articles: [
      { title: "Scheduler Agent Supervisor pattern", url: "https://learn.microsoft.com/en-us/azure/architecture/patterns/scheduler-agent-supervisor" },
    ],
  },
  {
    id: "queue-based-load-leveling",
    label: "Queue-Based Load Leveling",
    depth: 1,
    parentId: "messaging",
    videos: [],
    articles: [],
  },
  {
    id: "publisher-subscriber",
    label: "Publisher/Subscriber",
    depth: 1,
    parentId: "messaging",
    videos: [],
    articles: [
      { title: "Publisher-Subscriber pattern", url: "https://learn.microsoft.com/en-us/azure/architecture/patterns/publisher-subscriber" },
    ],
  },
  {
    id: "priority-queue",
    label: "Priority Queue",
    depth: 1,
    parentId: "messaging",
    videos: [],
    articles: [
      { title: "Priority Queue pattern", url: "https://learn.microsoft.com/en-us/azure/architecture/patterns/priority-queue" },
    ],
  },
  {
    id: "pipes-and-filters",
    label: "Pipes and Filters",
    depth: 1,
    parentId: "messaging",
    videos: [],
    articles: [
      { title: "Pipes and Filters pattern", url: "https://learn.microsoft.com/en-us/azure/architecture/patterns/pipes-and-filters" },
    ],
  },
  {
    id: "competing-consumers",
    label: "Competing Consumers",
    depth: 1,
    parentId: "messaging",
    videos: [],
    articles: [
      { title: "Competing Consumers pattern", url: "https://learn.microsoft.com/en-us/azure/architecture/patterns/competing-consumers" },
    ],
  },
  {
    id: "choreography",
    label: "Choreography",
    depth: 1,
    parentId: "messaging",
    videos: [],
    articles: [
      { title: "Choreography pattern", url: "https://learn.microsoft.com/en-us/azure/architecture/patterns/choreography" },
    ],
  },
  {
    id: "claim-check",
    label: "Claim Check",
    depth: 1,
    parentId: "messaging",
    videos: [],
    articles: [
      { title: "Claim Check - Cloud Design patterns", url: "https://learn.microsoft.com/en-us/azure/architecture/patterns/claim-check" },
    ],
  },
  {
    id: "async-request-reply",
    label: "Async Request Reply",
    depth: 1,
    parentId: "messaging",
    videos: [],
    articles: [
      { title: "Asynchronous Request-Reply pattern", url: "https://learn.microsoft.com/en-us/azure/architecture/patterns/async-request-reply" },
    ],
  },
  {
    id: "data-management",
    label: "Data Management",
    depth: 0,
    videos: [],
    articles: [
      { title: "Data management patterns", url: "https://learn.microsoft.com/en-us/azure/architecture/patterns/category/data-management" },
    ],
  },
  {
    id: "valet-key",
    label: "Valet Key",
    depth: 1,
    parentId: "data-management",
    videos: [],
    articles: [
      { title: "Valet Key pattern", url: "https://learn.microsoft.com/en-us/azure/architecture/patterns/valet-key" },
    ],
  },
  {
    id: "static-content-hosting",
    label: "Static Content Hosting",
    depth: 1,
    parentId: "data-management",
    videos: [],
    articles: [
      { title: "Static Content Hosting pattern", url: "https://learn.microsoft.com/en-us/azure/architecture/patterns/static-content-hosting" },
    ],
  },
  {
    id: "sharding-dm",
    label: "Sharding",
    depth: 1,
    parentId: "data-management",
    videos: [],
    articles: [
      { title: "The coming of the Shard", url: "http://highscalability.com/blog/2009/8/6/an-unorthodox-approach-to-database-design-the-coming-of-the.html" },
      { title: "Shard (database architecture)", url: "https://en.wikipedia.org/wiki/Shard_(database_architecture" },
    ],
  },
  {
    id: "materialized-view",
    label: "Materialized View",
    depth: 1,
    parentId: "data-management",
    videos: [],
    articles: [
      { title: "Materialized View pattern", url: "https://learn.microsoft.com/en-us/azure/architecture/patterns/materialized-view" },
    ],
  },
  {
    id: "index-table",
    label: "Index Table",
    depth: 1,
    parentId: "data-management",
    videos: [],
    articles: [
      { title: "Index Table pattern", url: "https://learn.microsoft.com/en-us/azure/architecture/patterns/index-table" },
    ],
  },
  {
    id: "event-sourcing",
    label: "Event Sourcing",
    depth: 1,
    parentId: "data-management",
    videos: [
      { title: "Event Sourcing Explained", url: "https://www.youtube.com/watch?v=AUj4M-st3ic", channel: "CodeOpinion" },
    ],
    articles: [
      { title: "Event Sourcing pattern", url: "https://learn.microsoft.com/en-us/azure/architecture/patterns/event-sourcing" },
    ],
  },
  {
    id: "cqrs",
    label: "CQRS",
    depth: 1,
    parentId: "data-management",
    videos: [
      { title: "CQRS Explained", url: "https://www.youtube.com/watch?v=5aznkIEvkKc", channel: "CodeOpinion" },
    ],
    articles: [
      { title: "CQRS pattern", url: "https://learn.microsoft.com/en-us/azure/architecture/patterns/cqrs" },
    ],
  },
  {
    id: "cache-aside-dm",
    label: "Cache-Aside",
    depth: 1,
    parentId: "data-management",
    videos: [],
    articles: [
      { title: "Cache-Aside pattern", url: "https://learn.microsoft.com/en-us/azure/architecture/patterns/cache-aside" },
    ],
  },
  {
    id: "design-implementation",
    label: "Design & Implementation",
    depth: 0,
    videos: [],
    articles: [
      { title: "Design and implementation patterns", url: "https://learn.microsoft.com/en-us/azure/architecture/patterns/category/design-implementation" },
    ],
  },
  {
    id: "strangler-fig",
    label: "Strangler Fig",
    depth: 1,
    parentId: "design-implementation",
    videos: [],
    articles: [
      { title: "What is Strangler fig?", url: "https://learn.microsoft.com/en-us/azure/architecture/patterns/strangler-fig" },
    ],
  },
  {
    id: "sidecar",
    label: "Sidecar",
    depth: 1,
    parentId: "design-implementation",
    videos: [],
    articles: [
      { title: "Sidecar pattern", url: "https://learn.microsoft.com/en-us/azure/architecture/patterns/sidecar" },
    ],
  },
  {
    id: "pipes-filters-di",
    label: "Pipes & Filters",
    depth: 1,
    parentId: "design-implementation",
    videos: [],
    articles: [
      { title: "Pipe and Filter Architectural Style", url: "https://learn.microsoft.com/en-us/azure/architecture/patterns/pipes-and-filters" },
    ],
  },
  {
    id: "leader-election",
    label: "Leader Election",
    depth: 1,
    parentId: "design-implementation",
    videos: [
      { title: "Leader Election in Distributed Systems", url: "https://www.youtube.com/results?search_query=Gaurav+Sen+leader+election+distributed+systems", channel: "Gaurav Sen" },
    ],
    articles: [
      { title: "Leader Election Pattern", url: "https://learn.microsoft.com/en-us/azure/architecture/patterns/leader-election" },
    ],
  },
  {
    id: "gateway-routing",
    label: "Gateway Routing",
    depth: 1,
    parentId: "design-implementation",
    videos: [],
    articles: [
      { title: "Gateway Routing pattern", url: "https://learn.microsoft.com/en-us/azure/architecture/patterns/gateway-routing" },
    ],
  },
  {
    id: "gateway-offloading",
    label: "Gateway Offloading",
    depth: 1,
    parentId: "design-implementation",
    videos: [],
    articles: [
      { title: "Gateway Offloading pattern", url: "https://learn.microsoft.com/en-us/azure/architecture/patterns/gateway-offloading" },
    ],
  },
  {
    id: "gateway-aggregation",
    label: "Gateway Aggregation",
    depth: 1,
    parentId: "design-implementation",
    videos: [],
    articles: [
      { title: "Gateway Aggregation pattern", url: "https://learn.microsoft.com/en-us/azure/architecture/patterns/gateway-aggregation" },
    ],
  },
  {
    id: "external-config-store",
    label: "External Config Store",
    depth: 1,
    parentId: "design-implementation",
    videos: [],
    articles: [
      { title: "External Configuration Store pattern", url: "https://learn.microsoft.com/en-us/azure/architecture/patterns/external-configuration-store" },
    ],
  },
  {
    id: "compute-resource",
    label: "Compute Resource Consolidation",
    depth: 1,
    parentId: "design-implementation",
    videos: [],
    articles: [
      { title: "Compute Resource Consolidation pattern", url: "https://learn.microsoft.com/en-us/azure/architecture/patterns/compute-resource-consolidation" },
    ],
  },
  {
    id: "backends-for-frontend",
    label: "Backends for Frontend",
    depth: 1,
    parentId: "design-implementation",
    videos: [],
    articles: [
      { title: "Backends for Frontends pattern", url: "https://learn.microsoft.com/en-us/azure/architecture/patterns/backends-for-frontends" },
    ],
  },
  {
    id: "anti-corruption-layer",
    label: "Anti-Corruption Layer",
    depth: 1,
    parentId: "design-implementation",
    videos: [],
    articles: [
      { title: "Anti-corruption Layer pattern", url: "https://learn.microsoft.com/en-us/azure/architecture/patterns/anti-corruption-layer" },
    ],
  },
  {
    id: "ambassador",
    label: "Ambassador",
    depth: 1,
    parentId: "design-implementation",
    videos: [],
    articles: [
      { title: "Ambassador pattern", url: "https://learn.microsoft.com/en-us/azure/architecture/patterns/ambassador" },
    ],
  },
  {
    id: "reliability-patterns",
    label: "Reliability Patterns",
    depth: 0,
    videos: [],
    articles: [
      { title: "Reliability Patterns", url: "https://learn.microsoft.com/en-us/azure/architecture/framework/resiliency/reliability-patterns" },
    ],
  },
  {
    id: "availability-rp",
    label: "Availability",
    depth: 1,
    parentId: "reliability-patterns",
    videos: [],
    articles: [
      { title: "Availability Patterns", url: "https://learn.microsoft.com/en-us/azure/architecture/framework/resiliency/reliability-patterns#availability" },
    ],
  },
  {
    id: "high-availability",
    label: "High Availability",
    depth: 1,
    parentId: "reliability-patterns",
    videos: [],
    articles: [
      { title: "High availability Patterns", url: "https://learn.microsoft.com/en-us/azure/architecture/framework/resiliency/reliability-patterns#high-availability" },
    ],
  },
  {
    id: "resiliency",
    label: "Resiliency",
    depth: 1,
    parentId: "reliability-patterns",
    videos: [],
    articles: [
      { title: "Resiliency Patterns", url: "https://learn.microsoft.com/en-us/azure/architecture/framework/resiliency/reliability-patterns#resiliency" },
    ],
  },
  {
    id: "security",
    label: "Security",
    depth: 1,
    parentId: "reliability-patterns",
    videos: [],
    articles: [
      { title: "Security patterns", url: "https://learn.microsoft.com/en-us/azure/architecture/framework/security/security-patterns" },
    ],
  },
];
