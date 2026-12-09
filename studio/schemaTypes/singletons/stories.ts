import {DocumentTextIcon} from '@sanity/icons/DocumentText'
import {defineArrayMember, defineField, defineType} from 'sanity'

/** Home page: the short stories section and the life-aboard timeline. */
export const stories = defineType({
  name: 'stories',
  title: 'Short stories & timeline',
  type: 'document',
  icon: DocumentTextIcon,
  fields: [
    defineField({
      name: 'samples',
      title: 'Short stories to play',
      type: 'array',
      description: 'Stories you read on Dream Chasers, shown with a player on the home page.',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'storySample',
          fields: [
            defineField({name: 'title', type: 'string', validation: (rule) => rule.required()}),
            defineField({name: 'genre', type: 'string', description: 'e.g. "Science fiction".'}),
            defineField({
              name: 'libsynId',
              title: 'Episode number',
              type: 'string',
              description:
                'The Dream Chasers episode number (e.g. 144). The long Libsyn ID from the episode’s page address (e.g. 41128055) works too.',
              validation: (rule) => rule.required().regex(/^\d+$/, {name: 'number'}),
            }),
          ],
          preview: {select: {title: 'title', subtitle: 'genre'}},
        }),
      ],
    }),
    defineField({
      name: 'archive',
      title: 'Substack link',
      type: 'object',
      fields: [
        defineField({name: 'title', title: 'Link text', type: 'string'}),
        defineField({name: 'meta', title: 'Line under it', type: 'string'}),
        defineField({name: 'href', title: 'Link', type: 'url'}),
      ],
    }),
    defineField({
      name: 'timeline',
      title: 'Life aboard timeline',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'timelineEntry',
          fields: [
            defineField({name: 'year', type: 'string', description: 'A year, or "NOW".'}),
            defineField({name: 'text', type: 'string'}),
            defineField({name: 'highlight', type: 'boolean', description: 'Shown in red, for a big moment.'}),
          ],
          preview: {select: {title: 'year', subtitle: 'text'}},
        }),
      ],
    }),
  ],
  preview: {prepare: () => ({title: 'Short stories & timeline'})},
})
