// Mock data for the SAIP platform

export const sectors = [
  { id: "energy", name: "Energy", seeds: 45, keywords: 128, domains: 23 },
  { id: "biotech", name: "Biotech", seeds: 32, keywords: 95, domains: 18 },
  { id: "finance", name: "Finance", seeds: 58, keywords: 156, domains: 31 },
  { id: "shipping", name: "Shipping", seeds: 28, keywords: 72, domains: 14 },
  { id: "defense", name: "Defense", seeds: 41, keywords: 110, domains: 26 },
];

export const crawlStatus = {
  currentSector: "Energy",
  pagesCrawled: 12847,
  queueDepth: 3421,
  lastVisitedUrl: "https://energy.gov/reports/2024/sanctions-update",
  isRunning: true,
  avgResponseTime: 1.2,
  errors: { "403": 12, "404": 45, "429": 3 },
};

export const metrics = {
  totalArticles: 48293,
  articlesAddedToday: 847,
  highValueDocs: 2341,
  cleanedRatio: 94.2,
  errorCount: 60,
};

export const keywordTrendData = [
  { date: "Jan", sanctions: 120, tariffs: 80, merger: 45, bankruptcy: 30 },
  { date: "Feb", sanctions: 150, tariffs: 95, merger: 52, bankruptcy: 28 },
  { date: "Mar", sanctions: 180, tariffs: 110, merger: 48, bankruptcy: 35 },
  { date: "Apr", sanctions: 420, tariffs: 125, merger: 60, bankruptcy: 42 },
  { date: "May", sanctions: 380, tariffs: 140, merger: 55, bankruptcy: 38 },
  { date: "Jun", sanctions: 350, tariffs: 155, merger: 68, bankruptcy: 45 },
];

export const linkScoreDistribution = [
  { score: "0-20", count: 1245 },
  { score: "21-40", count: 2890 },
  { score: "41-60", count: 4521 },
  { score: "61-80", count: 3210 },
  { score: "81-100", count: 981 },
];

export const alerts = [
  {
    id: 1,
    message: "Spike in sanction-related documents (+540%)",
    severity: "critical" as const,
    timestamp: "2 min ago",
    entity: "OFAC",
  },
  {
    id: 2,
    message: "New arbitration filings detected for Entity X",
    severity: "high" as const,
    timestamp: "15 min ago",
    entity: "Gazprom",
  },
  {
    id: 3,
    message: "Unusual activity in biotech patent filings",
    severity: "medium" as const,
    timestamp: "1 hour ago",
    entity: "Moderna",
  },
  {
    id: 4,
    message: "Cross-sector correlation detected: Energy-Finance",
    severity: "low" as const,
    timestamp: "3 hours ago",
    entity: "Multiple",
  },
];

export const articles = [
  {
    id: 1,
    url: "https://sec.gov/filings/2024/sanctions-notice-001",
    sector: "Finance",
    date: "2024-01-15",
    linkScore: 92,
    docType: "PDF",
    snippet: "Notice of potential sanctions violations by financial institution...",
    hasEntities: true,
  },
  {
    id: 2,
    url: "https://energy.gov/reports/pipeline-security",
    sector: "Energy",
    date: "2024-01-14",
    linkScore: 87,
    docType: "HTML",
    snippet: "Critical infrastructure security assessment for major pipelines...",
    hasEntities: true,
  },
  {
    id: 3,
    url: "https://fda.gov/biotech/clinical-trials/update",
    sector: "Biotech",
    date: "2024-01-14",
    linkScore: 78,
    docType: "XML",
    snippet: "Phase 3 clinical trial results for experimental treatment...",
    hasEntities: true,
  },
  {
    id: 4,
    url: "https://maritime.org/shipping-disruption-report",
    sector: "Shipping",
    date: "2024-01-13",
    linkScore: 85,
    docType: "PDF",
    snippet: "Analysis of recent shipping lane disruptions in Red Sea...",
    hasEntities: true,
  },
  {
    id: 5,
    url: "https://defense.gov/contracts/2024-awards",
    sector: "Defense",
    date: "2024-01-13",
    linkScore: 71,
    docType: "HTML",
    snippet: "Department of Defense contract awards for Q1 2024...",
    hasEntities: false,
  },
];

export const entities = [
  {
    id: 1,
    name: "Gazprom",
    type: "ORG",
    mentions: 1247,
    riskScore: 89,
    trend: "up" as const,
    lastAnomaly: "2024-01-15",
    relatedDocs: 423,
  },
  {
    id: 2,
    name: "Vladimir Putin",
    type: "PERSON",
    mentions: 892,
    riskScore: 95,
    trend: "up" as const,
    lastAnomaly: "2024-01-14",
    relatedDocs: 312,
  },
  {
    id: 3,
    name: "Iran",
    type: "GPE",
    mentions: 2341,
    riskScore: 92,
    trend: "stable" as const,
    lastAnomaly: "2024-01-12",
    relatedDocs: 567,
  },
  {
    id: 4,
    name: "OPEC Summit 2024",
    type: "EVENT",
    mentions: 456,
    riskScore: 65,
    trend: "down" as const,
    lastAnomaly: "2024-01-10",
    relatedDocs: 89,
  },
  {
    id: 5,
    name: "Shell",
    type: "ORG",
    mentions: 678,
    riskScore: 42,
    trend: "stable" as const,
    lastAnomaly: "2024-01-08",
    relatedDocs: 234,
  },
];

