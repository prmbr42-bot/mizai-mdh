import React, { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useDraft } from '../../../context/DraftContext';
import { WizardStepIndicator } from './WizardStepIndicator';
import { Step1BasicInfo } from './Step1BasicInfo';
import { Step2ReferenceSearch } from './Step2ReferenceSearch';
import { Step3ReviewSubmit } from './Step3ReviewSubmit';

const STEP_PATHS = {
  1: '/items/new/step-1',
  2: '/items/new/step-2',
  3: '/items/new/step-3',
} as const;

export function NewItemWizard() {
  const navigate  = useNavigate();
  const location  = useLocation();
  const { draft, goToStep, resetDraft } = useDraft();

  // Sync URL to current step on mount
  useEffect(() => {
    if (location.pathname === '/items/new') {
      navigate(STEP_PATHS[draft.currentStep], { replace: true });
    }
  }, []);

  // Sync URL when step changes
  useEffect(() => {
    const expected = STEP_PATHS[draft.currentStep];
    if (location.pathname !== expected) {
      navigate(expected, { replace: true });
    }
  }, [draft.currentStep]);

  // Navigation guard — warn on browser back/refresh with dirty draft
  useEffect(() => {
    if (!draft.isDirty) return;
    const handler = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      e.returnValue = '';
    };
    window.addEventListener('beforeunload', handler);
    return () => window.removeEventListener('beforeunload', handler);
  }, [draft.isDirty]);

  const goNext = () => {
    const next = Math.min(draft.currentStep + 1, 3) as 1 | 2 | 3;
    goToStep(next);
  };

  const goBack = () => {
    const prev = Math.max(draft.currentStep - 1, 1) as 1 | 2 | 3;
    goToStep(prev);
  };

  const handleSubmit = async () => {
    // TODO Phase 5: POST to Power Automate HTTP trigger
    // const payload = buildSubmitPayload(draft);
    // await fetch(PA_TRIGGER_URL, { method: 'POST', body: JSON.stringify(payload) });
    alert('Submit flow coming in Phase 5 — PA trigger not yet wired.');
  };

  return (
    <div className="wizard-layout">
      <div className="page-header">
        <h1 className="page-title">New Item Request</h1>
        <p className="page-subtitle">
          Complete all three steps to submit your item creation request for approval.
        </p>
      </div>

      <WizardStepIndicator currentStep={draft.currentStep} />

      {draft.currentStep === 1 && (
        <Step1BasicInfo onNext={goNext} />
      )}
      {draft.currentStep === 2 && (
        <Step2ReferenceSearch onBack={goBack} onNext={goNext} />
      )}
      {draft.currentStep === 3 && (
        <Step3ReviewSubmit onBack={goBack} onSubmit={handleSubmit} />
      )}
    </div>
  );
}
