import { Database, Layers, ShieldCheck, Workflow } from 'lucide-react';
import type { PillarId } from '../data/credentials';

interface PillarIconProps {
  pillarId: PillarId;
  className?: string;
}

export function PillarIcon({ pillarId, className = 'h-4 w-4' }: PillarIconProps) {
  switch (pillarId) {
    case 'data-engineering':
      return <Workflow className={className} />;
    case 'ai-governance':
      return <ShieldCheck className={className} />;
    case 'lakebase':
      return <Database className={className} />;
    case 'enterprise-architecture':
      return <Layers className={className} />;
  }
}
