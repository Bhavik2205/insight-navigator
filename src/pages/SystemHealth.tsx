import { TopBar } from "@/components/layout/TopBar";
import { SectionHeader } from "@/components/common/SectionHeader";
import { StatusBadge } from "@/components/common/StatusBadge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Database,
  Cpu,
  HardDrive,
  Activity,
  Server,
  Container,
} from "lucide-react";
import { systemHealth, cpuUsageData } from "@/data/mockData";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  AreaChart,
  Area,
} from "recharts";
import { useState, useEffect } from "react";

const logs = [
  { time: "14:32:15", level: "INFO", service: "crawler", message: "Starting crawl for sector: Energy" },
  { time: "14:32:16", level: "INFO", service: "crawler", message: "Loaded 45 seed URLs" },
  { time: "14:32:18", level: "DEBUG", service: "processor", message: "Processing document: energy.gov/reports/2024" },
  { time: "14:32:19", level: "INFO", service: "crawler", message: "Queue depth: 3421 URLs" },
  { time: "14:32:21", level: "WARN", service: "crawler", message: "Rate limit approaching for domain: sec.gov" },
  { time: "14:32:23", level: "INFO", service: "processor", message: "Extracted 12 entities from document" },
  { time: "14:32:25", level: "ERROR", service: "crawler", message: "HTTP 403: Access denied for treasury.gov/restricted" },
  { time: "14:32:27", level: "INFO", service: "db", message: "Inserted 847 new records" },
  { time: "14:32:29", level: "DEBUG", service: "processor", message: "NLP pipeline completed in 1.2s" },
  { time: "14:32:31", level: "INFO", service: "crawler", message: "Crawl progress: 12,847 pages processed" },
];

