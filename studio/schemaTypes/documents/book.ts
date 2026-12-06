import {BookIcon} from '@sanity/icons/Book'
import {defineField, defineType} from 'sanity'

/** One book. Where it appears (featured, order, home page) is set on the Books page document. */
export const book = defineType({
  name: 'book',
  title: 'Book',
  type: 'document',
  icon: BookIcon,
  fields: [
    defineField({name: 'title', type: 'string', validation: (rule) => rule.required()}),
    defineField({
      name: 'slug',
      title: 'Web address',
      type: 'slug',
      description:
        'Used in links to this book, e.g. paultrammell.com/books#until-they-bury-me. Click Generate; avoid changing it later, or old links stop jumping to the book.',
      options: {source: 'title', maxLength: 80},
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'subtitle',
      type: 'string',
      description: 'A short line under the title, e.g. "A psychological thriller".',
    }),
    defineField({
      name: 'byline',
      title: 'Co-authors',
      type: 'string',
      description: 'Only for books written with others, as printed on the cover. Leave empty for your own books.',
    }),
    defineField({
      name: 'category',
      title: 'Section on the Books page',
      type: 'string',
      options: {
        list: [
          {title: 'Novels', value: 'novels'},
          {title: 'Sailing', value: 'sailing'},
          {title: 'Getting sober', value: 'sobriety'},
        ],
        layout: 'radio',
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'cover',
      type: 'image',
      description: 'The front cover. A JPG at least 600 pixels wide.',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'amazonUrl',
      title: 'Amazon link',
      type: 'url',
      validation: (rule) => rule.required(),
    }),
    defineField({name: 'audiobookUrl', title: 'Audiobook link', type: 'url'}),
    defineField({
      name: 'blurb',
      title: 'Description',
      type: 'text',
      rows: 5,
    }),
    defineField({
      name: 'praise',
      title: 'Review quote',
      type: 'object',
      description: 'Optional. One short quote shown under the description.',
      options: {collapsible: true, collapsed: true},
      fields: [
        defineField({name: 'text', title: 'Quote', type: 'text', rows: 4}),
        defineField({name: 'author', title: 'Who said it', type: 'string'}),
      ],
    }),
    defineField({
      name: 'video',
      type: 'object',
      description: 'Optional. A YouTube video shown beside the book.',
      options: {collapsible: true, collapsed: true},
      fields: [
        defineField({
          name: 'url',
          title: 'YouTube link',
          type: 'url',
          description: 'Paste the address of the video, e.g. https://www.youtube.com/watch?v=…',
          validation: (rule) =>
            rule.custom((url) =>
              !url || /youtu\.?be/.test(url) ? true : 'This needs to be a YouTube link',
            ),
        }),
        defineField({name: 'title', type: 'string', description: 'Shown under the video as "Watch: …"'}),
      ],
    }),
    defineField({
      name: 'sample',
      title: 'Free sample chapters',
      type: 'object',
      description: 'Optional. A PDF readers can download.',
      options: {collapsible: true, collapsed: true},
      fields: [
        defineField({name: 'file', title: 'PDF', type: 'file', options: {accept: 'application/pdf'}}),
        defineField({
          name: 'label',
          title: 'Button text',
          type: 'string',
          description: 'e.g. "Read the first four chapters free". "(PDF)" is added automatically.',
        }),
        defineField({
          name: 'shortLabel',
          title: 'Short button text',
          type: 'string',
          description: 'For the home page, under the cover, e.g. "First four chapters free".',
        }),
      ],
    }),
    defineField({
      name: 'note',
      type: 'text',
      rows: 4,
      description: 'Optional. A highlighted box under the description, followed by your email address.',
    }),
  ],
  preview: {
    select: {title: 'title', subtitle: 'subtitle', media: 'cover'},
  },
})
