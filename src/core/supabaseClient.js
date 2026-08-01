import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://gmwkmicgblrklzqrirnu.supabase.co';
const supabaseKey = 'sb_publishable_1QffJL5xMo_IWLMBW07FNQ_gAGupWWG';

export const supabase = createClient(supabaseUrl, supabaseKey);

// 1. Fetch cars list
export async function fetchCars() {
    const { data, error } = await supabase
        .from('cars')
        .select('*')
        .order('created_at', { ascending: false });
    if (error) {
        console.error('Error fetching cars:', error);
        return [];
    }
    return data;
}

// 2. Consolidated Booking function (Supabase)
export async function createBooking(fullName, email, phoneNumber, preferredDate, message, carId) {
    const { data, error } = await supabase
        .from('bookings')
        .insert([
            { 
                customer_name: fullName, 
                customer_email: email, 
                phone_number: phoneNumber, 
                preferred_date: preferredDate, 
                message: message, 
                car_id: carId || null 
            }
        ]);
        
    if (error) {
        console.error('Error saving booking to Supabase:', error);
        throw error;
    }
    return data;
}
