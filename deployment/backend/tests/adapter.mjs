import { DatabaseSync } from 'node:sqlite';
import { readFileSync } from 'node:fs';
export function adapter(folder) {
  const db = new DatabaseSync(':memory:');
  for (const migration of ['0000_study_board', '0001_board_parts'])
    db.exec(readFileSync(folder + '/' + migration + '.sql', 'utf8'));
  return {
    db,
    prepare(sql) {
      const st = db.prepare(sql);
      return {
        bind(...a) {
          return {
            first: () => st.get(...a),
            all: () => ({ results: st.all(...a) }),
            run: () => ({ meta: st.run(...a) }),
          };
        },
      };
    },
    batch(commands) {
      db.exec('BEGIN IMMEDIATE');
      try {
        const results = commands.map((c) => c.run());
        db.exec('COMMIT');
        return results;
      } catch (e) {
        db.exec('ROLLBACK');
        throw e;
      }
    },
  };
}
