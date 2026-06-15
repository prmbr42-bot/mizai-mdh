import type { NavSection } from '../types';

export const NAV_SECTIONS: NavSection[] = [
  {
    id: 'main',
    label: 'Main',
    items: [
      {
        id: 'home',
        label: 'Home',
        icon: '⌂',
        path: '/',
      },
    ],
  },
  {
    id: 'master-data',
    label: 'Master Data',
    items: [
      {
        id: 'items',
        label: 'Items',
        icon: '◈',
        children: [
          {
            id: 'new-item',
            label: 'New Item Creation',
            icon: '+',
            path: '/items/new',
          },
          {
            id: 'item-audit',
            label: 'Item Audit',
            icon: '≡',
            path: '/items/audit',
          },
          {
            id: 'modify-item',
            label: 'Modify Item',
            icon: '✎',
            path: '/items/modify',
            future: true,
          },
          {
            id: 'discontinue-item',
            label: 'Discontinue Item',
            icon: '⊘',
            path: '/items/discontinue',
            future: true,
          },
        ],
      },
      {
        id: 'vendors',
        label: 'Vendors',
        icon: '◉',
        path: '/vendors',
        future: true,
      },
      {
        id: 'customers',
        label: 'Customers',
        icon: '◎',
        path: '/customers',
        future: true,
      },
    ],
  },
  {
    id: 'work',
    label: 'Work',
    items: [
      {
        id: 'approvals',
        label: 'Approvals',
        icon: '✓',
        path: '/approvals',
      },
      {
        id: 'my-requests',
        label: 'My Requests',
        icon: '≡',
        path: '/my-requests',
      },
    ],
  },
  {
    id: 'system',
    label: 'System',
    items: [
      {
        id: 'mdm-workbench',
        label: 'MDM Workbench',
        icon: '⚙',
        path: '/mdm-workbench',
        future: true,
      },
      {
        id: 'admin',
        label: 'Admin / Config',
        icon: '⊡',
        path: '/admin',
        future: true,
      },
    ],
  },
];

export const ROUTES = {
  HOME:          '/',
  ITEMS_NEW:     '/items/new',
  ITEMS_AUDIT:   '/items/audit',
  ITEMS_MODIFY:  '/items/modify',
  ITEMS_DISCONTINUE: '/items/discontinue',
  VENDORS:       '/vendors',
  CUSTOMERS:     '/customers',
  APPROVALS:     '/approvals',
  MY_REQUESTS:   '/my-requests',
  MDM_WORKBENCH: '/mdm-workbench',
  ADMIN:         '/admin',
} as const;
