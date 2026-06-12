import Link from 'next/link';
import Head from 'next/head';

export default function Layout({ children, title = 'TheMealDB Explorer' }) {
  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="description" content="Browse and search recipes powered by TheMealDB" />
      </Head>
      <div className="container">
        <header className="header">
          <h1>
            <Link href="/">🍽️ TheMealDB Explorer</Link>
          </h1>
          <nav className="nav-links">
            <Link href="/">Search</Link>
            <Link href="/categories">Categories</Link>
            <Link href="/random">Random Meal</Link>
          </nav>
        </header>
        <main>{children}</main>
      </div>
    </>
  );
}
