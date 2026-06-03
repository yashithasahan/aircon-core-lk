'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { createClient } from '@/utils/supabase/server'

export async function login(formData: FormData) {
    const supabase = await createClient()

    const email = formData.get('email') as string
    const password = formData.get('password') as string

    console.log("Attempting login for:", email);
    console.log("Supabase URL loaded:", !!process.env.NEXT_PUBLIC_SUPABASE_URL);
    console.log("Supabase Key loaded:", !!(process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY));

    const { error, data } = await supabase.auth.signInWithPassword({
        email,
        password,
    })

    console.log("Auth response data:", JSON.stringify(data));

    if (error) {
        console.error("Login Error Object:", error)
        console.error("Login Error Status:", error.status)
        console.error("Login Error Name:", error.name)
        console.error("Login Error Message:", error.message)
        // Pass the actual error message or a user-friendly mapping
        return redirect(`/login?error=${encodeURIComponent(error.message)}`)
    }

    revalidatePath('/', 'layout')
    redirect('/dashboard')
}
