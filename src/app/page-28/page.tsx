import { headers } from 'next/headers';

async function getData() {
  const headersList = await headers();
  return { id: 28, timestamp: Date.now(), ua: headersList.get('user-agent') };
}

export default async function Page28() {
  const data = await getData();
  return (
    <main>
      <h1>Page 28</h1>
      <p>ID: {data.id}</p>
      <p>Timestamp: {data.timestamp}</p>
      <p>User Agent: {data.ua}</p>
      <div>
        {Array.from({ length: 50 }, (_, j) => (
          <div key={j}>Item {j + 1} on page 28</div>
        ))}
      </div>
    </main>
  );
}
