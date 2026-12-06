import {book} from './documents/book'
import {interview} from './documents/interview'
import {bio} from './singletons/bio'
import {booksPage} from './singletons/booksPage'
import {fishCoral} from './singletons/fishCoral'
import {sponsors} from './singletons/sponsors'
import {stories} from './singletons/stories'
import {windflower} from './singletons/windflower'

/** One-of-a-kind documents: each has a fixed ID (its type name) and its own item in the sidebar. */
export const SINGLETONS: string[] = [booksPage, stories, windflower, fishCoral, bio, sponsors].map((t) => t.name)

export const schemaTypes = [book, interview, booksPage, stories, windflower, fishCoral, bio, sponsors]
