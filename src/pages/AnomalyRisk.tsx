import { TopBar } from "@/components/layout/TopBar";
import { SectionHeader } from "@/components/common/SectionHeader";
import { SeverityBadge } from "@/components/common/SeverityBadge";
import { Button } from "@/components/ui/button";
import { TrendingUp, TrendingDown, Minus, FileText, ExternalLink } from "lucide-react";
import { anomalyData, entities } from "@/data/mockData";
import {
  Tooltip,
  ResponsiveContainer,
} from "recharts";

// Generate heatmap data
const heatmapData = [
  { keyword: "sanctions", entity: "Gazprom", value: 95 },
  { keyword: "sanctions", entity: "Iran", value: 88 },
  { keyword: "sanctions", entity: "Shell", value: 32 },
  { keyword: "tariffs", entity: "China", value: 75 },
  { keyword: "tariffs", entity: "Gazprom", value: 45 },
  { keyword: "merger", entity: "Shell", value: 62 },
  { keyword: "merger", entity: "Moderna", value: 28 },
  { keyword: "arbitration", entity: "Gazprom", value: 89 },
  { keyword: "arbitration", entity: "Iran", value: 55 },
];

const keywords = ["sanctions", "tariffs", "merger", "arbitration"];
const entityNames = ["Gazprom", "Iran", "Shell", "China", "Moderna"];

function getHeatmapValue(keyword: string, entity: string): number {
  const item = heatmapData.find((d) => d.keyword === keyword && d.entity === entity);
  return item?.value || 0;
}

function getHeatmapColor(value: number): string {
  if (value >= 80) return "bg-destructive";
  if (value >= 60) return "bg-warning";
  if (value >= 40) return "bg-primary";
  if (value > 0) return "bg-primary/40";
  return "bg-secondary";
}

export default function AnomalyRisk() {
  return (
    <div className="flex flex-col h-full">
      <TopBar
        title="Anomaly & Risk Dashboard"
        subtitle="Spikes, anomalies, and unusual patterns detection"
      />

      <div className="flex-1 p-6 space-y-6 overflow-auto">
        {/* Anomaly Feed */}
        <div className="intel-card animate-fade-up">
          <SectionHeader 
            title="Anomaly Feed" 
            description="Ranked by severity - click to investigate"
          />
          <div className="space-y-3">
            {anomalyData.map((anomaly) => (
              <div
                key={anomaly.id}
                className="flex items-center justify-between p-4 rounded-lg bg-secondary/30 hover:bg-secondary/50 transition-colors cursor-pointer group"
              >
                <div className="flex items-center gap-4">
                  <SeverityBadge severity={anomaly.severity} />
                  <div>
                    <p className="text-sm font-medium text-foreground group-hover:text-primary transition-colors">
                      {anomaly.description}
                    </p>
                    <div className="flex items-center gap-4 mt-1">
                      <span className="text-xs text-muted-foreground">
                        Entity: <span className="text-primary">{anomaly.entity}</span>
                      </span>
                      <span className="text-xs text-muted-foreground">{anomaly.timestamp}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span className={`text-lg font-semibold ${anomaly.changePercent > 200 ? 'text-destructive' : 'text-warning'}`}>
                    +{anomaly.changePercent}%
                  </span>
                  <Button variant="ghost" size="sm">
                    <ExternalLink size={14} />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Heatmap */}
        <div className="intel-card animate-fade-up stagger-1">
          <SectionHeader 
            title="Entity-Keyword Co-occurrence Heatmap" 
            description="Visualizing spike intensity across entity-keyword pairs"
          />
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr>
                  <th className="text-left text-sm text-muted-foreground py-3 px-4 border-b border-border"></th>
                  {entityNames.map((entity) => (
                    <th key={entity} className="text-center text-sm text-muted-foreground py-3 px-4 border-b border-border">
                      {entity}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {keywords.map((keyword) => (
                  <tr key={keyword}>
                    <td className="text-sm text-muted-foreground py-3 px-4 border-b border-border/50 capitalize">
                      {keyword}
                    </td>
                    {entityNames.map((entity) => {
                      const value = getHeatmapValue(keyword, entity);
                      return (
                        <td key={entity} className="py-2 px-4 border-b border-border/50">
                          <div
                            className={`w-full h-10 rounded flex items-center justify-center text-xs font-mono ${getHeatmapColor(value)} ${value >= 60 ? 'text-foreground' : 'text-muted-foreground'}`}
                            title={`${keyword} × ${entity}: ${value}`}
                          >
                            {value > 0 ? value : '-'}
                          </div>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex items-center gap-6 mt-4 text-xs text-muted-foreground">
            <span>Intensity:</span>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-secondary rounded" />
              <span>None</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-primary/40 rounded" />
              <span>Low</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-primary rounded" />
              <span>Medium</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-warning rounded" />
              <span>High</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-destructive rounded" />
              <span>Critical</span>
            </div>
          </div>
        </div>

        {/* Risk Score Table */}
        <div className="intel-card animate-fade-up stagger-2">
          <SectionHeader title="Risk Score Table" description="Entities ranked by risk assessment" />
          <table className="data-table">
            <thead>
              <tr>
                <th>Entity</th>
                <th>Risk Score</th>
                <th>Trend</th>
                <th>Last Anomaly</th>
                <th>Related Documents</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {entities.map((entity) => (
                <tr key={entity.id}>
                  <td>
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-foreground">{entity.name}</span>
                      <span className="chip chip-secondary text-xs">{entity.type}</span>
                    </div>
                  </td>
                  <td>
                    <div className="flex items-center gap-2">
                      <div className="w-24 h-2 bg-secondary rounded-full overflow-hidden">
                        <div
                          className={`h-full ${entity.riskScore >= 80 ? 'bg-destructive' : entity.riskScore >= 50 ? 'bg-warning' : 'bg-success'}`}
                          style={{ width: `${entity.riskScore}%` }}
                        />
                      </div>
                      <span className="font-mono text-sm text-foreground">{entity.riskScore}</span>
                    </div>
                  </td>
                  <td>
                    <div className="flex items-center gap-1">
                      {entity.trend === "up" ? (
                        <TrendingUp size={14} className="text-destructive" />
                      ) : entity.trend === "down" ? (
                        <TrendingDown size={14} className="text-success" />
                      ) : (
                        <Minus size={14} className="text-muted-foreground" />
                      )}
                      <span className="text-sm capitalize text-muted-foreground">{entity.trend}</span>
                    </div>
                  </td>
                  <td className="text-sm text-muted-foreground">{entity.lastAnomaly}</td>
                  <td>
                    <Button variant="ghost" size="sm" className="text-primary">
                      <FileText size={14} className="mr-1" />
                      {entity.relatedDocs} docs
                    </Button>
                  </td>
                  <td>
                    <Button variant="outline" size="sm">
                      Investigate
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
