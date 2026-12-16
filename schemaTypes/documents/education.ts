import {defineField, defineType} from 'sanity'
import {BookIcon} from '@sanity/icons/Book'

export const education = defineType({
  name: 'education',
  title: 'Education',
  type: 'document',
  icon: BookIcon,
  fields: [
    defineField({
      name: 'institution',
      title: 'Institution',
      type: 'localizedString',
      validation: (rule) =>
        rule.required().custom((val) => {
          const v = val as {en?: string; fa?: string} | undefined
          return v?.en || v?.fa ? true : 'Provide an institution name in at least one language'
        }),
    }),
    defineField({
      name: 'degree',
      title: 'Degree or Program',
      type: 'localizedString',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'fieldOfStudy',
      title: 'Field of Study',
      type: 'localizedString',
    }),
    defineField({
      name: 'startDate',
      title: 'Start Date',
      type: 'date',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'endDate',
      title: 'End Date',
      type: 'date',
      hidden: ({document}) => Boolean(document?.currentlyStudying),
    }),
    defineField({
      name: 'currentlyStudying',
      title: 'Currently Studying Here',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'localizedText',
    }),
    defineField({
      name: 'institutionLogo',
      title: 'Institution Logo (Optional)',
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
      name: 'order',
      title: 'Display Order',
      type: 'number',
      initialValue: 1,
    }),
  ],
  orderings: [
    {
      title: 'Display Order',
      name: 'orderAsc',
      by: [
        {field: 'order', direction: 'asc'},
        {field: 'startDate', direction: 'desc'},
      ],
    },
  ],
  preview: {
    select: {
      degreeEn: 'degree.en',
      degreeFa: 'degree.fa',
      instEn: 'institution.en',
      instFa: 'institution.fa',
      media: 'institutionLogo',
    },
    prepare({degreeEn, degreeFa, instEn, instFa, media}) {
      return {
        title: degreeEn || degreeFa || 'Education',
        subtitle: instEn || instFa || '',
        media,
      }
    },
  },
})
