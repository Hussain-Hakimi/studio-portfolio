import {defineArrayMember, defineField, defineType} from 'sanity'
import {BookIcon} from '@sanity/icons/Book'

export const learningResource = defineType({
  name: 'learningResource',
  title: 'Learning Resource',
  type: 'document',
  icon: BookIcon,
  fields: [
    defineField({
      name: 'title',
      title: 'Resource Title',
      type: 'localizedString',
      validation: (rule) =>
        rule.required().custom((val) => {
          const v = val as {en?: string; fa?: string} | undefined
          return v?.en || v?.fa ? true : 'Provide a title in at least one language'
        }),
    }),
    defineField({
      name: 'slug',
      type: 'slug',
      options: {source: 'title.en', maxLength: 96},
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'resourceType',
      title: 'Resource Type',
      type: 'string',
      options: {
        list: [
          {title: 'Course', value: 'course'},
          {title: 'Video', value: 'video'},
          {title: 'Article / Guide', value: 'article'},
          {title: 'Book', value: 'book'},
          {title: 'Repository', value: 'repository'},
          {title: 'Other', value: 'other'},
        ],
      },
      initialValue: 'course',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'category',
      title: 'Category',
      type: 'localizedString',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'tags',
      title: 'Tags',
      type: 'array',
      of: [defineArrayMember({type: 'string'})],
      options: {layout: 'tags'},
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'localizedText',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'coverImage',
      title: 'Cover Image',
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
      name: 'externalUrl',
      title: 'External URL',
      type: 'url',
      validation: (rule) => rule.uri({scheme: ['http', 'https']}),
    }),
    defineField({
      name: 'order',
      title: 'Display Order',
      type: 'number',
      initialValue: 10,
    }),
    defineField({
      name: 'attachments',
      title: 'Study Files & Attachments',
      type: 'array',
      of: [defineArrayMember({type: 'attachment'})],
    }),
    defineField({
      name: 'relatedLessons',
      title: 'Related Lessons',
      type: 'array',
      of: [defineArrayMember({type: 'reference', to: [{type: 'lesson'}]})],
    }),
    defineField({
      name: 'seo',
      title: 'SEO',
      type: 'seo',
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
      resourceType: 'resourceType',
      media: 'coverImage',
    },
    prepare({titleEn, titleFa, resourceType, media}) {
      return {
        title: titleEn || titleFa || 'Untitled Resource',
        subtitle: resourceType || 'resource',
        media,
      }
    },
  },
})
