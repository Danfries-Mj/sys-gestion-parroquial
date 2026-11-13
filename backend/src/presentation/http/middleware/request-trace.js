const { randomUUID } = require('node:crypto');
const { context, log } = require('../../../infrastructure/observability/trace');

module.exports = function requestTrace(req, res, next) {
    const requestId = randomUUID();
    context.run({ requestId }, () => {
        req.requestId = requestId;
        res.setHeader('X-Request-ID', requestId);
        const start = Date.now();
        log('http_started', { method: req.method, path: req.path });
        res.on('finish', () => context.run({ requestId }, () => {
            log('http_finished', {
                status: res.statusCode,
                durationMs: Date.now() - start
            });
        }));
        next();
    });
};
