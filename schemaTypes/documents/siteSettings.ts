import {defineArrayMember, defineField, defineType} from 'sanity'
import {CogIcon} from '@sanity/icons/Cog'

export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Site Settings & Profile',
  type: 'document',
  icon: CogIcon,
  groups: [
    {name: 'general', title: 'General'},
    {name: 'hero', title: 'Hero'},
    {name: 'about', title: 'About & Education'},
    {name: 'skills', title: 'Skills & Resume'},
    {name: 'social', title: 'Social Links'},
    {name: 'seo', title: 'SEO'},
  ],
  fields: [
    defineField({
      name: 'siteName',
      type: 'string',
      group: 'general',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'siteTitle',
      type: 'string',
      group: 'general',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'siteDescription',
      type: 'text',
      rows: 3,
      group: 'general',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'siteUrl',
      title: 'Site URL',
      type: 'url',
      group: 'general',
    }),
    defineField({
      name: 'contactEmail',
      type: 'string',
      group: 'general',
      validation: (rule) => rule.email(),
    }),
    defineField({
      name: 'heroStatus',
      type: 'string',
      group: 'hero',
      initialValue: 'Available for internships',
    }),
    defineField({
      name: 'heroTitle',
      type: 'string',
      group: 'hero',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'heroSubtitle',
      type: 'text',
      rows: 3,
      group: 'hero',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'heroImage',
      type: 'image',
      group: 'hero',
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
      name: 'heroStats',
      type: 'array',
      group: 'hero',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({name: 'value', type: 'string', validation: (rule) => rule.required()}),
            defineField({name: 'label', type: 'string', validation: (rule) => rule.required()}),
          ],
          preview: {
            select: {title: 'value', subtitle: 'label'},
          },
        }),
      ],
    }),
    defineField({
      name: 'aboutHeading',
      type: 'string',
      group: 'about',
    }),
    defineField({
      name: 'aboutStory',
      type: 'array',
      group: 'about',
      of: [defineArrayMember({type: 'text', rows: 4})],
    }),
    defineField({
      name: 'aboutValues',
      type: 'array',
      group: 'about',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({name: 'title', type: 'string', validation: (rule) => rule.required()}),
            defineField({name: 'description', type: 'text', rows: 2, validation: (rule) => rule.required()}),
          ],
          preview: {
            select: {title: 'title', subtitle: 'description'},
          },
        }),
      ],
    }),
    defineField({
      name: 'education',
      type: 'object',
      group: 'about',
      fields: [
        defineField({name: 'degree', type: 'string', validation: (rule) => rule.required()}),
        defineField({name: 'university', type: 'string', validation: (rule) => rule.required()}),
        defineField({name: 'period', type: 'string', validation: (rule) => rule.required()}),
        defineField({name: 'focus', type: 'string', validation: (rule) => rule.required()}),
      ],
    }),
    defineField({
      name: 'skills',
      type: 'array',
      group: 'skills',
      of: [defineArrayMember({type: 'string'})],
      options: {layout: 'tags'},
    }),
    defineField({
      name: 'resumePdf',
      title: 'Resume / CV (PDF)',
      type: 'file',
      group: 'skills',
      options: {accept: 'application/pdf'},
    }),
    defineField({
      name: 'socialLinks',
      type: 'object',
      group: 'social',
      fields: [
        defineField({name: 'github', title: 'GitHub', type: 'url'}),
        defineField({name: 'linkedin', title: 'LinkedIn', type: 'url'}),
        defineField({name: 'youtube', title: 'YouTube', type: 'url'}),
        defineField({name: 'instagram', title: 'Instagram', type: 'url'}),
        defineField({name: 'facebook', title: 'Facebook', type: 'url'}),
      ],
    }),
    defineField({
      name: 'seo',
      title: 'Default SEO',
      type: 'seo',
      group: 'seo',
    }),
  ],
  preview: {
    select: {title: 'siteName', subtitle: 'siteTitle'},
    prepare({title, subtitle}) {
      return {
        title: title || 'Site Settings',
        subtitle: subtitle || 'Global portfolio configuration',
      }
    },
  },
})
