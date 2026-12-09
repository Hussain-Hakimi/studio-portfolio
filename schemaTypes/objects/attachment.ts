import {defineField, defineType} from 'sanity'
import {DocumentsIcon} from '@sanity/icons/Documents'

export const attachment = defineType({
  name: 'attachment',
  type: 'object',
  icon: DocumentsIcon,
  fields: [
    defineField({
      name: 'title',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'file',
      type: 'file',
      options: {
        accept: '.pdf,.zip,.txt,.md,.json,.csv,.doc,.docx,.ppt,.pptx,.xls,.xlsx',
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'description',
      type: 'string',
    }),
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'description',
    },
  },
})
