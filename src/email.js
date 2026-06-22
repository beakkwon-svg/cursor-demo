// RFC 5322 compliant pattern from emailregex.com:
// https://emailregex.com/
// See also Stack Overflow discussion on IP-octet edge cases:
// https://stackoverflow.com/questions/201323/what-is-the-best-regular-expression-for-validating-email-addresses/201378
const RFC5322_EMAIL_REGEX =
  /^(?:[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*|"(?:[\x01-\x08\x0b\x0c\x0e-\x1f\x21\x23-\x5b\x5d-\x7f]|\\[\x01-\x09\x0b\x0c\x0e-\x7f])*")@(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?|\[(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?|[a-z0-9-]*[a-z0-9]:(?:[\x01-\x08\x0b\x0c\x0e-\x1f\x21-\x5a\x53-\x7f]|\\[\x01-\x09\x0b\x0c\x0e-\x7f])+)\])$/i;

function extractEmails(users) {
  return users.map((user) => user.email);
}

function isValidEmail(email) {
  if (typeof email !== 'string' || !email) {
    return false;
  }
  return RFC5322_EMAIL_REGEX.test(email);
}

function getValidEmails(users) {
  return extractEmails(users).filter(isValidEmail);
}

export { extractEmails, isValidEmail, getValidEmails };
