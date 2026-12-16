import type {StructureResolver} from 'sanity/structure'
import {BookIcon} from '@sanity/icons/Book'
import {CheckmarkCircleIcon} from '@sanity/icons/CheckmarkCircle'
import {CogIcon} from '@sanity/icons/Cog'
import {CommentIcon} from '@sanity/icons/Comment'
import {DocumentTextIcon} from '@sanity/icons/DocumentText'
import {PlayIcon} from '@sanity/icons/Play'
import {RocketIcon} from '@sanity/icons/Rocket'
import {SparklesIcon} from '@sanity/icons/Sparkles'
import {TagIcon} from '@sanity/icons/Tag'
import {UserIcon} from '@sanity/icons/User'

const SINGLETON_TYPES = new Set(['siteSettings'])
const EXPLICIT_DOC_TYPES = new Set([
  'project',
  'skill',
  'education',
  'experience',
  'certification',
  'blogPost',
  'learningResource',
  'lesson',
  'testimonial',
  'service',
])

export const structure: StructureResolver = (S) =>
  S.list()
    .title('OPENFOLIO Content')
    .items([
      S.listItem()
        .title('Site Settings & Profile')
        .id('siteSettings')
        .icon(CogIcon)
        .child(
          S.document()
            .schemaType('siteSettings')
            .documentId('siteSettings')
            .title('Site Settings & Profile'),
        ),
      S.divider(),
      S.documentTypeListItem('project').title('Projects').icon(RocketIcon),
      S.documentTypeListItem('skill').title('Skills').icon(TagIcon),
      S.listItem()
        .title('Background & Credentials')
        .icon(UserIcon)
        .child(
          S.list()
            .title('Background & Credentials')
            .items([
              S.documentTypeListItem('experience').title('Experience').icon(UserIcon),
              S.documentTypeListItem('education').title('Education').icon(BookIcon),
              S.documentTypeListItem('certification')
                .title('Certifications')
                .icon(CheckmarkCircleIcon),
            ]),
        ),
      S.divider(),
      S.documentTypeListItem('blogPost').title('Blog Posts').icon(DocumentTextIcon),
      S.listItem()
        .title('Learning Library')
        .icon(BookIcon)
        .child(
          S.list()
            .title('Learning Library')
            .items([
              S.documentTypeListItem('learningResource')
                .title('Learning Resources')
                .icon(BookIcon),
              S.documentTypeListItem('lesson').title('Lessons & Tutorials').icon(PlayIcon),
            ]),
        ),
      S.divider(),
      S.documentTypeListItem('service').title('Services').icon(SparklesIcon),
      S.documentTypeListItem('testimonial').title('Testimonials').icon(CommentIcon),
      ...S.documentTypeListItems().filter(
        (listItem) =>
          !SINGLETON_TYPES.has(listItem.getId() || '') &&
          !EXPLICIT_DOC_TYPES.has(listItem.getId() || ''),
      ),
    ])
