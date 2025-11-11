import { useState, useCallback } from 'react';
import Papa from 'papaparse';
import type { FacebookAdsRow } from '@/types/facebook-ads';

export function useGoogleSheetsSync() {
  const [isSyncing, setIsSyncing] = useState(false);
  const [lastSync, setLastSync] = useState<Date | null>(null);

  const syncFromGoogleSheets = useCallback(async (sheetId: string, range: string = 'A1:AG1000') => {
    setIsSyncing(true);
    
    try {
      // Construir URL da API pública do Google Sheets
      // Usa o endpoint gviz/tq que retorna CSV
      const apiUrl = `https://docs.google.com/spreadsheets/d/${sheetId}/gviz/tq?tqx=out:csv&range=${range}`;
      
      const response = await fetch(apiUrl);
      
      if (!response.ok) {
        throw new Error('Erro ao acessar a planilha. Verifique se ela está pública.');
      }

      const csvText = await response.text();
      
      return new Promise<FacebookAdsRow[]>((resolve, reject) => {
        Papa.parse<FacebookAdsRow>(csvText, {
          header: true,
          dynamicTyping: true,
          skipEmptyLines: true,
          complete: (results) => {
            setLastSync(new Date());
            setIsSyncing(false);
            resolve(results.data);
          },
          error: (error: Error) => {
            setIsSyncing(false);
            reject(error);
          }
        });
      });
    } catch (error) {
      setIsSyncing(false);
      throw error;
    }
  }, []);

  return {
    syncFromGoogleSheets,
    isSyncing,
    lastSync
  };
}
