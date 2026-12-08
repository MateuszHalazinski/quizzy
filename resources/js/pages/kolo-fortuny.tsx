import { Head } from '@inertiajs/react';
import { useEffect, useRef, useState } from 'react';

// ====== KATEGORIE (tu łatwo coś dopisać / zmienić) ======
type TKategoria = {
    id: string,
    nazwa: string,
    opcje: string[],
}

const KATEGORIE: TKategoria[] = [
    { id: 'plec',    nazwa: 'Płeć',            opcje: ['kobieta', 'mężczyzna'] },
    { id: 'wzrost',  nazwa: 'Wzrost',          opcje: ['wysoki', 'niski'] },
    { id: 'budowa',  nazwa: 'Budowa ciała',    opcje: ['gruby', 'chudy'] },
    { id: 'dlugosc', nazwa: 'Włosy – długość', opcje: ['długie', 'krótkie'] },
    { id: 'kolor',   nazwa: 'Włosy – kolor',   opcje: ['blond', 'rude', 'szatyn', 'brunet'] },
    { id: 'rodzaj',  nazwa: 'Włosy – rodzaj',  opcje: ['kręcone', 'proste'] },
    { id: 'oczy',    nazwa: 'Oczy',            opcje: ['niebieskie', 'zielone', 'brązowe'] },
    { id: 'wiek',    nazwa: 'Wiek',            opcje: ['20', '30', '40', '50', '60'] },
    { id: 'kraj',    nazwa: 'Narodowość',      opcje: ['Polska', 'Hiszpania', 'Francja', 'Włochy', 'Niemcy', 'Anglia', 'USA'] },
    { id: 'zawod',   nazwa: 'Zawód',           opcje: ['architekt', 'lekarz', 'dziennikarz', 'prawnik', 'policjant', 'model', 'kelner', 'kucharz', 'piosenkarz', 'aktor', 'nauczyciel'] },
];

const KOLORY = ['#e6194b', '#3cb44b', '#4363d8', '#f58231', '#911eb4', '#42d4f4', '#f032e6', '#bfef45', '#fabed4', '#469990', '#dcbeff'];

// ====== SŁOWNIKI DO OPISU ======
const ZENSKIE: Record<string, string> = {
    wysoki: 'wysoka', niski: 'niska', gruby: 'gruba', chudy: 'chuda',
    architekt: 'architektka', lekarz: 'lekarka', dziennikarz: 'dziennikarka', prawnik: 'prawniczka',
    policjant: 'policjantka', model: 'modelka', kelner: 'kelnerka', kucharz: 'kucharka',
    piosenkarz: 'piosenkarka', aktor: 'aktorka', nauczyciel: 'nauczycielka',
};
const KRAJ_Z: Record<string, string> = {
    Polska: 'z Polski', Hiszpania: 'z Hiszpanii', Francja: 'z Francji', Włochy: 'z Włoch',
    Niemcy: 'z Niemiec', Anglia: 'z Anglii', USA: 'ze Stanów Zjednoczonych',
};
const KOLOR_OPIS: Record<string, { fraza: string, k: string, m: string }> = {
    blond:  { fraza: 'w kolorze blond',                   k: 'blondynką', m: 'blondynem' },
    rude:   { fraza: 'w intensywnie rudym kolorze',       k: 'rudą',      m: 'rudym' },
    szatyn: { fraza: 'w kasztanowym odcieniu',            k: 'szatynką',  m: 'szatynem' },
    brunet: { fraza: 'w ciemnym, niemal czarnym odcieniu', k: 'brunetką', m: 'brunetem' },
};

// ====== RYSOWANIE KOŁA ======
function rysujKolo(canvas: HTMLCanvasElement, opcje: string[]) {
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const n = opcje.length, r = 195, c = 200;
    const seg = 2 * Math.PI / n;

    opcje.forEach((txt, i) => {
        const start = -Math.PI / 2 + i * seg;          // segment 0 zaczyna się na górze
        ctx.beginPath(); ctx.moveTo(c, c);
        ctx.arc(c, c, r, start, start + seg); ctx.closePath();
        ctx.fillStyle = KOLORY[i % KOLORY.length]; ctx.fill();
        ctx.strokeStyle = '#fff'; ctx.lineWidth = 3; ctx.stroke();
        ctx.save();
        ctx.translate(c, c); ctx.rotate(start + seg / 2);
        ctx.textAlign = 'right'; ctx.fillStyle = '#111';
        ctx.font = `bold ${n > 8 ? 22 : 28}px system-ui`;
        ctx.fillText(txt, r - 14, 9);
        ctx.restore();
    });
}

// ====== KOMPONENT JEDNEGO KOŁA ======
type TKolo = {
    kategoria: TKategoria,
    obrot: number,
    wynik: string | undefined,
    kreciSie: boolean,
    onKrec: () => void,
}

