import * as puppeteer from 'puppeteer';
import fs from 'fs/promises';
import path from 'path';
import { AssessmentConfig, getConfigForAssessment } from '../config/reportConfig';
import { evaluateJsonPath } from '../utils/jsonPath';

export class PDFService {
  private browser: puppeteer.Browser | null = null;

  async initialize() {
    this.browser = await puppeteer.launch({
      headless: true,
      args: ['--no-sandbox', '--disable-setuid-sandbox']
    });
  }

  async generateReport(sessionId: string, data: any): Promise<string> {
    if (!this.browser) await this.initialize();
    
    const config = getConfigForAssessment(data.assessment_id);
    const htmlContent = this.generateHTML(data, config);
    
    const page = await this.browser!.newPage();
    await page.setContent(htmlContent, { waitUntil: 'networkidle0' });
    
    const pdfBuffer = await page.pdf({
      format: 'A4',
      printBackground: true,
      margin: { top: '20mm', right: '20mm', bottom: '20mm', left: '20mm' }
    });
    
    const filename = `reports/report_${sessionId}_${Date.now()}.pdf`;
    await fs.mkdir(path.dirname(filename), { recursive: true });
    await fs.writeFile(filename, pdfBuffer);
    
    return filename;
  }

  private generateHTML(data: any, config: AssessmentConfig): string {
    return `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="UTF-8">
        <style>
          body { font-family: Arial, sans-serif; margin: 20px; }
          .header { text-align: center; margin-bottom: 30px; border-bottom: 2px solid #4f46e5; padding-bottom: 20px; }
          .header h1 { color: #4f46e5; margin: 0; }
          .header .date { color: #6b7280; }
          .section { margin-bottom: 30px; }
          .section h2 { color: #4f46e5; border-bottom: 1px solid #e5e7eb; padding-bottom: 10px; }
          .grid { display: grid; gap: 20px; }
          .grid-2 { grid-template-columns: repeat(2, 1fr); }
          .field { background: #f9fafb; padding: 15px; border-radius: 8px; }
          .field-name { font-weight: bold; margin-bottom: 5px; }
          .field-value { font-size: 1.2em; color: #1f2937; }
          .field-unit { color: #6b7280; font-size: 0.9em; }
          .classification { display: inline-block; padding: 2px 8px; border-radius: 4px; font-size: 0.8em; margin-left: 8px; color: white; }
        </style>
      </head>
      <body>
        <div class="header">
          <h1>${config.reportTitle}</h1>
          <div class="date">Generated on: ${new Date().toLocaleDateString()}</div>
        </div>

        ${config.sections.map(section => `
          <div class="section">
            <h2>${section.title}</h2>
            <div class="grid grid-${section.columns || 1}">
              ${section.fields.map(field => {
                const value = evaluateJsonPath(data, field.jsonPath);
                const formattedValue = this.formatValue(value, field.format);
                const classification = this.classifyValue(
                  typeof value === 'number' ? value : parseFloat(value),
                  field.classification
                );
                
                return `
                  <div class="field">
                    <div class="field-name">${field.displayName}</div>
                    <div class="field-value">
                      ${formattedValue}
                      ${field.unit ? `<span class="field-unit">${field.unit}</span>` : ''}
                      ${classification ? `
                        <span class="classification" style="background-color: ${classification.color};">
                          ${classification.label}
                        </span>
                      ` : ''}
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
          </div>
        `).join('')}
      </body>
      </html>
    `;
  }

  private formatValue(value: any, format?: string): string {
    if (value === null || value === undefined) return 'N/A';
    
    switch (format) {
      case 'number':
        return typeof value === 'number' ? value.toFixed(2) : value;
      case 'percent':
        const numValue = typeof value === 'number' ? value : parseFloat(value);
        return !isNaN(numValue) ? `${(numValue).toFixed(2)}%` : String(value);
      default:
        return String(value);
    }
  }

  private classifyValue(value: number, classification?: any): { label: string; color: string } | null {
    if (!classification || typeof value !== 'number' || isNaN(value)) return null;
    
    for (const range of classification.ranges) {
      if (value >= range.min && value < range.max) {
        return { label: range.label, color: range.color };
      }
    }
    
    return classification.defaultLabel ? 
      { label: classification.defaultLabel, color: '#6b7280' } : null;
  }

  async close() {
    if (this.browser) {
      await this.browser.close();
      this.browser = null;
    }
  }
}
