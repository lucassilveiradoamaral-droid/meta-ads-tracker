import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Sheet, RefreshCw, CheckCircle2, AlertCircle } from 'lucide-react';
import { toast } from 'sonner';

interface GoogleSheetsIntegrationProps {
  onDataSync: (data: any[]) => void;
}

export function GoogleSheetsIntegration({ onDataSync }: GoogleSheetsIntegrationProps) {
  const [sheetUrl, setSheetUrl] = useState('');
  const [sheetId, setSheetId] = useState('');
  const [range, setRange] = useState('A1:AG1000');
  const [isSyncing, setIsSyncing] = useState(false);
  const [lastSync, setLastSync] = useState<Date | null>(null);
  const [syncStatus, setSyncStatus] = useState<'idle' | 'success' | 'error'>('idle');

  // Extrair ID da planilha da URL
  const extractSheetId = (url: string) => {
    const match = url.match(/\/d\/([a-zA-Z0-9-_]+)/);
    return match ? match[1] : '';
  };

  const handleUrlChange = (url: string) => {
    setSheetUrl(url);
    const id = extractSheetId(url);
    if (id) {
      setSheetId(id);
    }
  };

  const handleSync = async () => {
    if (!sheetId) {
      toast.error('Por favor, insira uma URL válida do Google Sheets');
      return;
    }

    setIsSyncing(true);
    setSyncStatus('idle');

    try {
      // Construir URL da API pública do Google Sheets
      const apiUrl = `https://docs.google.com/spreadsheets/d/${sheetId}/gviz/tq?tqx=out:csv&range=${range}`;
      
      const response = await fetch(apiUrl);
      
      if (!response.ok) {
        throw new Error('Erro ao acessar a planilha. Verifique se ela está pública.');
      }

      const csvText = await response.text();
      
      // Processar CSV
      const Papa = await import('papaparse');
      Papa.parse(csvText, {
        header: true,
        dynamicTyping: true,
        skipEmptyLines: true,
        complete: (results) => {
          onDataSync(results.data);
          setLastSync(new Date());
          setSyncStatus('success');
          toast.success('Dados sincronizados com sucesso!');
          
          // Salvar configuração no localStorage
          localStorage.setItem('googleSheetsConfig', JSON.stringify({
            sheetId,
            range,
            lastSync: new Date().toISOString()
          }));
        },
        error: (error: Error) => {
          console.error('Erro ao processar CSV:', error);
          setSyncStatus('error');
          toast.error('Erro ao processar dados da planilha');
        }
      });
    } catch (error) {
      console.error('Erro ao sincronizar:', error);
      setSyncStatus('error');
      toast.error('Erro ao sincronizar com Google Sheets. Verifique se a planilha está pública.');
    } finally {
      setIsSyncing(false);
    }
  };

  const handleAutoSync = () => {
    // Carregar configuração salva
    const savedConfig = localStorage.getItem('googleSheetsConfig');
    if (savedConfig) {
      const config = JSON.parse(savedConfig);
      setSheetId(config.sheetId);
      setRange(config.range);
      if (config.lastSync) {
        setLastSync(new Date(config.lastSync));
      }
    }
  };

  // Carregar configuração ao montar componente
  useState(() => {
    handleAutoSync();
  });

  return (
    <Card className="glass-card p-6">
      <div className="flex items-center gap-2 mb-4">
        <Sheet className="w-5 h-5 text-primary" />
        <h2 className="text-lg font-semibold text-foreground">Integração com Google Sheets</h2>
      </div>

      <p className="text-sm text-muted-foreground mb-4">
        Sincronize automaticamente seus dados do Facebook Ads a partir de uma planilha do Google Sheets
      </p>

      <div className="space-y-4">
        <div>
          <Label htmlFor="sheet-url" className="text-sm text-foreground mb-2 block">
            URL da Planilha do Google Sheets
          </Label>
          <Input
            id="sheet-url"
            type="url"
            placeholder="https://docs.google.com/spreadsheets/d/..."
            value={sheetUrl}
            onChange={(e) => handleUrlChange(e.target.value)}
            className="bg-input border-border text-foreground"
          />
          <p className="text-xs text-muted-foreground mt-1">
            A planilha deve estar configurada como pública (qualquer pessoa com o link pode visualizar)
          </p>
        </div>

        <div>
          <Label htmlFor="sheet-range" className="text-sm text-foreground mb-2 block">
            Range de Dados
          </Label>
          <Input
            id="sheet-range"
            type="text"
            placeholder="A1:AG1000"
            value={range}
            onChange={(e) => setRange(e.target.value)}
            className="bg-input border-border text-foreground"
          />
          <p className="text-xs text-muted-foreground mt-1">
            Especifique o range de células (ex: A1:AG1000)
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Button
            onClick={handleSync}
            disabled={isSyncing || !sheetId}
            className="bg-gradient-to-r from-primary to-secondary"
          >
            {isSyncing ? (
              <>
                <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                Sincronizando...
              </>
            ) : (
              <>
                <RefreshCw className="w-4 h-4 mr-2" />
                Sincronizar Agora
              </>
            )}
          </Button>

          {syncStatus === 'success' && (
            <div className="flex items-center gap-2 text-green-500 text-sm">
              <CheckCircle2 className="w-4 h-4" />
              <span>Sincronizado</span>
            </div>
          )}

          {syncStatus === 'error' && (
            <div className="flex items-center gap-2 text-red-500 text-sm">
              <AlertCircle className="w-4 h-4" />
              <span>Erro na sincronização</span>
            </div>
          )}
        </div>

        {lastSync && (
          <div className="text-xs text-muted-foreground">
            Última sincronização: {lastSync.toLocaleString('pt-BR')}
          </div>
        )}

        <div className="mt-4 p-4 bg-muted/20 rounded-lg border border-border/50">
          <h4 className="text-sm font-semibold text-foreground mb-2">Como configurar:</h4>
          <ol className="text-xs text-muted-foreground space-y-1 list-decimal list-inside">
            <li>Exporte seus dados do Facebook Ads para uma planilha do Google Sheets</li>
            <li>Configure a planilha como pública: Arquivo → Compartilhar → Alterar para "Qualquer pessoa com o link"</li>
            <li>Copie a URL da planilha e cole no campo acima</li>
            <li>Ajuste o range de dados se necessário</li>
            <li>Clique em "Sincronizar Agora" para importar os dados</li>
          </ol>
        </div>
      </div>
    </Card>
  );
}
