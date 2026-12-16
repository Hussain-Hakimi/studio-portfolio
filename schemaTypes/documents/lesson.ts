import {defineArrayMember, defineField, defineType} from 'sanity'
import {PlayIcon} from '@sanity/icons/Play'

export const lesson = defineType({
  name: 'lesson',
  title: 'Lesson & Tutorial',
  type: 'document',
  icon: PlayIcon,
  fields: [
    defineField({
      name: 'title',
      title: 'Lesson Title',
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
      name: 'status',
      title: 'Publication Status',
      type: 'string',
      options: {
        list: [
          {title: 'Draft / Planned', value: 'planned'},
          {title: 'Published', value: 'published'},
        ],
        layout: 'radio',
      },
      initialValue: 'published',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'category',
      title: 'Category',
      type: 'localizedString',
    }),
    defineField({
      name: 'difficulty',
      title: 'Difficulty',
      type: 'string',
      options: {
        list: [
          {title: 'Beginner', value: 'beginner'},
          {title: 'Intermediate', value: 'intermediate'},
          {title: 'Advanced', value: 'advanced'},
        ],
        layout: 'radio',
      },
      initialValue: 'beginner',
    }),
    defineField({
      name: 'order',
      title: 'Display Order',
      type: 'number',
      initialValue: 1,
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'localizedText',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'content',
      title: 'Lesson Content',
      type: 'localizedBlock',
    }),
    defineField({
      name: 'relatedResource',
      title: 'Related Learning Resource',
      type: 'reference',
      to: [{type: 'learningResource'}],
    }),
    defineField({
      name: 'videoUrl',
      title: 'Video URL (Optional)',
      type: 'url',
      validation: (rule) => rule.uri({scheme: ['http', 'https']}),
    }),
    defineField({
      name: 'attachments',
      title: 'Attachments (Optional)',
      type: 'array',
      of: [defineArrayMember({type: 'attachment'})],
    }),
    defineField({
      name: 'seo',
      title: 'SEO',
      type: 'seo',
    }),
  ],
  orderings: [
    {
      title: 'Lesson Order',
      name: 'orderAsc',
      by: [{field: 'order', direction: 'asc'}],
    },
  ],
  preview: {
    select: {
      titleEn: 'title.en',
      titleFa: 'title.fa',
      status: 'status',
      difficulty: 'difficulty',
    },
    prepare({titleEn, titleFa, status, difficulty}) {
      return {
        title: titleEn || titleFa || 'Untitled Lesson',
        subtitle: `${difficulty || 'beginner'} · ${status || 'published'}`,
      }
    },
  },
})
