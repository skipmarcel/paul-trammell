import {defineCliConfig} from 'sanity/cli'

export default defineCliConfig({
  api: {
    projectId: 'biyvlawh',
    dataset: 'production'
  },
  /** Paul's Studio address: https://paultrammell.sanity.studio */
  studioHost: 'paultrammell',
  deployment: {
    appId: 'v1cz8pzn7c5edelyic4a5d90',
    /**
     * Enable auto-updates for studios.
     * Learn more at https://www.sanity.io/docs/studio/latest-version-of-sanity#k47faf43faf56
     */
    autoUpdates: true,
  },
})
