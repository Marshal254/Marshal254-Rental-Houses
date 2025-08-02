// Replace these with your actual Supabase keys
const SUPABASE_URL = "https://fhwcogxmkhxfsrjrkxwz.supabase.co";
const SUPABASE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZod2NvZ3hta2h4ZnNyanJreHd6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTQxNDUzODMsImV4cCI6MjA2OTcyMTM4M30.R0_xRWD1xKKGMvP3dePzUuSv5USYjubLM7Bi4OV75cg";
const supabase = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

// Handle Register
const registerForm = document.getElementById("registerForm");
if (registerForm) {
  registerForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const fullName = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const phone = document.getElementById("phone").value;
    const location = document.getElementById("location").value;
    const password = document.getElementById("password").value;

    const { data, error } = await supabase.auth.signUp({
      email: email,
      password: password
    });

    if (error) {
      alert("❌ Error: " + error.message);
    } else {
      // Store extra info in 'users' table
      await supabase.from('users').insert([{ full_name: fullName, email, phone, location, password }]);
      alert("✅ Registered successfully. Now login.");
      window.location.href = "login.html";
    }
  });
}

// Handle Login
const loginForm = document.getElementById("loginForm");
if (loginForm) {
  loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const email = document.getElementById("loginEmail").value;
    const password = document.getElementById("loginPassword").value;

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password
    });

    if (error) {
      alert("❌ Login failed: " + error.message);
    } else {
      alert("✅ Login successful!");
      // Redirect to properties page or dashboard
      window.location.href = "properties.html";
    }
  });
}