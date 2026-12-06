import {StarIcon} from '@sanity/icons/Star'
import {defineArrayMember, defineField, defineType} from 'sanity'

/** Sponsors on the Offshore Sailing podcast page. */
export const sponsors = defineType({
  name: 'sponsors',
  title: 'Podcast sponsors',
  type: 'document',
  icon: StarIcon,
  fields: [
    defineField({
      name: 'offshore',
      title: 'Offshore Sailing sponsors',
      type: 'array',
      description: 'Shown in the sidebar of the Offshore Sailing page, in this order.',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'sponsor',
          fields: [
            defineField({name: 'name', type: 'string', validation: (rule) => rule.required()}),
            defineField({name: 'url', title: 'Website', type: 'url', validation: (rule) => rule.required()}),
            defineField({
              name: 'logo',
              type: 'image',
              description: 'A JPG or PNG, roughly square or wide.',
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: 'contact',
              title: 'Person to call',
              type: 'object',
              description: 'Optional. Shown under the logo.',
              options: {collapsible: true, collapsed: true},
              fields: [
                defineField({name: 'name', type: 'string'}),
                defineField({name: 'phone', type: 'string', description: 'e.g. +1-561-827-5457'}),
              ],
            }),
          ],
          preview: {select: {title: 'name', subtitle: 'url', media: 'logo'}},
        }),
      ],
    }),
  ],
  preview: {prepare: () => ({title: 'Podcast sponsors'})},
})
