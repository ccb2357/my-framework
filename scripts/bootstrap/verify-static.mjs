import fs from 'node:fs';
import { verifyStatic } from './lib/http.mjs';
try {
  const evidence = await verifyStatic(JSON.parse(fs.readFileSync(0, 'utf8')));
  process.stdout.write(JSON.stringify(evidence));
} catch {
  process.stdout.write(JSON.stringify({ status: 'error' }));
  process.exitCode = 1;
}
