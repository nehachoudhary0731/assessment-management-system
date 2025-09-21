export function evaluateJsonPath(data: any, path: string): any {
  const parts = path.split('.');
  let value = data;
  
  for (const part of parts) {
    if (part.includes('[') && part.includes(']')) {
      // Handle array queries 
      const match = part.match(/(.+)\[\\?\(@\.(.+)(==|!=|>=|<=|>|<)(.+)\)\]/);
      if (match) {
        const arrayPath = match[1];
        const property = match[2];
        const operator = match[3];
        const expectedValue = match[4].replace(/['"]/g, '');
        
        const array = evaluateJsonPath(value, arrayPath);
        if (!Array.isArray(array)) return undefined;
        
        value = array.find(item => {
          const itemValue = item[property];
          switch (operator) {
            case '==': return itemValue == expectedValue;
            case '!=': return itemValue != expectedValue;
            case '>=': return itemValue >= expectedValue;
            case '<=': return itemValue <= expectedValue;
            case '>': return itemValue > expectedValue;
            case '<': return itemValue < expectedValue;
            default: return false;
          }
        });
      } else {
        // Handle simple array access 
        const arrayMatch = part.match(/(.+)\[(\d+)\]/);
        if (arrayMatch) {
          const arrayPath = arrayMatch[1];
          const index = parseInt(arrayMatch[2], 10);
          const array = evaluateJsonPath(value, arrayPath);
          value = Array.isArray(array) ? array[index] : undefined;
        }
      }
    } else if (value && typeof value === 'object' && part in value) {
      value = value[part];
    } else {
      return undefined;
    }
    
    if (value === undefined) break;
  }
  
  return value;
}
