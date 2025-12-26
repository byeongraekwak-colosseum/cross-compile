import _ from 'lodash';
import { format, addDays, subDays, differenceInDays } from 'date-fns';
import { z } from 'zod';
import Link from 'next/link';

const UserSchema = z.object({
  id: z.number(),
  name: z.string(),
  email: z.string().email(),
  createdAt: z.date(),
});

type User = z.infer<typeof UserSchema>;

function generateUsers(count: number): User[] {
  return _.times(count, (i) => ({
    id: i + 1,
    name: _.capitalize(`user ${i + 1}`),
    email: `user${i + 1}@example.com`,
    createdAt: subDays(new Date(), _.random(1, 365)),
  }));
}

export default function Home() {
  const users = generateUsers(50);
  const sortedUsers = _.orderBy(users, ['createdAt'], ['desc']);
  const groupedByMonth = _.groupBy(sortedUsers, (user) =>
    format(user.createdAt, 'yyyy-MM')
  );

  return (
    <main style={{ padding: '2rem' }}>
      <h1>Cross Compile Test</h1>
      <p>Testing ARM64 vs x86 build performance</p>
      <p>Today: {format(new Date(), 'yyyy-MM-dd HH:mm:ss')}</p>
      <p>Tomorrow: {format(addDays(new Date(), 1), 'yyyy-MM-dd')}</p>

      <h2>Navigation (100 pages)</h2>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
        {_.times(100, (i) => (
          <Link key={i} href={`/page-${i + 1}`}>
            Page {i + 1}
          </Link>
        ))}
      </div>

      <h2>Users ({users.length} total)</h2>
      {Object.entries(groupedByMonth).map(([month, monthUsers]) => (
        <div key={month}>
          <h3>{month}</h3>
          <ul>
            {monthUsers.map((user) => (
              <li key={user.id}>
                {user.name} - {user.email} (
                {differenceInDays(new Date(), user.createdAt)} days ago)
              </li>
            ))}
          </ul>
        </div>
      ))}
    </main>
  );
}
