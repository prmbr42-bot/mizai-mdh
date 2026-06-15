import React from 'react';
import { useDraft } from '../../../context/DraftContext';
import { ITEM_TYPE_OPTIONS } from '../../../types';
import { WarningBanner } from '../../../components/ui';

interface Step1BasicInfoProps {
  onNext: () => void;
}

export function Step1BasicInfo({ onNext }: Step1BasicInfoProps) {
  const { draft, updateStep1 } = useDraft();
  const { step1 } = draft;

  const canProceed = step1.itemType !== '' && step1.description.trim() !== '';

  return (
    <div className="wizard-card animate-fade-in">
      <div className="wizard-card-header">
        <div>
          <h2 className="wizard-card-title">Basic Information</h2>
          <p className="wizard-card-sub">Enter the initial details for your new item request.</p>
        </div>
      </div>

      <div className="wizard-form-grid">
        {/* Item Type */}
        <div className="form-group">
          <label className="form-label form-label-required" htmlFor="item-type">
            Item Type
          </label>
          <select
            id="item-type"
            className="form-select"
            value={step1.itemType}
            onChange={e => updateStep1({ itemType: e.target.value as typeof step1.itemType })}
          >
            <option value="" disabled>Select item type</option>
            {ITEM_TYPE_OPTIONS.map(opt => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
        </div>

        {/* Processing Type */}
        <div className="form-group">
          <label className="form-label">Processing Type</label>
          <div className="form-radio-group" style={{ paddingTop: '9px' }}>
            {(['Standard', 'Urgent'] as const).map(type => (
              <label key={type} className="form-radio-label">
                <input
                  type="radio"
                  name="processing-type"
                  value={type}
                  checked={step1.processingType === type}
                  onChange={() => updateStep1({ processingType: type })}
                />
                <span style={{ color: type === 'Urgent' ? 'var(--status-rejected)' : undefined }}>
                  {type}
                </span>
              </label>
            ))}
          </div>
        </div>

        {/* Description */}
        <div className="form-group form-group--full">
          <label className="form-label form-label-required" htmlFor="description">
            Description
          </label>
          <textarea
            id="description"
            className="form-textarea"
            value={step1.description}
            placeholder="Enter item description..."
            onChange={e => updateStep1({ description: e.target.value })}
            rows={3}
          />
        </div>

        {/* Smartsheet Project Number */}
        <div className="form-group">
          <label className="form-label" htmlFor="smartsheet-num">
            Smartsheet Project Number
            <span style={{ color: 'var(--text-muted)', fontWeight: 400 }}> (Optional)</span>
          </label>
          <input
            id="smartsheet-num"
            type="text"
            className="form-input"
            value={step1.smartsheetProjectNumber}
            placeholder="e.g. PRJ-2024-001"
            onChange={e => updateStep1({ smartsheetProjectNumber: e.target.value })}
          />
        </div>

        {/* Comments */}
        <div className="form-group form-group--full">
          <label className="form-label" htmlFor="comments">
            Comments / Notes
            <span style={{ color: 'var(--text-muted)', fontWeight: 400 }}> (Optional)</span>
          </label>
          <textarea
            id="comments"
            className="form-textarea"
            value={step1.comments}
            placeholder="Any additional context or notes..."
            onChange={e => updateStep1({ comments: e.target.value })}
            rows={2}
          />
        </div>
      </div>

      {/* Warning */}
      <WarningBanner message="A reference item is required to continue. Select an item type, then search for a similar existing product in the next step." />

      {/* Actions */}
      <div className="wizard-actions">
        <div /> {/* spacer */}
        <div className="wizard-actions-right">
          <button
            className="btn btn--primary"
            onClick={onNext}
            disabled={!canProceed}
            title={!canProceed ? 'Select an item type and add a description to continue' : undefined}
          >
            Find Reference Item →
          </button>
        </div>
      </div>
    </div>
  );
}
