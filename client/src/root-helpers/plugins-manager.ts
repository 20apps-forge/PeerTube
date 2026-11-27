import { ClientHookName, HTMLServerConfig, PluginClientScope, ServerConfigPlugin } from '@peertube/peertube-models'

export interface PluginInfo {
  npmName: string
  name: string
  version: string
  isTheme?: boolean
  plugin: ServerConfigPlugin & { npmName: string }
}

export class PluginsManager {
  private plugins: ServerConfigPlugin[] = []

  constructor (private _options: Record<string, any> = {}) {}

  static getPluginPathPrefix (isTheme = false): string {
    return isTheme ? '/themes' : '/plugins'
  }

  static getDefaultLoginHref (_apiUrl: string, _htmlConfig?: HTMLServerConfig): string | undefined {
    return undefined
  }

  loadPluginsList (config: HTMLServerConfig) {
    this.plugins = config?.plugin?.registered || []
  }

  addPlugin (plugin: ServerConfigPlugin, _isTheme = false) {
    this.plugins.push(plugin)
  }

  removePlugin (plugin: ServerConfigPlugin) {
    this.plugins = this.plugins.filter(p => p.name !== plugin.name)
  }

  async ensurePluginsAreLoaded (_scope: PluginClientScope) {
    return Promise.resolve()
  }

  async reloadLoadedScopes () {
    return Promise.resolve()
  }

  async runHook<T> (_hookName: ClientHookName, result?: T, _params?: any): Promise<T> {
    return result as T
  }

  getAllRegisteredPlugins () {
    return this.plugins
  }
}
