import {defineField, defineType} from 'sanity'

export const localizedString = defineType({
  name: 'localizedString',
  title: 'Localized String',
  type: 'object',
  fields: [
    defineField({
      name: 'en',
      title: 'English (EN)',
      type: 'string',
    }),
    defineField({
      name: 'fa',
      title: 'Persian (FA)',
      type: 'string',
    }),
  ],
})
