import { create } from "zustand";
import { playKeySound } from "./keyboardAudio";

/* ══════════════════════════════════════════════════════════════════════════
   KEYBOARD INTERACTION & STORYTELLING STORE
   - Maps physical KeyboardEvent.code and mouse interactions
   - Tracks active mechanical key depressions, hover states, and ripples
   - Drives real software development storytelling (R, A, D, C, T, G, Enter)
   ══════════════════════════════════════════════════════════════════════════ */

export const STORY_MODES = {
  KeyR: {
    key: "R",
    label: "Frontend Architecture",
    headline: "React 19 & High-Performance UI",
    tech: "Next.js 15 · Server Components · Micro-Frontends · Tailwind",
    description:
      "Engineered with concurrent hydration, sub-40ms first contentful paint, and component-level resilience across complex client states.",
    code: `export async function EnterpriseApp() {
  const stream = await renderToPipeableStream(
    <DistributedIsland fallback={<SkeletonLoader />} />
  );
  return stream.pipeThrough(new CompressionStream('zstd'));
}`,
    metrics: [
      { label: "First Contentful Paint", value: "<35ms" },
      { label: "Core Web Vitals", value: "100/100" },
      { label: "Bundle Overhead", value: "0kb Unused" },
    ],
  },
  KeyA: {
    key: "A",
    label: "API Engineering",
    headline: "High-Throughput Gateway Systems",
    tech: "gRPC · GraphQL Federation · Edge Compute · Event Streams",
    description:
      "Ultra-low latency microservices processing millions of concurrent requests with zero-trust token exchange and sub-millisecond serialization.",
    code: `const apiGateway = new DistributedGateway({
  routes: ['/v1/auth', '/v1/billing', '/v1/telemetry'],
  rateLimit: '150k_ops_sec',
  latencySLA: '<12ms',
  mTLS: { required: true, cipher: 'AES-256-GCM' },
});`,
    metrics: [
      { label: "Edge Gateway Latency", value: "<12ms" },
      { label: "Concurrent Throughput", value: "1.4M req/s" },
      { label: "Service Availability", value: "99.999%" },
    ],
  },
  KeyD: {
    key: "D",
    label: "Database Architecture",
    headline: "Distributed Storage & Vector Mesh",
    tech: "PostgreSQL · Redis Cluster · Vector Embeddings · Kafka",
    description:
      "Partitioned, multi-region database topology with read replicas, sub-millisecond in-memory cache layers, and vector search indexing.",
    code: `const databaseCluster = new ClusterPool({
  primaryMaster: 'us-east-datacenter',
  readReplicas: ['eu-central', 'ap-south', 'us-west'],
  shardingKey: 'tenant_id',
  vectorDimensions: 1536,
});`,
    metrics: [
      { label: "Read Query Latency", value: "0.8ms" },
      { label: "Replication Lag", value: "<2ms" },
      { label: "Data Integrity", value: "ACID Guaranteed" },
    ],
  },
  KeyC: {
    key: "C",
    label: "Cloud Infrastructure",
    headline: "Multi-Cloud Kubernetes & IaC",
    tech: "AWS · Azure · Kubernetes · Terraform · Docker",
    description:
      "Immutable infrastructure-as-code with multi-region Kubernetes clusters, automated zero-downtime failover, and strict SOC-2 compliance.",
    code: `apiVersion: apps/v1
kind: Deployment
metadata:
  name: oasys-production-fabric
spec:
  replicas: 64
  strategy: { type: RollingUpdate, maxSurge: 25% }`,
    metrics: [
      { label: "Autoscale Latency", value: "<800ms" },
      { label: "Failover RTO", value: "0.0s (Instant)" },
      { label: "Compliance Status", value: "SOC 2 Type II" },
    ],
  },
  KeyT: {
    key: "T",
    label: "Automated Testing",
    headline: "Continuous Quality & Chaos Testing",
    tech: "Playwright · Jest · Chaos Mesh · Static Analysis · Sentry",
    description:
      "End-to-end automated regression suites, chaos network simulation, and zero-defect deployment pipelines verified at every commit.",
    code: `describe('Distributed Consensus Test', () => {
  it('survives multi-zone network partition with 0 loss', async () => {
    await ChaosMesh.simulateZoneFailure({ duration: '30s' });
    expect(await Cluster.isHealthy()).toBe(true);
  });
});`,
    metrics: [
      { label: "Core Test Coverage", value: "98.7%" },
      { label: "Automated Test Run", value: "42s Total" },
      { label: "Production Escape Rate", value: "0.00%" },
    ],
  },
  KeyG: {
    key: "G",
    label: "Version Control & CI/CD",
    headline: "GitOps & Autonomous Pipelines",
    tech: "GitHub Actions · ArgoCD · Trunk-Based Flow · Preview Envs",
    description:
      "Automated continuous delivery with ephemeral pull-request environments, cryptographic artifact signing, and instant 3-second rollbacks.",
    code: `steps:
  - name: Cryptographic Verification
    run: oasys-ci verify-provenance --strict
  - name: Canary Release Rollout
    run: oasys-ci canary --traffic=10% --monitor=5m`,
    metrics: [
      { label: "Deployment Duration", value: "1.8min" },
      { label: "Rollback Recovery", value: "<3.0s" },
      { label: "Daily Deploy Velocity", value: "24x / day" },
    ],
  },
  Enter: {
    key: "Enter",
    label: "Production Deployment",
    headline: "Zero-Downtime Global Release",
    tech: "28 Global Regions · Active-Active Edge · DNS Anycast",
    description:
      "Live software deployment demonstration executing cryptographic verification, hot-reloading containers, and routing global traffic.",
    code: `$ oasys deploy --env=production --cluster=global
✔ Cryptographic mTLS handshake verified [TLS 1.3]
✔ Container images distributed to 28 edge regions [14ms]
✔ Traffic cutover completed: Status 200 OK Live`,
    metrics: [
      { label: "Active Regions", value: "28 / 28" },
      { label: "Cutover Downtime", value: "0.00ms" },
      { label: "Live Cluster Status", value: "HEALTHY" },
    ],
  },
};

export const useKeyboardStore = create((set, get) => ({
  pressedKeys: {}, // { [code: string]: { timestamp: number, source: 'mouse' | 'physical' } }
  hoveredKey: null,
  ripple: null, // { x: number, z: number, time: number }

  pressKey: (code, source = "physical") => {
    const now = performance.now();
    playKeySound(code);

    set((state) => ({
      pressedKeys: {
        ...state.pressedKeys,
        [code]: { timestamp: now, source },
      },
    }));
  },

  // Luxurious, clay-smooth tactile tap: weighted 320ms fluid stroke
  triggerKeyTap: (code) => {
    get().pressKey(code, "mouse");
    setTimeout(() => {
      get().releaseKey(code);
    }, 320);
  },

  releaseKey: (code) => {
    set((state) => {
      if (!state.pressedKeys[code]) return state;
      const next = { ...state.pressedKeys };
      delete next[code];
      return { pressedKeys: next };
    });
  },

  releaseAll: () => {
    set({ pressedKeys: {} });
  },

  setHoveredKey: (code) => {
    set({ hoveredKey: code });
  },

  triggerRipple: (x, z) => {
    set({ ripple: { x, z, time: performance.now() } });
  },
}));

