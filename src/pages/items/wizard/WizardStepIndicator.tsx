import React from 'react';

interface Step {
  number: 1 | 2 | 3;
  label: string;
  sub: string;
}

const STEPS: Step[] = [
  { number: 1, label: 'Basic Info',        sub: 'Item type and details'   },
  { number: 2, label: 'Reference Item',    sub: 'Find reference item'     },
  { number: 3, label: 'Review & Submit',   sub: 'Complete and submit'     },
];

interface WizardStepIndicatorProps {
  currentStep: 1 | 2 | 3;
}

export function WizardStepIndicator({ currentStep }: WizardStepIndicatorProps) {
  return (
    <div className="step-indicator" role="list" aria-label="Wizard progress">
      {STEPS.map((step, i) => {
        const isActive    = step.number === currentStep;
        const isCompleted = step.number < currentStep;

        let stateClass = '';
        if (isActive)    stateClass = 'step--active';
        if (isCompleted) stateClass = 'step--completed';

        return (
          <div
            key={step.number}
            className={`step-node ${stateClass}`}
            role="listitem"
            aria-current={isActive ? 'step' : undefined}
          >
            <div className="step-circle" aria-hidden="true">
              {isCompleted ? '✓' : step.number}
            </div>
            <div>
              <div className="step-label">{step.label}</div>
              <div className="step-sub">{step.sub}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
