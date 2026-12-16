import {defineField, defineType} from 'sanity'
import {CheckmarkCircleIcon} from '@sanity/icons/CheckmarkCircle'

export const certification = defineType({
  name: 'certification',
  title: 'Certification',
  type: 'document',
  icon: CheckmarkCircleIcon,
  fields: [
    defineField({
      name: 'title',
      title: 'Certificate Title',
      type: 'localizedString',
      validation: (rule) =>
        rule.required().custom((val) => {
          const v = val as {en?: string; fa?: string} | undefined
          return v?.en || v?.fa ? true : 'Provide a certificate title in at least one language'
        }),
    }),
    defineField({
      name: 'issuer',
      title: 'Issuing Organization',
      type: 'localizedString',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'issueDate',
      title: 'Issue Date',
      type: 'date',
    }),
    defineField({
      name: 'expirationDate',
      title: 'Expiration Date (Optional)',
      type: 'date',
    }),
    defineField({
      name: 'credentialId',
      title: 'Credential ID (Optional)',
      type: 'string',
    }),
    defineField({
      name: 'credentialUrl',
      title: 'Verification URL (Optional)',
      type: 'url',
      validation: (rule) => rule.uri({scheme: ['http', 'https']}),
    }),
    defineField({
      name: 'certificateImage',
      title: 'Certificate Image',
      type: 'image',
      options: {hotspot: true},
      fields: [
        defineField({
          name: 'alt',
          title: 'Alternative Text',
          type: 'localizedString',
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
      name: 'description',
      title: 'Description',
      type: 'localizedText',
    }),
    defineField({
      name: 'order',
      title: 'Display Order',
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
      titleEn: 'title.en',
      titleFa: 'title.fa',
      issuerEn: 'issuer.en',
      issuerFa: 'issuer.fa',
      media: 'certificateImage',
    },
    prepare({titleEn, titleFa, issuerEn, issuerFa, media}) {
      return {
        title: titleEn || titleFa || 'Untitled Certificate',
        subtitle: issuerEn || issuerFa || '',
        media,
      }
    },
  },
})
