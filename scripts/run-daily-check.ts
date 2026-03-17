import { runDailyCheck } from '@/lib/services/tracking-service';

runDailyCheck()
  .then((res) => {
    console.log('Daily check complete', res);
    process.exit(0);
  })
  .catch((err) => {
    console.error('Daily check failed', err);
    process.exit(1);
  });
