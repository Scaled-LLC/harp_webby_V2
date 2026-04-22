import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'
import { presentationTool, defineDocuments } from 'sanity/presentation'
import { visionTool } from '@sanity/vision'
import { schemaTypes } from './schemas'
import { deskStructure } from './deskStructure'

const PREVIEW_URL = 'https://theharpmediamethod.com'

const mainDocuments = defineDocuments([
  { route: '/', filter: `_type == "harpHomePage"` },
  { route: '/b', filter: `_type == "harpHomePage"` },
  { route: '/confirmation', filter: `_type == "harpConfirmationPage"` },
  { route: '/almost-there', filter: `_type == "harpAlmostTherePage"` },
  { route: '/training', filter: `_type == "harpTrainingPage"` },
  { route: '/watch', filter: `_type == "harpWatchPage"` },
  { route: '/apply', filter: `_type == "harpApplyPage"` },
  { route: '/call-confirmed', filter: `_type == "harpCallConfirmedPage"` },
  { route: '/dm', filter: `_type == "harpDmQualifierPage"` },
])

export default defineConfig({
  name: 'harp-webby',
  title: 'Harp Media',
  projectId: 'q4fk2d2r',
  dataset: 'production',
  plugins: [
    presentationTool({
      previewUrl: {
        origin: PREVIEW_URL,
        preview: '/',
      },
      allowOrigins: ['http://localhost:*', 'https://theharpmediamethod.com', 'https://www.theharpmediamethod.com'],
      resolve: { mainDocuments },
    }),
    structureTool({ structure: deskStructure }),
    visionTool(),
  ],
  schema: { types: schemaTypes },
})
