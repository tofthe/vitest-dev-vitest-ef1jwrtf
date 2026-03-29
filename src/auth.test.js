// auth.test.js
import { describe, it, expect } from 'vitest';
import { login } from './auth.js';

describe('TC_LOGIN_001: Verify Login Information', () => {
  
  it('Valid Username and Valid Password', () => {
    const result = login('patient1', 'password123');
    // Expecting successful login view
    expect(result.message).toBe('Patient Adherence List is shown');
  });

  it('Valid Username and Invalid Password', () => {
    const result = login('patient1', 'wrongpass');
    // Expecting the exact error message from your test case
    expect(result.message).toBe('The username and/or password you entered is incorrect');
  });

  it('Invalid Username and Valid Password', () => {
    const result = login('wronguser', 'password123');
    // Expecting the exact error message from your test case
    expect(result.message).toBe('The username and/or password you entered is incorrect');
  });

  it('Invalid Username and Invalid Password', () => {
    const result = login('wronguser', 'wrongpass');
    // Expecting the exact error message from your test case
    expect(result.message).toBe('The username and/or password you entered is incorrect');
  });
  
});