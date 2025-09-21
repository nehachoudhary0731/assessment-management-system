export interface FieldMapping {
  jsonPath: string;
  displayName: string;
  unit?: string;
  format?: 'number' | 'percent' | 'text' | 'date';
  classification?: {
    ranges: Array<{ min: number; max: number; label: string; color: string }>;
    defaultLabel: string;
  };
}

export interface SectionConfig {
  title: string;
  layout: 'grid' | 'list' | 'table';
  columns?: number;
  fields: FieldMapping[];
}

export interface AssessmentConfig {
  assessment_id: string;
  reportTitle: string;
  template: string;
  sections: SectionConfig[];
}

export const reportConfigs: AssessmentConfig[] = [
  {
    assessment_id: "as_hr_02",
    reportTitle: "Health & Fitness Assessment Report",
    template: "health",
    sections: [
      {
        title: "Key Body Vitals",
        layout: "grid",
        columns: 2,
        fields: [
          {
            jsonPath: "vitalsMap.vitals.heart_rate",
            displayName: "Heart Rate",
            unit: "bpm",
            classification: {
              ranges: [
                { min: 0, max: 60, label: "Low", color: "#3b82f6" },
                { min: 60, max: 100, label: "Normal", color: "#10b981" },
                { min: 100, max: 200, label: "High", color: "#ef4444" }
              ],
              defaultLabel: "Unknown"
            }
          },
          {
            jsonPath: "vitalsMap.vitals.bp_sys",
            displayName: "Blood Pressure (Systolic)",
            unit: "mmHg",
            classification: {
              ranges: [
                { min: 0, max: 90, label: "Low", color: "#3b82f6" },
                { min: 90, max: 120, label: "Normal", color: "#10b981" },
                { min: 120, max: 140, label: "Elevated", color: "#f59e0b" },
                { min: 140, max: 180, label: "High", color: "#ef4444" },
                { min: 180, max: 300, label: "Very High", color: "#7c2d12" }
              ],
              defaultLabel: "Unknown"
            }
          }
        ]
      }
    ]
  }
];

export const getConfigForAssessment = (assessment_id: string): AssessmentConfig => {
  const config = reportConfigs.find(c => c.assessment_id === assessment_id);
  if (!config) {
    throw new Error(`No configuration found for assessment_id: ${assessment_id}`);
  }
  return config;
};
