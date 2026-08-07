/**
 * Export Utility Service for CSV & JSON export.
 */

export const exportService = {
  /**
   * Export history array to CSV file.
   */
  exportToCSV(history, filename = 'asl_predictions_history.csv') {
    if (!history || history.length === 0) return;

    const headers = ['ID', 'Timestamp', 'Predicted Label', 'Confidence', 'Source'];
    const rows = history.map(item => [
      item.id || '',
      item.timestamp || new Date().toISOString(),
      `"${item.label || ''}"`,
      `"${item.confidencePercentage || (item.confidence ? (item.confidence * 100).toFixed(2) + '%' : '0%')}"`,
      `"${item.source || 'Live Camera'}"`
    ]);

    const csvContent = [
      headers.join(','),
      ...rows.map(e => e.join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', filename);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  },

  /**
   * Export history array to JSON file.
   */
  exportToJSON(history, filename = 'asl_predictions_history.json') {
    if (!history || history.length === 0) return;

    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(history, null, 2));
    const link = document.createElement('a');
    link.setAttribute('href', dataStr);
    link.setAttribute('download', filename);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  },

  /**
   * Export history report to formatted TXT / Print PDF.
   */
  exportToPDF(history, filename = 'asl_predictions_report.txt') {
    if (!history || history.length === 0) return;

    const lines = [
      '==================================================',
      '        SIGN LANGUAGE PREDICTION REPORT           ',
      '==================================================',
      `Generated At: ${new Date().toLocaleString()}`,
      `Total Predictions: ${history.length}`,
      '--------------------------------------------------',
      ...history.map((h, i) => `${i + 1}. [${h.timestamp ? new Date(h.timestamp).toLocaleTimeString() : ''}] Label: ${h.label} | Conf: ${h.confidencePercentage || (Math.round((h.confidence || 0) * 100) + '%')} | Source: ${h.source || 'Camera'}`),
      '=================================================='
    ];

    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', filename);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
};

export default exportService;
