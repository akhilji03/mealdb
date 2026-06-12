import Link from 'next/link';
import Layout from '../components/Layout';

export default function NotFound() {
  return (
    <Layout title="Not Found - TheMealDB Explorer">
      <p className="state-msg">
        Page not found. <Link href="/">Go back home</Link>.
      </p>
    </Layout>
  );
}
