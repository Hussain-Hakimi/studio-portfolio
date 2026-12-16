import {defineField, defineType} from 'sanity'
import {LinkIcon} from '@sanity/icons/Link'

export const SOCIAL_PLATFORMS = [
  {title: 'GitHub', value: 'github'},
  {title: 'LinkedIn', value: 'linkedin'},
  {title: 'Instagram', value: 'instagram'},
  {title: 'YouTube', value: 'youtube'},
  {title: 'Facebook', value: 'facebook'},
  {title: 'X (Twitter)', value: 'x'},
  {title: 'Personal Website', value: 'website'},
  {title: 'Email', value: 'email'},
  {title: 'Custom Link', value: 'custom'},
] as const

export const socialLink = defineType({
  name: 'socialLink',
  title: 'Social / Contact Link',
  type: 'object',
  icon: LinkIcon,
  fields: [
    defineField({
      name: 'platform',
      title: 'Platform',
      type: 'string',
      options: {
        list: [...SOCIAL_PLATFORMS],
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'label',
      title: 'Accessible Label',
      type: 'string',
      description: 'Optional custom label (especially for custom links)',
    }),
    defineField({
      name: 'url',
      title: 'URL or Email',
      type: 'string',
      validation: (rule) =>
        rule.required().custom((val) => {
          if (!val) return 'URL is required'
          if (/^(https?:\/\/|mailto:)/i.test(val)) return true
          return 'Must start with https://, http://, or mailto:'
        }),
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
    }),
  ],
  preview: {
    select: {
      platform: 'platform',
      label: 'label',
      url: 'url',
      enabled: 'enabled',
    },
    prepare({platform, label, url, enabled}) {
      const status = enabled === false ? ' (Disabled)' : ''
      return {
        title: `${label || platform || 'Link'}${status}`,
        subtitle: url || '',
      }
    },
  },
})
