import {defineField, defineType} from 'sanity'
import {SparklesIcon} from '@sanity/icons/Sparkles'

export const service = defineType({
  name: 'service',
  title: 'Service',
  type: 'document',
  icon: SparklesIcon,
  fields: [
    defineField({
      name: 'title',
      title: 'Service Title',
      type: 'localizedString',
      validation: (rule) =>
        rule.required().custom((val) => {
          const v = val as {en?: string; fa?: string} | undefined
          return v?.en || v?.fa ? true : 'Provide a service title in at least one language'
        }),
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'localizedText',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'icon',
      title: 'Icon',
      type: 'string',
      description: 'Icon name or emoji',
    }),
    defineField({
      name: 'startingPrice',
      title: 'Starting Price (Optional)',
      type: 'localizedString',
    }),
    defineField({
      name: 'ctaUrl',
      title: 'Call-to-Action Link',
      type: 'string',
      description: 'Internal route (e.g. /contact) or external URL (https://...)',
    }),
    defineField({
      name: 'order',
      title: 'Display Order',
      type: 'number',
      initialValue: 10,
    }),
    defineField({
      name: 'visible',
      title: 'Visible',
      type: 'boolean',
      initialValue: true,
    }),
  ],
  orderings: [
    {
      title: 'Display Order',
      name: 'orderAsc',
      by: [{field: 'order', direction: 'asc'}],
    },
  ],
  preview: {
    select: {
      titleEn: 'title.en',
      titleFa: 'title.fa',
      priceEn: 'startingPrice.en',
      visible: 'visible',
    },
    prepare({titleEn, titleFa, priceEn, visible}) {
      return {
        title: titleEn || titleFa || 'Service',
        subtitle: `${priceEn || 'Custom pricing'}${visible === false ? ' (Hidden)' : ''}`,
      }
    },
  },
})
