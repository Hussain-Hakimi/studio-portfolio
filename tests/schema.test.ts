import {describe, expect, it} from 'vitest'
import {schemaTypes} from '../schemaTypes'
import {SECTION_IDS} from '../schemaTypes/objects/sectionConfig'
import {SOCIAL_PLATFORMS} from '../schemaTypes/objects/socialLink'
import {THEME_OPTIONS} from '../schemaTypes/documents/siteSettings'

type SchemaWithFields = {
  name: string
  type: string
  fields?: Array<{name: string; type: string}>
}

function getFieldNames(schemaName: string): string[] {
  const schema = schemaTypes.find((s) => s.name === schemaName) as SchemaWithFields | undefined
  return schema?.fields?.map((f) => f.name) ?? []
}

describe('Sanity schemaTypes registry', () => {
  it('exports all 11 document types and 8 object types with unique names', () => {
    expect(schemaTypes.length).toBe(19)
    const names = schemaTypes.map((t) => t.name)
    expect(new Set(names).size).toBe(names.length)
  })

  it('includes all required portfolio document types', () => {
    const names = new Set<string>(schemaTypes.map((t) => t.name))
    const expectedDocs = [
      'siteSettings',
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
    ]
    for (const doc of expectedDocs) {
      expect(names.has(doc)).toBe(true)
    }
  })

  it('configures single-document bilingual blogPost with en and fa sub-objects', () => {
    const fields = getFieldNames('blogPost')
    expect(fields).toContain('en')
    expect(fields).toContain('fa')
    expect(fields).toContain('publishedAt')
    expect(fields).not.toContain('translationOf')
    expect(fields).not.toContain('language')
  })

  it('configures siteSettings with theme, section, language, profile, and social fields', () => {
    const fields = getFieldNames('siteSettings')
    expect(fields).toContain('fullName')
    expect(fields).toContain('socialLinks')
    expect(fields).toContain('theme')
    expect(fields).toContain('sections')
    expect(fields).toContain('defaultLanguage')
    expect(fields).toContain('availableLanguages')
    expect(THEME_OPTIONS.map((t) => t.value)).toEqual(['minimal', 'dark', 'creative'])
    expect(SECTION_IDS.length).toBe(12)
    expect(SOCIAL_PLATFORMS.length).toBe(9)
  })
})
