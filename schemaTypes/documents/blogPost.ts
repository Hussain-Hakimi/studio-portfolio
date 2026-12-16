import {defineArrayMember, defineField, defineType, type ValidationContext} from 'sanity'
import {DocumentTextIcon} from '@sanity/icons/DocumentText'

interface BlogLanguageFields {
  status?: 'draft' | 'published'
  title?: string
  slug?: {current?: string}
  excerpt?: string
  body?: unknown[]
}

function createLanguageObject(langKey: 'en' | 'fa', label: string, group: string) {
  return defineField({
    name: langKey,
    title: label,
    type: 'object',
    group,
    fields: [
      defineField({
        name: 'status',
        title: 'Publication Status',
        type: 'string',
        options: {
          list: [
            {title: 'Draft', value: 'draft'},
            {title: 'Published', value: 'published'},
          ],
          layout: 'radio',
        },
        initialValue: 'draft',
        validation: (rule) => rule.required(),
      }),
      defineField({
        name: 'title',
        title: 'Title',
        type: 'string',
        validation: (rule) =>
          rule.custom((val, context) => {
            const parent = context.parent as BlogLanguageFields | undefined
            if (parent?.status === 'published' && !val?.trim()) {
              return `Title is required when ${label} is published`
            }
            return true
          }),
      }),
      defineField({
        name: 'slug',
        title: 'Slug',
        type: 'slug',
        options: {source: `${langKey}.title`, maxLength: 96},
        validation: (rule) =>
          rule.custom(async (slug, context: ValidationContext) => {
            const parent = context.parent as BlogLanguageFields | undefined
            const current = slug?.current?.trim()
            if (parent?.status === 'published' && !current) {
              return `Slug is required when ${label} is published`
            }
            if (!current) return true
            const client = context.getClient({apiVersion: '2026-02-01'})
            const id = context.document?._id?.replace(/^drafts\./, '')
            const existing = await client.fetch(
              `count(*[_type == "blogPost" && ${langKey}.slug.current == $slug && !(_id in [$id, "drafts." + $id])])`,
              {slug: current, id},
            )
            return existing === 0 || `This ${langKey.toUpperCase()} slug is already used by another post`
          }),
      }),
      defineField({
        name: 'excerpt',
        title: 'Summary / Excerpt',
        type: 'text',
        rows: 3,
        validation: (rule) =>
          rule.max(260).custom((val, context) => {
            const parent = context.parent as BlogLanguageFields | undefined
            if (parent?.status === 'published' && !val?.trim()) {
              return `Summary is required when ${label} is published`
            }
            return true
          }),
      }),
      defineField({
        name: 'body',
        title: 'Body',
        type: 'blockContent',
        validation: (rule) =>
          rule.custom((val, context) => {
            const parent = context.parent as BlogLanguageFields | undefined
            if (parent?.status === 'published' && (!Array.isArray(val) || val.length === 0)) {
              return `Body content is required when ${label} is published`
            }
            return true
          }),
      }),
      defineField({
        name: 'seo',
        title: 'SEO',
        type: 'seo',
      }),
    ],
  })
}

export const blogPost = defineType({
  name: 'blogPost',
  title: 'Blog Post',
  type: 'document',
  icon: DocumentTextIcon,
  groups: [
    {name: 'en', title: 'English (EN)'},
    {name: 'fa', title: 'Persian (FA)'},
    {name: 'meta', title: 'Metadata & Media'},
  ],
  fields: [
    createLanguageObject('en', 'English Version', 'en'),
    createLanguageObject('fa', 'Persian Version', 'fa'),
    defineField({
      name: 'publishedAt',
      title: 'Publication Date',
      type: 'datetime',
      group: 'meta',
      initialValue: () => new Date().toISOString(),
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'author',
      title: 'Author (Optional)',
      type: 'string',
      group: 'meta',
    }),
    defineField({
      name: 'coverImage',
      title: 'Cover Image',
      type: 'image',
      group: 'meta',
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
      name: 'categories',
      title: 'Categories',
      type: 'array',
      group: 'meta',
      of: [defineArrayMember({type: 'string'})],
      options: {layout: 'tags'},
    }),
    defineField({
      name: 'tags',
      title: 'Tags',
      type: 'array',
      group: 'meta',
      of: [defineArrayMember({type: 'string'})],
      options: {layout: 'tags'},
    }),
    defineField({
      name: 'readTime',
      title: 'Reading Time Override',
      type: 'string',
      group: 'meta',
      description: 'Optional manual override (e.g. "5 min read"). Auto-computed if left blank.',
    }),
    defineField({
      name: 'featured',
      title: 'Featured',
      type: 'boolean',
      group: 'meta',
      initialValue: false,
    }),
  ],
  validation: (rule) =>
    rule.custom((doc) => {
      const d = doc as {en?: BlogLanguageFields; fa?: BlogLanguageFields} | undefined
      const hasEn = Boolean(d?.en?.title?.trim())
      const hasFa = Boolean(d?.fa?.title?.trim())
      if (!hasEn && !hasFa) {
        return 'Provide a title in at least one language (English or Persian)'
      }
      return true
    }),
  orderings: [
    {
      title: 'Published Date, Newest',
      name: 'publishedAtDesc',
      by: [{field: 'publishedAt', direction: 'desc'}],
    },
  ],
  preview: {
    select: {
      enTitle: 'en.title',
      enStatus: 'en.status',
      faTitle: 'fa.title',
      faStatus: 'fa.status',
      publishedAt: 'publishedAt',
      media: 'coverImage',
    },
    prepare({enTitle, enStatus, faTitle, faStatus, publishedAt, media}) {
      const dateLabel = publishedAt ? new Date(publishedAt).toISOString().slice(0, 10) : 'Unscheduled'
      const enBadge = `EN:${enStatus || 'draft'}`
      const faBadge = `FA:${faStatus || 'draft'}`
      return {
        title: enTitle || faTitle || 'Untitled Blog Post',
        subtitle: `${enBadge} · ${faBadge} · ${dateLabel}`,
        media,
      }
    },
  },
})
