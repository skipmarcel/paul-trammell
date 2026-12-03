import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { bookCategories, books } from '@/data/books';
import { BooksHero } from './sections/BooksHero';
import { BookGroup } from './sections/BookGroup';
import { Bookshop } from './sections/Bookshop';

export function BooksPage() {
  useDocumentTitle('Books · Paul Trammell');

  return (
    <>
      <BooksHero />
      {bookCategories.map((cat, i) => (
        <BookGroup
          key={cat.id}
          id={cat.id}
          eyebrow={`0${i + 1} · ${cat.eyebrow}`}
          title={cat.title}
          books={books.filter((b) => b.category === cat.id)}
          tone={i % 2 === 0 ? 'paper' : 'white'}
        />
      ))}
      <Bookshop />
    </>
  );
}
