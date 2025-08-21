"use client";

const usernameAllow = /^[a-zA-Z][a-zA-Z0-9]*(?:[a-zA-Z0-9]+[-][a-zA-Z0-9]+)*$/

export function isUsernameOk(username: string) { // inspired by what Grok says twitter uses
  const reservedWords = [
    'about', 'abuse', 'account', 'admin', 'administrator',
    'contact', 'dashboard', 'email', 'help', 'home',
    'legal', 'login', 'logout', 'moderator', 'password',
    'policy', 'privacy', 'profile', 'register', 'root',
    'settings', 'signin', 'signup', 'support', 'system',
    'terms', 'user', 'username'
  ];

  const trimmedUsername = username?.trim();
  const lowerName = trimmedUsername?.toLowerCase()

  return (trimmedUsername &&
    trimmedUsername.length > 3 &&
    trimmedUsername.length < 16 &&
    usernameAllow.test(trimmedUsername) &&
    !reservedWords.includes(lowerName) &&
    lowerName !== `${process.env.ORG_NAME || ""}`.toLowerCase())
}

const displayNameAllow = /^[a-zA-Z0-9,.\\-_;:'"=+()^?! \uD83C-\uDBFF\uDC00-\uDFFF]*$/; // alphanumeric, select symbols and emoji's

export function isDisplayNameOk(displayName: string) {
  const trimmedName = displayName?.trim()

  return (trimmedName &&
    trimmedName.length > 3 &&
    trimmedName.length < 51 &&
    displayNameAllow.test(trimmedName)
  )
}