function Kolo({ kategoria, obrot, wynik, kreciSie, onKrec }: TKolo) {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    // po pierwszym wyświetleniu rysujemy koło na canvasie
    useEffect(() => {
        if (canvasRef.current) {
            rysujKolo(canvasRef.current, kategoria.opcje);
        }
    }, [kategoria]);

    return (
        <div className="bg-[#2a2c3d] rounded-[14px] p-3">
            <h3 className="mt-1 mb-2 font-bold">{kategoria.nazwa}</h3>

            <div className="relative w-[200px] h-[200px] mx-auto cursor-pointer" onClick={onKrec}>
                {/* wskaźnik (trójkąt) */}
                <div
                    className="absolute left-1/2 -translate-x-1/2 z-10"
                    style={{
                        top: -6, width: 0, height: 0,
                        borderLeft: '12px solid transparent',
                        borderRight: '12px solid transparent',
                        borderTop: '22px solid #fff',
                    }}
                />
                <canvas
                    ref={canvasRef}
                    width={400}
                    height={400}
                    className="w-[200px] h-[200px]"
                    style={{
                        transform: `rotate(${obrot}deg)`,
                        transition: 'transform 3.5s cubic-bezier(.17,.67,.2,1)',
                    }}
                />
            </div>

            <div className="mt-2 text-lg font-bold min-h-6 text-[#ffb400]">
                {kreciSie ? '…' : (wynik ?? '–')}
            </div>
        </div>
    );
}

// ====== OPIS W PEŁNYCH ZDANIACH ======
function Opis({ wyniki }: { wyniki: Record<string, string> }) {
    const w = wyniki;
    const kobieta = w.plec === 'kobieta';
    const f = (s: string) => (kobieta ? (ZENSKIE[s] || s) : s);
    const kol = KOLOR_OPIS[w.kolor];

    const zdania = [
        kobieta ? 'Wylosowana postać to kobieta.' : 'Wylosowana postać to mężczyzna.',
        `Ma ${w.wiek} lat i pochodzi ${KRAJ_Z[w.kraj]}.`,
        `Jest ${f(w.wzrost)} i raczej ${f(w.budowa)}.`,
        `Ma ${w.dlugosc}, ${w.rodzaj} włosy ${kol.fraza}, więc jest ${kobieta ? kol.k : kol.m}.`,
        `${kobieta ? 'Jej' : 'Jego'} oczy są ${w.oczy}.`,
        `Pracuje jako ${f(w.zawod)}.`,
    ];

    return (
        <div className="max-w-[800px] mx-auto my-[30px] bg-[#2a2c3d] rounded-[14px] px-7 py-5 text-left text-lg leading-relaxed">
            <h2 className="text-center text-2xl font-bold mb-3">📝 Opis postaci</h2>
            <p>{zdania.join(' ')}</p>
        </div>
    );
}

// ====== STRONA ======
export default function KoloFortuny() {
    const [wyniki, setWyniki] = useState<Record<string, string>>({});
    const [obroty, setObroty] = useState<Record<string, number>>({});
    const [kreciSie, setKreciSie] = useState<Record<string, boolean>>({});
    const [kreciWszystkie, setKreciWszystkie] = useState(false);

    // ====== KRĘCENIE ======
    function krec(kat: TKategoria): Promise<void> {
        return new Promise((resolve) => {
            const n = kat.opcje.length, seg = 360 / n;
            const idx = Math.floor(Math.random() * n);
            // obrót tak, by środek wylosowanego segmentu trafił pod wskaźnik (góra)
            const cel = (360 - (idx + 0.5) * seg + (Math.random() - 0.5) * seg * 0.7 + 360) % 360;

            setObroty((prev) => {
                const teraz = prev[kat.id] ?? 0;
                return { ...prev, [kat.id]: teraz - (teraz % 360) + 360 * 5 + cel };
            });
            setKreciSie((prev) => ({ ...prev, [kat.id]: true }));

            setTimeout(() => {
                setWyniki((prev) => ({ ...prev, [kat.id]: kat.opcje[idx] }));
                setKreciSie((prev) => ({ ...prev, [kat.id]: false }));
                resolve();
            }, 3600);
        });
    }

    async function krecWszystkimi() {
        setKreciWszystkie(true);
        await Promise.all(KATEGORIE.map(krec));
        setKreciWszystkie(false);
    }

    // opis dopiero gdy wszystkie koła wylosowane
    const wszystkoWylosowane = KATEGORIE.every((k) => wyniki[k.id]);

    return (
        <>
            <Head title="Koło fortuny" />

            <div className="min-h-screen bg-[#1e1f2b] text-[#eee] p-5 text-center font-[system-ui]">
                <a href="/" className="block text-left text-sm text-gray-400 hover:underline mb-2">← Wróć do quizów</a>

                <h1 className="text-3xl font-bold mb-2">🎡 10 kół fortuny</h1>
                <p className="mb-4">Kliknij „Zakręć wszystkimi” albo kliknij pojedyncze koło.</p>

                <button
                    onClick={krecWszystkimi}
                    disabled={kreciWszystkie}
                    className="text-xl px-[30px] py-3 rounded-[10px] bg-[#ffb400] text-[#222] font-bold mb-5 cursor-pointer disabled:opacity-50 disabled:cursor-default"
                >
                    Zakręć wszystkimi
                </button>

                <div className="grid gap-[18px] max-w-[1300px] mx-auto grid-cols-[repeat(auto-fill,minmax(230px,1fr))]">
                    {KATEGORIE.map((kat) => (
                        <Kolo
                            key={kat.id}
                            kategoria={kat}
                            obrot={obroty[kat.id] ?? 0}
                            wynik={wyniki[kat.id]}
                            kreciSie={kreciSie[kat.id] ?? false}
                            onKrec={() => krec(kat)}
                        />
                    ))}
                </div>

                {wszystkoWylosowane && <Opis wyniki={wyniki} />}
            </div>
        </>
    );
}