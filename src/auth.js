// auth.js
export function login(username, password) {
  // Simulating a registered user in the system
  const validUsername = "patient1";
  const validPassword = "password123";

  if (username === validUsername && password === validPassword) {
    return { 
      success: true, 
      message: "Patient Adherence List is shown" 
    };
  } else {
    return { 
      success: false, 
      message: "The username and/or password you entered is incorrect" 
    };
  }
}