import { TopBar } from "@/components/layout/TopBar";
import { SectionHeader } from "@/components/common/SectionHeader";
import { Input } from "@/components/ui/input";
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
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Search, ExternalLink, Copy, Network, Filter } from "lucide-react";
import { articles, sectors } from "@/data/mockData";
import { useState } from "react";

export default function ArticleExplorer() {
  const [selectedArticle, setSelectedArticle] = useState<typeof articles[0] | null>(null);
  const [linkScoreMin, setLinkScoreMin] = useState([50]);
  const [hasEntities, setHasEntities] = useState(false);

  return (
    <div className="flex flex-col h-full">
      <TopBar
        title="Article Explorer"
        subtitle="Deep inspection of collected documents"
      />

      <div className="flex-1 flex overflow-hidden">
        {/* Filters Panel */}
        <aside className="w-72 border-r border-border p-4 space-y-6 overflow-auto scrollbar-thin">
          <div>
            <SectionHeader title="Search & Filter" />
            <div className="space-y-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={16} />
                <Input placeholder="Search articles..." className="pl-10 search-input" />
              </div>

              <div>
                <Label className="text-xs text-muted-foreground mb-2 block">Domain</Label>
                <Select>
                  <SelectTrigger className="bg-secondary border-border">
                    <SelectValue placeholder="All domains" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All domains</SelectItem>
                    <SelectItem value="sec.gov">sec.gov</SelectItem>
                    <SelectItem value="energy.gov">energy.gov</SelectItem>
                    <SelectItem value="fda.gov">fda.gov</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label className="text-xs text-muted-foreground mb-2 block">Sector</Label>
                <Select>
                  <SelectTrigger className="bg-secondary border-border">
                    <SelectValue placeholder="All sectors" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All sectors</SelectItem>
                    {sectors.map((s) => (
                      <SelectItem key={s.id} value={s.id}>{s.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label className="text-xs text-muted-foreground mb-2 block">Date Range</Label>
                <div className="flex gap-2">
                  <Input type="date" className="bg-secondary border-border text-sm" />
                  <Input type="date" className="bg-secondary border-border text-sm" />
                </div>
              </div>

              <div>
                <Label className="text-xs text-muted-foreground mb-2 block">File Type</Label>
                <Select>
                  <SelectTrigger className="bg-secondary border-border">
                    <SelectValue placeholder="All types" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All types</SelectItem>
                    <SelectItem value="pdf">PDF</SelectItem>
                    <SelectItem value="html">HTML</SelectItem>
                    <SelectItem value="xml">XML</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label className="text-xs text-muted-foreground mb-2 block">
                  Min Link Score: {linkScoreMin[0]}
                </Label>
                <Slider
                  value={linkScoreMin}
                  onValueChange={setLinkScoreMin}
                  max={100}
                  step={5}
                  className="mt-2"
                />
              </div>

              <div className="flex items-center justify-between">
                <Label className="text-sm text-foreground">Has Entities?</Label>
                <Switch checked={hasEntities} onCheckedChange={setHasEntities} />
              </div>

              <Button className="w-full" variant="default">
                <Filter size={16} className="mr-2" />
                Apply Filters
              </Button>
            </div>
          </div>
        </aside>

        {/* Results Table */}
        <div className="flex-1 overflow-auto p-4">
          <SectionHeader
            title="Results"
            description={`${articles.length} documents found`}
          />
          <div className="intel-card overflow-hidden">
            <table className="data-table">
              <thead>
                <tr>
                  <th>URL</th>
                  <th>Sector</th>
                  <th>Date</th>
                  <th>Score</th>
                  <th>Type</th>
                  <th>Preview</th>
                </tr>
              </thead>
              <tbody>
                {articles.map((article) => (
                  <tr
                    key={article.id}
                    className="cursor-pointer"
                    onClick={() => setSelectedArticle(article)}
                  >
                    <td className="max-w-[200px]">
                      <span className="text-primary font-mono text-xs truncate block">
                        {article.url}
                      </span>
                    </td>
                    <td>
                      <span className="chip chip-secondary">{article.sector}</span>
                    </td>
                    <td className="text-muted-foreground text-xs">{article.date}</td>
                    <td>
                      <span className={`font-mono text-sm ${article.linkScore >= 80 ? 'text-success' : article.linkScore >= 60 ? 'text-warning' : 'text-muted-foreground'}`}>
                        {article.linkScore}
                      </span>
                    </td>
                    <td className="text-xs">{article.docType}</td>
                    <td className="text-xs text-muted-foreground max-w-[200px] truncate">
                      {article.snippet}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Article Detail Drawer */}
      <Sheet open={!!selectedArticle} onOpenChange={() => setSelectedArticle(null)}>
        <SheetContent className="w-[600px] sm:max-w-[600px] bg-card border-border overflow-auto">
          {selectedArticle && (
            <>
              <SheetHeader>
                <SheetTitle className="text-foreground">Article Details</SheetTitle>
              </SheetHeader>

              <div className="mt-6 space-y-6">
                {/* Actions */}
                <div className="flex gap-2">
                  <Button variant="outline" size="sm">
                    <ExternalLink size={14} className="mr-2" />
                    Open URL
                  </Button>
                  <Button variant="outline" size="sm">
                    <Copy size={14} className="mr-2" />
                    Copy Text
                  </Button>
                  <Button variant="outline" size="sm">
                    <Network size={14} className="mr-2" />
                    View in Graph
                  </Button>
                </div>

                {/* Metadata */}
                <div className="intel-card">
                  <h4 className="text-sm font-medium mb-3">Metadata</h4>
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div>
                      <span className="text-muted-foreground">Sector:</span>
                      <span className="ml-2 text-foreground">{selectedArticle.sector}</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Date:</span>
                      <span className="ml-2 text-foreground">{selectedArticle.date}</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Link Score:</span>
                      <span className="ml-2 text-primary font-mono">{selectedArticle.linkScore}</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Type:</span>
                      <span className="ml-2 text-foreground">{selectedArticle.docType}</span>
                    </div>
                  </div>
                </div>

                {/* Content Tabs */}
                <Tabs defaultValue="clean" className="w-full">
                  <TabsList className="grid w-full grid-cols-4 bg-secondary">
                    <TabsTrigger value="clean">Clean Text</TabsTrigger>
                    <TabsTrigger value="raw">Raw HTML</TabsTrigger>
                    <TabsTrigger value="entities">Entities</TabsTrigger>
                    <TabsTrigger value="summary">AI Summary</TabsTrigger>
                  </TabsList>
                  <TabsContent value="clean" className="mt-4">
                    <div className="intel-card max-h-60 overflow-auto scrollbar-thin">
                      <p className="text-sm text-foreground leading-relaxed">
                        {selectedArticle.snippet} This document contains detailed analysis of regulatory compliance issues and potential enforcement actions. Key findings include multiple instances of procedural violations and recommendations for corrective measures...
                      </p>
                    </div>
                  </TabsContent>
                  <TabsContent value="raw" className="mt-4">
                    <div className="intel-card max-h-60 overflow-auto scrollbar-thin">
                      <pre className="text-xs font-mono text-muted-foreground">
{`<!DOCTYPE html>
<html>
<head>
  <title>Document</title>
</head>
<body>
  <article>
    <h1>Regulatory Notice</h1>
    <p>${selectedArticle.snippet}</p>
  </article>
</body>
</html>`}
                      </pre>
                    </div>
                  </TabsContent>
                  <TabsContent value="entities" className="mt-4">
                    <div className="intel-card space-y-3">
                      <div>
                        <span className="text-xs text-muted-foreground">Organizations:</span>
                        <div className="flex flex-wrap gap-2 mt-1">
                          <span className="chip chip-primary">SEC</span>
                          <span className="chip chip-primary">Treasury Dept</span>
                        </div>
                      </div>
                      <div>
                        <span className="text-xs text-muted-foreground">Locations:</span>
                        <div className="flex flex-wrap gap-2 mt-1">
                          <span className="chip chip-secondary">Washington D.C.</span>
                          <span className="chip chip-secondary">New York</span>
                        </div>
                      </div>
                      <div>
                        <span className="text-xs text-muted-foreground">Dates:</span>
                        <div className="flex flex-wrap gap-2 mt-1">
                          <span className="chip chip-secondary">January 15, 2024</span>
                        </div>
                      </div>
                    </div>
                  </TabsContent>
                  <TabsContent value="summary" className="mt-4">
                    <div className="intel-card">
                      <h4 className="text-sm font-medium text-primary mb-2">Intel Summary</h4>
                      <p className="text-sm text-foreground leading-relaxed">
                        This document outlines new sanctions compliance requirements for financial institutions operating in energy markets. Key implications include mandatory reporting within 48 hours of suspected violations and enhanced due diligence for transactions exceeding $50M.
                      </p>
                    </div>
                  </TabsContent>
                </Tabs>
              </div>
            </>
          )}
        </SheetContent>
      </Sheet>
    </div>
  );
}
