import { TopBar } from "@/components/layout/TopBar";
import { MetricCard } from "@/components/common/MetricCard";
import { SectionHeader } from "@/components/common/SectionHeader";
import { StatusBadge } from "@/components/common/StatusBadge";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Play,
  Square,
  RotateCcw,
  Database,
  Clock,
  AlertCircle,
  Layers,
} from "lucide-react";
import { crawlStatus, sectors, recentUrls } from "@/data/mockData";
import { useState } from "react";

export default function CrawlerControl() {
  const [downloadDelay, setDownloadDelay] = useState([0.5]);
  const [concurrentRequests, setConcurrentRequests] = useState([16]);
  const [isRunning, setIsRunning] = useState(crawlStatus.isRunning);

  return (
    <div className="flex flex-col h-full">
      <TopBar
        title="Crawler Control Panel"
        subtitle="Full transparency and control of crawling engine"
      />

      <div className="flex-1 p-6 space-y-6 overflow-auto">
        {/* Status Cards */}
        <div className="grid grid-cols-5 gap-4 animate-fade-up">
          <div className="intel-card-glow">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm text-muted-foreground">Spider Status</span>
              <StatusBadge status={isRunning ? "online" : "offline"} label={isRunning ? "Running" : "Stopped"} />
            </div>
            <div className="flex items-center gap-2">
              <div className={`w-3 h-3 rounded-full ${isRunning ? 'bg-success animate-pulse' : 'bg-destructive'}`} />
              <span className="text-lg font-semibold text-foreground">{isRunning ? "Active" : "Inactive"}</span>
            </div>
          </div>

          <MetricCard
            title="Active Sector"
            value={crawlStatus.currentSector}
            icon={Database}
          />
          <MetricCard
            title="Queue Size"
            value={crawlStatus.queueDepth.toLocaleString()}
            change="URLs pending"
            changeType="neutral"
            icon={Layers}
          />
          <MetricCard
            title="Avg Response"
            value={`${crawlStatus.avgResponseTime}s`}
            change="Last 100 requests"
            changeType="neutral"
            icon={Clock}
          />
          <MetricCard
            title="Error Count"
            value={Object.values(crawlStatus.errors).reduce((a, b) => a + b, 0)}
            change={`403: ${crawlStatus.errors["403"]} | 429: ${crawlStatus.errors["429"]}`}
            changeType="negative"
            icon={AlertCircle}
          />
        </div>

        {/* Controls & Recent URLs */}
        <div className="grid grid-cols-3 gap-6">
          {/* Crawler Controls */}
          <div className="intel-card animate-fade-up stagger-1">
            <SectionHeader title="Crawler Controls" />
            <div className="space-y-6">
              {/* Action Buttons */}
              <div className="flex gap-2">
                <Button
                  variant={isRunning ? "secondary" : "default"}
                  className="flex-1"
                  onClick={() => setIsRunning(true)}
                  disabled={isRunning}
                >
                  <Play size={16} className="mr-2" />
                  Start
                </Button>
                <Button
                  variant="destructive"
                  className="flex-1"
                  onClick={() => setIsRunning(false)}
                  disabled={!isRunning}
                >
                  <Square size={16} className="mr-2" />
                  Stop
                </Button>
                <Button variant="outline" className="flex-1">
                  <RotateCcw size={16} className="mr-2" />
                  Restart
                </Button>
              </div>

              {/* Sector Selection */}
              <div>
                <Label className="text-xs text-muted-foreground mb-2 block">Target Sector</Label>
                <Select defaultValue={sectors[0].id}>
                  <SelectTrigger className="bg-secondary border-border">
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
              </div>

              {/* Download Delay */}
              <div>
                <Label className="text-xs text-muted-foreground mb-2 block">
                  Download Delay: {downloadDelay[0]}s
                </Label>
                <Slider
                  value={downloadDelay}
                  onValueChange={setDownloadDelay}
                  max={5}
                  step={0.1}
                  className="mt-2"
                />
              </div>

              {/* Concurrent Requests */}
              <div>
                <Label className="text-xs text-muted-foreground mb-2 block">
                  Concurrent Requests: {concurrentRequests[0]}
                </Label>
                <Slider
                  value={concurrentRequests}
                  onValueChange={setConcurrentRequests}
                  max={32}
                  step={1}
                  className="mt-2"
                />
              </div>

              <Button className="w-full" variant="outline">
                Apply Settings
              </Button>
            </div>
          </div>

          {/* Recent URLs Table */}
          <div className="intel-card col-span-2 animate-fade-up stagger-2">
            <SectionHeader title="Last 50 URLs" description="Most recent crawl activity" />
            <div className="max-h-[400px] overflow-auto scrollbar-thin">
              <table className="data-table">
                <thead className="sticky top-0 bg-card">
                  <tr>
                    <th>URL</th>
                    <th>Status</th>
                    <th>Link Score</th>
                    <th>Time</th>
                  </tr>
                </thead>
                <tbody>
                  {recentUrls.map((item, index) => (
                    <tr key={index}>
                      <td className="max-w-[300px]">
                        <span className="text-xs font-mono text-primary truncate block">
                          {item.url}
                        </span>
                      </td>
                      <td>
                        <span className={`font-mono text-sm ${item.status === 200 ? 'text-success' : 'text-destructive'}`}>
                          {item.status}
                        </span>
                      </td>
                      <td>
                        <span className={`font-mono text-sm ${item.linkScore >= 80 ? 'text-success' : item.linkScore > 0 ? 'text-foreground' : 'text-muted-foreground'}`}>
                          {item.linkScore || '-'}
                        </span>
                      </td>
                      <td className="text-sm text-muted-foreground">{item.time}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Error Breakdown */}
        <div className="intel-card animate-fade-up stagger-3">
          <SectionHeader title="Error Breakdown" description="HTTP error codes encountered" />
          <div className="grid grid-cols-4 gap-4">
            <div className="p-4 rounded-lg bg-secondary/30">
              <div className="text-2xl font-semibold text-destructive">{crawlStatus.errors["403"]}</div>
              <div className="text-sm text-muted-foreground mt-1">403 Forbidden</div>
              <div className="text-xs text-muted-foreground mt-2">Access denied responses</div>
            </div>
            <div className="p-4 rounded-lg bg-secondary/30">
              <div className="text-2xl font-semibold text-warning">{crawlStatus.errors["404"]}</div>
              <div className="text-sm text-muted-foreground mt-1">404 Not Found</div>
              <div className="text-xs text-muted-foreground mt-2">Dead links detected</div>
            </div>
            <div className="p-4 rounded-lg bg-secondary/30">
              <div className="text-2xl font-semibold text-warning">{crawlStatus.errors["429"]}</div>
              <div className="text-sm text-muted-foreground mt-1">429 Rate Limited</div>
              <div className="text-xs text-muted-foreground mt-2">Throttled requests</div>
            </div>
            <div className="p-4 rounded-lg bg-secondary/30">
              <div className="text-2xl font-semibold text-success">99.5%</div>
              <div className="text-sm text-muted-foreground mt-1">Success Rate</div>
              <div className="text-xs text-muted-foreground mt-2">Overall crawl health</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
