import { createFileRoute } from '@tanstack/react-router';
import { useLanguage, PageTitle } from '@/components/football/shell';
import { meta } from '@/lib/football';

export const Route = createFileRoute('/support')({
  head: () => meta('Destek'),
  component: Support,
});

function Support() {
  const { en } = useLanguage();
  return (
    <main className="page-wrap">
      <PageTitle
        first={en ? 'SUP' : 'DES'}
        second={en ? 'PORT' : 'TEK'}
        subtitle={en ? 'Help center' : 'Yardım merkezi'}
      />
      <section className="panel content-panel">
        <p className="text-muted-foreground leading-7">
          {en ? 'The help center is being prepared. Browse players and clubs in the meantime.' : 'Yardım merkezi hazırlanıyor. Şimdilik oyuncuları ve kulüpleri inceleyebilirsin.'}
        </p>
      </section>
    </main>
  );
}
