import React from 'react';
import {
  LayoutDashboard, Gauge, MapPin, TrendingUp, Route as RouteIcon, Clock,
  DollarSign, PieChart, Layers, Users, Wallet, Tags,
  Database, RefreshCw, FileText, ClipboardCheck, Navigation, Milestone, Network, UserCheck, ShieldCheck, Sigma,
} from 'lucide-react';

import DashboardPage from '@/features/dashboard/DashboardPage';
import TechnicianUtilizationPage from '@/features/operations/TechnicianUtilizationPage';
import StopsPerTechnicianPage from '@/features/operations/StopsPerTechnicianPage';
import StopVolumeTrendsPage from '@/features/operations/StopVolumeTrendsPage';
import ServiceVsDriveTimePage from '@/features/operations/ServiceVsDriveTimePage';
import ClosedInvoicesPage from '@/features/operations/ClosedInvoicesPage';
import CheckinsPage from '@/features/operations/CheckinsPage';
import RouteCalendarPage from '@/features/operations/RouteCalendarPage';
import DriveTimePage from '@/features/operations/DriveTimePage';
import CompanyDistancesPage from '@/features/operations/CompanyDistancesPage';
import RevenueByCategoryPage from '@/features/revenue/RevenueByCategoryPage';
import RevenueByRoutePage from '@/features/revenue/RevenueByRoutePage';
import RevenueByCustomerPage from '@/features/revenue/RevenueByCustomerPage';
import RevenuePerStopPage from '@/features/revenue/RevenuePerStopPage';
import ItemFrequencyPage from '@/features/revenue/ItemFrequencyPage';
import PayrollCostPage from '@/features/cost/PayrollCostPage';
import PayrollHoursPage from '@/features/cost/PayrollHoursPage';
import CustomersPage from '@/features/reference/CustomersPage';
import CustomerOverviewPage from '@/features/reference/CustomerOverviewPage';
import DataPullPage from '@/features/reference/DataPullPage';
import FormulasPage from '@/features/reference/FormulasPage';
import SyncStatusPage from '@/features/governance/SyncStatusPage';
import ConnectionsPage from '@/features/governance/ConnectionsPage';
import UserManagementPage from '@/features/admin/UserManagementPage';

const SECTIONS = [
  {
    section: 'Overview',
    items: [
      { to: '/', end: true, label: 'Dashboard', icon: LayoutDashboard, hideFilters: true, element: <RouteCalendarPage /> },
      { to: '/', end: true, label: 'Dashboard', icon: LayoutDashboard, hideFilters: true, hidden: true, element: <DashboardPage /> },
      { to: '/formulas', label: 'Formulas', icon: Sigma, hideFilters: true, element: <FormulasPage /> },
    ],
  },
  {
    section: 'Operations',
    items: [
      { to: '/checkins', label: 'Check-in / Check-out', icon: ClipboardCheck, hideFilters: true, element: <CheckinsPage /> },
      { to: '/utilization', label: 'Technician Utilization', icon: Gauge, hideFilters: true, element: <TechnicianUtilizationPage /> },
      { to: '/stops', label: 'Stops per Technician', icon: MapPin, hideFilters: true, element: <StopsPerTechnicianPage /> },
      { to: '/stop-volume', label: 'Stop Volume Trends', icon: TrendingUp, hideFilters: true, element: <StopVolumeTrendsPage /> },
      { to: '/route-legs', label: 'Service vs Drive Time', icon: Clock, hideFilters: true, element: <ServiceVsDriveTimePage /> },
      { to: '/drive-time', label: 'Drive Time by Route', icon: Navigation, hideFilters: true, element: <DriveTimePage /> },
      { to: '/distances', label: 'Distances / Driving Time', icon: Milestone, hideFilters: true, element: <CompanyDistancesPage /> },
      { to: '/closed-invoices', label: 'Closed Invoices', icon: FileText, hideFilters: true, element: <ClosedInvoicesPage /> },
    ],
  },
  {
    section: 'Revenue',
    items: [
      { to: '/revenue/category', label: 'Revenue by Category', icon: PieChart, hideFilters: true, element: <RevenueByCategoryPage /> },
      { to: '/revenue/route', label: 'Revenue by Route', icon: RouteIcon, hideFilters: true, element: <RevenueByRoutePage /> },
      { to: '/revenue/customer', label: 'Revenue by Customer', icon: Layers, hideFilters: true, element: <RevenueByCustomerPage /> },
      { to: '/revenue/per-stop', label: 'Revenue per Stop', icon: DollarSign, hideFilters: true, element: <RevenuePerStopPage /> },
      { to: '/items/frequency', label: 'Item Frequency', icon: Tags, hideFilters: true, element: <ItemFrequencyPage /> },
    ],
  },
  {
    section: 'Cost & Profitability',
    items: [
      { to: '/payroll', label: 'Payroll Cost', icon: Wallet, element: <PayrollCostPage /> },
      { to: '/payroll-hours', label: 'Payroll Hours', icon: Clock, hideFilters: true, element: <PayrollHoursPage /> },
    ],
  },
  {
    section: 'Reference',
    items: [
      { to: '/customer-overview', label: 'Customer Overview', icon: UserCheck, hideFilters: true, element: <CustomerOverviewPage /> },
      { to: '/customers', label: 'Customers', icon: Users, hideFilters: true, element: <CustomersPage /> },
      { to: '/data-export', label: 'Data Export', icon: Database, hideFilters: true, element: <DataPullPage /> },
    ],
  },
  {
    section: 'Governance',
    items: [
      { to: '/connections', label: 'Data Connections', icon: Network, hideFilters: true, element: <ConnectionsPage /> },
      { to: '/sync', label: 'Sync Status', icon: RefreshCw, hideFilters: true, element: <SyncStatusPage /> },
    ],
  },
  {
    section: 'Administration',
    items: [
      { to: '/users', label: 'User Management', icon: ShieldCheck, hideFilters: true, adminOnly: true, element: <UserManagementPage /> },
    ],
  },
];

export const NAV = SECTIONS
  .map((g) => ({ ...g, items: g.items.filter((it) => !it.hidden) }))
  .filter((g) => g.items.length > 0);

export const NAV_ITEMS = NAV.flatMap((g) => g.items);
export const HIDE_FILTER_PATHS = new Set(NAV_ITEMS.filter((i) => i.hideFilters).map((i) => i.to));
