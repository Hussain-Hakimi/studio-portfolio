import {defineCliConfig} from 'sanity/cli'

export default defineCliConfig({
  api: {
    projectId: '221qsou7',
    dataset: 'production',
  },
  typegen: {
    enabled: false,
    path: '../hussain-hakimi-final-portfolio-website/src/**/*.{ts,tsx}',
    schema: './schema.json',
    generates: '../hussain-hakimi-final-portfolio-website/src/sanity/sanity.types.ts',
    overloadClientMethods: true,
  },
  deployment: {
    /**
     * Enable auto-updates for studios.
     * Learn more at https://www.sanity.io/docs/studio/latest-version-of-sanity#k47faf43faf56
     */
    autoUpdates: true,
  },
})
