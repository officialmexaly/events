const config = {content: [
  './app/**/*.{js,ts,jsx,tsx}',
  './components/**/*.{js,ts,jsx,tsx}'
],
  darkMode: 'selector',
  theme: {
    container: {
      center: true,
      padding: '2rem',
      screens: {
        '2xl': '1400px'
      }
    },
    extend: {
      colors: {
        background: 'var(--background)',
        foreground: 'var(--foreground)',
        card: 'var(--card)',
        'card-foreground': 'var(--card-foreground)',
        popover: 'var(--popover)',
        'popover-foreground': 'var(--popover-foreground)',
        primary: 'var(--primary)',
        'primary-foreground': 'var(--primary-foreground)',
        secondary: 'var(--secondary)',
        'secondary-foreground': 'var(--secondary-foreground)',
        muted: 'var(--muted)',
        'muted-foreground': 'var(--muted-foreground)',
        accent: 'var(--accent)',
        'accent-foreground': 'var(--accent-foreground)',
        destructive: 'var(--destructive)',
        border: 'var(--border)',
        input: 'var(--input)',
        ring: 'var(--ring)',
        'chart-1': 'var(--chart-1)',
        'chart-2': 'var(--chart-2)',
        'chart-3': 'var(--chart-3)',
        'chart-4': 'var(--chart-4)',
        'chart-5': 'var(--chart-5)',
        sidebar: 'var(--sidebar)',
        'sidebar-foreground': 'var(--sidebar-foreground)',
        'sidebar-primary': 'var(--sidebar-primary)',
        'sidebar-primary-foreground': 'var(--sidebar-primary-foreground)',
        'sidebar-accent': 'var(--sidebar-accent)',
        'sidebar-accent-foreground': 'var(--sidebar-accent-foreground)',
        'sidebar-border': 'var(--sidebar-border)',
        'sidebar-ring': 'var(--sidebar-ring)',
        'destructive-foreground': 'var(--destructive-foreground)',

        // Gatherly Studio admin design system (additive, admin-only usage).
        // CSS-var-driven (not flat hex) so .admin-theme.dark can re-theme them.
        surface: 'var(--gs-surface)',
        'surface-dim': 'var(--gs-surface-dim)',
        'surface-bright': 'var(--gs-surface-bright)',
        'surface-container-lowest': 'var(--gs-surface-container-lowest)',
        'surface-container-low': 'var(--gs-surface-container-low)',
        'surface-container': 'var(--gs-surface-container)',
        'surface-container-high': 'var(--gs-surface-container-high)',
        'surface-container-highest': 'var(--gs-surface-container-highest)',
        'on-surface': 'var(--gs-on-surface)',
        'on-surface-variant': 'var(--gs-on-surface-variant)',
        'on-background': 'var(--gs-on-background)',
        'on-primary': 'var(--gs-on-primary)',
        'primary-container': 'var(--gs-primary-container)',
        'on-primary-container': 'var(--gs-on-primary-container)',
        'secondary-fixed': 'var(--gs-secondary-fixed)',
        outline: 'var(--gs-outline)',
        'outline-variant': 'var(--gs-outline-variant)',
        'status-active': 'var(--gs-status-active)',
        'status-draft': 'var(--gs-status-draft)',
        'status-cancelled': 'var(--gs-status-cancelled)',
        'slate-surface': 'var(--gs-slate-surface)',
        'slate-border': 'var(--gs-slate-border)'
      },
      fontFamily: {
        heading: ['Geist'],
        mono: ['"Geist Mono"'],
        sans: ['"Plus Jakarta Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        'serif-display': ['"Playfair Display"', 'serif']
      },
      fontSize: {
        'display-kpi': ['2.25rem', { lineHeight: '2.75rem', fontWeight: '700', letterSpacing: '-0.02em' }],
        'headline-lg': ['1.5rem', { lineHeight: '2rem', fontWeight: '600' }],
        'headline-md': ['1.25rem', { lineHeight: '1.75rem', fontWeight: '600' }],
        'body-md': ['0.875rem', { lineHeight: '1.25rem', fontWeight: '400' }],
        'body-sm': ['0.8125rem', { lineHeight: '1.125rem', fontWeight: '400' }],
        'label-caps': ['0.6875rem', { lineHeight: '1rem', fontWeight: '700', letterSpacing: '0.05em' }],
        'table-header': ['0.75rem', { lineHeight: '1rem', fontWeight: '600' }]
      },
      spacing: {
        unit: '0.25rem',
        gutter: '1rem',
        'margin-page': '1.5rem',
        'table-cell-x': '0.75rem',
        'table-cell-y': '0.5rem',
        'sidebar-w': '15rem',
        'sidebar-w-collapsed': '4rem'
      },
      boxShadow: {
        'level-1': 'var(--gs-shadow-level-1)',
        'level-2': 'var(--gs-shadow-level-2)',
        'level-3': 'var(--gs-shadow-level-3)'
      }
    }
  }
}

export default config