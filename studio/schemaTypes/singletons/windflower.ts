import {EarthGlobeIcon} from '@sanity/icons/EarthGlobe'
import {defineArrayMember, defineField, defineType} from 'sanity'

/** The Windflower page. */
export const windflower = defineType({
  name: 'windflower',
  title: 'Windflower page',
  type: 'document',
  icon: EarthGlobeIcon,
  groups: [
    {name: 'ports', title: 'Ports of call', default: true},
    {name: 'logbook', title: 'Logbook'},
    {name: 'boat', title: 'The boat'},
    {name: 'newfoundland', title: 'Newfoundland'},
  ],
  fields: [
    defineField({
      name: 'ports',
      title: 'Ports of call',
      type: 'array',
      group: 'ports',
      description: 'Oldest first. Drag to reorder.',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'port',
          fields: [
            defineField({name: 'when', type: 'string', description: 'e.g. "Jun 2022" or "Now".'}),
            defineField({name: 'name', title: 'Place', type: 'string'}),
            defineField({
              name: 'linkToNewfoundland',
              title: 'Link to the Newfoundland section',
              type: 'boolean',
            }),
          ],
          preview: {select: {title: 'name', subtitle: 'when'}},
        }),
      ],
    }),
    defineField({
      name: 'legs',
      title: 'Logbook legs',
      type: 'array',
      group: 'logbook',
      description: 'Each leg is a tab in the logbook, with its photos.',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'leg',
          fields: [
            defineField({name: 'tab', title: 'Tab label', type: 'string', description: 'e.g. "Leg 1" or "Bahamas".'}),
            defineField({name: 'number', title: 'Leg number', type: 'string', description: 'e.g. "Leg 01".'}),
            defineField({name: 'title', type: 'string'}),
            defineField({name: 'when', type: 'string', description: 'e.g. "December 2019".'}),
            defineField({name: 'note', type: 'text', rows: 3}),
            defineField({
              name: 'photos',
              type: 'array',
              of: [
                defineArrayMember({
                  type: 'image',
                  options: {hotspot: true},
                  fields: [
                    defineField({name: 'place', type: 'string', description: 'e.g. "Beaufort, NC".'}),
                    defineField({name: 'caption', type: 'string'}),
                  ],
                }),
              ],
              options: {layout: 'grid'},
            }),
          ],
          preview: {select: {title: 'title', subtitle: 'tab', media: 'photos.0'}},
        }),
      ],
    }),
    defineField({
      name: 'specs',
      title: 'Specs',
      type: 'array',
      group: 'boat',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'spec',
          fields: [
            defineField({name: 'label', type: 'string'}),
            defineField({name: 'value', type: 'string'}),
          ],
          preview: {select: {title: 'label', subtitle: 'value'}},
        }),
      ],
    }),
    defineField({
      name: 'refit',
      title: 'Refit list',
      type: 'array',
      group: 'boat',
      of: [defineArrayMember({type: 'string'})],
    }),
    defineField({
      name: 'newfoundland',
      type: 'object',
      group: 'newfoundland',
      fields: [
        defineField({name: 'eyebrow', title: 'Small line above the title', type: 'string'}),
        defineField({name: 'title', type: 'string'}),
        defineField({name: 'subtitle', type: 'string'}),
        defineField({
          name: 'book',
          type: 'reference',
          to: [{type: 'book'}],
          description: 'Its cover and Amazon link are shown with the story.',
        }),
        defineField({
          name: 'story',
          type: 'text',
          rows: 12,
          description: 'Leave an empty line between paragraphs.',
        }),
        defineField({
          name: 'praise',
          type: 'object',
          fields: [
            defineField({name: 'intro', title: 'Heading', type: 'string'}),
            defineField({name: 'text', title: 'Quote', type: 'text', rows: 8}),
            defineField({name: 'author', type: 'string'}),
            defineField({name: 'authorUrl', title: 'Author’s website', type: 'url'}),
          ],
        }),
      ],
    }),
  ],
  preview: {prepare: () => ({title: 'Windflower page'})},
})
