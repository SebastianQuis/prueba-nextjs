#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/573959cf3bbdbc0dd0837f3e06e02018158b304d5b9775f60bfbbadec8b3495e/contract';
import endContract from '../../snapshots/573959cf3bbdbc0dd0837f3e06e02018158b304d5b9775f60bfbbadec8b3495e/contract.json' with { type: 'json' };
import type { Contract as Start } from '../../snapshots/78eaf0bd9bb8646def2de5dc37d82867802126ecf7eb7393af0f2ed64faf4785/contract';
import startContract from '../../snapshots/78eaf0bd9bb8646def2de5dc37d82867802126ecf7eb7393af0f2ed64faf4785/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, sql } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.dropColumn({ schema: 'public', table: 'User', column: 'createdAt' }),
      this.dropColumn({ schema: 'public', table: 'User', column: 'updatedAt' }),
      this.dropColumn({ schema: 'public', table: 'User', column: 'username' }),
      this.dropColumn({ schema: 'public', table: 'Vendedor', column: 'createdAt' }),
      this.dropColumn({ schema: 'public', table: 'Vendedor', column: 'nombre' }),
      this.dropColumn({ schema: 'public', table: 'Vendedor', column: 'updatedAt' }),
      this.addColumnWithTemporaryDefault({
        schema: 'public',
        table: 'Vendedor',
        column: 'vendedor',
        type: 'text',
        temporaryDefault: sql`''`,
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
