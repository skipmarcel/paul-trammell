import {BookIcon} from '@sanity/icons/Book'
import {defineArrayMember, defineField, defineType} from 'sanity'

/** Which book is featured, the order of the rest, and the home-page shelf. */
export const booksPage = defineType({
  name: 'booksPage',
  title: 'Books page',
  type: 'document',
  icon: BookIcon,
  groups: [
    {name: 'featured', title: 'Featured book', default: true},
    {name: 'order', title: 'Order & home page'},
    {name: 'bookshop', title: 'Bookshop'},
  ],
  fields: [
    defineField({
      name: 'featured',
      title: 'Featured book',
      type: 'object',
      group: 'featured',
      description: 'The big book at the top of the Books page and on the home page.',
      fields: [
        defineField({
          name: 'book',
          type: 'reference',
          to: [{type: 'book'}],
          description: 'Its cover, title, subtitle, description, Amazon link and sample come from the book itself.',
          validation: (rule) => rule.required(),
        }),
        defineField({
          name: 'status',
          title: 'Badge',
          type: 'string',
          description: 'The small red label, e.g. "Out now" or "Coming soon".',
        }),
        defineField({
          name: 'cta',
          title: 'Button text',
          type: 'string',
          description: 'e.g. "Order now on Amazon".',
        }),
        defineField({
          name: 'quote',
          title: 'Home page quote',
          type: 'object',
          description: 'One short line of praise for the home page.',
          fields: [
            defineField({name: 'text', title: 'Quote', type: 'text', rows: 2}),
            defineField({name: 'author', title: 'Who said it', type: 'string'}),
          ],
        }),
        defineField({
          name: 'reviews',
          type: 'array',
          description: 'Full reviews, shown in a scroll box on the Books page.',
          of: [
            defineArrayMember({
              type: 'object',
              name: 'review',
              fields: [
                defineField({
                  name: 'text',
                  title: 'Review',
                  type: 'text',
                  rows: 8,
                  description: 'Leave an empty line between paragraphs.',
                }),
                defineField({name: 'author', title: 'Who wrote it', type: 'string'}),
                defineField({
                  name: 'credit',
                  type: 'string',
                  description: 'Shown after the name, e.g. "author of Open Boat Across the Pacific".',
                }),
              ],
              preview: {select: {title: 'author', subtitle: 'text'}},
            }),
          ],
        }),
      ],
    }),
    defineField({
      name: 'order',
      title: 'Order of books',
      type: 'array',
      group: 'order',
      description:
        'Drag to set the order within each section of the Books page. New books not in this list appear first in their section.',
      of: [defineArrayMember({type: 'reference', to: [{type: 'book'}]})],
    }),
    defineField({
      name: 'homeShelf',
      title: 'Home page covers',
      type: 'array',
      group: 'order',
      description: 'The books shown with covers on the home page (up to 4). The rest appear as links.',
      of: [defineArrayMember({type: 'reference', to: [{type: 'book'}]})],
      validation: (rule) => rule.max(4),
    }),
    defineField({
      name: 'bookshop',
      title: 'Bookshop.org box',
      type: 'object',
      group: 'bookshop',
      fields: [
        defineField({name: 'title', type: 'string'}),
        defineField({name: 'text', type: 'text', rows: 4}),
      ],
    }),
  ],
  preview: {prepare: () => ({title: 'Books page'})},
})
