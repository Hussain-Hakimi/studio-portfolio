import {attachment} from './objects/attachment'
import {blockContent} from './objects/blockContent'
import {seo} from './objects/seo'

import {blogPost} from './documents/blogPost'
import {certification} from './documents/certification'
import {experience} from './documents/experience'
import {learningResource} from './documents/learningResource'
import {lesson} from './documents/lesson'
import {project} from './documents/project'
import {siteSettings} from './documents/siteSettings'

export const schemaTypes = [
  // Objects
  seo,
  blockContent,
  attachment,
  // Documents
  siteSettings,
  project,
  learningResource,
  lesson,
  blogPost,
  certification,
  experience,
]
