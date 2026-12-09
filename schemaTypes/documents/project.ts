import {defineArrayMember, defineField, defineType} from 'sanity'
import {RocketIcon} from '@sanity/icons/Rocket'

export const project = defineType({
  name: 'project',
  type: 'document',
  icon: RocketIcon,
  groups: [
    {name: 'overview', title: 'Overview'},
    {name: 'caseStudy', title: 'Case Study'},
    {name: 'media', title: 'Media & Files'},
    {name: 'links', title: 'Links & SEO'},
  ],
  fields: [
    defineField({
      name: 'title',
      type: 'string',
      group: 'overview',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      type: 'slug',
      group: 'overview',
      options: {source: 'title', maxLength: 96},
      validation: (rule) =>
        rule.required().custom(async (slug, context) => {
          if (!slug?.current) return 'Slug is required'
          const client = context.getClient({apiVersion: '2026-02-01'})
          const id = context.document?._id?.replace(/^drafts\./, '')
          const existing = await client.fetch(
            `count(*[_type == "project" && slug.current == $slug && !(_id in [$id, "drafts." + $id])])`,
            {slug: slug.current, id},
          )
          return existing === 0 || 'This slug is already used by another project'
        }),
    }),
    defineField({
      name: 'category',
      type: 'string',
      group: 'overview',
      options: {
        list: [
          {title: 'Software', value: 'software'},
          {title: 'Frontend', value: 'frontend'},
          {title: 'Analytics', value: 'analytics'},
        ],
        layout: 'radio',
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'year',
      type: 'string',
      group: 'overview',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'featured',
      type: 'boolean',
      group: 'overview',
      initialValue: false,
    }),
    defineField({
      name: 'order',
      type: 'number',
      group: 'overview',
      description: 'Lower numbers appear first',
      initialValue: 10,
    }),
    defineField({
      name: 'summary',
      type: 'text',
      rows: 2,
      group: 'overview',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'description',
      type: 'text',
      rows: 4,
      group: 'overview',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'tech',
      title: 'Technologies',
      type: 'array',
      group: 'overview',
      of: [defineArrayMember({type: 'string'})],
      options: {layout: 'tags'},
      validation: (rule) => rule.min(1).required(),
    }),
    defineField({
      name: 'role',
      type: 'text',
      rows: 2,
      group: 'caseStudy',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'problem',
      type: 'text',
      rows: 3,
      group: 'caseStudy',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'solution',
      type: 'text',
      rows: 3,
      group: 'caseStudy',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'keyFeatures',
      type: 'array',
      group: 'caseStudy',
      of: [defineArrayMember({type: 'string'})],
    }),
    defineField({
      name: 'implementation',
      type: 'text',
      rows: 4,
      group: 'caseStudy',
    }),
    defineField({
      name: 'decisions',
      type: 'array',
      group: 'caseStudy',
      of: [defineArrayMember({type: 'string'})],
    }),
    defineField({
      name: 'challenges',
      type: 'array',
      group: 'caseStudy',
      of: [defineArrayMember({type: 'string'})],
    }),
    defineField({
      name: 'results',
      type: 'text',
      rows: 3,
      group: 'caseStudy',
    }),
    defineField({
      name: 'mainImage',
      type: 'image',
      group: 'media',
      options: {hotspot: true},
      fields: [
        defineField({
          name: 'alt',
          title: 'Alternative Text',
          type: 'string',
          validation: (rule) => rule.required().warning('Alt text is important for SEO and accessibility'),
        }),
      ],
    }),
    defineField({
      name: 'gallery',
      type: 'array',
      group: 'media',
      of: [
        defineArrayMember({
          type: 'image',
          options: {hotspot: true},
          fields: [
            defineField({name: 'alt', title: 'Alternative Text', type: 'string'}),
            defineField({name: 'caption', type: 'string'}),
          ],
        }),
      ],
    }),
    defineField({
      name: 'attachments',
      title: 'Documents & PDFs',
      type: 'array',
      group: 'media',
      of: [defineArrayMember({type: 'attachment'})],
    }),
    defineField({
      name: 'liveUrl',
      title: 'Live Demo URL',
      type: 'url',
      group: 'links',
      validation: (rule) => rule.uri({scheme: ['http', 'https']}),
    }),
    defineField({
      name: 'repoUrl',
      title: 'GitHub Repository URL',
      type: 'url',
      group: 'links',
      validation: (rule) => rule.uri({scheme: ['http', 'https']}),
    }),
    defineField({
      name: 'seo',
      title: 'SEO',
      type: 'seo',
      group: 'links',
    }),
  ],
  orderings: [
    {
      title: 'Display Order',
      name: 'orderAsc',
      by: [
        {field: 'order', direction: 'asc'},
        {field: 'year', direction: 'desc'},
      ],
    },
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'category',
      media: 'mainImage',
    },
  },
})
