import {defineCliConfig} from 'sanity/cli'

declare const process: {env: Record<string, string | undefined>}

const projectId = process.env.SANITY_STUDIO_PROJECT_ID || 'your-project-id'
const dataset = process.env.SANITY_STUDIO_DATASET || 'production'
const appId = process.env.SANITY_STUDIO_APP_ID

export default defineCliConfig({
  api: {
    projectId,
    dataset,
  },
  typegen: {
    enabled: false,
    path: '../hussain-hakimi-final-portfolio-website/src/**/*.{ts,tsx}',
    schema: './schema.json',
    generates: '../hussain-hakimi-final-portfolio-website/src/sanity/sanity.types.ts',
    overloadClientMethods: true,
  },
  ...(appId
    ? {
        deployment: {
          appId,
          autoUpdates: true,
        },
      }
    : {}),
})
