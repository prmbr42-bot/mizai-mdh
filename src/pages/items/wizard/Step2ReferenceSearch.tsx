import React, { useState, useCallback } from 'react';
import { useDraft } from '../../../context/DraftContext';
import type { ReleasedProduct } from '../../../types';

const PA_SEARCH_URL =
  'https://a495bee538e7e0bda8de8b4a406770.03.environment.api.powerplatform.com:443/powerautomate/automations/direct/workflows/2832833880d04b0eaa81d8e47a44120c/triggers/manual/paths/invoke?api-version=1';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function mapRow(row: Record<string, any>): ReleasedProduct {
  return {
    ItemNumber:           row.mserp_itemnumber          ?? row.ItemNumber          ?? '',
    ProductName:          row.mserp_searchname          ?? row.ProductName         ?? '',
    SearchName:           row.mserp_searchname          ?? row.SearchName          ?? '',
    ItemGroupId:          row.mserp_itemgroupid         ?? row.ItemGroupId         ?? '',
    ItemType:             row.mserp_itemtype            ?? row.ItemType            ?? '',
    ProductType:          row.mserp_producttype         ?? row.ProductType         ?? '',
    InventoryUnitSymbol:  row.mserp_inventoryunitsymbol ?? row.InventoryUnitSymbol ?? '',
    SalesUnitSymbol:      row.mserp_salesunitsymbol     ?? row.SalesUnitSymbol     ?? '',
    PurchaseUnitSymbol:   row.mserp_purchaseunitsymbol  ?? row.PurchaseUnitSymbol  ?? '',
    BOMUnitSymbol:        row.mserp_bomunitsymbol       ?? row.BOMUnitSymbol       ?? '',
    NetWeight:            row.mserp_netweight           ?? row.NetWeight           ?? null,
    TareWeight:           row.mserp_tareweight          ?? row.TareWeight          ?? null,
    GrossDepth:           row.mserp_grossdepth          ?? row.GrossDepth          ?? null,
    GrossHeight:          row.mserp_grossheight         ?? row.GrossHeight         ?? null,
    GrossWidth:           row.mserp_grosswidth          ?? row.GrossWidth          ?? null,
    ShelfLifePeriodDays:  row.mserp_shelflifeperiodindays   ?? row.ShelfLifePeriodDays   ?? null,
    ShelfAdvicePeriodDays:row.mserp_shelfadviceperiodindays ?? row.ShelfAdvicePeriodDays ?? null,
    BestBeforePeriodDays: row.mserp_bestbeforeperiodindays  ?? row.BestBeforePeriodDays  ?? null,
    Brand:                row.mserp_brand               ?? row.Brand               ?? null,
    SubBrand:             row.mserp_subbrand            ?? row.SubBrand            ?? null,
    ItemClass:            row.mserp_itemclass           ?? row.ItemClass           ?? null,
    Category:             row.mserp_category            ?? row.Category            ?? null,
    CasePack:             row.mserp_casepack            ?? row.CasePack            ?? null,
    Segmentation:         row.mserp_segmentation        ?? row.Segmentation        ?? null,
    Colour:               row.mserp_colour              ?? row.Colour              ?? null,
    ReleasePolicy:        row.mserp_releasepolicy       ?? row.ReleasePolicy       ?? null,
    TrackingDimensionGroupName: row.mserp_trackingdimensiongroupname ?? null,
    StorageDimensionGroupName:  row.mserp_storagedimensiongroupname  ?? null,
    ItemModelGroupId:     row.mserp_itemmodelgroupid    ?? null,
    CoverageGroupId:      row.mserp_coveragegroupid     ?? null,
    PackingGroupId:       row.mserp_packinggroupid      ?? null,
    NMFCCode:             row.mserp_nmfccode            ?? null,
    BuyerGroupId:         row.mserp_buyergroupid        ?? null,
    Finbrand:             row.mserp_finbrand            ?? null,
    ProductGroupId:       row.mserp_productgroupid      ?? null,
  };
}

async function getToken(): Promise<string> {
  try {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const sdk = (window as any).__powerPlatformSDK ?? (window as any).PowerApps;
    if (sdk?.getAccessToken) {
      return await sdk.getAccessToken();
    }
  } catch {
    // not in Power Platform context
  }
  return '';
}

