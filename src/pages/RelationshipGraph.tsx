import { TopBar } from "@/components/layout/TopBar";
import { SectionHeader } from "@/components/common/SectionHeader";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { graphNodes, graphEdges, entities } from "@/data/mockData";
import { useState, useRef, useEffect } from "react";
import { ZoomIn, ZoomOut, Maximize2, TrendingUp, TrendingDown, Minus } from "lucide-react";

// Actual color values for canvas (CSS variables don't work in canvas)
const nodeColors: Record<string, string> = {
  ORG: "#0ea5e9",      // chart-1 - cyan
  PERSON: "#a855f7",   // chart-2 - purple
  GPE: "#22c55e",      // chart-3 - green
  EVENT: "#f59e0b",    // chart-4 - amber
};

export default function RelationshipGraph() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [selectedEntity, setSelectedEntity] = useState<typeof entities[0] | null>(null);
  const [zoom, setZoom] = useState(1);
  const [relationshipStrength, setRelationshipStrength] = useState([0.5]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.scale(dpr * zoom, dpr * zoom);

    // Clear canvas with dark background
    ctx.fillStyle = "#0a0f1a";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw edges
    graphEdges.forEach((edge) => {
      const source = graphNodes.find((n) => n.id === edge.source);
      const target = graphNodes.find((n) => n.id === edge.target);
      if (!source || !target) return;
      if (edge.weight < relationshipStrength[0]) return;

      ctx.beginPath();
      ctx.moveTo(source.x, source.y);
      ctx.lineTo(target.x, target.y);
      ctx.strokeStyle = `rgba(59, 130, 246, ${edge.weight * 0.5})`;
      ctx.lineWidth = edge.weight * 3;
      ctx.stroke();

      // Edge label
      const midX = (source.x + target.x) / 2;
      const midY = (source.y + target.y) / 2;
      ctx.font = "10px Inter, sans-serif";
      ctx.fillStyle = "#6b7280";
      ctx.textAlign = "center";
      ctx.fillText(edge.label, midX, midY - 5);
    });

    // Draw nodes
    graphNodes.forEach((node) => {
      const color = nodeColors[node.type] || "#0ea5e9";

      // Glow effect - convert hex to rgba for transparency
      const hexToRgba = (hex: string, alpha: number) => {
        const r = parseInt(hex.slice(1, 3), 16);
        const g = parseInt(hex.slice(3, 5), 16);
        const b = parseInt(hex.slice(5, 7), 16);
        return `rgba(${r}, ${g}, ${b}, ${alpha})`;
      };

      const gradient = ctx.createRadialGradient(node.x, node.y, 0, node.x, node.y, 40);
      gradient.addColorStop(0, hexToRgba(color, 0.3));
      gradient.addColorStop(1, "transparent");
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(node.x, node.y, 40, 0, Math.PI * 2);
      ctx.fill();

      // Node circle
      ctx.beginPath();
      ctx.arc(node.x, node.y, 20, 0, Math.PI * 2);
      ctx.fillStyle = color;
      ctx.fill();

      // Node label
      ctx.font = "12px Inter, sans-serif";
      ctx.fillStyle = "#e5e7eb";
      ctx.textAlign = "center";
      ctx.fillText(node.label, node.x, node.y + 35);

      // Type badge
      ctx.font = "9px Inter, sans-serif";
      ctx.fillStyle = "#0a0f1a";
      ctx.fillText(node.type, node.x, node.y + 4);
    });
  }, [zoom, relationshipStrength]);

  return (
    <div className="flex flex-col h-full">
      <TopBar
        title="Relationship Graph"
        subtitle="Network intelligence visualization"
      />

      <div className="flex-1 flex overflow-hidden">
        {/* Filters */}
        <aside className="w-72 border-r border-border p-4 space-y-6 overflow-auto scrollbar-thin">
          <div>
            <SectionHeader title="Graph Filters" />
            <div className="space-y-4">
              <div>
                <Label className="text-xs text-muted-foreground mb-2 block">Entity Type</Label>
                <Select defaultValue="all">
                  <SelectTrigger className="bg-secondary border-border">
                    <SelectValue placeholder="All types" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Types</SelectItem>
                    <SelectItem value="ORG">Organizations</SelectItem>
                    <SelectItem value="PERSON">People</SelectItem>
                    <SelectItem value="GPE">Countries/Locations</SelectItem>
                    <SelectItem value="EVENT">Events</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label className="text-xs text-muted-foreground mb-2 block">
                  Min Relationship Strength: {relationshipStrength[0].toFixed(2)}
                </Label>
                <Slider
                  value={relationshipStrength}
                  onValueChange={setRelationshipStrength}
                  max={1}
                  step={0.05}
                  className="mt-2"
                />
              </div>

              <div>
                <Label className="text-xs text-muted-foreground mb-2 block">Time Range</Label>
                <div className="flex gap-2">
                  <input type="date" className="flex-1 px-3 py-2 bg-secondary border border-border rounded-md text-sm text-foreground" />
                </div>
              </div>

              <div className="flex items-center justify-between">
                <Label className="text-sm text-foreground">Cross-sector links</Label>
                <Switch />
              </div>
            </div>
          </div>

          {/* Legend */}
          <div>
            <SectionHeader title="Legend" />
            <div className="space-y-2">
              {Object.entries(nodeColors).map(([type, color]) => (
                <div key={type} className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: color }} />
                  <span className="text-sm text-muted-foreground">{type}</span>
                </div>
              ))}
            </div>
          </div>
        </aside>

        {/* Graph Canvas */}
        <div className="flex-1 relative">
          <canvas
            ref={canvasRef}
            className="w-full h-full cursor-move"
            style={{ background: "#0a0f1a" }}
          />

          {/* Zoom Controls */}
          <div className="absolute bottom-4 right-4 flex gap-2">
            <Button
              variant="secondary"
              size="icon"
              onClick={() => setZoom((z) => Math.min(z + 0.1, 2))}
            >
              <ZoomIn size={16} />
            </Button>
            <Button
              variant="secondary"
              size="icon"
              onClick={() => setZoom((z) => Math.max(z - 0.1, 0.5))}
            >
              <ZoomOut size={16} />
            </Button>
            <Button variant="secondary" size="icon" onClick={() => setZoom(1)}>
              <Maximize2 size={16} />
            </Button>
          </div>
        </div>

        {/* Entity Detail Sidebar */}
        <aside className="w-80 border-l border-border p-4 overflow-auto scrollbar-thin">
          <SectionHeader title="Entity Details" />
          
          {/* Quick Select */}
          <div className="mb-4">
            <Select onValueChange={(id) => setSelectedEntity(entities.find((e) => e.id.toString() === id) || null)}>
              <SelectTrigger className="bg-secondary border-border">
                <SelectValue placeholder="Select entity..." />
              </SelectTrigger>
              <SelectContent>
                {entities.map((entity) => (
                  <SelectItem key={entity.id} value={entity.id.toString()}>
                    {entity.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {selectedEntity ? (
            <div className="space-y-4">
              <div className="intel-card">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-semibold text-foreground">{selectedEntity.name}</h3>
                  <span className="chip chip-primary">{selectedEntity.type}</span>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Total Mentions</span>
                    <span className="text-sm font-medium text-foreground">{selectedEntity.mentions.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Related Docs</span>
                    <span className="text-sm font-medium text-foreground">{selectedEntity.relatedDocs}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Risk Score</span>
                    <span className={`text-sm font-medium ${selectedEntity.riskScore >= 80 ? 'text-destructive' : selectedEntity.riskScore >= 50 ? 'text-warning' : 'text-success'}`}>
                      {selectedEntity.riskScore}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Trend</span>
                    <div className="flex items-center gap-1">
                      {selectedEntity.trend === "up" ? (
                        <TrendingUp size={14} className="text-destructive" />
                      ) : selectedEntity.trend === "down" ? (
                        <TrendingDown size={14} className="text-success" />
                      ) : (
                        <Minus size={14} className="text-muted-foreground" />
                      )}
                      <span className="text-sm capitalize text-foreground">{selectedEntity.trend}</span>
                    </div>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Last Anomaly</span>
                    <span className="text-sm text-foreground">{selectedEntity.lastAnomaly}</span>
                  </div>
                </div>
              </div>

              <Button className="w-full" variant="outline">
                View All Documents
              </Button>
            </div>
          ) : (
            <div className="text-center py-8 text-muted-foreground">
              <p className="text-sm">Select an entity to view details</p>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
