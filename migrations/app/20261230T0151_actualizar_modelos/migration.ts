#!/usr/bin/env -S node
import type { Contract as Start } from '../../snapshots/573959cf3bbdbc0dd0837f3e06e02018158b304d5b9775f60bfbbadec8b3495e/contract';
import startContract from '../../snapshots/573959cf3bbdbc0dd0837f3e06e02018158b304d5b9775f60bfbbadec8b3495e/contract.json' with { type: 'json' };
import type { Contract as End } from '../../snapshots/6f7aa6e2c31d1b327866ab146095efef20683efff759b5f74f84c070d4b90ea9/contract';
import endContract from '../../snapshots/6f7aa6e2c31d1b327866ab146095efef20683efff759b5f74f84c070d4b90ea9/contract.json' with { type: 'json' };
import { Migration, MigrationCLI } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.dropNotNull({ schema: 'public', table: 'Venta', column: 'canal' }),
      this.dropNotNull({ schema: 'public', table: 'Venta', column: 'categoria' }),
      this.dropNotNull({ schema: 'public', table: 'Venta', column: 'distrito' }),
      this.dropNotNull({ schema: 'public', table: 'Venta', column: 'marca' }),
      this.dropNotNull({ schema: 'public', table: 'Venta', column: 'medio_pago' }),
      this.dropNotNull({ schema: 'public', table: 'Venta', column: 'sku' }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