export default function SystemHealth() {
  const [logFilter, setLogFilter] = useState("all");
  const [streamingLogs, setStreamingLogs] = useState(logs);

  // Simulate streaming logs
  useEffect(() => {
    const interval = setInterval(() => {
      const newLog = {
        time: new Date().toLocaleTimeString("en-US", { hour12: false }),
        level: ["INFO", "DEBUG", "WARN"][Math.floor(Math.random() * 3)],
        service: ["crawler", "processor", "db", "ui"][Math.floor(Math.random() * 4)],
        message: `Processing activity - ${Math.random().toString(36).substring(7)}`,
      };
      setStreamingLogs((prev) => [...prev.slice(-19), newLog]);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const filteredLogs = logFilter === "all" 
    ? streamingLogs 
    : streamingLogs.filter((log) => log.service === logFilter);

  return (
    <div className="flex flex-col h-full">
      <TopBar
        title="System Health Dashboard"
        subtitle="Monitor system performance and service status"
      />

      <div className="flex-1 p-6 space-y-6 overflow-auto">
        {/* Service Health Cards */}
        <div className="grid grid-cols-4 gap-4 animate-fade-up">
          {Object.entries(systemHealth).map(([service, data]) => (
            <div key={service} className="intel-card-glow">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  {service === "database" && <Database size={18} className="text-primary" />}
                  {service === "crawler" && <Activity size={18} className="text-primary" />}
                  {service === "processor" && <Cpu size={18} className="text-primary" />}
                  {service === "ui" && <Server size={18} className="text-primary" />}
                  <span className="font-medium text-foreground capitalize">{service}</span>
                </div>
                <StatusBadge status={data.status} />
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">CPU</span>
                  <span className="text-foreground">{data.cpu}%</span>
                </div>
                <div className="w-full h-1.5 bg-secondary rounded-full overflow-hidden">
                  <div
                    className={`h-full ${data.cpu > 80 ? 'bg-destructive' : data.cpu > 50 ? 'bg-warning' : 'bg-success'}`}
                    style={{ width: `${data.cpu}%` }}
                  />
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">RAM</span>
                  <span className="text-foreground">{data.ram}%</span>
                </div>
                <div className="w-full h-1.5 bg-secondary rounded-full overflow-hidden">
                  <div
                    className={`h-full ${data.ram > 80 ? 'bg-destructive' : data.ram > 50 ? 'bg-warning' : 'bg-success'}`}
                    style={{ width: `${data.ram}%` }}
                  />
                </div>
                <div className="flex justify-between text-sm pt-1">
                  <span className="text-muted-foreground">Latency</span>
                  <span className="text-foreground">{data.latency}ms</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Charts */}
        <div className="grid grid-cols-2 gap-6">
          {/* CPU Usage Over Time */}
          <div className="intel-card animate-fade-up stagger-1">
            <SectionHeader title="CPU Usage Over Time" description="24-hour view by service" />
            <ResponsiveContainer width="100%" height={280}>
              <AreaChart data={cpuUsageData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="time" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--popover))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                  }}
                />
                <Legend />
                <Area type="monotone" dataKey="crawler" stackId="1" stroke="hsl(var(--chart-1))" fill="hsl(var(--chart-1))" fillOpacity={0.3} />
                <Area type="monotone" dataKey="processor" stackId="1" stroke="hsl(var(--chart-2))" fill="hsl(var(--chart-2))" fillOpacity={0.3} />
                <Area type="monotone" dataKey="database" stackId="1" stroke="hsl(var(--chart-3))" fill="hsl(var(--chart-3))" fillOpacity={0.3} />
                <Area type="monotone" dataKey="ui" stackId="1" stroke="hsl(var(--chart-4))" fill="hsl(var(--chart-4))" fillOpacity={0.3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* RAM Usage */}
          <div className="intel-card animate-fade-up stagger-2">
            <SectionHeader title="Memory Usage Trends" />
            <ResponsiveContainer width="100%" height={280}>
              <LineChart data={cpuUsageData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="time" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--popover))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                  }}
                />
                <Legend />
                <Line type="monotone" dataKey="crawler" stroke="hsl(var(--chart-1))" strokeWidth={2} dot={false} />
                <Line type="monotone" dataKey="processor" stroke="hsl(var(--chart-2))" strokeWidth={2} dot={false} />
                <Line type="monotone" dataKey="database" stroke="hsl(var(--chart-3))" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Docker & Disk Status */}
        <div className="grid grid-cols-3 gap-6">
          <div className="intel-card animate-fade-up stagger-3">
            <SectionHeader title="Docker Containers" />
            <div className="space-y-3">
              {["saip-crawler", "saip-processor", "saip-api", "saip-db", "saip-redis"].map((container) => (
                <div key={container} className="flex items-center justify-between p-2 bg-secondary/30 rounded-lg">
                  <div className="flex items-center gap-2">
                    <Container size={14} className="text-primary" />
                    <span className="text-sm text-foreground">{container}</span>
                  </div>
                  <StatusBadge status="online" label="Running" />
                </div>
              ))}
            </div>
          </div>

          <div className="intel-card animate-fade-up stagger-4">
            <SectionHeader title="Disk Usage" />
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-muted-foreground">PostgreSQL Volume</span>
                  <span className="text-foreground">156 GB / 500 GB</span>
                </div>
                <div className="w-full h-3 bg-secondary rounded-full overflow-hidden">
                  <div className="h-full bg-primary" style={{ width: "31%" }} />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-muted-foreground">Redis Cache</span>
                  <span className="text-foreground">8 GB / 32 GB</span>
                </div>
                <div className="w-full h-3 bg-secondary rounded-full overflow-hidden">
                  <div className="h-full bg-primary" style={{ width: "25%" }} />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-muted-foreground">Document Storage</span>
                  <span className="text-foreground">423 GB / 1 TB</span>
                </div>
                <div className="w-full h-3 bg-secondary rounded-full overflow-hidden">
                  <div className="h-full bg-warning" style={{ width: "42%" }} />
                </div>
              </div>
            </div>
          </div>

          <div className="intel-card animate-fade-up stagger-4">
            <SectionHeader title="Quick Actions" />
            <div className="space-y-2">
              <Button variant="outline" className="w-full justify-start">
                <HardDrive size={14} className="mr-2" />
                Clear Cache
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Database size={14} className="mr-2" />
                Vacuum Database
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Activity size={14} className="mr-2" />
                Restart Services
              </Button>
            </div>
          </div>
        </div>

        {/* Logs Viewer */}
        <div className="intel-card animate-fade-up">
          <div className="flex items-center justify-between mb-4">
            <SectionHeader title="Live Logs" description="Real-time streaming logs" />
            <Tabs value={logFilter} onValueChange={setLogFilter}>
              <TabsList className="bg-secondary">
                <TabsTrigger value="all">All</TabsTrigger>
                <TabsTrigger value="crawler">Crawler</TabsTrigger>
                <TabsTrigger value="processor">Processor</TabsTrigger>
                <TabsTrigger value="db">Database</TabsTrigger>
                <TabsTrigger value="ui">UI</TabsTrigger>
              </TabsList>
            </Tabs>
          </div>
          <div className="bg-background rounded-lg p-4 h-64 overflow-auto scrollbar-thin font-mono text-xs">
            {filteredLogs.map((log, index) => (
              <div key={index} className="flex gap-4 py-1 border-b border-border/30 last:border-0">
                <span className="text-muted-foreground w-20">{log.time}</span>
                <span className={`w-12 ${
                  log.level === "ERROR" ? "text-destructive" :
                  log.level === "WARN" ? "text-warning" :
                  log.level === "DEBUG" ? "text-muted-foreground" :
                  "text-success"
                }`}>
                  {log.level}
                </span>
                <span className="text-primary w-20">[{log.service}]</span>
                <span className="text-foreground flex-1">{log.message}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
