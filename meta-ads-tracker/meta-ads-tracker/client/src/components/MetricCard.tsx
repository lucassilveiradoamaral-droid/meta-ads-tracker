import { Card } from '@/components/ui/card';
import { LucideIcon } from 'lucide-react';

interface MetricCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: LucideIcon;
  iconColor: string;
}

export function MetricCard({ title, value, subtitle, icon: Icon, iconColor }: MetricCardProps) {
  return (
    <Card className="glass-card p-6 hover:scale-105 transition-transform duration-200 relative overflow-hidden group">
      {/* Gradiente de fundo sutil */}
      <div 
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ 
          background: `linear-gradient(135deg, ${iconColor}10 0%, transparent 100%)` 
        }}
      />
      
      <div className="flex items-start justify-between relative z-10">
        <div className="flex-1">
          <p className="text-sm text-muted-foreground mb-2">{title}</p>
          <h3 className="text-3xl font-bold text-foreground mb-1">{value}</h3>
          {subtitle && (
            <p className="text-xs text-muted-foreground">{subtitle}</p>
          )}
        </div>
        <div 
          className="p-3 rounded-xl shadow-lg" 
          style={{ 
            backgroundColor: `${iconColor}25`,
            boxShadow: `0 4px 20px ${iconColor}30`
          }}
        >
          <Icon className="w-6 h-6" style={{ color: iconColor }} />
        </div>
      </div>
    </Card>
  );
}
