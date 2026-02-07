import { Knex } from 'knex';

export async function up(knex: Knex): Promise<void> {
  return knex.schema.createTable('attendance', (table) => {
    table.increments('id').primary();
    table.integer('employee_id').unsigned().notNullable();
    table.date('date').notNullable();
    table.time('check_in_time').notNullable();
    table.timestamp('created_at').defaultTo(knex.fn.now());
    table.timestamp('updated_at').defaultTo(knex.fn.now());
    
    // Foreign key
    table.foreign('employee_id').references('id').inTable('employees').onDelete('CASCADE');
    
    // Unique constraint: one attendance record per employee per day
    table.unique(['employee_id', 'date']);
  });
}

export async function down(knex: Knex): Promise<void> {
  return knex.schema.dropTableIfExists('attendance');
}
