import { createClient } from '@/utils/supabase/server'
import { NextResponse } from 'next/server'

export async function GET() {
    const supabase = await createClient()

    // Run the exact query that is failing in getBookings
    const { data: bookings, error } = await supabase
        .from('bookings')
        .select(`
            *,
            agent:agents(name),
            issued_partner:issued_partners(name),
            passengers:booking_passengers(*)
        `, { count: 'exact' })
        .eq('is_deleted', false)
        .limit(5);

    if (error) {
        return NextResponse.json({ 
            success: false, 
            message: "Supabase Schema Error", 
            error: error 
        }, { status: 500 })
    }

    return NextResponse.json({
        success: true,
        count: bookings?.length || 0,
        data: bookings
    })
}
