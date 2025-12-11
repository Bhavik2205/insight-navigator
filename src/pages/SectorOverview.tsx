import { TopBar } from "@/components/layout/TopBar";
import { MetricCard } from "@/components/common/MetricCard";
import { SectionHeader } from "@/components/common/SectionHeader";
import { StatusBadge } from "@/components/common/StatusBadge";
import { SeverityBadge } from "@/components/common/SeverityBadge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  FileText,
  TrendingUp,
  AlertCircle,
  Database,
  Activity,
} from "lucide-react";
import {
  sectors,
  crawlStatus,
  metrics,
  keywordTrendData,
  linkScoreDistribution,
  alerts,
} from "@/data/mockData";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { useState } from "react";

export default function SectorOverview() {
  const [selectedSector, setSelectedSector] = useState(sectors[0].id);
  const currentSector = sectors.find((s) => s.id === selectedSector);

  return (
    <div className="flex flex-col h-full">
      <TopBar
        title="Sector Overview Dashboard"
        subtitle="Real-time intelligence monitoring across all sectors"
      />

      <div className="flex-1 p-6 space-y-6 overflow-auto">
        {/* Sector Selector */}
        <div className="intel-card p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Select value={selectedSector} onValueChange={setSelectedSector}>
                <SelectTrigger className="w-48 bg-secondary border-border">
                  <SelectValue placeholder="Select sector" />
                </SelectTrigger>
                <SelectContent>
                  {sectors.map((sector) => (
                    <SelectItem key={sector.id} value={sector.id}>
                      {sector.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {currentSector && (
                <div className="flex gap-4 text-sm text-muted-foreground">
                  <span>
                    <strong className="text-foreground">{currentSector.seeds}</strong> seeds
                  </span>
                  <span>
                    <strong className="text-foreground">{currentSector.keywords}</strong> keywords
                  </span>
                  <span>
                    <strong className="text-foreground">{currentSector.domains}</strong> domains
                  </span>
                </div>
              )}
            </div>
            <StatusBadge status={crawlStatus.isRunning ? "processing" : "offline"} label="Crawling Active" />
          </div>
        </div>

        {/* Metrics Row */}
        <div className="grid grid-cols-5 gap-4 animate-fade-up">
          <MetricCard
            title="Total Articles"
            value={metrics.totalArticles.toLocaleString()}
            change="+12% from last week"
            changeType="positive"
            icon={FileText}
          />
          <MetricCard
            title="Added Today"
            value={metrics.articlesAddedToday}
            change="+23% vs yesterday"
            changeType="positive"
            icon={TrendingUp}
          />
          <MetricCard
            title="High-Value Docs"
            value={metrics.highValueDocs.toLocaleString()}
            change="PDF & Filings"
            changeType="neutral"
            icon={Database}
          />
          <MetricCard
            title="Clean Ratio"
            value={`${metrics.cleanedRatio}%`}
            change="Cleaned vs Raw"
            changeType="neutral"
            icon={Activity}
          />
          <MetricCard
            title="Error Count"
            value={metrics.errorCount}
            change="-8% from yesterday"
            changeType="positive"
            icon={AlertCircle}
          />
        </div>

        {/* Live Crawl Status & Link Score Distribution */}
        <div className="grid grid-cols-3 gap-6">
          <div className="intel-card col-span-1 animate-fade-up stagger-1">
            <SectionHeader title="Live Crawl Status" />
            <div className="space-y-4">
              <div className="flex justify-between items-center py-2 border-b border-border/50">
                <span className="text-sm text-muted-foreground">Current Sector</span>
                <span className="text-sm font-medium chip chip-primary">{crawlStatus.currentSector}</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-border/50">
                <span className="text-sm text-muted-foreground">Pages Crawled</span>
                <span className="text-sm font-medium text-foreground">{crawlStatus.pagesCrawled.toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-border/50">
                <span className="text-sm text-muted-foreground">Queue Depth</span>
                <span className="text-sm font-medium text-foreground">{crawlStatus.queueDepth.toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-border/50">
                <span className="text-sm text-muted-foreground">Avg Response</span>
                <span className="text-sm font-medium text-foreground">{crawlStatus.avgResponseTime}s</span>
              </div>
              <div className="pt-2">
                <span className="text-xs text-muted-foreground">Last URL:</span>
                <p className="text-xs font-mono text-primary truncate mt-1">
                  {crawlStatus.lastVisitedUrl}
                </p>
              </div>
            </div>
          </div>

          <div className="intel-card col-span-2 animate-fade-up stagger-2">
            <SectionHeader title="Link Score Distribution" />
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={linkScoreDistribution}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="score" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--popover))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                  }}
                  labelStyle={{ color: "hsl(var(--foreground))" }}
                />
                <Bar dataKey="count" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Keyword Trends */}
        <div className="intel-card animate-fade-up stagger-3">
          <SectionHeader title="Keyword Trend Analysis" description="Multi-line time-series for top keywords in selected sector" />
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={keywordTrendData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="date" stroke="hsl(var(--muted-foreground))" fontSize={12} />
              <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--popover))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "8px",
                }}
              />
              <Legend />
              <Line type="monotone" dataKey="sanctions" stroke="hsl(var(--chart-1))" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="tariffs" stroke="hsl(var(--chart-2))" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="merger" stroke="hsl(var(--chart-3))" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="bankruptcy" stroke="hsl(var(--chart-4))" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* High-Risk Alerts */}
        <div className="intel-card animate-fade-up stagger-4">
          <SectionHeader title="High-Risk Alerts Feed" description="Real-time anomaly detections" />
          <div className="space-y-3">
            {alerts.map((alert) => (
              <div
                key={alert.id}
                className="flex items-center justify-between p-3 rounded-lg bg-secondary/30 hover:bg-secondary/50 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <SeverityBadge severity={alert.severity} />
                  <div>
                    <p className="text-sm font-medium text-foreground">{alert.message}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      Entity: <span className="text-primary">{alert.entity}</span>
                    </p>
                  </div>
                </div>
                <span className="text-xs text-muted-foreground">{alert.timestamp}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
