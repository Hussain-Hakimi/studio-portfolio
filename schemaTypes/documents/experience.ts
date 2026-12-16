import {defineArrayMember, defineField, defineType} from 'sanity'
import {UserIcon} from '@sanity/icons/User'

export const experience = defineType({
  name: 'experience',
  title: 'Experience',
  type: 'document',
  icon: UserIcon,
  fields: [
    defineField({
      name: 'organization',
      title: 'Organization',
      type: 'localizedString',
      validation: (rule) =>
        rule.required().custom((val) => {
          const v = val as {en?: string; fa?: string} | undefined
          return v?.en || v?.fa ? true : 'Provide an organization name in at least one language'
        }),
    }),
    defineField({
      name: 'position',
      title: 'Position / Role',
      type: 'localizedString',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'employmentType',
      title: 'Employment Type',
      type: 'string',
      options: {
        list: [
          {title: 'Full-time', value: 'full-time'},
          {title: 'Part-time', value: 'part-time'},
          {title: 'Contract', value: 'contract'},
          {title: 'Freelance', value: 'freelance'},
          {title: 'Internship', value: 'internship'},
          {title: 'Volunteer', value: 'volunteer'},
        ],
      },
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
      hidden: ({document}) => Boolean(document?.currentlyWorking),
    }),
    defineField({
      name: 'currentlyWorking',
      title: 'Currently Working Here',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'localizedText',
    }),
    defineField({
      name: 'responsibilities',
      title: 'Key Responsibilities',
      type: 'array',
      of: [defineArrayMember({type: 'localizedString'})],
    }),
    defineField({
      name: 'organizationLogo',
      title: 'Organization Logo (Optional)',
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
      description: 'Lower numbers appear first',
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
      posEn: 'position.en',
      posFa: 'position.fa',
      orgEn: 'organization.en',
      orgFa: 'organization.fa',
      media: 'organizationLogo',
    },
    prepare({posEn, posFa, orgEn, orgFa, media}) {
      return {
        title: posEn || posFa || 'Experience',
        subtitle: orgEn || orgFa || '',
        media,
      }
    },
  },
})
