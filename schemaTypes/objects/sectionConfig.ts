import {defineField, defineType} from 'sanity'

export const SECTION_IDS = [
  {title: 'Introduction', value: 'introduction'},
  {title: 'Projects', value: 'projects'},
  {title: 'Skills', value: 'skills'},
  {title: 'Education', value: 'education'},
  {title: 'Experience', value: 'experience'},
  {title: 'Certifications', value: 'certifications'},
  {title: 'Blog', value: 'blog'},
  {title: 'Learning Resources', value: 'resources'},
  {title: 'Lessons & Tutorials', value: 'lessons'},
  {title: 'Testimonials', value: 'testimonials'},
  {title: 'Services', value: 'services'},
  {title: 'Contact', value: 'contact'},
] as const

export const sectionConfig = defineType({
  name: 'sectionConfig',
  title: 'Section Configuration',
  type: 'object',
  fields: [
    defineField({
      name: 'id',
      title: 'Section',
      type: 'string',
      options: {
        list: [...SECTION_IDS],
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'enabled',
      title: 'Enabled',
      type: 'boolean',
      initialValue: true,
    }),
    defineField({
      name: 'order',
      title: 'Display Order',
      type: 'number',
      initialValue: 1,
      validation: (rule) => rule.required().integer().min(0),
    }),
    defineField({
      name: 'title',
      title: 'Custom Section Title',
      type: 'localizedString',
    }),
    defineField({
      name: 'description',
      title: 'Custom Section Description',
      type: 'localizedText',
    }),
    defineField({
      name: 'variant',
      title: 'Layout Variant',
      type: 'string',
      options: {
        list: [
          {title: 'Default', value: 'default'},
          {title: 'Compact', value: 'compact'},
          {title: 'Featured Grid', value: 'grid'},
        ],
      },
      initialValue: 'default',
    }),
  ],
  preview: {
    select: {
      id: 'id',
      enabled: 'enabled',
      order: 'order',
    },
    prepare({id, enabled, order}) {
      return {
        title: `${order ?? 0}. ${id || 'section'}`,
        subtitle: enabled === false ? 'Disabled' : 'Enabled',
      }
    },
  },
})
