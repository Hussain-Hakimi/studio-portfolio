import {defineArrayMember, defineField, defineType} from 'sanity'
import {CogIcon} from '@sanity/icons/Cog'

const HEX_COLOR_PATTERN = /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/

export const THEME_OPTIONS = [
  {title: 'Minimal', value: 'minimal'},
  {title: 'Dark', value: 'dark'},
  {title: 'Creative', value: 'creative'},
] as const

export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Site Settings & Profile',
  type: 'document',
  icon: CogIcon,
  groups: [
    {name: 'profile', title: 'Profile'},
    {name: 'social', title: 'Social & Contact Links'},
    {name: 'branding', title: 'Branding & Appearance'},
    {name: 'sections', title: 'Sections'},
    {name: 'languages', title: 'Languages'},
    {name: 'seo', title: 'SEO & Footer'},
  ],
  fields: [
    // --- Profile (Feature A) ---
    defineField({
      name: 'fullName',
      title: 'Full Name',
      type: 'localizedString',
      group: 'profile',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'professionalTitle',
      title: 'Professional Title',
      type: 'localizedString',
      group: 'profile',
    }),
    defineField({
      name: 'headline',
      title: 'Headline',
      type: 'localizedString',
      group: 'profile',
    }),
    defineField({
      name: 'shortIntro',
      title: 'Short Introduction',
      type: 'localizedText',
      group: 'profile',
    }),
    defineField({
      name: 'fullBio',
      title: 'Full Biography',
      type: 'localizedBlock',
      group: 'profile',
    }),
    defineField({
      name: 'profileImage',
      title: 'Profile Picture',
      type: 'image',
      group: 'profile',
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
      name: 'initials',
      title: 'Personal Initials (Optional Monogram)',
      type: 'string',
      group: 'profile',
      validation: (rule) => rule.max(4),
    }),
    defineField({
      name: 'location',
      title: 'Location',
      type: 'localizedString',
      group: 'profile',
    }),
    defineField({
      name: 'email',
      title: 'Public Contact Email',
      type: 'string',
      group: 'profile',
      validation: (rule) => rule.email(),
    }),
    defineField({
      name: 'phone',
      title: 'Phone Number (Optional)',
      type: 'string',
      group: 'profile',
    }),
    defineField({
      name: 'resumePdf',
      title: 'Resume / CV (PDF)',
      type: 'file',
      group: 'profile',
      options: {accept: 'application/pdf'},
    }),
    defineField({
      name: 'availabilityStatus',
      title: 'Availability Status',
      type: 'localizedString',
      group: 'profile',
    }),
    defineField({
      name: 'primaryCtaText',
      title: 'Primary Call-to-Action Text',
      type: 'localizedString',
      group: 'profile',
    }),
    defineField({
      name: 'primaryCtaUrl',
      title: 'Primary Call-to-Action Destination',
      type: 'string',
      group: 'profile',
      description: 'Internal route (e.g. /contact) or external URL (https://...)',
    }),

    // --- Social & Contact Links (Feature B) ---
    defineField({
      name: 'socialLinks',
      title: 'Social & Contact Links',
      type: 'array',
      group: 'social',
      of: [defineArrayMember({type: 'socialLink'})],
    }),

    // --- Website Settings & Branding (Feature M) ---
    defineField({
      name: 'siteName',
      title: 'Website Name',
      type: 'localizedString',
      group: 'branding',
    }),
    defineField({
      name: 'siteDescription',
      title: 'Website Description',
      type: 'localizedText',
      group: 'branding',
    }),
    defineField({
      name: 'siteUrl',
      title: 'Canonical Site URL',
      type: 'url',
      group: 'branding',
      validation: (rule) => rule.uri({scheme: ['http', 'https']}),
    }),
    defineField({
      name: 'favicon',
      title: 'Favicon',
      type: 'image',
      group: 'branding',
    }),
    defineField({
      name: 'logo',
      title: 'Brand Logo (Optional)',
      type: 'image',
      group: 'branding',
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
      name: 'theme',
      title: 'Website Theme',
      type: 'string',
      group: 'branding',
      options: {
        list: [...THEME_OPTIONS],
        layout: 'radio',
      },
      initialValue: 'minimal',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'primaryColor',
      title: 'Primary Color (Hex)',
      type: 'string',
      group: 'branding',
      validation: (rule) =>
        rule.custom((v) => (!v || HEX_COLOR_PATTERN.test(v) ? true : 'Use a valid hex color like #4f46e5')),
    }),
    defineField({
      name: 'secondaryColor',
      title: 'Secondary Color (Hex)',
      type: 'string',
      group: 'branding',
      validation: (rule) =>
        rule.custom((v) => (!v || HEX_COLOR_PATTERN.test(v) ? true : 'Use a valid hex color like #0f172a')),
    }),
    defineField({
      name: 'accentColor',
      title: 'Accent Color (Hex)',
      type: 'string',
      group: 'branding',
      validation: (rule) =>
        rule.custom((v) => (!v || HEX_COLOR_PATTERN.test(v) ? true : 'Use a valid hex color like #6366f1')),
    }),
    defineField({
      name: 'fontPreference',
      title: 'Font Preference',
      type: 'string',
      group: 'branding',
      options: {
        list: [
          {title: 'System & Vazirmatn', value: 'system'},
          {title: 'Plus Jakarta Sans & Vazirmatn', value: 'jakarta'},
          {title: 'Inter & Vazirmatn', value: 'inter'},
        ],
      },
      initialValue: 'system',
    }),

    // --- Section Configuration ---
    defineField({
      name: 'sections',
      title: 'Portfolio Sections',
      type: 'array',
      group: 'sections',
      description: 'Enable, disable, reorder, and customize portfolio sections.',
      of: [defineArrayMember({type: 'sectionConfig'})],
      validation: (rule) =>
        rule.custom((items) => {
          if (!Array.isArray(items)) return true
          const ids = items.map((item) => (item as {id?: string})?.id).filter(Boolean)
          if (new Set(ids).size !== ids.length) {
            return 'Each section ID can only appear once'
          }
          return true
        }),
    }),

    // --- Language Configuration ---
    defineField({
      name: 'defaultLanguage',
      title: 'Default Website Language',
      type: 'string',
      group: 'languages',
      options: {
        list: [
          {title: 'English (EN)', value: 'en'},
          {title: 'Persian (FA)', value: 'fa'},
        ],
        layout: 'radio',
      },
      initialValue: 'en',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'availableLanguages',
      title: 'Available Languages',
      type: 'array',
      group: 'languages',
      of: [
        defineArrayMember({
          type: 'string',
          options: {
            list: [
              {title: 'English (EN)', value: 'en'},
              {title: 'Persian (FA)', value: 'fa'},
            ],
          },
        }),
      ],
      initialValue: ['en', 'fa'],
      validation: (rule) => rule.min(1).required(),
    }),

    // --- SEO & Footer ---
    defineField({
      name: 'seo',
      title: 'Global SEO Defaults',
      type: 'seo',
      group: 'seo',
    }),
    defineField({
      name: 'footerText',
      title: 'Footer Content',
      type: 'localizedText',
      group: 'seo',
    }),
    defineField({
      name: 'copyrightText',
      title: 'Copyright Text',
      type: 'localizedString',
      group: 'seo',
    }),
  ],
  preview: {
    select: {
      fullNameEn: 'fullName.en',
      siteNameEn: 'siteName.en',
      theme: 'theme',
    },
    prepare({fullNameEn, siteNameEn, theme}) {
      return {
        title: siteNameEn || fullNameEn || 'Site Settings & Profile',
        subtitle: `Theme: ${theme || 'minimal'}`,
      }
    },
  },
})
