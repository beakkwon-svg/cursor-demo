import { test } from 'node:test';
import assert from 'node:assert/strict';
import { extractEmails, isValidEmail, getValidEmails } from './email.js';

test('extractEmails returns email strings from users', () => {
  const users = [
    { name: 'Alice', email: 'alice@example.com' },
    { name: 'Bob', email: 'bob@example.com' },
  ];

  assert.deepEqual(extractEmails(users), ['alice@example.com', 'bob@example.com']);
});

test('isValidEmail accepts valid addresses and rejects invalid ones', () => {
  assert.equal(isValidEmail('alice@example.com'), true);
  assert.equal(isValidEmail('not-an-email'), false);
  assert.equal(isValidEmail('test@test..com'), false);
  assert.equal(isValidEmail('user@domain'), false);
  assert.equal(isValidEmail(''), false);
  assert.equal(isValidEmail(null), false);
});

test('getValidEmails returns only valid email addresses', () => {
  const users = [
    { name: 'Alice', email: 'alice@example.com' },
    { name: 'Bob', email: 'invalid-email' },
    { name: 'Carol', email: 'carol@example.org' },
    { name: 'Dan', email: 'test@test..com' },
    { name: 'Eve', email: null },
    { name: 'Frank' },
    { name: 'Grace', email: 'user@domain' },
  ];

  const result = getValidEmails(users);

  assert.deepEqual(result, ['alice@example.com', 'carol@example.org']);
  assert.ok(result.every(isValidEmail));
});
