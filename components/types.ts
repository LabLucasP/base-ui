import type { Component } from 'vue'
export interface NavItem { to: string; label: string; icon: Component; active?: boolean }
export interface BarItem { label: string; value: number; text?: string; to?: string }
export interface ColumnItem { label: string; value: number; tooltip?: string }
/** Coluna do DataTable. `primary` vira o título do cartão no celular; `hideOnMobile` some do cartão. */
export interface Column { key: string; label: string; numeric?: boolean; sortable?: boolean; primary?: boolean; hideOnMobile?: boolean; width?: string }
export interface AlertItem { id: string; tone: 'warn' | 'danger' | 'info'; text: string; to?: string }
export interface TabItem { id: string; label: string; count?: number; icon?: Component }
