import {defineField, defineType} from 'sanity'

export const localizedBlock = defineType({
  name: 'localizedBlock',
  title: 'Localized Rich Content',
  type: 'object',
  fields: [
    defineField({
      name: 'en',
      title: 'English (EN)',
      type: 'blockContent',
    }),
    defineField({
      name: 'fa',
      title: 'Persian (FA)',
      type: 'blockContent',
    }),
  ],
})
