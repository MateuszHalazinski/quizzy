type THello = {
    name: string,
}

export default function Hello({ name }: THello) {
    return (
        <div className="max-w-xl mx-auto mt-10 bg-white p-6 rounded shadow">
            <h1 className="text-2xl font-bold">Cześć, {name}!</h1>
            <p className="text-gray-600">Strona w React przez Inertię.</p>
        </div>
    );
}