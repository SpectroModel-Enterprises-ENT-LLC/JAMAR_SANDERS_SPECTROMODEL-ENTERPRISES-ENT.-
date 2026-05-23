export const validateCSP = () => true;
export const blockScriptInjection = () => true;
export const useMLDataCollector = () => ({ collect: () => {} });
export const useCodeIntegrityProtector = () => ({ verify: () => true });
