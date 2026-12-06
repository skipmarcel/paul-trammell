import {MicrophoneIcon} from '@sanity/icons/Microphone'
import {defineArrayMember, defineField, defineType} from 'sanity'

/** Another show that interviewed Paul. The Interviews page sorts these by their newest episode. */
export const interview = defineType({
  name: 'interview',
  title: 'Interview',
  type: 'document',
  icon: MicrophoneIcon,
  fields: [
    defineField({name: 'show', title: 'Show name', type: 'string', validation: (rule) => rule.required()}),
    defineField({name: 'host', type: 'string'}),
    defineField({
      name: 'topics',
      type: 'array',
      description: 'Which topic buttons on the Interviews page show this one.',
      of: [defineArrayMember({type: 'string'})],
      options: {
        list: [
          {title: 'Sailing & life aboard', value: 'sailing'},
          {title: 'Writing & books', value: 'writing'},
          {title: 'Sobriety & recovery', value: 'sobriety'},
          {title: 'Chasing the dream', value: 'dream'},
        ],
        layout: 'grid',
      },
    }),
    defineField({
      name: 'summary',
      type: 'text',
      rows: 4,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'episodes',
      type: 'array',
      description: 'Usually one. Put the newest first.',
      validation: (rule) => rule.min(1),
      of: [
        defineArrayMember({
          type: 'object',
          name: 'episode',
          fields: [
            defineField({name: 'title', type: 'string', validation: (rule) => rule.required()}),
            defineField({name: 'date', type: 'date', validation: (rule) => rule.required()}),
            defineField({
              name: 'links',
              type: 'array',
              description: 'Where to listen. The first one is the main button.',
              of: [
                defineArrayMember({
                  type: 'object',
                  name: 'link',
                  fields: [
                    defineField({
                      name: 'label',
                      title: 'Where',
                      type: 'string',
                      options: {list: ['Apple Podcasts', 'Spotify', 'YouTube', 'Website', 'Podbean']},
                      validation: (rule) => rule.required(),
                    }),
                    defineField({name: 'url', title: 'Link', type: 'url', validation: (rule) => rule.required()}),
                  ],
                  preview: {select: {title: 'label', subtitle: 'url'}},
                }),
              ],
            }),
            defineField({
              name: 'playerUrl',
              title: 'Player link',
              type: 'url',
              description:
                'Optional. A YouTube video, Spotify episode or Apple Podcasts episode link. The newest interviews with one get a player at the top of the page.',
            }),
          ],
          preview: {select: {title: 'title', subtitle: 'date'}},
        }),
      ],
    }),
  ],
  preview: {
    select: {title: 'show', subtitle: 'host'},
  },
})
