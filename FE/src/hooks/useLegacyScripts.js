import { useEffect } from 'react';
import { loadLegacyScripts } from '../utils/legacyScripts';

export default function useLegacyScripts(pageName) {
  useEffect(() => loadLegacyScripts(pageName), [pageName]);
}
