import type { Component } from 'vue'
export interface NavItem { to: string; label: string; icon: Component; active?: boolean }
export interface BarItem { label: string; value: number; text?: string; to?: string }
export interface ColumnItem { label: string; value: number; tooltip?: string }
