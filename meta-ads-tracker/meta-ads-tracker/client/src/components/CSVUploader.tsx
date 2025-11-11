import { useState, useCallback } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Upload, FileText } from 'lucide-react';
import { toast } from 'sonner';

interface CSVUploaderProps {
  onFileUpload: (file: File) => Promise<void>;
}

export function CSVUploader({ onFileUpload }: CSVUploaderProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback(async (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);

    const files = Array.from(e.dataTransfer.files);
    const csvFile = files.find(file => file.name.endsWith('.csv'));

    if (!csvFile) {
      toast.error('Por favor, selecione um arquivo CSV');
      return;
    }

    setIsUploading(true);
    try {
      await onFileUpload(csvFile);
      toast.success('Arquivo carregado com sucesso!');
    } catch (error) {
      toast.error('Erro ao processar arquivo');
    } finally {
      setIsUploading(false);
    }
  }, [onFileUpload]);

  const handleFileSelect = useCallback(async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.name.endsWith('.csv')) {
      toast.error('Por favor, selecione um arquivo CSV');
      return;
    }

    setIsUploading(true);
    try {
      await onFileUpload(file);
      toast.success('Arquivo carregado com sucesso!');
    } catch (error) {
      toast.error('Erro ao processar arquivo');
    } finally {
      setIsUploading(false);
    }
  }, [onFileUpload]);

  return (
    <Card className="glass-card p-6">
      <div className="flex items-center gap-2 mb-4">
        <Upload className="w-5 h-5 text-primary" />
        <h2 className="text-lg font-semibold text-foreground">Atualizar Relatório</h2>
      </div>
      
      <p className="text-sm text-muted-foreground mb-4">
        Faça upload de um novo relatório CSV do Facebook Ads para atualizar o dashboard
      </p>

      <div
        className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
          isDragging 
            ? 'border-primary bg-primary/10' 
            : 'border-border hover:border-primary/50'
        }`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        <FileText className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
        <p className="text-sm text-foreground mb-2">
          Arraste e solte o arquivo CSV aqui
        </p>
        <p className="text-xs text-muted-foreground mb-4">
          ou clique para selecionar
        </p>
        
        <input
          type="file"
          accept=".csv"
          onChange={handleFileSelect}
          className="hidden"
          id="csv-upload"
          disabled={isUploading}
        />
        <label htmlFor="csv-upload">
          <Button 
            variant="secondary" 
            disabled={isUploading}
            asChild
          >
            <span>
              {isUploading ? 'Processando...' : 'Selecionar Arquivo'}
            </span>
          </Button>
        </label>
      </div>

      <div className="mt-4 space-y-1 text-xs text-muted-foreground">
        <p>• Formato aceito: CSV exportado do Facebook Ads</p>
        <p>• O arquivo deve conter as colunas padrão do relatório de campanhas</p>
        <p>• Os dados anteriores serão substituídos pelos novos</p>
      </div>
    </Card>
  );
}
