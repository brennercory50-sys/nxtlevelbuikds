// Run only in a private, authorized shell with the mounted volume and secret.
import { reviewOwnerLeads, inspectPendingLead } from '../lib/lead-outbox.ts';
try {
  const args = process.argv.slice(2);
  if (!args.length) console.log(JSON.stringify(reviewOwnerLeads(), null, 2));
  else if (args.length === 2 && args[0] === '--show') console.log(JSON.stringify(inspectPendingLead(args[1]), null, 2));
  else throw new Error('Invalid command');
} catch {
  console.error('Outbox review unavailable. Verify private volume and key configuration.');
  process.exitCode = 1;
}
