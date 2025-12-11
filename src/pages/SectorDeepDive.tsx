import { TopBar } from "@/components/layout/TopBar";
import { MetricCard } from "@/components/common/MetricCard";
import { SectionHeader } from "@/components/common/SectionHeader";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  FileText,
  Building2,
  TrendingUp,
  AlertTriangle,
  Network,
} from "lucide-react";
import {
  sectors,
  entities,
  keywordTrendData,
  sentimentData,
  documentTypeData,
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
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";
import { useState } from "react";

export default function SectorDeepDive() {
  const [selectedSector, setSelectedSector] = useState(sectors[0].id);

  const sectorEntities = entities.slice(0, 5);

  return (
    <div className="flex flex-col h-full">
      <TopBar
        title="Sector Deep Dive"
        subtitle="Comprehensive intelligence insights for a single sector"
      />

      <div className="flex-1 p-6 space-y-6 overflow-auto">
        {/* Sector Selector */}
        <div className="flex items-center gap-4">
          <Select value={selectedSector} onValueChange={setSelectedSector}>
            <SelectTrigger className="w-56 bg-secondary border-border">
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
          <span className="text-sm text-muted-foreground">
            Viewing intelligence for selected sector
          </span>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-4 gap-4 animate-fade-up">
          <MetricCard
            title="Total Documents"
            value="12,847"
            change="+18% this month"
            changeType="positive"
            icon={FileText}
          />
          <MetricCard
            title="Top Organization"
            value="OPEC"
            change="2,341 mentions"
            changeType="neutral"
            icon={Building2}
          />
          <MetricCard
            title="Sentiment Direction"
            value="Negative"
            change="-12% shift"
            changeType="negative"
            icon={TrendingUp}
          />
          <MetricCard
            title="High-Risk Keywords"
            value="23"
            change="Sanctions, tariffs, embargo"
            changeType="neutral"
            icon={AlertTriangle}
          />
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-2 gap-6">
          {/* Keyword Evolution */}
          <div className="intel-card animate-fade-up stagger-1">
            <SectionHeader title="Keyword Evolution Timeline" />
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
                <Line type="monotone" dataKey="sanctions" stroke="hsl(var(--chart-1))" strokeWidth={2} />
                <Line type="monotone" dataKey="tariffs" stroke="hsl(var(--chart-2))" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Document Type Distribution */}
          <div className="intel-card animate-fade-up stagger-2">
            <SectionHeader title="Document Type Distribution" />
            <ResponsiveContainer width="100%" height={280}>
              <PieChart>
                <Pie
                  data={documentTypeData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {documentTypeData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--popover))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                  }}
                />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Sentiment & Entity Charts */}
        <div className="grid grid-cols-2 gap-6">
          {/* Sentiment Score */}
          <div className="intel-card animate-fade-up stagger-3">
            <SectionHeader title="Sentiment Score Timeline" />
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={sentimentData}>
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
                <Line type="monotone" dataKey="positive" stroke="hsl(var(--success))" strokeWidth={2} />
                <Line type="monotone" dataKey="neutral" stroke="hsl(var(--muted-foreground))" strokeWidth={2} />
                <Line type="monotone" dataKey="negative" stroke="hsl(var(--destructive))" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Entity Frequency */}
          <div className="intel-card animate-fade-up stagger-4">
            <SectionHeader title="Entity Frequency" />
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={sectorEntities} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis type="number" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                <YAxis dataKey="name" type="category" stroke="hsl(var(--muted-foreground))" fontSize={11} width={100} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--popover))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                  }}
                />
                <Bar dataKey="mentions" fill="hsl(var(--primary))" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Top Entities Table */}
        <div className="intel-card animate-fade-up">
          <SectionHeader title="Top Entities" description="Most frequently mentioned entities in this sector" />
          <table className="data-table">
            <thead>
              <tr>
                <th>Entity Name</th>
                <th>Type</th>
                <th>Mentions</th>
                <th>Risk Level</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {sectorEntities.map((entity) => (
                <tr key={entity.id}>
                  <td className="font-medium text-foreground">{entity.name}</td>
                  <td>
                    <span className="chip chip-primary">{entity.type}</span>
                  </td>
                  <td className="font-mono text-sm">{entity.mentions.toLocaleString()}</td>
                  <td>
                    <span className={`chip ${entity.riskScore >= 80 ? 'severity-critical' : entity.riskScore >= 50 ? 'severity-high' : 'severity-low'}`}>
                      {entity.riskScore >= 80 ? 'Critical' : entity.riskScore >= 50 ? 'High' : 'Low'}
                    </span>
                  </td>
                  <td>
                    <Button variant="ghost" size="sm">
                      <Network size={14} className="mr-1" />
                      View in Graph
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
