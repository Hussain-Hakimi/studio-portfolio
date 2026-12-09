import type {StructureResolver} from 'sanity/structure'
import {BookIcon} from '@sanity/icons/Book'
import {CheckmarkCircleIcon} from '@sanity/icons/CheckmarkCircle'
import {CogIcon} from '@sanity/icons/Cog'
import {DocumentTextIcon} from '@sanity/icons/DocumentText'
import {PlayIcon} from '@sanity/icons/Play'
import {RocketIcon} from '@sanity/icons/Rocket'
import {UserIcon} from '@sanity/icons/User'

const SINGLETON_TYPES = new Set(['siteSettings'])

export const structure: StructureResolver = (S) =>
  S.list()
    .title('Portfolio Content')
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
              S.documentTypeListItem('lesson').title('Lessons').icon(PlayIcon),
            ]),
        ),
      S.documentTypeListItem('blogPost').title('Blog Posts').icon(DocumentTextIcon),
      S.documentTypeListItem('certification')
        .title('Certifications')
        .icon(CheckmarkCircleIcon),
      S.documentTypeListItem('experience')
        .title('Experience & Education')
        .icon(UserIcon),
      ...S.documentTypeListItems().filter(
        (listItem) =>
          !SINGLETON_TYPES.has(listItem.getId() || '') &&
          ![
            'project',
            'learningResource',
            'lesson',
            'blogPost',
            'certification',
            'experience',
          ].includes(listItem.getId() || ''),
      ),
    ])
