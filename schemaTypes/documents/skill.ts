import {defineField, defineType} from 'sanity'
import {TagIcon} from '@sanity/icons/Tag'

export const skill = defineType({
  name: 'skill',
  title: 'Skill',
  type: 'document',
  icon: TagIcon,
  fields: [
    defineField({
      name: 'name',
      title: 'Skill Name',
      type: 'localizedString',
      validation: (rule) =>
        rule.required().custom((val) => {
          const v = val as {en?: string; fa?: string} | undefined
          return v?.en || v?.fa ? true : 'Provide a skill name in at least one language'
        }),
    }),
    defineField({
      name: 'category',
      title: 'Category',
      type: 'localizedString',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'icon',
      title: 'Icon (Optional)',
      type: 'string',
      description: 'Optional icon name or emoji',
    }),
    defineField({
      name: 'proficiencyLabel',
      title: 'Proficiency Label (Optional)',
      type: 'localizedString',
      description: 'Optional descriptive label (e.g. "Advanced", "Daily driver")',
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
      nameEn: 'name.en',
      nameFa: 'name.fa',
      catEn: 'category.en',
      visible: 'visible',
    },
    prepare({nameEn, nameFa, catEn, visible}) {
      return {
        title: nameEn || nameFa || 'Untitled Skill',
        subtitle: `${catEn || 'General'}${visible === false ? ' (Hidden)' : ''}`,
      }
    },
  },
})
