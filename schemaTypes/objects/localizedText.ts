import {defineField, defineType} from 'sanity'

export const localizedText = defineType({
  name: 'localizedText',
  title: 'Localized Text',
  type: 'object',
  fields: [
    defineField({
      name: 'en',
      title: 'English (EN)',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'fa',
      title: 'Persian (FA)',
      type: 'text',
      rows: 3,
    }),
  ],
})
