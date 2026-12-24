const { test } = require('node:test')
const assert = require('node:assert/strict')
const { once } = require('node:events')
const { app, db } = require('./index')

test('excess requests stop before the database', async t => {
  const query = t.mock.method(db, 'query', (_, done) => done(null, [{ id: 1 }]))
  const server = app.listen(0, '127.0.0.1')
  t.after(() => { server.close(); db.end() })
  await once(server, 'listening')
  const url = 'http://127.0.0.1:' + server.address().port + '/api/get'
  for (let i = 0; i < 60; i++) {
    const response = await fetch(url)
    assert.equal(response.status, 200)
    assert.deepEqual(await response.json(), [{ id: 1 }])
  }
  assert.equal((await fetch(url)).status, 429)
  assert.equal(query.mock.callCount(), 60)
})
