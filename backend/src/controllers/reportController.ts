import { Request, Response } from 'express';
import { PDFService } from '../services/pdfService';
import { assessmentData } from '../../data';

const pdfService = new PDFService();

export const generateReport = async (req: Request, res: Response) => {
  try {
    const { session_id } = req.body;
    
    if (!session_id) {
      return res.status(400).json({ error: 'session_id is required' });
    }
    
    const data = assessmentData[session_id];
    if (!data) {
      return res.status(404).json({ error: 'Session not found' });
    }
    
    const filename = await pdfService.generateReport(session_id, data);
    res.json({ 
      success: true, 
      message: 'Report generated successfully',
      filename 
    });
  } catch (error: any) {
    console.error('Error generating report:', error);
    res.status(500).json({ 
      success: false, 
      error: error.message 
    });
  }
};
