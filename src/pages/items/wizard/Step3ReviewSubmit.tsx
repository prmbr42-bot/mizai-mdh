import React, { useState } from 'react';
import { useDraft } from '../../../context/DraftContext';
import type { FieldTier } from '../../../types';

interface Step3Props {
  onBack: () => void;
  onSubmit: () => void;
}

// ─── Tiered Field Component ───────────────────────────────────────────────── //
interface TieredFieldProps {
  label: string;
  tier: FieldTier;
  value: string | number | boolean | null;
  onChange?: (v: string) => void;
  type?: 'text' | 'number' | 'checkbox';
  dept?: string;
}

function TieredField({ label, tier, value, onChange, type = 'text', dept }: TieredFieldProps) {
  const isLocked   = tier === 'T1';
  const isRequired = tier === 'T3';

  const borderStyle = isRequired
    ? '1px solid var(--tier-t3-border)'
    : isLocked
    ? '1px solid var(--tier-t1-border)'
    : '1px solid var(--tier-t2-border)';

  const bgStyle = isLocked ? 'var(--tier-t1-bg)' : 'var(--bg-input)';
  const glow    = isRequired ? 'var(--tier-t3-glow)' : undefined;

  return (
    <div className="form-group" style={glow ? { '--field-glow': glow } as React.CSSProperties : undefined}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '5px' }}>
        <label className="form-label" style={{ marginBottom: 0 }}>
          {label}
          {isRequired && <span style={{ color: 'var(--status-rejected)' }}> *</span>}
        </label>
        {isLocked && <span title="Derived from reference — locked" style={{ color: 'var(--text-muted)', fontSize: '11px' }}>🔒</span>}
        {tier === 'T2' && <span title="Derived from reference — editable" style={{ color: 'var(--text-muted)', fontSize: '11px' }}>✎</span>}
        {dept && <span style={{ fontSize: '10px', color: 'var(--text-muted)', marginLeft: 'auto' }}>{dept}</span>}
      </div>
      {type === 'checkbox' ? (
        <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: isLocked ? 'default' : 'pointer' }}>
          <input
            type="checkbox"
            checked={Boolean(value)}
            onChange={e => onChange?.(String(e.target.checked))}
            disabled={isLocked}
            style={{ accentColor: 'var(--accent)', width: '14px', height: '14px' }}
          />
          <span style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
            {value ? 'Yes' : 'No'}
          </span>
        </label>
      ) : (
        <input
          type={type}
          className="form-input"
          value={value?.toString() ?? ''}
          onChange={e => onChange?.(e.target.value)}
          readOnly={isLocked}
          disabled={isLocked}
          style={{
            border: borderStyle,
            background: bgStyle,
            boxShadow: isRequired && !value ? `0 0 0 3px ${glow}` : undefined,
            opacity: isLocked ? 0.6 : 1,
          }}
        />
      )}
    </div>
  );
}

// ─── Collapsible Section ──────────────────────────────────────────────────── //
interface SectionProps {
  title: string;
  dept?: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}

