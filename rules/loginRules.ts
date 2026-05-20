

export interface LoginExpectation {
  expectedUrlContains: string;
  expectedMessage: string;
  shouldSucceed: boolean;
}

export function getLoginRules(username?: string, password?: string): LoginExpectation {

  if (!username || !password || username.trim() === '' || password.trim() === '') {
    return {
      expectedUrlContains: '/practice-test-login/',
      expectedMessage: 'Your username is invalid!',
      shouldSucceed: false
    };
  }

  // Caso 1: Positive LogIn
  if (username === 'student' && password === 'Password123') {
    return {
      expectedUrlContains: '/logged-in-successfully/',
      expectedMessage: 'Logged In Successfully', 
      shouldSucceed: true
    };
  }

  // Caso 2: Negative username
  if (username !== 'student' && password === 'Password123') {
    return {
      expectedUrlContains: '/practice-test-login/',
      expectedMessage: 'Your username is invalid!',
      shouldSucceed: false
    };
  }

  // Caso 3: Negative password 
  return {
    expectedUrlContains: '/practice-test-login/',
    expectedMessage: 'Your password is invalid!',
    shouldSucceed: false
  };
}