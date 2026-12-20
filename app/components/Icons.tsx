import { Activity, BarChart3, Brain, Check, ChevronDown, CircleDot, FileCheck2, FileText, Gauge, GitBranch, Layers3, Network, ScanLine, ShieldCheck, Sparkles, Target, UserRound, Workflow } from 'lucide-react';

export const icons = { scan: ScanLine, spark: Sparkles, pulse: Activity, chart: BarChart3, file: FileText, network: Network, target: Target, image: ScanLine, layers: Layers3, user: UserRound, shield: ShieldCheck, check: Check, gauge: Gauge, workflow: Workflow, brain: Brain, branch: GitBranch, dot: CircleDot, down: ChevronDown, fileCheck: FileCheck2 } as const;
export type IconName = keyof typeof icons;
export function Icon({ name, size = 20, strokeWidth = 1.7 }: { name: IconName; size?: number; strokeWidth?: number }) { const C = icons[name]; return <C size={size} strokeWidth={strokeWidth} aria-hidden="true" />; }