function CollapsibleSection({ title, dept, children, defaultOpen = true }: SectionProps) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="card" style={{ marginBottom: '12px' }}>
      <button
        className="card-header"
        onClick={() => setOpen(o => !o)}
        style={{ cursor: 'pointer', width: '100%', background: 'none', border: 'none', color: 'inherit' }}
      >
        <span className="card-title">{title}</span>
        {dept && <span style={{ fontSize: '11px', color: 'var(--text-muted)', marginLeft: '8px' }}>{dept}</span>}
        <span style={{ marginLeft: 'auto', color: 'var(--text-muted)', transition: 'transform 200ms', transform: open ? 'rotate(90deg)' : 'none' }}>›</span>
      </button>
      {open && (
        <div className="card-body animate-fade-in">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '16px' }}>
            {children}
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Step 3 ───────────────────────────────────────────────────────────────── //
export function Step3ReviewSubmit({ onBack, onSubmit }: Step3Props) {
  const { draft, updateStep3Field, saveDraft, step3Completion } = useDraft();
  const ref = draft.step2.referenceItemData;

  const getVal = (key: string) =>
    (draft.step3 as Record<string, { value?: unknown }>)[key]?.value ?? null;

  const handleChange = (key: string) => (val: string) => updateStep3Field(key, val);

  return (
    <div className="animate-fade-in">
      {/* Layout: form + right panel */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 260px', gap: '20px', alignItems: 'start' }}>

        {/* Left — Field Sections */}
        <div>
          <div className="wizard-card" style={{ marginBottom: '12px', padding: '16px 20px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
              <span className="tag tag--muted">Step 3</span>
              <span style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
                Reviewing fields derived from reference item{' '}
                <span style={{ color: 'var(--accent)', fontFamily: 'var(--font-mono)', fontSize: '12px' }}>
                  {ref?.ItemNumber ?? '—'}
                </span>
              </span>
              <span style={{ marginLeft: 'auto', fontSize: '12px', color: 'var(--text-muted)' }}>
                T1 = locked · T2 = editable · T3 = required
              </span>
            </div>
          </div>

          {/* Product Identity */}
          <CollapsibleSection title="Product Identity" dept="R&D / Controlling">
            <TieredField label="Brand"          tier="T1" value={ref?.Brand ?? getVal('brand')} dept="R&D" />
            <TieredField label="Sub-brand"      tier="T2" value={String(getVal('subBrand') ?? '')} onChange={handleChange('subBrand')} dept="R&D" />
            <TieredField label="Category"       tier="T1" value={ref?.Category ?? getVal('category')} dept="Mktg" />
            <TieredField label="Item Class"     tier="T1" value={ref?.ItemClass ?? getVal('itemClass')} dept="R&D" />
            <TieredField label="Segmentation"   tier="T1" value={ref?.Segmentation ?? getVal('segmentation')} dept="R&D" />
            <TieredField label="Colour"         tier="T1" value={ref?.Colour ?? getVal('colour')} dept="R&D" />
            <TieredField label="Release Policy" tier="T1" value={ref?.ReleasePolicy ?? getVal('releasePolicy')} dept="R&D" />
            <TieredField label="Case Pack"      tier="T1" value={ref?.CasePack ?? getVal('casePack')} dept="R&D" />
            <TieredField label="Finbrand"       tier="T1" value={ref?.Finbrand ?? getVal('finbrand')} dept="Controlling" />
            <TieredField label="Product Group"  tier="T1" value={ref?.ProductGroupId ?? getVal('productGroup')} dept="Controlling" />
            <TieredField label="RD&L Spec ID"   tier="T3" value={String(getVal('rdlSpecId') ?? '')} onChange={handleChange('rdlSpecId')} dept="R&D" />
          </CollapsibleSection>

          {/* Units & Measurements */}
          <CollapsibleSection title="Units & Measurements" dept="R&D / Procurement">
            <TieredField label="Inventory Unit"      tier="T2" value={ref?.InventoryUnitSymbol ?? getVal('inventoryUnit')} onChange={handleChange('inventoryUnit')} dept="R&D Pkg" />
            <TieredField label="BOM Unit"            tier="T1" value={ref?.BOMUnitSymbol ?? getVal('bomUnit')} dept="R&D" />
            <TieredField label="Sales Unit"          tier="T1" value={ref?.SalesUnitSymbol ?? getVal('salesUnit')} dept="Sales" />
            <TieredField label="Purchase Unit"       tier="T1" value={ref?.PurchaseUnitSymbol ?? getVal('purchaseUnit')} dept="Procurement" />
            <TieredField label="Unit Sequence Group" tier="T2" value={String(getVal('unitSequenceGroupId') ?? '')} onChange={handleChange('unitSequenceGroupId')} dept="R&D" />
          </CollapsibleSection>

          {/* Weight & Dimensions */}
          <CollapsibleSection title="Weight & Dimensions" dept="R&D Packaging">
            <TieredField label="Net Weight (kg)"  tier="T2" type="number" value={ref?.NetWeight ?? getVal('netWeight')}    onChange={handleChange('netWeight')} dept="R&D" />
            <TieredField label="Tare Weight (kg)" tier="T2" type="number" value={ref?.TareWeight ?? getVal('tareWeight')}  onChange={handleChange('tareWeight')} dept="R&D" />
            <TieredField label="Gross Depth"      tier="T2" type="number" value={ref?.GrossDepth ?? getVal('grossDepth')} onChange={handleChange('grossDepth')} dept="R&D Pkg" />
            <TieredField label="Gross Height"     tier="T2" type="number" value={ref?.GrossHeight ?? getVal('grossHeight')} onChange={handleChange('grossHeight')} dept="R&D Pkg" />
            <TieredField label="Gross Width"      tier="T2" type="number" value={ref?.GrossWidth ?? getVal('grossWidth')} onChange={handleChange('grossWidth')} dept="R&D Pkg" />
            <TieredField label="Depth"            tier="T2" type="number" value={String(getVal('depth') ?? '')} onChange={handleChange('depth')} dept="R&D Pkg" />
            <TieredField label="Height"           tier="T2" type="number" value={String(getVal('height') ?? '')} onChange={handleChange('height')} dept="R&D Pkg" />
            <TieredField label="Width"            tier="T2" type="number" value={String(getVal('width') ?? '')} onChange={handleChange('width')} dept="R&D Pkg" />
            <TieredField label="Volume"           tier="T2" type="number" value={String(getVal('volume') ?? '')} onChange={handleChange('volume')} dept="R&D Pkg" />
            <TieredField label="Gross Weight"     tier="T2" type="number" value={String(getVal('grossWeight') ?? '')} onChange={handleChange('grossWeight')} dept="R&D Pkg" />
          </CollapsibleSection>

          {/* Tracking & Compliance */}
          <CollapsibleSection title="Tracking & Compliance" dept="Controlling / Procurement">
            <TieredField label="Item Model Group"       tier="T1" value={ref?.ItemModelGroupId ?? getVal('itemModelGroup')} dept="Controlling" />
            <TieredField label="Tracking Dimension Grp" tier="T1" value={ref?.TrackingDimensionGroupName ?? getVal('trackingDimensionGroup')} dept="Controlling" />
            <TieredField label="Counting Group"          tier="T1" value={String(getVal('countingGroup') ?? '')} dept="Controlling" />
            <TieredField label="Packing Group"           tier="T1" value={ref?.PackingGroupId ?? getVal('packingGroup')} dept="Procurement" />
            <TieredField label="Potency Item"            tier="T1" value={String(getVal('potencyItem') ?? '')} dept="R&D" />
            <TieredField label="NMFC Code"               tier="T1" value={ref?.NMFCCode ?? getVal('nmfcCode')} dept="SC Planning" />
          </CollapsibleSection>

          {/* Shelf Life */}
          <CollapsibleSection title="Shelf Life" dept="R&D">
            <TieredField label="Shelf Life (days)"   tier="T2" type="number" value={ref?.ShelfLifePeriodDays ?? getVal('shelfLifePeriodDays')}   onChange={handleChange('shelfLifePeriodDays')} dept="R&D" />
            <TieredField label="Shelf Advice (days)" tier="T2" type="number" value={ref?.ShelfAdvicePeriodDays ?? getVal('shelfAdvicePeriodDays')} onChange={handleChange('shelfAdvicePeriodDays')} dept="R&D" />
            <TieredField label="Best Before (days)"  tier="T2" type="number" value={ref?.BestBeforePeriodDays ?? getVal('bestBeforePeriodDays')}  onChange={handleChange('bestBeforePeriodDays')} dept="R&D" />
          </CollapsibleSection>

          {/* Certifications */}
          <CollapsibleSection title="Certifications" dept="Quality" defaultOpen={true}>
            <TieredField label="Kosher"      tier="T3" type="checkbox" value={Boolean(getVal('kosher'))}     onChange={handleChange('kosher')}     dept="Quality" />
            <TieredField label="Organic"     tier="T3" type="checkbox" value={Boolean(getVal('organic'))}    onChange={handleChange('organic')}    dept="Quality" />
            <TieredField label="Non-GMO"     tier="T3" type="checkbox" value={Boolean(getVal('nonGmo'))}     onChange={handleChange('nonGmo')}     dept="Quality" />
            <TieredField label="Vegan"       tier="T3" type="checkbox" value={Boolean(getVal('vegan'))}      onChange={handleChange('vegan')}      dept="Quality" />
            <TieredField label="Halal"       tier="T3" type="checkbox" value={Boolean(getVal('halal'))}      onChange={handleChange('halal')}      dept="Quality" />
            <TieredField label="Gluten Free" tier="T3" type="checkbox" value={Boolean(getVal('glutenFree'))} onChange={handleChange('glutenFree')} dept="Quality" />
            <TieredField label="Cert-X"      tier="T3" type="checkbox" value={Boolean(getVal('certX'))}      onChange={handleChange('certX')}      dept="Quality" />
          </CollapsibleSection>

          {/* Logistics */}
          <CollapsibleSection title="Logistics" dept="Procurement / Sales" defaultOpen={false}>
            <TieredField label="Buyer Group"         tier="T2" value={ref?.BuyerGroupId ?? getVal('buyerGroup')}   onChange={handleChange('buyerGroup')} dept="Procurement" />
            <TieredField label="Charges Group"       tier="T2" value={String(getVal('chargesGroup') ?? '')}         onChange={handleChange('chargesGroup')} dept="Sales Ops" />
            <TieredField label="Coverage Group"      tier="T1" value={ref?.CoverageGroupId ?? getVal('coverageGroup')} dept="SC Planning" />
            <TieredField label="Default Prod. Qty"   tier="T2" type="number" value={String(getVal('defaultProductionQty') ?? '')} onChange={handleChange('defaultProductionQty')} dept="R&D" />
          </CollapsibleSection>
        </div>

        {/* Right — Progress Panel */}
        <div style={{ position: 'sticky', top: '24px' }}>
          <div className="card" style={{ padding: '20px' }}>
            <div style={{ marginBottom: '16px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-secondary)' }}>Required Fields</span>
                <span style={{ fontSize: '12px', fontFamily: 'var(--font-mono)', color: 'var(--accent)' }}>
                  {step3Completion.filled}/{step3Completion.total}
                </span>
              </div>
              <div style={{ height: '4px', background: 'var(--bg-elevated)', borderRadius: '2px', overflow: 'hidden' }}>
                <div style={{
                  height: '100%',
                  width: `${step3Completion.pct}%`,
                  background: step3Completion.pct === 100 ? 'var(--status-approved)' : 'var(--accent)',
                  borderRadius: '2px',
                  transition: 'width 300ms ease',
                }} />
              </div>
            </div>

            <div style={{ fontSize: '28px', fontWeight: 600, fontFamily: 'var(--font-mono)', color: 'var(--text-primary)', marginBottom: '4px' }}>
              {step3Completion.pct}%
            </div>
            <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: '20px' }}>
              completion
            </div>

            <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginBottom: '8px', fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase' }}>
              Tier Legend
            </div>
            {[
              { tier: 'T1', label: 'Locked',   color: 'var(--text-muted)',     desc: 'From reference' },
              { tier: 'T2', label: 'Editable',  color: 'var(--text-secondary)', desc: 'From reference, can edit' },
              { tier: 'T3', label: 'Required',  color: 'var(--accent)',         desc: 'Must complete' },
            ].map(t => (
              <div key={t.tier} style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                <span style={{ fontSize: '10px', fontWeight: 700, fontFamily: 'var(--font-mono)', color: t.color, minWidth: '20px' }}>{t.tier}</span>
                <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{t.desc}</span>
              </div>
            ))}
          </div>

          {/* Actions in panel */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '12px' }}>
            <button className="btn btn--primary" onClick={onSubmit} disabled={step3Completion.pct < 100} style={{ width: '100%', justifyContent: 'center' }}>
              Submit Request
            </button>
            <button className="btn btn--secondary" onClick={saveDraft} style={{ width: '100%', justifyContent: 'center' }}>
              Save Draft
            </button>
            <button className="btn btn--ghost" onClick={onBack} style={{ width: '100%', justifyContent: 'center' }}>
              ← Back to Reference Search
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
