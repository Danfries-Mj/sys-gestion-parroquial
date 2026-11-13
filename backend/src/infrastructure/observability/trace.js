const { AsyncLocalStorage } = require('node:async_hooks');

const context = new AsyncLocalStorage();

function log(event, data = {}) {
    console.info(JSON.stringify({
        time: new Date().toISOString(),
        event,
        ...data,
        requestId: context.getStore()?.requestId ?? null
    }));
}

module.exports = { context, log };
