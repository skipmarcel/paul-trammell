import type {StructureResolver} from 'sanity/structure'

const singleton = (S: Parameters<StructureResolver>[0], type: string, title: string) =>
  S.listItem()
    .title(title)
    .id(type)
    .schemaType(type)
    .child(S.document().schemaType(type).documentId(type).title(title))

/** Paul's sidebar: pages first, then the lists of books and interviews. */
export const structure: StructureResolver = (S) =>
  S.list()
    .title('Website')
    .items([
      singleton(S, 'booksPage', 'Books page'),
      S.documentTypeListItem('book').title('Books'),
      S.divider(),
      singleton(S, 'stories', 'Short stories & timeline'),
      singleton(S, 'windflower', 'Windflower page'),
      singleton(S, 'fishCoral', 'Bahamas Fish & Coral page'),
      singleton(S, 'bio', 'Bio page'),
      S.documentTypeListItem('interview').title('Interviews'),
      S.divider(),
      singleton(S, 'sponsors', 'Podcast sponsors'),
    ])
