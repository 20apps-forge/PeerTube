import { ServerConfigTheme } from '@peertube/peertube-models'

export type ThemeCustomizationKey = string
export interface ColorPaletteThemeConfig {
  default: string
  builtIn: { name: string }[]
  colors?: Record<string, any>
  customization?: Record<string, any>
}

export class ThemeManager {
  injectTheme (theme: ServerConfigTheme, apiUrl = ''): HTMLLinkElement[] {
    const links: HTMLLinkElement[] = []
    for (const css of theme.css || []) {
      const link = document.createElement('link')
      link.rel = 'stylesheet'
      link.href = `${apiUrl}/themes/${theme.name}/${theme.version}/css/${css}`
      document.head.appendChild(link)
      links.push(link)
    }
    return links
  }

  removeThemeLink (link: HTMLLinkElement) {
    link?.parentNode?.removeChild(link)
  }

  loadThemeStyle (themeName: string) {
    if (typeof document === 'undefined') return
    if (themeName === 'peertube-core-dark-brown') {
      document.documentElement.setAttribute('data-theme', 'dark')
    } else {
      document.documentElement.setAttribute('data-theme', 'light')
    }
  }

  injectColorPalette (options: { currentTheme: string; config: ColorPaletteThemeConfig }) {
    this.loadThemeStyle(options.currentTheme)
  }

  getCSSConfigValue (configKey: ThemeCustomizationKey): string {
    if (typeof document === 'undefined') return ''
    return getComputedStyle(document.documentElement).getPropertyValue(configKey).trim()
  }

  isUsingDefaultTheme (options: { currentTheme: string; config: Pick<ColorPaletteThemeConfig, 'default' | 'builtIn'> }): boolean {
    return options.currentTheme === 'default' || options.currentTheme === options.config?.default
  }
}
