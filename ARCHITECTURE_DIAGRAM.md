# Production-Scale Vacation-Rental Marketplace Architecture
**System Design & Infrastructure Specification**
**Candidate:** Gondaliya Hemankshi

---

## 1. Prototype Scope vs. Production Target

To ensure clear ownership and represent the project honestly, the system architecture is split between the current implementation prototype and the proposed production-grade target system.

### Implemented in the Current Prototype
- **Frontend Stack**: Single Page Application built with React 18, Vite, and Tailwind CSS.
- **Client-Side State**: Interactive local state managing calendar date ranges, dynamic 10% promo discounts, guest counters, review keywords search filtering, profile menu triggers, and Lightbox thumbnail navigation.
- **Data Persistence**: Wishlist states saved inside the browser's `localStorage`.
- **Database Asset**: Decoupled, read-only static listing and reviews dataset ([listingData.js](file:///c:/Users/DELL/Downloads/Playpower_Labs_Submission_Gondaliya_hemankshi/src/data/listingData.js)).
- **Media**: Static high-fidelity cloud-hosted listing photos.

### Proposed Production Infrastructure
- **CDN**: Edge distribution of static and server-rendered assets via Cloudflare CDN / AWS CloudFront.
- **API Gateway**: Kong / Envoy handling rate limiting, request routing, and SSL termination.
- **Auth & Services**: JWT session validation services, microservice boundaries (Auth, Listings, Bookings, Search).
- **Databases**: PostgreSQL (ACID isolation levels for bookings), MongoDB (elastic reviews storage), and AWS S3 (media storage).
- **Caching**: Redis Cluster for hot keys caching and distributed locks (Redlock) to prevent double-booking.
- **Event Bus & Messaging**: Apache Kafka for background email notifications and indexing listing modifications.

---

## 2. High-Level Architecture Overview

```mermaid
graph TD
    Client[Desktop / Mobile Clients] -->|HTTPS / WSS| CDN[Global CDN - Cloudflare / AWS CloudFront]
    CDN -->|Static Assets / SSR| Edge[Edge Server / Next.js & React Frontend]
    CDN -->|API Requests| APIGW[API Gateway & Rate Limiter / Kong / AWS API Gateway]
    
    subgraph Microservices Layer
        APIGW --> AuthSvc[Authentication & User Service]
        APIGW --> ListingSvc[Listing & Inventory Service]
        APIGW --> BookingSvc[Booking & Reservation Engine]
        APIGW --> SearchSvc[Search & Geospatial Query Service]
        APIGW --> ReviewSvc[Reviews & Ratings Service]
        APIGW --> MediaSvc[Media & Image Processing Pipeline]
    end

    subgraph Caching & Fast Search
        ListingSvc --> RedisCache[(Redis Cluster / In-Memory Cache)]
        SearchSvc --> Elastic[(Elasticsearch / OpenSearch Geo-Cluster)]
        BookingSvc --> DistributedLock[(Redis Redlock / Distributed Locks)]
    end

    subgraph Primary Storage & Database
        AuthSvc --> UserDB[(PostgreSQL - Users & Auth)]
        ListingSvc --> ListingDB[(PostgreSQL - Relational Listings)]
        BookingSvc --> BookingDB[(PostgreSQL - ACID Transactions / Bookings)]
        ReviewSvc --> ReviewDB[(MongoDB / Document Store - Reviews)]
    end

    subgraph Media Storage & CDN
        MediaSvc --> S3[(AWS S3 / Cloudflare R2 Bucket)]
        S3 --> ImgCDN[Image Transformation CDN / Imgix]
    end

    subgraph Event-Driven Message Bus
        BookingSvc --> Kafka[Apache Kafka / RabbitMQ Event Bus]
        Kafka --> NotifSvc[Notification & Email Service]
        Kafka --> AnalyticsSvc[Analytics & Data Warehouse - Snowflake]
    end
```

---

## 2. Core Architectural Pillars

### A. Frontend Layer
- **Framework**: React + Vite (SPA) / Next.js (SSR & ISR for SEO indexing of millions of listing pages).
- **Global Delivery**: Edge distribution via Cloudflare CDN / Vercel Edge Network for sub-50ms TTFB worldwide.
- **State Management**: Lightweight optimistic UI state with React Context / TanStack Query (React Query) for server state caching and automatic revalidation.

### B. API Gateway & Microservices
- **API Gateway**: Kong / Envoy handling SSL termination, JWT auth validation, rate limiting, and request routing.
- **Listing Service**: Manages property details, host rules, amenities, and room configurations.
- **Search Service**: High-performance geospatial querying using Elasticsearch / OpenSearch with bounding box geo-distance filters and real-time faceted search.
- **Booking Engine**: High-concurrency ACID transactions using PostgreSQL with serializable isolation and Redis distributed locking (Redlock) to prevent double-booking.

### C. Caching & Data Consistency
- **Multi-Tier Caching**:
  - **L1 (Edge CDN)**: Static assets, photo thumbnails, and public listing metadata cached for 1 hour with stale-while-revalidate.
  - **L2 (Redis Cluster)**: Fast retrieval of listing availability, nightly rates, and active user sessions.
- **Cache Invalidation**: Event-driven cache purge via Kafka topic events whenever host modifies listing data or dates are booked.

### D. Media Pipeline & Object Storage
- **Storage**: AWS S3 / Cloudflare R2 object storage with multi-region replication.
- **Image Optimization**: On-the-fly WebP/AVIF compression, responsive thumbnail generation (16:10 aspect ratios, multiple viewport resolutions), and progressive loading.

### E. Scalability & Reliability
- **Horizontal Auto-Scaling**: Kubernetes (EKS/GKE) clusters with Horizontal Pod Autoscalers (HPA) scaling pods based on CPU and request rates.
- **Disaster Recovery**: Multi-AZ PostgreSQL read replicas with automated failover and continuous backup archiving.
