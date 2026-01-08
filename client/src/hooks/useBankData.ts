import { useEffect, useState } from 'react';
import Papa from 'papaparse';

export interface BankDataRow {
  Year: string;
  Quarter: string;
  Period: string;
  'Total Revenue': number;
  'Total Expenses': number;
  'Net Income': number;
  'Total Assets': number;
  'Total Liabilities': number;
  'Shareholders Equity': number;
  'Customer Deposits': number;
  'Loans Outstanding': number;
  'Interest Income': number;
  'Non-Interest Income': number;
  'Interest Expense': number;
  'Operating Expense': number;
  'Provision for Losses': number;
  ROA: number;
  ROE: number;
  'Net Interest Margin': number;
  'Efficiency Ratio': number;
  'Loan to Deposit Ratio': number;
}

interface ParsedData {
  data: BankDataRow[];
  loading: boolean;
  error: string | null;
}

export function useBankData(): ParsedData {
  const [data, setData] = useState<BankDataRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('/bank_financial_mock_data.csv');
        const csvText = await response.text();
        
        Papa.parse(csvText, {
          header: true,
          skipEmptyLines: true,
          dynamicTyping: true,
          complete: (results: any) => {
            setData(results.data as BankDataRow[]);
            setLoading(false);
          },
          error: (error: any) => {
            setError(error.message);
            setLoading(false);
          },
        });
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load data');
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return { data, loading, error };
}
