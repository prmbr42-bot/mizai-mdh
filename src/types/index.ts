// ─── Navigation ──────────────────────────────────────────────────────────── //
export interface NavItem {
  id: string;
  label: string;
  icon: string;
  path?: string;
  future?: boolean;
  children?: NavItem[];
}

export interface NavSection {
  id: string;
  label: string;
  items: NavItem[];
}

// ─── D365 Entities ───────────────────────────────────────────────────────── //
export interface ReleasedProduct {
  ItemNumber: string;
  ProductName: string;
  SearchName: string;
  ItemGroupId: string;
  ItemType: string;
  ProductType: string;
  InventoryUnitSymbol: string;
  SalesUnitSymbol: string;
  PurchaseUnitSymbol: string;
  BOMUnitSymbol: string;
  NetWeight: number | null;
  TareWeight: number | null;
  GrossDepth: number | null;
  GrossHeight: number | null;
  GrossWidth: number | null;
  ShelfLifePeriodDays: number | null;
  ShelfAdvicePeriodDays: number | null;
  BestBeforePeriodDays: number | null;
  Brand: string | null;
  SubBrand: string | null;
  ItemClass: string | null;
  Category: string | null;
  CasePack: string | null;
  Segmentation: string | null;
  Colour: string | null;
  ReleasePolicy: string | null;
  TrackingDimensionGroupName: string | null;
  StorageDimensionGroupName: string | null;
  ItemModelGroupId: string | null;
  CoverageGroupId: string | null;
  PackingGroupId: string | null;
  NMFCCode: string | null;
  BuyerGroupId: string | null;
  Finbrand: string | null;
  ProductGroupId: string | null;
}

export interface ItemGroup {
  ItemGroupId: string;
  Name: string;
}

export interface ItemClass {
  ItemClassId: string;
  ItemClassName: string;
  ColorCode: string;
}

export interface Brand {
  BrandId: string;
  BrandName: string;
}

export interface VendorV2 {
  VendorAccountNumber: string;
  VendorOrganizationName: string;
  VendorGroupId: string;
  CurrencyCode: string;
}

// ─── Item Type Enum ───────────────────────────────────────────────────────── //
// Maps to D365 EcoResItemType / ProdItemType enum values
export type ItemTypeValue =
  | 'FinishedGood'
  | 'RawMaterial'
  | 'SemiFinished'
  | 'Packaging'
  | 'BOMItem'
  | 'Service'
  | 'NonStock';

export const ITEM_TYPE_OPTIONS: { value: ItemTypeValue; label: string }[] = [
  { value: 'FinishedGood',  label: 'Finished Good' },
  { value: 'RawMaterial',   label: 'Raw Material' },
  { value: 'SemiFinished',  label: 'Semi-Finished' },
  { value: 'Packaging',     label: 'Packaging' },
  { value: 'BOMItem',       label: 'BOM Item' },
  { value: 'Service',       label: 'Service' },
  { value: 'NonStock',      label: 'Non-Stock' },
];

// ─── Tier Model ───────────────────────────────────────────────────────────── //
export type FieldTier = 'T1' | 'T2' | 'T3';

export interface TieredFieldValue {
  value: string | number | boolean | null;
  tier: FieldTier;
  isDirty: boolean;
  isValid: boolean;
  warnings: string[];
}

// ─── Draft State ─────────────────────────────────────────────────────────── //
export type ProcessingType = 'Standard' | 'Urgent';

export interface Step1Data {
  itemType: ItemTypeValue | '';
  description: string;
  smartsheetProjectNumber: string;
  processingType: ProcessingType;
  comments: string;
}

export interface Step2Data {
  referenceItemId: string | null;
  referenceItemNumber: string | null;
  referenceItemName: string | null;
  referenceItemData: ReleasedProduct | null;
}

export interface Step3Fields {
  // Product Identity
  brand: TieredFieldValue;
  subBrand: TieredFieldValue;
  category: TieredFieldValue;
  itemClass: TieredFieldValue;
  segmentation: TieredFieldValue;
  colour: TieredFieldValue;
  releasePolicy: TieredFieldValue;
  casePack: TieredFieldValue;
  finbrand: TieredFieldValue;
  productGroup: TieredFieldValue;
  rdlSpecId: TieredFieldValue;
  // Units
  inventoryUnit: TieredFieldValue;
  bomUnit: TieredFieldValue;
  salesUnit: TieredFieldValue;
  purchaseUnit: TieredFieldValue;
  unitSequenceGroupId: TieredFieldValue;
  // Weight & Dimensions
  netWeight: TieredFieldValue;
  tareWeight: TieredFieldValue;
  grossDepth: TieredFieldValue;
  grossHeight: TieredFieldValue;
  grossWidth: TieredFieldValue;
  depth: TieredFieldValue;
  height: TieredFieldValue;
  width: TieredFieldValue;
  volume: TieredFieldValue;
  grossWeight: TieredFieldValue;
  stacking: TieredFieldValue;
  // Tracking
  itemModelGroup: TieredFieldValue;
  trackingDimensionGroup: TieredFieldValue;
  countingGroup: TieredFieldValue;
  packingGroup: TieredFieldValue;
  potencyItem: TieredFieldValue;
  nmfcCode: TieredFieldValue;
  // Shelf Life
  shelfLifePeriodDays: TieredFieldValue;
  shelfAdvicePeriodDays: TieredFieldValue;
  bestBeforePeriodDays: TieredFieldValue;
  // Certifications
  kosher: TieredFieldValue;
  organic: TieredFieldValue;
  nonGmo: TieredFieldValue;
  vegan: TieredFieldValue;
  halal: TieredFieldValue;
  glutenFree: TieredFieldValue;
  certX: TieredFieldValue;
  // Logistics
  buyerGroup: TieredFieldValue;
  chargesGroup: TieredFieldValue;
  // Planning
  coverageGroup: TieredFieldValue;
  // Site & Warehouse
  defaultProductionQty: TieredFieldValue;
}

export interface NewItemDraft {
  currentStep: 1 | 2 | 3;
  step1: Step1Data;
  step2: Step2Data;
  step3: Partial<Step3Fields>;
  isDirty: boolean;
  lastSaved: string | null; // ISO string for sessionStorage serialization
}

// ─── Request Record ───────────────────────────────────────────────────────── //
export type RequestStatus = 'Pending' | 'Approved' | 'Rejected';

export interface NewItemRequest {
  requestId: string;
  displayId: string; // NIR-0042 format
  requestedBy: string;
  submittedOn: string;
  status: RequestStatus;
  processingType: ProcessingType;
  itemType: ItemTypeValue;
  description: string;
  smartsheetProjectNumber?: string;
  comments?: string;
  referenceItemId: string;
  referenceItemName: string;
  fieldPayload: string; // JSON string of Step3Fields
  approvedBy?: string;
  approvedOn?: string;
  rejectionReason?: string;
}

// ─── Dataverse API ────────────────────────────────────────────────────────── //
export interface DataverseResponse<T> {
  value: T[];
  '@odata.count'?: number;
  '@odata.nextLink'?: string;
}

export interface D365ODataResponse<T> {
  value: T[];
  '@odata.count'?: number;
  '@odata.nextLink'?: string;
}
