import { constructMetadata } from '@/lib/metadata';

export const metadata = constructMetadata({
    title: 'Impressum (Legal Notice)',
    description: 'Legal information about the website owner of TimeSwitchr.',
    urlPath: '/impressum',
});

import BackButton from "@/components/BackButton";

export default function ImpressumPage() {
    return (
        <main className="container" style={{ maxWidth: '800px', margin: '4rem auto', padding: '0 1rem' }}>
            <BackButton />
            <h1 className="text-center">Impressum</h1>

            <section className="mt-8">
                <h2>Angaben gemäß § 5 DDG</h2>
                <p>
                    LST Amod Mulay<br />
                    Pippinger Str. 105<br />
                    81247 München<br />
                    Germany
                </p>

                <h2 className="mt-8">Kontakt</h2>
                <p>
                    E-Mail: <a href="mailto:admin@amodmulay.com" style={{ textDecoration: 'underline' }}>admin@amodmulay.com</a>
                </p>

                <h2 className="mt-8">Redaktionell verantwortlich</h2>
                <p>
                    LST Amod Mulay<br />
                    Pippinger Str. 105, 81247 München
                </p>

                <h2 className="mt-8" style={{ overflowWrap: 'anywhere' }}>Verbraucherstreitbeilegung/Universalschlichtungsstelle</h2>
                <p>
                    Ich bin nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.
                </p>
            </section>
        </main>
    );
}
