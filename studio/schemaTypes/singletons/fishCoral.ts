import {ImagesIcon} from '@sanity/icons/Images'
import {defineArrayMember, defineField, defineType} from 'sanity'

/** The Bahamas Fish & Coral page: Paul's underwater photos, in sections. */
export const fishCoral = defineType({
  name: 'fishCoral',
  title: 'Bahamas Fish & Coral page',
  type: 'document',
  icon: ImagesIcon,
  groups: [
    {name: 'photos', title: 'Photos', default: true},
    {name: 'intro', title: 'Top of the page'},
  ],
  fields: [
    defineField({
      name: 'sections',
      type: 'array',
      group: 'photos',
      description: 'Each section has a heading and a grid of photos. Drag photos to reorder them.',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'reefSection',
          fields: [
            defineField({
              name: 'label',
              title: 'Short label',
              type: 'string',
              description: 'Shown small above the heading, numbered automatically, e.g. "Fish" becomes "01 · Fish".',
              validation: (rule) => rule.required(),
            }),
            defineField({name: 'title', title: 'Heading', type: 'string', validation: (rule) => rule.required()}),
            defineField({
              name: 'photos',
              type: 'array',
              description: 'Upload the full-size photo; the site makes the smaller copies itself.',
              options: {layout: 'grid'},
              of: [
                defineArrayMember({
                  type: 'image',
                  options: {hotspot: true},
                  fields: [
                    defineField({
                      name: 'name',
                      title: 'Caption',
                      type: 'string',
                      description: 'The common name(s), e.g. "Queen angelfish, adult".',
                      validation: (rule) => rule.required(),
                    }),
                    defineField({name: 'scientific', title: 'Scientific name', type: 'string'}),
                    defineField({name: 'place', title: 'Where', type: 'string', description: 'e.g. "Cat Island".'}),
                    defineField({name: 'note', type: 'string', description: 'Optional extra line.'}),
                  ],
                  preview: {select: {title: 'name', subtitle: 'place', media: 'asset'}},
                }),
              ],
            }),
          ],
          preview: {select: {title: 'title', subtitle: 'label', media: 'photos.0'}},
        }),
      ],
    }),
    defineField({
      name: 'lead',
      title: 'Intro',
      type: 'text',
      rows: 3,
      group: 'intro',
    }),
    defineField({
      name: 'hero',
      title: 'Big photo at the top',
      type: 'image',
      group: 'intro',
      options: {hotspot: true},
      fields: [
        defineField({
          name: 'alt',
          title: 'Description',
          type: 'string',
          description: 'What the photo shows, for people using screen readers.',
        }),
      ],
    }),
  ],
  preview: {prepare: () => ({title: 'Bahamas Fish & Coral page'})},
})
