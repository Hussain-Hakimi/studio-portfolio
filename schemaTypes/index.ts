import {attachment} from './objects/attachment'
import {blockContent} from './objects/blockContent'
import {localizedBlock} from './objects/localizedBlock'
import {localizedString} from './objects/localizedString'
import {localizedText} from './objects/localizedText'
import {sectionConfig} from './objects/sectionConfig'
import {seo} from './objects/seo'
import {socialLink} from './objects/socialLink'

import {blogPost} from './documents/blogPost'
import {certification} from './documents/certification'
import {education} from './documents/education'
import {experience} from './documents/experience'
import {learningResource} from './documents/learningResource'
import {lesson} from './documents/lesson'
import {project} from './documents/project'
import {service} from './documents/service'
import {siteSettings} from './documents/siteSettings'
import {skill} from './documents/skill'
import {testimonial} from './documents/testimonial'

export const schemaTypes = [
  // Objects
  seo,
  blockContent,
  attachment,
  localizedString,
  localizedText,
  localizedBlock,
  socialLink,
  sectionConfig,
  // Documents
  siteSettings,
  project,
  skill,
  education,
  experience,
  certification,
  blogPost,
  learningResource,
  lesson,
  testimonial,
  service,
]
