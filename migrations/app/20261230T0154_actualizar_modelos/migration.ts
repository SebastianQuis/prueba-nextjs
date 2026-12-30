#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/50d68ee776fa61712d77f879e4d06fb6f1555435ac4f3e592c8834a600860d09/contract';
import endContract from '../../snapshots/50d68ee776fa61712d77f879e4d06fb6f1555435ac4f3e592c8834a600860d09/contract.json' with { type: 'json' };
import type { Contract as Start } from '../../snapshots/6f7aa6e2c31d1b327866ab146095efef20683efff759b5f74f84c070d4b90ea9/contract';
import startContract from '../../snapshots/6f7aa6e2c31d1b327866ab146095efef20683efff759b5f74f84c070d4b90ea9/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, col, lit } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.setDefault({
        schema: 'public',
        table: 'Venta',
        column: col('cantidad', 'int4', { default: lit(0), codecRef: { codecId: 'pg/int4@1' } }),
      }),
      this.setDefault({
        schema: 'public',
        table: 'Venta',
        column: col('precio_unit', 'numeric', {
          default: lit('0'),
          codecRef: { codecId: 'pg/numeric-bignumber@1' },
        }),
      }),
      this.setDefault({
        schema: 'public',
        table: 'Venta',
        column: col('total_pen', 'numeric', {
          default: lit('0'),
          codecRef: { codecId: 'pg/numeric-bignumber@1' },
        }),
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
