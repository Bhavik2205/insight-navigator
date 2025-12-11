import { TopBar } from "@/components/layout/TopBar";
import { SectionHeader } from "@/components/common/SectionHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Save,
  CheckCircle,
  RotateCcw,
  Plus,
  X,
  FileCode,
  Settings,
} from "lucide-react";
import { configYaml } from "@/data/mockData";
import { useState } from "react";
import { toast } from "@/hooks/use-toast";

export default function ConfigEditor() {
  const [config, setConfig] = useState(configYaml);
  const [seeds, setSeeds] = useState([
    "https://energy.gov",
    "https://eia.gov",
    "https://opec.org",
  ]);
  const [keywords, setKeywords] = useState([
    "sanctions",
    "pipeline",
    "crude oil",
    "natural gas",
  ]);
  const [newSeed, setNewSeed] = useState("");
  const [newKeyword, setNewKeyword] = useState("");

  const handleSave = () => {
    toast({
      title: "Configuration Saved",
      description: "Your changes have been saved successfully.",
    });
  };

  const handleValidate = () => {
    toast({
      title: "Configuration Valid",
      description: "No syntax errors detected in configuration.",
    });
  };

  const handleRestart = () => {
    toast({
      title: "Crawler Restarting",
      description: "The crawler is restarting with the new configuration.",
    });
  };

  const addSeed = () => {
    if (newSeed && !seeds.includes(newSeed)) {
      setSeeds([...seeds, newSeed]);
      setNewSeed("");
    }
  };

  const removeSeed = (seed: string) => {
    setSeeds(seeds.filter((s) => s !== seed));
  };

  const addKeyword = () => {
    if (newKeyword && !keywords.includes(newKeyword)) {
      setKeywords([...keywords, newKeyword]);
      setNewKeyword("");
    }
  };

  const removeKeyword = (keyword: string) => {
    setKeywords(keywords.filter((k) => k !== keyword));
  };

  return (
    <div className="flex flex-col h-full">
      <TopBar
        title="Config Editor"
        subtitle="Modify crawling configuration dynamically"
      />

      <div className="flex-1 p-6 overflow-auto">
        <Tabs defaultValue="visual" className="w-full">
          <div className="flex items-center justify-between mb-6">
            <TabsList className="bg-secondary">
              <TabsTrigger value="visual" className="flex items-center gap-2">
                <Settings size={14} />
                Visual Editor
              </TabsTrigger>
              <TabsTrigger value="yaml" className="flex items-center gap-2">
                <FileCode size={14} />
                YAML Editor
              </TabsTrigger>
            </TabsList>

            <div className="flex gap-2">
              <Button variant="outline" onClick={handleValidate}>
                <CheckCircle size={16} className="mr-2" />
                Validate
              </Button>
              <Button variant="outline" onClick={handleSave}>
                <Save size={16} className="mr-2" />
                Save
              </Button>
              <Button onClick={handleRestart}>
                <RotateCcw size={16} className="mr-2" />
                Restart Crawler
              </Button>
            </div>
          </div>

          <TabsContent value="visual" className="space-y-6">
            <div className="grid grid-cols-2 gap-6">
              {/* Seeds Editor */}
              <div className="intel-card animate-fade-up">
                <SectionHeader title="Seed URLs" description="Starting points for the crawler" />
                <div className="space-y-3">
                  {seeds.map((seed) => (
                    <div key={seed} className="flex items-center gap-2 p-2 bg-secondary/50 rounded-lg">
                      <span className="flex-1 text-sm font-mono text-primary truncate">{seed}</span>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-6 w-6"
                        onClick={() => removeSeed(seed)}
                      >
                        <X size={14} />
                      </Button>
                    </div>
                  ))}
                  <div className="flex gap-2 mt-4">
                    <Input
                      placeholder="https://example.com"
                      value={newSeed}
                      onChange={(e) => setNewSeed(e.target.value)}
                      className="search-input"
                    />
                    <Button variant="outline" onClick={addSeed}>
                      <Plus size={16} />
                    </Button>
                  </div>
                </div>
              </div>

              {/* Keywords Editor */}
              <div className="intel-card animate-fade-up stagger-1">
                <SectionHeader title="Keywords" description="Terms to track and prioritize" />
                <div className="flex flex-wrap gap-2 mb-4">
                  {keywords.map((keyword) => (
                    <span
                      key={keyword}
                      className="chip chip-primary flex items-center gap-1 pr-1"
                    >
                      {keyword}
                      <button
                        className="ml-1 hover:text-destructive"
                        onClick={() => removeKeyword(keyword)}
                      >
                        <X size={12} />
                      </button>
                    </span>
                  ))}
                </div>
                <div className="flex gap-2">
                  <Input
                    placeholder="New keyword"
                    value={newKeyword}
                    onChange={(e) => setNewKeyword(e.target.value)}
                    className="search-input"
                  />
                  <Button variant="outline" onClick={addKeyword}>
                    <Plus size={16} />
                  </Button>
                </div>
              </div>
            </div>

            {/* Settings Grid */}
            <div className="grid grid-cols-3 gap-6">
              <div className="intel-card animate-fade-up stagger-2">
                <SectionHeader title="Timing Settings" />
                <div className="space-y-4">
                  <div>
                    <Label className="text-xs text-muted-foreground">Timeout (seconds)</Label>
                    <Input type="number" defaultValue={30} className="mt-1 search-input" />
                  </div>
                  <div>
                    <Label className="text-xs text-muted-foreground">Download Delay (seconds)</Label>
                    <Input type="number" defaultValue={0.5} step={0.1} className="mt-1 search-input" />
                  </div>
                  <div>
                    <Label className="text-xs text-muted-foreground">Retry Times</Label>
                    <Input type="number" defaultValue={3} className="mt-1 search-input" />
                  </div>
                </div>
              </div>

              <div className="intel-card animate-fade-up stagger-3">
                <SectionHeader title="Concurrency Settings" />
                <div className="space-y-4">
                  <div>
                    <Label className="text-xs text-muted-foreground">Concurrent Requests</Label>
                    <Input type="number" defaultValue={16} className="mt-1 search-input" />
                  </div>
                  <div>
                    <Label className="text-xs text-muted-foreground">Concurrent Requests per Domain</Label>
                    <Input type="number" defaultValue={4} className="mt-1 search-input" />
                  </div>
                </div>
              </div>

              <div className="intel-card animate-fade-up stagger-4">
                <SectionHeader title="Filtering" />
                <div className="space-y-4">
                  <div>
                    <Label className="text-xs text-muted-foreground">Min Link Score</Label>
                    <Input type="number" defaultValue={50} className="mt-1 search-input" />
                  </div>
                  <div>
                    <Label className="text-xs text-muted-foreground">Max Depth</Label>
                    <Input type="number" defaultValue={3} className="mt-1 search-input" />
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="yaml">
            <div className="intel-card animate-fade-up">
              <SectionHeader title="config.yaml" description="Direct configuration file editing" />
              <Textarea
                value={config}
                onChange={(e) => setConfig(e.target.value)}
                className="font-mono text-sm h-[600px] bg-background border-border resize-none"
              />
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
