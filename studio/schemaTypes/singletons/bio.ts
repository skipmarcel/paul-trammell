import {UserIcon} from '@sanity/icons/User'
import {defineArrayMember, defineField, defineType} from 'sanity'

/** The Bio page. */
export const bio = defineType({
  name: 'bio',
  title: 'Bio page',
  type: 'document',
  icon: UserIcon,
  fields: [
    defineField({
      name: 'slides',
      title: 'Slideshow photos',
      type: 'array',
      description:
        'The photos that fade at the top of the page, in order. After uploading, click the crop icon and drag the circle onto your face so it stays in view on phones.',
      of: [
        defineArrayMember({
          type: 'image',
          options: {hotspot: true},
          fields: [
            defineField({
              name: 'alt',
              title: 'Description',
              type: 'string',
              description: 'What the photo shows, for people using screen readers.',
              validation: (rule) => rule.required(),
            }),
          ],
        }),
      ],
      options: {layout: 'grid'},
    }),
    defineField({
      name: 'lead',
      title: 'Intro line',
      type: 'text',
      rows: 2,
      description: 'The large line under your name.',
    }),
    defineField({
      name: 'facts',
      title: 'Quick facts',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'fact',
          fields: [
            defineField({name: 'label', type: 'string', description: 'e.g. "Grew up".'}),
            defineField({name: 'value', type: 'string'}),
          ],
          preview: {select: {title: 'label', subtitle: 'value'}},
        }),
      ],
    }),
    defineField({
      name: 'body',
      title: 'Bio',
      type: 'array',
      description: 'Use italics for boat names. To link to a book, select the words and click the link icon.',
      of: [
        defineArrayMember({
          type: 'block',
          styles: [{title: 'Paragraph', value: 'normal'}],
          lists: [],
          marks: {
            decorators: [{title: 'Italic', value: 'em'}],
            annotations: [
              defineArrayMember({
                name: 'link',
                type: 'object',
                title: 'Link',
                fields: [
                  defineField({
                    name: 'href',
                    title: 'Link',
                    type: 'string',
                    description: 'A web address, or a page on your site like /books#the-gold-box.',
                    validation: (rule) => rule.required(),
                  }),
                ],
              }),
            ],
          },
        }),
      ],
    }),
  ],
  preview: {prepare: () => ({title: 'Bio page'})},
})
