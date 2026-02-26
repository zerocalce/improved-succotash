import React from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Server,
  Box,
  Zap,
  Shield,
  Network,
  FileJson,
  Link as LinkIcon,
  Activity,
  Terminal,
  Layers,
} from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

// @ts-ignore
import spec from "@assets/polycrawl-service-copilot_spec_1772091485980.json";
// @ts-ignore
import avatar from "@assets/polycrawl-service-copilot_avatar_1772091472801.png";

const featureIcons = [Server, Network, Zap, Shield, Box, FileJson, LinkIcon];

export default function Home() {
  const archSteps = spec.architectureOverview.split(" -> ");

  const parsedFeatures = spec.keyFeatures.map((f: string, i: number) => {
    const [title, ...desc] = f.split(": ");
    return {
      title,
      description: desc.join(": "),
      Icon: featureIcons[i % featureIcons.length],
    };
  });

  return (
    <div className="min-h-screen w-full bg-background selection:bg-primary/30 relative overflow-hidden">
      {/* Top Banner */}
      <div className="w-full bg-primary/10 border-b border-primary/20 text-primary px-4 py-2 flex justify-center items-center text-xs font-mono tracking-widest z-50 relative">
        <Activity className="h-4 w-4 mr-3 animate-pulse" />
        SYSTEM ONLINE // DISTRIBUTED ORCHESTRATION READY
      </div>

      {/* Grid background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 pt-12 pb-24 relative z-10">
        {/* Navigation */}
        <nav className="flex justify-between items-center mb-16">
          <div className="flex items-center gap-2 font-mono font-bold text-lg text-primary">
            <Layers className="h-6 w-6" />
            <span>POLY<span className="text-foreground">CRAWL</span></span>
          </div>
          <div className="flex gap-4">
            <Button variant="ghost" className="font-mono text-sm">DOCS</Button>
            <Button variant="outline" className="border-primary/50 text-primary hover:bg-primary/10 font-mono text-sm">
              <Terminal className="h-4 w-4 mr-2" /> API STATUS
            </Button>
          </div>
        </nav>

        {/* Hero Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/10 border border-secondary/20 text-secondary text-xs font-mono mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-secondary"></span>
              </span>
              v2.1.0 // STABLE
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 leading-tight">
              {spec.name.split('-').map((word: string, i: number) => (
                <span key={i} className={i === 0 ? "text-primary text-glow block" : "block text-foreground"}>
                  {word.toUpperCase()}
                </span>
              ))}
            </h1>
            
            <p className="text-muted-foreground text-lg mb-8 leading-relaxed max-w-lg font-light">
              {spec.description.split('.')[0]}.
            </p>

            <div className="flex flex-wrap gap-4 mb-8">
              <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 font-mono font-bold box-glow">
                INITIALIZE WORKER
              </Button>
              <Button size="lg" variant="outline" className="border-border hover:bg-white/5 font-mono">
                VIEW REPOSITORY
              </Button>
            </div>

            <div className="flex flex-wrap gap-2">
              {spec.recommendedLibraries.map((lib: string) => (
                <Badge key={lib} variant="secondary" className="bg-muted text-muted-foreground font-mono text-xs border border-border">
                  {lib.split(':')[0]}
                </Badge>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative w-full max-w-md mx-auto lg:ml-auto"
          >
            <div className="absolute inset-0 bg-primary/20 blur-[100px] rounded-full" />
            <img
              src={avatar}
              alt="PolyCrawl Avatar"
              className="relative z-10 w-full rounded-2xl border border-primary/20 shadow-2xl shadow-primary/20 object-cover border-glow"
            />
          </motion.div>
        </div>

        {/* Architecture Flow */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-32"
        >
          <div className="flex items-center gap-4 mb-8">
            <div className="h-px bg-border flex-1" />
            <h2 className="text-2xl font-mono font-bold text-primary tracking-widest text-glow">
              01 // ORCHESTRATION_FLOW
            </h2>
            <div className="h-px bg-border flex-1" />
          </div>
          
          <div className="flex flex-wrap items-center gap-3 justify-center">
            {archSteps.map((step: string, idx: number) => (
              <React.Fragment key={idx}>
                <div className="bg-card/50 backdrop-blur-md border border-border/50 px-4 py-3 rounded-lg flex items-center gap-3 shadow-lg hover:border-primary/50 transition-colors text-sm font-medium">
                  <span className="text-primary font-mono opacity-50">
                    {idx + 1 < 10 ? `0${idx + 1}` : idx + 1}
                  </span>
                  {step}
                </div>
                {idx < archSteps.length - 1 && (
                  <ArrowRight className="text-muted-foreground h-5 w-5" />
                )}
              </React.Fragment>
            ))}
          </div>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-32"
        >
          <div className="flex items-center gap-4 mb-12">
            <h2 className="text-2xl font-mono font-bold text-primary tracking-widest text-glow">
              02 // CAPABILITIES
            </h2>
            <div className="h-px bg-border flex-1" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {parsedFeatures.map((f: any, i: number) => (
              <div key={i} className="group p-6 rounded-xl bg-card border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,255,255,0.1)] relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-bl-full -mr-4 -mt-4 transition-transform group-hover:scale-150" />
                <f.Icon className="h-8 w-8 text-primary mb-4" />
                <h3 className="text-lg font-bold mb-2 text-foreground font-mono">{f.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {f.description}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Code Snippets */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-32"
        >
          <div className="flex items-center gap-4 mb-12">
            <div className="h-px bg-border flex-1" />
            <h2 className="text-2xl font-mono font-bold text-primary tracking-widest text-glow">
              03 // IMPLEMENTATION
            </h2>
          </div>

          <div className="w-full max-w-4xl mx-auto">
            <Tabs defaultValue={spec.codeSnippets[0].title} className="w-full">
              <TabsList className="w-full justify-start bg-card/50 border border-border rounded-lg mb-6 p-1">
                {spec.codeSnippets.map((snippet: any) => (
                  <TabsTrigger 
                    key={snippet.title} 
                    value={snippet.title} 
                    className="font-mono text-xs md:text-sm data-[state=active]:bg-primary/10 data-[state=active]:text-primary"
                  >
                    {snippet.title}
                  </TabsTrigger>
                ))}
              </TabsList>
              
              {spec.codeSnippets.map((snippet: any) => (
                <TabsContent key={snippet.title} value={snippet.title}>
                  <div className="relative group">
                    <div className="absolute top-4 right-4 text-xs font-mono text-primary/50 bg-primary/10 px-2 py-1 rounded">
                      {snippet.language}
                    </div>
                    <pre className="bg-[#0D0D12] border border-border/50 rounded-lg p-6 overflow-x-auto text-sm font-mono text-muted-foreground shadow-2xl">
                      <code className="text-[13px] leading-relaxed text-blue-300">
                        {snippet.code.split('\n').map((line: string, i: number) => {
                          // Simple pseudo-highlighting
                          let coloredLine = line;
                          if (line.includes('import') || line.includes('package') || line.includes('from') || line.includes('def') || line.includes('func') || line.includes('class')) {
                            coloredLine = line.replace(/^(import|package|from|def|func|class)/, '<span class="text-secondary">$1</span>');
                          }
                          return (
                            <div key={i} className="table-row">
                              <span className="table-cell text-right pr-4 text-white/20 select-none">{i + 1}</span>
                              <span className="table-cell whitespace-pre" dangerouslySetInnerHTML={{__html: coloredLine}} />
                            </div>
                          );
                        })}
                      </code>
                    </pre>
                    <div className="mt-4 p-4 border-l-2 border-primary bg-primary/5 rounded-r-lg">
                      <p className="text-sm text-foreground/80 font-mono">
                        <Terminal className="inline h-4 w-4 mr-2 text-primary" />
                        {snippet.description}
                      </p>
                    </div>
                  </div>
                </TabsContent>
              ))}
            </Tabs>
          </div>
        </motion.div>

        {/* System Specs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          <div className="bg-card border border-border rounded-xl p-8">
            <h3 className="text-xl font-mono font-bold text-primary mb-4 flex items-center gap-2">
              <Zap className="h-5 w-5" />
              PERFORMANCE_TARGETS
            </h3>
            <p className="text-muted-foreground text-sm leading-relaxed mb-6">
              {spec.performanceRequirements}
            </p>
          </div>
          
          <div className="bg-card border border-border rounded-xl p-8">
            <h3 className="text-xl font-mono font-bold text-primary mb-4 flex items-center gap-2">
              <Server className="h-5 w-5" />
              DEPLOYMENT_TOPOLOGY
            </h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              {spec.deploymentPlan}
            </p>
          </div>
        </motion.div>
      </div>
      
      {/* Footer */}
      <footer className="border-t border-border mt-12 py-8 text-center text-sm font-mono text-muted-foreground">
        <p>POLYCRAWL SERVICE COPILOT // {new Date().getFullYear()} // DISTRIBUTED SCRAPING ENGINE</p>
      </footer>
    </div>
  );
}