async function searchViaProxy(query: string, top = 50): Promise<ReleasedProduct[]> {
  const token = await getToken();

  const res = await fetch(PA_SEARCH_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: JSON.stringify({ query, top }),
  });

  if (!res.ok) {
    const text = await res.text().catch(() => res.statusText);
    throw new Error(`Search failed (${res.status}): ${text}`);
  }

  const json = await res.json();
  const rows: Record<string, unknown>[] = Array.isArray(json)
    ? json
    : Array.isArray(json?.value)
    ? json.value
    : Array.isArray(json?.body?.value)
    ? json.body.value
    : [];

  return rows.map(r => mapRow(r as Record<string, unknown>));
}

interface Step2Props {
  onBack: () => void;
  onNext: () => void;
}

export function Step2ReferenceSearch({ onBack, onNext }: Step2Props) {
  const { draft, setReferenceItem } = useDraft();
  const [searchQuery, setSearchQuery] = useState('');
  const [results, setResults]         = useState<ReleasedProduct[]>([]);
  const [loading, setLoading]         = useState(false);
  const [error, setError]             = useState<string | null>(null);

  const runSearch = useCallback(async () => {
    if (!searchQuery.trim()) return;
    setLoading(true);
    setError(null);
    setResults([]);
    try {
      const items = await searchViaProxy(searchQuery.trim());
      setResults(items);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Search failed');
    } finally {
      setLoading(false);
    }
  }, [searchQuery]);

  const handleSelect = (item: ReleasedProduct) => {
    setReferenceItem(item);
    onNext();
  };

  const grouped = results.reduce<Record<string, ReleasedProduct[]>>((acc, item) => {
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
          <span className="tag tag--accent">✓ {draft.step2.referenceItemNumber} selected</span>
        )}
      </div>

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
          disabled={!searchQuery.trim() || loading}
        >
          {loading ? 'Searching…' : 'Search'}
        </button>
      </div>

      {error && (
        <div className="warning-banner" style={{ marginBottom: '16px' }}>
          <span className="warning-banner-icon">⚠</span>
          <span>{error}</span>
        </div>
      )}

      {Object.keys(grouped).length > 0 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '24px' }}>
          {Object.entries(grouped).map(([group, items]) => (
            <div key={group} className="card">
              <div className="card-header">
                <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-secondary)' }}>{group}</span>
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
                      display: 'flex', alignItems: 'center', gap: '16px',
                      padding: '10px 20px', background: 'none', border: 'none',
                      borderTop: i > 0 ? '1px solid var(--border-subtle)' : 'none',
                      cursor: 'pointer', textAlign: 'left',
                      transition: 'background 120ms ease', color: 'var(--text-primary)',
                    }}
                    onMouseEnter={e => (e.currentTarget.style.background = 'var(--bg-hover)')}
                    onMouseLeave={e => (e.currentTarget.style.background = 'none')}
                  >
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--accent)', minWidth: '80px' }}>
                      {item.ItemNumber}
                    </span>
                    <span style={{ flex: 1, fontSize: '13px' }}>{item.ProductName || item.SearchName}</span>
                    {item.Brand && <span className="tag tag--muted">{item.Brand}</span>}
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

      {!loading && searchQuery && results.length === 0 && !error && (
        <div style={{ textAlign: 'center', padding: '40px 20px', color: 'var(--text-muted)', fontSize: '13px' }}>
          No items found for "{searchQuery}". Try a different search term.
        </div>
      )}

      {!loading && !searchQuery && results.length === 0 && (
        <div style={{ textAlign: 'center', padding: '40px 20px', color: 'var(--text-muted)', fontSize: '13px' }}>
          Enter a search term above to find a reference item.
        </div>
      )}

      <div className="wizard-actions">
        <button className="btn btn--ghost" onClick={onBack}>← Back</button>
        <div className="wizard-actions-right">
          <button
            className="btn btn--primary"
            onClick={onNext}
            disabled={!draft.step2.referenceItemId}
          >
            Continue →
          </button>
        </div>
      </div>
    </div>
  );
}
