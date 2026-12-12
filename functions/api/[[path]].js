// Serves /api/* from the same site. All logic lives in worker/src/index.js (unit-tested).
import worker from '../../worker/src/index.js';
export const onRequest = (context) => worker.fetch(context.request, context.env, context);
