import React, { createContext, useContext, useCallback, useEffect, useState } from 'react';
import type { NewItemDraft, Step1Data, Step2Data, ReleasedProduct } from '../types';

// ─── Default State ────────────────────────────────────────────────────────── //
const DEFAULT_STEP1: Step1Data = {
  itemType: '',
  description: '',
  smartsheetProjectNumber: '',
  processingType: 'Standard',
  comments: '',
};

const DEFAULT_STEP2: Step2Data = {
  referenceItemId: null,
  referenceItemNumber: null,
  referenceItemName: null,
  referenceItemData: null,
};

const DRAFT_INITIAL: NewItemDraft = {
  currentStep: 1,
  step1: DEFAULT_STEP1,
  step2: DEFAULT_STEP2,
  step3: {},
  isDirty: false,
  lastSaved: null,
};

const SESSION_KEY = 'mizai_mdh_draft';

// ─── Context Shape ────────────────────────────────────────────────────────── //
interface DraftContextValue {
  draft: NewItemDraft;
  updateStep1: (data: Partial<Step1Data>) => void;
  setReferenceItem: (item: ReleasedProduct) => void;
  clearReferenceItem: () => void;
  updateStep3Field: (fieldKey: string, value: unknown) => void;
  goToStep: (step: 1 | 2 | 3) => void;
  saveDraft: () => void;
  resetDraft: () => void;
  hasDraft: boolean;
  step3Completion: { filled: number; total: number; pct: number };
}

const DraftContext = createContext<DraftContextValue | null>(null);

// ─── Session Storage Helpers ──────────────────────────────────────────────── //
function loadDraft(): NewItemDraft {
  try {
    const raw = sessionStorage.getItem(SESSION_KEY);
    if (!raw) return DRAFT_INITIAL;
    return JSON.parse(raw) as NewItemDraft;
  } catch {
    return DRAFT_INITIAL;
  }
}

function persistDraft(draft: NewItemDraft): void {
  try {
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(draft));
  } catch {
    // sessionStorage may be unavailable in some contexts
  }
}

// ─── T3 fields that are required before submit ────────────────────────────── //
const T3_REQUIRED_FIELDS = [
  'rdlSpecId', 'kosher', 'organic', 'nonGmo',
  'vegan', 'halal', 'glutenFree', 'certX',
] as const;

// ─── Provider ─────────────────────────────────────────────────────────────── //
export function DraftProvider({ children }: { children: React.ReactNode }) {
  const [draft, setDraft] = useState<NewItemDraft>(loadDraft);

  // Persist to sessionStorage whenever draft changes
  useEffect(() => {
    persistDraft(draft);
  }, [draft]);

  const updateStep1 = useCallback((data: Partial<Step1Data>) => {
    setDraft(prev => ({
      ...prev,
      step1: { ...prev.step1, ...data },
      isDirty: true,
    }));
  }, []);

  const setReferenceItem = useCallback((item: ReleasedProduct) => {
    setDraft(prev => ({
      ...prev,
      step2: {
        referenceItemId: item.ItemNumber,
        referenceItemNumber: item.ItemNumber,
        referenceItemName: item.ProductName,
        referenceItemData: item,
      },
      isDirty: true,
    }));
  }, []);

  const clearReferenceItem = useCallback(() => {
    setDraft(prev => ({
      ...prev,
      step2: DEFAULT_STEP2,
      step3: {},
      isDirty: true,
    }));
  }, []);

  const updateStep3Field = useCallback((fieldKey: string, value: unknown) => {
    setDraft(prev => ({
      ...prev,
      step3: {
        ...prev.step3,
        [fieldKey]: {
          ...(prev.step3 as Record<string, unknown>)[fieldKey] as object,
          value,
          isDirty: true,
        },
      },
      isDirty: true,
    }));
  }, []);

  const goToStep = useCallback((step: 1 | 2 | 3) => {
    setDraft(prev => ({ ...prev, currentStep: step }));
  }, []);

  const saveDraft = useCallback(() => {
    setDraft(prev => ({
      ...prev,
      isDirty: false,
      lastSaved: new Date().toISOString(),
    }));
  }, []);

  const resetDraft = useCallback(() => {
    sessionStorage.removeItem(SESSION_KEY);
    setDraft(DRAFT_INITIAL);
  }, []);

  const hasDraft =
    draft.step1.itemType !== '' ||
    draft.step1.description !== '' ||
    draft.step2.referenceItemId !== null;

  // T3 completion tracking
  const t3Total = T3_REQUIRED_FIELDS.length;
  const t3Filled = T3_REQUIRED_FIELDS.filter(key => {
    const field = (draft.step3 as Record<string, { value?: unknown }>)[key];
    return field?.value !== null && field?.value !== undefined && field?.value !== '';
  }).length;

  const step3Completion = {
    filled: t3Filled,
    total: t3Total,
    pct: t3Total === 0 ? 0 : Math.round((t3Filled / t3Total) * 100),
  };

  return (
    <DraftContext.Provider
      value={{
        draft,
        updateStep1,
        setReferenceItem,
        clearReferenceItem,
        updateStep3Field,
        goToStep,
        saveDraft,
        resetDraft,
        hasDraft,
        step3Completion,
      }}
    >
      {children}
    </DraftContext.Provider>
  );
}

// ─── Hook ─────────────────────────────────────────────────────────────────── //
export function useDraft(): DraftContextValue {
  const ctx = useContext(DraftContext);
  if (!ctx) throw new Error('useDraft must be used within DraftProvider');
  return ctx;
}