export const graphNodes = [
  { id: "gazprom", label: "Gazprom", type: "ORG", x: 400, y: 300 },
  { id: "putin", label: "Vladimir Putin", type: "PERSON", x: 300, y: 200 },
  { id: "iran", label: "Iran", type: "GPE", x: 500, y: 200 },
  { id: "shell", label: "Shell", type: "ORG", x: 600, y: 350 },
  { id: "china", label: "China", type: "GPE", x: 350, y: 400 },
  { id: "sanctions", label: "2024 Sanctions", type: "EVENT", x: 450, y: 150 },
];

export const graphEdges = [
  { source: "gazprom", target: "putin", label: "controlled by", weight: 0.9 },
  { source: "gazprom", target: "iran", label: "supplies to", weight: 0.7 },
  { source: "iran", target: "sanctions", label: "subject of", weight: 0.95 },
  { source: "shell", target: "gazprom", label: "partnered with", weight: 0.5 },
  { source: "china", target: "iran", label: "trades with", weight: 0.8 },
  { source: "putin", target: "sanctions", label: "mentioned in", weight: 0.85 },
];

export const anomalyData = [
  {
    id: 1,
    description: "Unexpected increase in arbitration filings linked to Entity X",
    severity: "critical" as const,
    entity: "Gazprom",
    timestamp: "2024-01-15 14:32",
    changePercent: 540,
  },
  {
    id: 2,
    description: "Cross-sector correlation spike between Energy and Finance",
    severity: "high" as const,
    entity: "Multiple",
    timestamp: "2024-01-15 12:15",
    changePercent: 320,
  },
  {
    id: 3,
    description: "Unusual keyword frequency: 'nationalization' in Biotech",
    severity: "medium" as const,
    entity: "Moderna",
    timestamp: "2024-01-15 09:45",
    changePercent: 180,
  },
];

export const recentUrls = [
  { url: "https://sec.gov/filings/2024/001", status: 200, linkScore: 89, time: "0.8s" },
  { url: "https://energy.gov/reports/q4", status: 200, linkScore: 76, time: "1.2s" },
  { url: "https://reuters.com/energy/sanctions", status: 403, linkScore: 0, time: "0.3s" },
  { url: "https://fda.gov/biotech/trials", status: 200, linkScore: 82, time: "1.5s" },
  { url: "https://maritime.org/disruption", status: 200, linkScore: 91, time: "0.9s" },
  { url: "https://defense.gov/contracts", status: 429, linkScore: 0, time: "0.2s" },
  { url: "https://treasury.gov/sanctions-list", status: 200, linkScore: 95, time: "1.1s" },
  { url: "https://epa.gov/regulations/new", status: 404, linkScore: 0, time: "0.4s" },
];

export const configYaml = `# SAIP Crawler Configuration
# Last modified: 2024-01-15

crawler:
  concurrent_requests: 16
  download_delay: 0.5
  timeout: 30
  retry_times: 3

sectors:
  energy:
    seeds:
      - https://energy.gov
      - https://eia.gov
      - https://opec.org
    keywords:
      - sanctions
      - pipeline
      - crude oil
      - natural gas
    allowed_domains:
      - energy.gov
      - eia.gov
      - opec.org
      - reuters.com

  biotech:
    seeds:
      - https://fda.gov
      - https://nih.gov
    keywords:
      - clinical trial
      - patent
      - approval
    allowed_domains:
      - fda.gov
      - nih.gov

filters:
  min_link_score: 50
  exclude_patterns:
    - /login
    - /signup
    - /cart
`;

export const systemHealth = {
  database: { status: "online" as const, cpu: 23, ram: 45, latency: 12 },
  crawler: { status: "online" as const, cpu: 67, ram: 72, latency: 45 },
  processor: { status: "online" as const, cpu: 45, ram: 58, latency: 23 },
  ui: { status: "online" as const, cpu: 12, ram: 34, latency: 8 },
};

export const cpuUsageData = [
  { time: "00:00", database: 20, crawler: 45, processor: 35, ui: 10 },
  { time: "04:00", database: 18, crawler: 52, processor: 40, ui: 8 },
  { time: "08:00", database: 25, crawler: 68, processor: 55, ui: 12 },
  { time: "12:00", database: 30, crawler: 75, processor: 60, ui: 15 },
  { time: "16:00", database: 28, crawler: 70, processor: 58, ui: 14 },
  { time: "20:00", database: 22, crawler: 55, processor: 42, ui: 11 },
];

export const sentimentData = [
  { date: "Jan", positive: 45, neutral: 35, negative: 20 },
  { date: "Feb", positive: 42, neutral: 38, negative: 20 },
  { date: "Mar", positive: 38, neutral: 32, negative: 30 },
  { date: "Apr", positive: 30, neutral: 35, negative: 35 },
  { date: "May", positive: 35, neutral: 40, negative: 25 },
  { date: "Jun", positive: 40, neutral: 38, negative: 22 },
];

export const documentTypeData = [
  { name: "HTML", value: 45, color: "hsl(var(--chart-1))" },
  { name: "PDF", value: 30, color: "hsl(var(--chart-2))" },
  { name: "XML", value: 15, color: "hsl(var(--chart-3))" },
  { name: "JSON", value: 10, color: "hsl(var(--chart-4))" },
];
