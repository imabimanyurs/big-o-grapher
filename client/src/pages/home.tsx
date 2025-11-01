import { useState, useMemo, useEffect, useRef } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ReferenceLine,
} from "recharts";
import { complexityFunctions, generateDataPoints, formatComplexityValue } from "@/lib/complexity";
import { Info, Eye, Play, Pause, RotateCcw, FastForward, Rewind } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";

export default function Home() {
  const [n, setN] = useState(20);
  const [visibleCurves, setVisibleCurves] = useState<Record<string, boolean>>(
    Object.fromEntries(complexityFunctions.map((func) => [func.id, true]))
  );
  const [isPlaying, setIsPlaying] = useState(false);
  const [animationSpeed, setAnimationSpeed] = useState<"slow" | "medium" | "fast">("medium");
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  
  const shouldUseLogScale = useMemo(() => {
    return n > 15;
  }, [n]);
  
  const allData = useMemo(() => generateDataPoints(100, shouldUseLogScale), [shouldUseLogScale]);
  
  const visibleData = useMemo(() => allData.slice(0, n), [allData, n]);
  
  const currentValues = useMemo(() => {
    return complexityFunctions.map((func) => ({
      ...func,
      value: func.calculate(n),
    }));
  }, [n]);

  const maxVisibleValue = useMemo(() => {
    let max = 0;
    visibleData.forEach((point) => {
      complexityFunctions.forEach((func) => {
        const val = point[func.id];
        if (typeof val === "number" && isFinite(val)) {
          max = Math.max(max, val);
        }
      });
    });
    return max;
  }, [visibleData]);

  const yAxisDomain = useMemo(() => {
    if (shouldUseLogScale) {
      return ["auto", "auto"] as [string, string];
    }
    if (maxVisibleValue > 1000000) return [0, maxVisibleValue * 1.1];
    if (maxVisibleValue > 10000) return [0, maxVisibleValue * 1.2];
    if (maxVisibleValue > 1000) return [0, maxVisibleValue * 1.3];
    return [0, maxVisibleValue * 1.5];
  }, [maxVisibleValue, shouldUseLogScale]);
  
  const yAxisTickFormatter = useMemo(() => {
    if (shouldUseLogScale) {
      return (value: number) => {
        const actualValue = Math.pow(10, value);
        return formatComplexityValue(actualValue);
      };
    }
    return formatComplexityValue;
  }, [shouldUseLogScale]);

  const toggleCurveVisibility = (id: string) => {
    setVisibleCurves((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleAllCurves = (visible: boolean) => {
    setVisibleCurves(Object.fromEntries(complexityFunctions.map((func) => [func.id, visible])));
  };

  const visibleCount = Object.values(visibleCurves).filter(Boolean).length;

  const speedMs = useMemo(() => {
    switch (animationSpeed) {
      case "slow": return 200;
      case "medium": return 100;
      case "fast": return 50;
    }
  }, [animationSpeed]);

  useEffect(() => {
    if (!isPlaying) {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
      return;
    }

    intervalRef.current = setInterval(() => {
      setN((prevN) => {
        if (prevN >= 100) {
          if (intervalRef.current) {
            clearInterval(intervalRef.current);
            intervalRef.current = null;
          }
          setIsPlaying(false);
          return 100;
        }
        return prevN + 1;
      });
    }, speedMs);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [isPlaying, speedMs]);

  const handlePlayPause = () => {
    if (n >= 100 && !isPlaying) {
      setN(1);
    }
    setIsPlaying(!isPlaying);
  };

  const handleReset = () => {
    setIsPlaying(false);
    setN(1);
  };

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <Card className="glass-strong shadow-2xl border-white/30">
          <CardHeader className="pb-3 pt-4 px-4 space-y-0">
            <CardTitle className="text-sm font-mono">n = {label}</CardTitle>
          </CardHeader>
          <CardContent className="pb-4 px-4 space-y-1">
            {payload
              .filter((p: any) => p.value !== null && isFinite(p.value))
              .sort((a: any, b: any) => {
                const func = complexityFunctions.find((f) => f.id === a.dataKey);
                const actualValueA = func?.calculate(label) || 0;
                const funcB = complexityFunctions.find((f) => f.id === b.dataKey);
                const actualValueB = funcB?.calculate(label) || 0;
                return actualValueA - actualValueB;
              })
              .map((entry: any, index: number) => {
                const func = complexityFunctions.find((f) => f.id === entry.dataKey);
                const actualValue = func?.calculate(label) || 0;
                return (
                  <div key={index} className="flex items-center justify-between gap-4 text-xs">
                    <div className="flex items-center gap-2">
                      <div
                        className="w-3 h-0.5 rounded-full"
                        style={{ backgroundColor: entry.color }}
                      />
                      <span className="font-mono font-medium">{func?.notation}</span>
                    </div>
                    <span className="font-mono text-muted-foreground">
                      {formatComplexityValue(actualValue)}
                    </span>
                  </div>
                );
              })}
          </CardContent>
        </Card>
      );
    }
    return null;
  };

  return (
    <div className="min-h-screen">
      <div className="container mx-auto px-4 py-6 md:py-8 max-w-7xl">
        <div className="mb-6 md:mb-8 flex items-start justify-between gap-4">
          <div className="space-y-2 flex-1">
            <h1 className="text-3xl md:text-4xl font-bold tracking-tight drop-shadow-sm">
              Big O Notation Visualizer
            </h1>
            <p className="text-base md:text-lg text-muted-foreground">
              Explore how algorithm complexity grows with input size
            </p>
          </div>
          <ThemeToggle />
        </div>

        <div className="grid gap-6">
          <Card className="glass-card shadow-xl">
            <CardHeader className="pb-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <CardTitle className="text-xl">Interactive Complexity Graph</CardTitle>
                  <CardDescription>
                    Adjust the slider to see how different complexities scale
                  </CardDescription>
                </div>
                <div className="flex items-baseline gap-2 glass px-4 py-2 rounded-md shadow-md">
                  <span className="text-sm font-medium text-muted-foreground">n =</span>
                  <span className="text-4xl md:text-5xl font-bold font-mono text-primary drop-shadow-sm">
                    {n}
                  </span>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4 px-2">
                <div className="flex items-center justify-between mb-2 gap-2 flex-wrap">
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className="text-xs font-medium">
                      <Eye className="w-3 h-3 mr-1" />
                      {visibleCount} / {complexityFunctions.length} curves
                    </Badge>
                    {shouldUseLogScale && (
                      <Badge variant="secondary" className="text-xs font-mono">
                        Logarithmic Scale
                      </Badge>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={handleReset}
                      data-testid="button-reset-animation"
                    >
                      <RotateCcw className="w-3.5 h-3.5 mr-1.5" />
                      Reset
                    </Button>
                    <div className="flex items-center gap-1 border border-border rounded-md p-0.5">
                      <button
                        onClick={() => setAnimationSpeed("slow")}
                        className={`px-2 py-1 text-xs rounded transition-colors ${
                          animationSpeed === "slow"
                            ? "bg-primary text-primary-foreground"
                            : "hover-elevate"
                        }`}
                        data-testid="button-speed-slow"
                      >
                        Slow
                      </button>
                      <button
                        onClick={() => setAnimationSpeed("medium")}
                        className={`px-2 py-1 text-xs rounded transition-colors ${
                          animationSpeed === "medium"
                            ? "bg-primary text-primary-foreground"
                            : "hover-elevate"
                        }`}
                        data-testid="button-speed-medium"
                      >
                        Medium
                      </button>
                      <button
                        onClick={() => setAnimationSpeed("fast")}
                        className={`px-2 py-1 text-xs rounded transition-colors ${
                          animationSpeed === "fast"
                            ? "bg-primary text-primary-foreground"
                            : "hover-elevate"
                        }`}
                        data-testid="button-speed-fast"
                      >
                        Fast
                      </button>
                    </div>
                    <Button
                      size="sm"
                      variant={isPlaying ? "secondary" : "default"}
                      onClick={handlePlayPause}
                      data-testid="button-play-pause"
                    >
                      {isPlaying ? (
                        <>
                          <Pause className="w-3.5 h-3.5 mr-1.5" />
                          Pause
                        </>
                      ) : (
                        <>
                          <Play className="w-3.5 h-3.5 mr-1.5" />
                          Play
                        </>
                      )}
                    </Button>
                  </div>
                </div>
                <Slider
                  value={[n]}
                  onValueChange={(value) => {
                    setN(value[0]);
                    if (isPlaying) setIsPlaying(false);
                  }}
                  min={1}
                  max={100}
                  step={1}
                  className="w-full"
                  data-testid="slider-n-value"
                  disabled={isPlaying}
                />
                <div className="flex justify-between text-xs text-muted-foreground font-mono px-1">
                  <span>1</span>
                  <span>25</span>
                  <span>50</span>
                  <span>75</span>
                  <span>100</span>
                </div>
              </div>

              <div className="w-full h-[400px] md:h-[500px]">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart
                    data={visibleData}
                    margin={{ top: 10, right: 10, left: 10, bottom: 5 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" className="stroke-border" opacity={0.3} />
                    <XAxis
                      dataKey="n"
                      label={{ value: "Input Size (n)", position: "insideBottom", offset: -5 }}
                      tick={{ fontSize: 12 }}
                      className="text-muted-foreground"
                    />
                    <YAxis
                      label={{ 
                        value: shouldUseLogScale ? "Operations (log₁₀ scale)" : "Operations", 
                        angle: -90, 
                        position: "insideLeft" 
                      }}
                      tick={{ fontSize: 12 }}
                      domain={yAxisDomain}
                      scale="auto"
                      tickFormatter={yAxisTickFormatter}
                      className="text-muted-foreground"
                      allowDataOverflow={false}
                    />
                    <Tooltip content={<CustomTooltip />} />
                    <Legend
                      wrapperStyle={{ paddingTop: "20px" }}
                      iconType="line"
                      formatter={(value) => {
                        const func = complexityFunctions.find((f) => f.id === value);
                        if (!func || !visibleCurves[func.id]) return null;
                        return (
                          <span className="text-xs font-mono font-medium">
                            {func?.notation}
                          </span>
                        );
                      }}
                    />
                    <ReferenceLine
                      x={n}
                      stroke="hsl(var(--primary))"
                      strokeDasharray="5 5"
                      strokeWidth={2}
                      opacity={0.6}
                    />
                    {complexityFunctions.map((func) => (
                      <Line
                        key={func.id}
                        type="monotone"
                        dataKey={func.id}
                        stroke={func.color}
                        strokeWidth={2.5}
                        dot={false}
                        activeDot={{ r: 6 }}
                        isAnimationActive={false}
                        connectNulls={false}
                        hide={!visibleCurves[func.id]}
                      />
                    ))}
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          <Card className="glass-card shadow-xl">
            <CardHeader>
              <div className="flex items-center justify-between gap-4">
                <div className="space-y-1">
                  <CardTitle className="text-lg">Curve Visibility</CardTitle>
                  <CardDescription>
                    Toggle individual complexity curves on or off
                  </CardDescription>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => toggleAllCurves(true)}
                    className="text-xs px-3 py-1.5 rounded-md hover-elevate active-elevate-2 glass font-medium shadow-sm"
                    data-testid="button-show-all-curves"
                  >
                    Show All
                  </button>
                  <button
                    onClick={() => toggleAllCurves(false)}
                    className="text-xs px-3 py-1.5 rounded-md hover-elevate active-elevate-2 glass font-medium shadow-sm"
                    data-testid="button-hide-all-curves"
                  >
                    Hide All
                  </button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {complexityFunctions.map((func) => (
                  <div
                    key={func.id}
                    className="flex items-center justify-between gap-3 p-3 rounded-md glass hover-elevate shadow-sm"
                    data-testid={`toggle-curve-${func.id}`}
                  >
                    <div className="flex items-center gap-3 flex-1">
                      <div
                        className="w-3 h-3 rounded-full flex-shrink-0"
                        style={{ backgroundColor: func.color }}
                      />
                      <Label
                        htmlFor={`toggle-${func.id}`}
                        className="text-sm font-mono font-medium cursor-pointer flex-1"
                      >
                        {func.notation}
                      </Label>
                    </div>
                    <Switch
                      id={`toggle-${func.id}`}
                      checked={visibleCurves[func.id]}
                      onCheckedChange={() => toggleCurveVisibility(func.id)}
                      data-testid={`switch-curve-${func.id}`}
                    />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {currentValues.map((item) => (
              <Card
                key={item.id}
                className="glass-card hover-elevate transition-all shadow-lg"
                data-testid={`card-complexity-${item.id}`}
              >
                <CardHeader className="pb-3 space-y-0">
                  <div className="flex items-start justify-between gap-2">
                    <div className="space-y-1 flex-1">
                      <CardTitle className="text-base font-mono flex items-center gap-2">
                        <div
                          className="w-3 h-3 rounded-full"
                          style={{ backgroundColor: item.color }}
                        />
                        {item.notation}
                      </CardTitle>
                      <CardDescription className="text-xs font-medium">
                        {item.label}
                      </CardDescription>
                    </div>
                    <Badge
                      variant="secondary"
                      className="font-mono text-xs px-2 py-1"
                      data-testid={`text-value-${item.id}`}
                    >
                      {formatComplexityValue(item.value)}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="pb-4">
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card className="glass-strong shadow-xl border-primary/30">
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <Info className="w-4 h-4" />
                Understanding Big O Notation
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm text-muted-foreground">
              <p>
                Big O notation describes how an algorithm's runtime or space requirements grow
                relative to the input size. It helps compare algorithm efficiency.
              </p>
              <div className="grid gap-2 text-xs">
                <div className="flex gap-2">
                  <span className="font-mono font-medium text-foreground min-w-20">Excellent:</span>
                  <span>O(1), O(log n)</span>
                </div>
                <div className="flex gap-2">
                  <span className="font-mono font-medium text-foreground min-w-20">Good:</span>
                  <span>O(n), O(n log n)</span>
                </div>
                <div className="flex gap-2">
                  <span className="font-mono font-medium text-foreground min-w-20">Fair:</span>
                  <span>O(n²)</span>
                </div>
                <div className="flex gap-2">
                  <span className="font-mono font-medium text-foreground min-w-20">Poor:</span>
                  <span>O(n³), O(2ⁿ), O(n!)</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
