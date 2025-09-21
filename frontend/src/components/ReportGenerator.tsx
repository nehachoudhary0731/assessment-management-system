import React, { useState } from 'react';
import { FileText, Download, AlertCircle, CheckCircle } from 'lucide-react';
import { reportService } from '../services/api';

export const ReportGenerator: React.FC = () => {
  const [sessionId, setSessionId] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{ success: boolean; message: string; filename?: string } | null>(null);

  const handleGenerateReport = async () => {
    if (!sessionId) return;
    
    setLoading(true);
    setResult(null);
    
    try {
      const response = await reportService.generate(sessionId);
      setResult(response.data);
    } catch (error: any) {
      setResult({
        success: false,
        message: error.response?.data?.error || 'Failed to generate report'
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex items-center mb-6">
          <FileText className="h-8 w-8 text-indigo-600 mr-3" />
          <h1 className="text-2xl font-bold text-gray-900">Report Generator</h1>
        </div>
        
        <div className="mb-6">
          <label htmlFor="sessionId" className="block text-sm font-medium text-gray-700 mb-2">
            Session ID
          </label>
          <div className="flex space-x-2">
            <input
              type="text"
              id="sessionId"
              value={sessionId}
              onChange={(e) => setSessionId(e.target.value)}
              placeholder="Enter session ID (e.g., session_001)"
              className="flex-1 rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            />
            <button
              onClick={handleGenerateReport}
              disabled={loading || !sessionId}
              className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
            >
              {loading ? (
                <>
                  <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Generating...
                </>
              ) : (
                <>
                  <Download className="h-4 w-4 mr-2" />
                  Generate Report
                </>
              )}
            </button>
          </div>
        </div>
        
        {result && (
          <div className={`p-4 rounded-md ${result.success ? 'bg-green-50 border border-green-200' : 'bg-red-50 border border-red-200'}`}>
            <div className="flex">
              <div className="flex-shrink-0">
                {result.success ? (
                  <CheckCircle className="h-5 w-5 text-green-400" />
                ) : (
                  <AlertCircle className="h-5 w-5 text-red-400" />
                )}
              </div>
              <div className="ml-3">
                <p className={`text-sm font-medium ${result.success ? 'text-green-800' : 'text-red-800'}`}>
                  {result.message}
                </p>
                {result.success && result.filename && (
                  <p className="mt-1 text-sm text-green-700">
                    Report saved as: {result.filename}
                  </p>
                )}
              </div>
            </div>
          </div>
        )}
        
        <div className="mt-8">
          <h2 className="text-lg font-medium text-gray-900 mb-4">Available Session IDs</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-gray-50 p-4 rounded-md">
              <h3 className="font-medium text-gray-700">Health & Fitness Assessment</h3>
              <p className="text-sm text-gray-600">Session ID: <code className="bg-gray-200 px-1 py-0.5 rounded">session_001</code></p>
              <p className="text-xs text-gray-500 mt-1">Includes comprehensive health metrics and exercise data</p>
            </div>
            <div className="bg-gray-50 p-4 rounded-md">
              <h3 className="font-medium text-gray-700">Cardiac Assessment</h3>
              <p className="text-sm text-gray-600">Session ID: <code className="bg-gray-200 px-1 py-0.5 rounded">session_002</code></p>
              <p className="text-xs text-gray-500 mt-1">Focuses on cardiovascular health and heart metrics</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};