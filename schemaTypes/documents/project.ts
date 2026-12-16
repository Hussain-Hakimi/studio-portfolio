import {defineArrayMember, defineField, defineType} from 'sanity'
import {RocketIcon} from '@sanity/icons/Rocket'

export const project = defineType({
  name: 'project',
  title: 'Project',
  type: 'document',
  icon: RocketIcon,
  groups: [
    {name: 'overview', title: 'Overview'},
    {name: 'caseStudy', title: 'Case Study'},
    {name: 'media', title: 'Media & Screenshots'},
    {name: 'links', title: 'Links & SEO'},
  ],
  fields: [
    defineField({
      name: 'title',
      title: 'Project Name',
      type: 'localizedString',
      group: 'overview',
      validation: (rule) =>
        rule.required().custom((val) => {
          const v = val as {en?: string; fa?: string} | undefined
          return v?.en || v?.fa ? true : 'Provide a project name in at least one language'
        }),
    }),
    defineField({
      name: 'slug',
      type: 'slug',
      group: 'overview',
      options: {source: 'title.en', maxLength: 96},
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
          {title: 'Full Stack', value: 'fullstack'},
          {title: 'Data & Analytics', value: 'analytics'},
          {title: 'Design', value: 'design'},
          {title: 'Other', value: 'other'},
        ],
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'status',
      title: 'Project Status',
      type: 'string',
      group: 'overview',
      options: {
        list: [
          {title: 'Completed', value: 'completed'},
          {title: 'In Progress', value: 'in-progress'},
          {title: 'Planned', value: 'planned'},
          {title: 'Archived', value: 'archived'},
        ],
      },
      initialValue: 'completed',
    }),
    defineField({
      name: 'completionDate',
      title: 'Completion Date',
      type: 'date',
      group: 'overview',
    }),
    defineField({
      name: 'featured',
      type: 'boolean',
      group: 'overview',
      initialValue: false,
    }),
    defineField({
      name: 'order',
      title: 'Display Order',
      type: 'number',
      group: 'overview',
      description: 'Lower numbers appear first',
      initialValue: 10,
    }),
    defineField({
      name: 'shortDescription',
      title: 'Short Description',
      type: 'localizedText',
      group: 'overview',
    }),
    defineField({
      name: 'detailedDescription',
      title: 'Detailed Description / Case Study',
      type: 'localizedBlock',
      group: 'caseStudy',
    }),
    defineField({
      name: 'technologies',
      title: 'Technologies & Tools',
      type: 'array',
      group: 'overview',
      of: [defineArrayMember({type: 'string'})],
      options: {layout: 'tags'},
    }),
    defineField({
      name: 'coverImage',
      title: 'Cover Image',
      type: 'image',
      group: 'media',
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
      name: 'screenshots',
      title: 'Project Screenshots',
      type: 'array',
      group: 'media',
      of: [
        defineArrayMember({
          type: 'image',
          options: {hotspot: true},
          fields: [
            defineField({name: 'alt', title: 'Alternative Text', type: 'localizedString'}),
            defineField({name: 'caption', title: 'Caption', type: 'localizedString'}),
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
        {field: 'completionDate', direction: 'desc'},
      ],
    },
  ],
  preview: {
    select: {
      titleEn: 'title.en',
      titleFa: 'title.fa',
      subtitle: 'category',
      media: 'coverImage',
    },
    prepare({titleEn, titleFa, subtitle, media}) {
      return {
        title: titleEn || titleFa || 'Untitled Project',
        subtitle: subtitle || 'project',
        media,
      }
    },
  },
})
