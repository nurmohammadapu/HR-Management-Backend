import { Knex } from 'knex';
import bcrypt from 'bcrypt';

export async function seed(knex: Knex): Promise<void> {
  // Deletes ALL existing entries
  await knex('hr_users').del();

  const hashedPassword = await bcrypt.hash('password123', 10);

  // Inserts seed entries
  await knex('hr_users').insert([
    {
      email: 'admin@hr.com',
      password_hash: hashedPassword,
      name: 'Admin User',
    },
    {
      email: 'hr@company.com',
      password_hash: hashedPassword,
      name: 'HR Manager',
    },
  ]);
}
