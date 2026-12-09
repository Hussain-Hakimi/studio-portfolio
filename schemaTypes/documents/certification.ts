import {defineField, defineType} from 'sanity'
import {CheckmarkCircleIcon} from '@sanity/icons/CheckmarkCircle'

export const certification = defineType({
  name: 'certification',
  type: 'document',
  icon: CheckmarkCircleIcon,
  fields: [
    defineField({
      name: 'title',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'issuer',
      title: 'Issuing Organization',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'issueDate',
      type: 'date',
    }),
    defineField({
      name: 'credentialId',
      title: 'Credential ID',
      type: 'string',
    }),
    defineField({
      name: 'credentialUrl',
      title: 'Verification URL',
      type: 'url',
      validation: (rule) => rule.uri({scheme: ['http', 'https']}),
    }),
    defineField({
      name: 'certificateImage',
      type: 'image',
      options: {hotspot: true},
      fields: [
        defineField({
          name: 'alt',
          title: 'Alternative Text',
          type: 'string',
        }),
      ],
    }),
    defineField({
      name: 'certificatePdf',
      title: 'Certificate PDF',
      type: 'file',
      options: {accept: 'application/pdf'},
    }),
    defineField({
      name: 'badge',
      type: 'string',
    }),
    defineField({
      name: 'order',
      type: 'number',
      initialValue: 10,
    }),
  ],
  orderings: [
    {
      title: 'Display Order',
      name: 'orderAsc',
      by: [
        {field: 'order', direction: 'asc'},
        {field: 'issueDate', direction: 'desc'},
      ],
    },
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'issuer',
      media: 'certificateImage',
    },
  },
})
