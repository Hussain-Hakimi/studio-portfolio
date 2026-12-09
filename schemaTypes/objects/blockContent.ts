import {defineArrayMember, defineField, defineType} from 'sanity'
import {CodeBlockIcon} from '@sanity/icons/CodeBlock'
import {ImageIcon} from '@sanity/icons/Image'

export const blockContent = defineType({
  name: 'blockContent',
  title: 'Rich Content',
  type: 'array',
  of: [
    defineArrayMember({
      type: 'block',
      styles: [
        {title: 'Normal', value: 'normal'},
        {title: 'H2', value: 'h2'},
        {title: 'H3', value: 'h3'},
        {title: 'H4', value: 'h4'},
        {title: 'Quote', value: 'blockquote'},
      ],
      marks: {
        decorators: [
          {title: 'Strong', value: 'strong'},
          {title: 'Emphasis', value: 'em'},
          {title: 'Code', value: 'code'},
        ],
        annotations: [
          {
            name: 'link',
            type: 'object',
            title: 'Link',
            fields: [
              defineField({
                name: 'href',
                title: 'URL',
                type: 'url',
                validation: (rule) =>
                  rule.uri({scheme: ['http', 'https', 'mailto']}).required(),
              }),
              defineField({
                name: 'openInNewTab',
                type: 'boolean',
                initialValue: true,
              }),
            ],
          },
        ],
      },
    }),
    defineArrayMember({
      type: 'image',
      icon: ImageIcon,
      options: {hotspot: true},
      fields: [
        defineField({
          name: 'alt',
          title: 'Alternative Text',
          type: 'string',
          validation: (rule) => rule.required().warning('Alt text improves accessibility and SEO'),
        }),
        defineField({
          name: 'caption',
          type: 'string',
        }),
      ],
    }),
    defineArrayMember({
      name: 'codeBlock',
      title: 'Code Block',
      type: 'object',
      icon: CodeBlockIcon,
      fields: [
        defineField({
          name: 'language',
          type: 'string',
          initialValue: 'typescript',
          options: {
            list: [
              {title: 'TypeScript', value: 'typescript'},
              {title: 'JavaScript', value: 'javascript'},
              {title: 'TSX / JSX', value: 'tsx'},
              {title: 'C#', value: 'csharp'},
              {title: 'Python', value: 'python'},
              {title: 'SQL', value: 'sql'},
              {title: 'HTML', value: 'html'},
              {title: 'CSS', value: 'css'},
              {title: 'Bash', value: 'bash'},
              {title: 'JSON', value: 'json'},
            ],
          },
        }),
        defineField({
          name: 'filename',
          type: 'string',
        }),
        defineField({
          name: 'code',
          type: 'text',
          rows: 10,
          validation: (rule) => rule.required(),
        }),
      ],
      preview: {
        select: {
          title: 'filename',
          subtitle: 'language',
        },
        prepare({title, subtitle}) {
          return {
            title: title || 'Code snippet',
            subtitle: subtitle || 'code',
          }
        },
      },
    }),
  ],
})
