import { Card } from '@/components/ui/card';
import { AlertTriangle, TrendingDown, TrendingUp } from 'lucide-react';
import type { Recommendation } from '@/types/facebook-ads';

interface RecommendationsPanelProps {
  recommendations: Recommendation[];
}

export function RecommendationsPanel({ recommendations }: RecommendationsPanelProps) {
  const getIcon = (type: Recommendation['type']) => {
    switch (type) {
      case 'Pausar Campanha':
        return TrendingDown;
      case 'Escalar Campanha':
        return TrendingUp;
      default:
        return AlertTriangle;
    }
  };

  const getPriorityColor = (priority: Recommendation['priority']) => {
    switch (priority) {
      case 'Alta Prioridade':
        return 'oklch(0.60 0.24 27)';
      case 'Média Prioridade':
        return 'oklch(0.65 0.20 80)';
      default:
        return 'oklch(0.60 0.20 220)';
    }
  };

  if (recommendations.length === 0) {
    return (
      <Card className="glass-card p-6">
        <h2 className="text-lg font-semibold text-foreground mb-4">Ações Recomendadas</h2>
        <p className="text-sm text-muted-foreground">Nenhuma recomendação no momento.</p>
      </Card>
    );
  }

  return (
    <Card className="glass-card p-6">
      <div className="flex items-center gap-2 mb-4">
        <AlertTriangle className="w-5 h-5 text-primary" />
        <h2 className="text-lg font-semibold text-foreground">
          Recomendações e Alertas ({recommendations.length})
        </h2>
      </div>

      <div className="space-y-4">
        {recommendations.map((rec, index) => {
          const Icon = getIcon(rec.type);
          const priorityColor = getPriorityColor(rec.priority);

          return (
            <div
              key={index}
              className="p-4 rounded-lg border-l-4 bg-card/50"
              style={{ borderLeftColor: priorityColor }}
            >
              <div className="flex items-start gap-3">
                <div 
                  className="p-2 rounded-lg mt-1"
                  style={{ backgroundColor: `${priorityColor}20` }}
                >
                  <Icon className="w-5 h-5" style={{ color: priorityColor }} />
                </div>
                
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-semibold px-2 py-1 rounded" style={{ 
                      backgroundColor: `${priorityColor}20`,
                      color: priorityColor
                    }}>
                      {rec.priority}
                    </span>
                  </div>
                  
                  <h3 className="font-semibold text-foreground mb-1">{rec.type}</h3>
                  <p className="text-sm text-muted-foreground mb-2">
                    {rec.targetType}: {rec.target}
                  </p>
                  <p className="text-sm text-foreground mb-2">{rec.description}</p>
                  
                  <div className="flex items-center gap-4 text-xs">
                    <span className="text-muted-foreground">
                      {rec.metric}: <span className="font-semibold text-foreground">
                        {rec.metric === 'ROAS' 
                          ? rec.currentValue.toFixed(2) 
                          : `R$ ${rec.currentValue.toFixed(2)}`}
                      </span>
                    </span>
                    <span className="text-muted-foreground">
                      Meta: <span className="font-semibold text-foreground">
                        {rec.metric === 'ROAS' 
                          ? rec.targetValue.toFixed(2) 
                          : `R$ ${rec.targetValue.toFixed(2)}`}
                      </span>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
}
