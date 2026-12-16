import {defineField, defineType} from 'sanity'
import {CommentIcon} from '@sanity/icons/Comment'

export const testimonial = defineType({
  name: 'testimonial',
  title: 'Testimonial',
  type: 'document',
  icon: CommentIcon,
  fields: [
    defineField({
      name: 'personName',
      title: "Person's Name",
      type: 'localizedString',
      validation: (rule) =>
        rule.required().custom((val) => {
          const v = val as {en?: string; fa?: string} | undefined
          return v?.en || v?.fa ? true : 'Provide a name in at least one language'
        }),
    }),
    defineField({
      name: 'position',
      title: 'Position / Role',
      type: 'localizedString',
    }),
    defineField({
      name: 'organization',
      title: 'Organization',
      type: 'localizedString',
    }),
    defineField({
      name: 'profileImage',
      title: 'Profile Image (Optional)',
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
      name: 'quote',
      title: 'Testimonial',
      type: 'localizedText',
      validation: (rule) => rule.required(),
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
      nameEn: 'personName.en',
      nameFa: 'personName.fa',
      orgEn: 'organization.en',
      visible: 'visible',
      media: 'profileImage',
    },
    prepare({nameEn, nameFa, orgEn, visible, media}) {
      return {
        title: nameEn || nameFa || 'Testimonial',
        subtitle: `${orgEn || ''}${visible === false ? ' (Hidden)' : ''}`,
        media,
      }
    },
  },
})
