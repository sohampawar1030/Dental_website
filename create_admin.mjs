import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://uueotvefesyhhzasjroe.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InV1ZW90dmVmZXN5aGh6YXNqcm9lIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODE1OTI3MjQsImV4cCI6MjA5NzE2ODcyNH0.tg8D9rV1qjqS_TDVo_xGJgNt0A5eCgeDOzu3xQS4Pt8';

const supabase = createClient(supabaseUrl, supabaseKey);

async function createAdmin() {
  console.log('Attempting to create admin user...');
  const { data, error } = await supabase.auth.signUp({
    email: 'admin3236@gmail.com',
    password: 'admin3236',
    options: {
      data: {
        full_name: 'Admin Shubham',
        phone: ''
      }
    }
  });

  if (error) {
    console.error('Error creating admin:', error.message);
  } else {
    console.log('Admin user created successfully:', data.user.id);
  }
}

createAdmin();
