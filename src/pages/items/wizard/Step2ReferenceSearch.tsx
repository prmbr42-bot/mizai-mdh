import React, { useState, useCallback } from 'react';
import { useDraft } from '../../../context/DraftContext';
import { useD365OData } from '../../../hooks/useD365OData';
import type { ReleasedProduct, ItemGroup } from '../../../types';

interface Step2Props {
  onBack: () => void;
  onNext: () => void;
}

export function Step2ReferenceSearch({ onBack, onNext }: Step2Props) {
  const { draft, setReferenceItem } = useDraft();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGroupFilter, setSelectedGroupFilter] = useState('');

  const productHook  = useD365OData<ReleasedProduct>();
  const groupHook    = useD365OData<ItemGroup>();

  const runSearch = useCallback(async () => {
    if (!searchQuery.trim()) return;
    await productHook.fetch('ReleasedProductsV2', {
      select: [
        'ItemNumber', 'ProductName', 'SearchName', 'ItemGroupId',
        'ItemType', 'InventoryUnitSymbol', 'NetWeight', 'Brand',
        'ItemClass', 'CasePack',
      ],
      filter: selectedGroupFilter
        ? `ItemGroupId eq '${selectedGroupFilter}'`
        : undefined,
      search: searchQuery,
      top: 50,
    });
  }, [searchQuery, selectedGroupFilter, productHook]);

  const handleSelect = (item: ReleasedProduct) => {
    setReferenceItem(item);
    onNext();
  };

  const grouped = productHook.data.reduce<Record<string, ReleasedProduct[]>>((acc, item) => {
    const group = item.ItemGroupId || 'Ungrouped';
    if (!acc[group]) acc[group] = [];
    acc[group].push(item);
    return acc;
  }, {});

  return (
    <div className="wizard-card animate-fade-in">
      <div className="wizard-card-header">
        <div>
          <h2 className="wizard-card-title">Find a Reference Item</h2>
          <p className="wizard-card-sub">
            Search for an existing item to use as a template. Fields will be derived from your selection.
          </p>
        </div>
        {draft.step2.referenceItemId && (
          <span className="tag tag--accent">
            ✓ {draft.step2.referenceItemNumber} selected
          </span>
        )}
      </div>

      {/* Search Bar */}
      <div style={{ display: 'flex', gap: '12px', marginBottom: '20px' }}>
        <input
          type="text"
          className="form-input"
          placeholder="Search by item number, description, or name…"
          value={searchQuery}
          onChange={e => setSearchQuery(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && runSearch()}
          style={{ flex: 1 }}
        />
        <button
          className="btn btn--primary"
          onClick={runSearch}
          disabled={!searchQuery.trim() || productHook.loading}
        >
          {productHook.loading ? 'Searching…' : 'Search'}
        </button>
      </div>

      {/* Error */}
      {productHook.error && (
        <div className="warning-banner" style={{ marginBottom: '16px' }}>
          <span className="warning-banner-icon">⚠</span>
          <span>{productHook.error}</span>
        </div>
      )}

      {/* Results */}
      {Object.keys(grouped).length > 0 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '24px' }}>
          {Object.entries(grouped).map(([group, items]) => (
            <div key={group} className="card">
              <div className="card-header">
                <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-secondary)' }}>
                  {group}
                </span>
                <span className="tag tag--muted" style={{ marginLeft: 'auto' }}>
                  {items.length} item{items.length !== 1 ? 's' : ''}
                </span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                {items.slice(0, 8).map((item, i) => (
                  <button
                    key={item.ItemNumber}
                    onClick={() => handleSelect(item)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '16px',
                      padding: '10px 20px',
                      background: 'none',
                      border: 'none',
                      borderTop: i > 0 ? '1px solid var(--border-subtle)' : 'none',
                      cursor: 'pointer',
                      textAlign: 'left',
                      transition: 'background 120ms ease',
                      color: 'var(--text-primary)',
                    }}
                    onMouseEnter={e => (e.currentTarget.style.background = 'var(--bg-hover)')}
                    onMouseLeave={e => (e.currentTarget.style.background = 'none')}
                  >
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--accent)', minWidth: '80px' }}>
                      {item.ItemNumber}
                    </span>
                    <span style={{ flex: 1, fontSize: '13px' }}>{item.ProductName}</span>
                    {item.Brand && (
                      <span className="tag tag--muted">{item.Brand}</span>
                    )}
                    {item.InventoryUnitSymbol && (
                      <span style={{ fontSize: '12px', color: 'var(--text-muted)', minWidth: '40px' }}>
                        {item.InventoryUnitSymbol}
                      </span>
                    )}
                    <span style={{ color: 'var(--accent)', fontSize: '16px' }}>›</span>
                  </button>
                ))}
                {items.length > 8 && (
                  <div style={{ padding: '8px 20px', fontSize: '12px', color: 'var(--text-muted)', borderTop: '1px solid var(--border-subtle)' }}>
                    +{items.length - 8} more items in this group
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* No results */}
      {!productHook.loading && searchQuery && productHook.data.length === 0 && (
        <div style={{ textAlign: 'center', padding: '40px 20px', color: 'var(--text-muted)', fontSize: '13px' }}>
          No items found for "{searchQuery}". Try a different search term.
        </div>
      )}

      {/* Empty (pre-search) */}
      {!productHook.loading && !searchQuery && productHook.data.length === 0 && (
        <div style={{ textAlign: 'center', padding: '40px 20px', color: 'var(--text-muted)', fontSize: '13px' }}>
          Enter a search term above to find a reference item.
        </div>
      )}

      {/* Actions */}
      <div className="wizard-actions">
        <button className="btn btn--ghost" onClick={onBack}>← Back</button>
        <div className="wizard-actions-right">
          <button
            className="btn btn--primary"
            onClick={onNext}
            disabled={!draft.step2.referenceItemId}
            title={!draft.step2.referenceItemId ? 'Select a reference item to continue' : undefined}
          >
            Continue →
          </button>
        </div>
      </div>
    </div>
  );
}
