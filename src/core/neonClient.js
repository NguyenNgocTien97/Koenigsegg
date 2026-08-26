import { neon } from '@neondatabase/serverless';

const NEON_URL = 'postgresql://neondb_owner:npg_KXLHlr6qgdM3@ep-wispy-morning-aykj4jcl.c-5.us-east-2.aws.neon.tech/neondb?sslmode=require';
export const sql = neon(NEON_URL, { disableWarningInBrowsers: true });

// --- 1. CARS DATA ---
export async function fetchCars() {
    try {
        const rows = await sql`
            SELECT id, model, year, color, engine, stock, image_urls, price, description, created_at
            FROM public.cars
            ORDER BY id ASC
        `;
        return rows;
    } catch (error) {
        console.error('Error fetching cars from Neon DB:', error);
        return [];
    }
}

export async function fetchCarById(id) {
    try {
        const rows = await sql`
            SELECT id, model, year, color, engine, stock, image_urls, price, description, created_at
            FROM public.cars
            WHERE id = ${id}
        `;
        return rows.length > 0 ? rows[0] : null;
    } catch (error) {
        console.error('Error fetching car by ID from Neon DB:', error);
        return null;
    }
}

export async function insertCar(carData) {
    try {
        const { model, year, color, engine, stock, image_urls, price, description } = carData;
        const result = await sql`
            INSERT INTO public.cars (model, year, color, engine, stock, image_urls, price, description)
            VALUES (${model}, ${year}, ${color}, ${engine}, ${stock}, ${JSON.stringify(image_urls)}, ${price || null}, ${description || null})
            RETURNING id
        `;
        return result[0];
    } catch (error) {
        console.error('Error inserting car to Neon DB:', error);
        throw error;
    }
}

export async function updateCar(id, carData) {
    try {
        const { model, year, color, engine, stock, image_urls, price, description } = carData;
        const result = await sql`
            UPDATE public.cars 
            SET model = ${model}, 
                year = ${year}, 
                color = ${color}, 
                engine = ${engine}, 
                stock = ${stock}, 
                image_urls = ${JSON.stringify(image_urls)},
                price = ${price || null},
                description = ${description || null}
            WHERE id = ${id}
            RETURNING id
        `;
        return result[0];
    } catch (error) {
        console.error('Error updating car in Neon DB:', error);
        throw error;
    }
}

export async function deleteCar(id) {
    try {
        await sql`
            DELETE FROM public.cars
            WHERE id = ${id}
        `;
        return true;
    } catch (error) {
        console.error('Error deleting car from Neon DB:', error);
        throw error;
    }
}

// --- 2. BOOKINGS ---
export async function createBooking(fullName, email, phoneNumber, preferredDate, message, carId) {
    try {
        await sql`
            INSERT INTO public.bookings (customer_name, customer_email, phone_number, preferred_date, message, car_id)
            VALUES (${fullName}, ${email}, ${phoneNumber}, ${preferredDate}, ${message}, ${carId ? String(carId) : null})
        `;
        return true;
    } catch (error) {
        console.error('Error saving booking to Neon DB:', error);
        throw error;
    }
}

export async function syncBookingToNeon(payload) {
    const { customer_name, customer_email, phone_number, booking_date, notes, car_id } = payload;
    return await createBooking(customer_name, customer_email, phone_number, booking_date, notes, car_id);
}

// --- 3. AUTHENTICATION (NEON DB) ---
const AUTH_KEY = 'koenigsegg_user_session';

export async function signUpUser(email, password) {
    try {
        // Check if email already exists
        const existing = await sql`
            SELECT id FROM public.users WHERE LOWER(email) = LOWER(${email})
        `;
        if (existing.length > 0) {
            throw new Error('An account with this email address already exists.');
        }

        const result = await sql`
            INSERT INTO public.users (email, password)
            VALUES (${email}, ${password})
            RETURNING id, email, created_at
        `;

        if (result.length > 0) {
            const user = { id: result[0].id, email: result[0].email };
            localStorage.setItem(AUTH_KEY, JSON.stringify(user));
            // Trigger storage change listener
            window.dispatchEvent(new Event('authChange'));
            return user;
        }
        throw new Error('Failed to create account.');
    } catch (error) {
        console.error('Registration Error (Neon DB):', error);
        throw error;
    }
}

export async function signInUser(email, password) {
    try {
        const rows = await sql`
            SELECT id, email, password FROM public.users 
            WHERE LOWER(email) = LOWER(${email}) AND password = ${password}
        `;

        if (rows.length === 0) {
            throw new Error('Invalid email address or password.');
        }

        const user = { id: rows[0].id, email: rows[0].email };
        localStorage.setItem(AUTH_KEY, JSON.stringify(user));
        window.dispatchEvent(new Event('authChange'));
        return user;
    } catch (error) {
        console.error('Login Error (Neon DB):', error);
        throw error;
    }
}

export function getCurrentUser() {
    try {
        const data = localStorage.getItem(AUTH_KEY);
        return data ? JSON.parse(data) : null;
    } catch (e) {
        return null;
    }
}

export function signOutUser() {
    localStorage.removeItem(AUTH_KEY);
    window.dispatchEvent(new Event('authChange'));
}

// --- 3. BOOKINGS DATA ---
export async function getBookings() {
    try {
        const rows = await sql`
            SELECT id, customer_name, customer_email, phone_number, preferred_date, message, car_id, status, created_at
            FROM public.bookings
            ORDER BY created_at DESC
        `;
        return rows;
    } catch (error) {
        console.error('Error fetching bookings from Neon DB:', error);
        return [];
    }
}

export async function updateBookingStatus(id, status) {
    try {
        await sql`
            UPDATE public.bookings 
            SET status = ${status}
            WHERE id = ${id}
        `;
        return true;
    } catch (error) {
        console.error('Error updating booking status in Neon DB:', error);
        throw error;
    }
}

// --- 4. REVIEWS & RATINGS (NEON DB) ---
const INITIAL_SEED_REVIEWS = [
    {
        owner_name: "Lord Alexander V.",
        owner_title: "Collector & Entrepreneur",
        location: "Geneva, Switzerland",
        car_model: "Jesko Attack",
        chassis_number: "Chassis #7280",
        is_verified_owner: true,
        avatar_url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200",
        comment: "Được làm việc trực tiếp với đội ngũ Bespoke của Koenigsegg để tùy biến khối động cơ V8 1,600 mã lực là một trải nghiệm độc bản không thể tìm thấy ở bất kỳ hãng siêu xe nào khác.",
        overall_rating: 5,
        performance_rating: 5,
        bespoke_rating: 5,
        handling_rating: 5
    },
    {
        owner_name: "Marcus Sterling",
        owner_title: "Venture Capital Partner",
        location: "Beverly Hills, USA",
        car_model: "Gemera HV8",
        chassis_number: "Chassis #7301",
        is_verified_owner: true,
        avatar_url: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200",
        comment: "Gemera vừa là chiếc Hypercar 4 chỗ tăng tốc 0-100km/h trong 1.9s vừa có sự tiện nghi đỉnh cao cho gia đình. Đây thực sự là kiệt tác kỹ thuật vượt xa thời đại.",
        overall_rating: 5,
        performance_rating: 5,
        bespoke_rating: 5,
        handling_rating: 4
    },
    {
        owner_name: "Hiroshi Tanaka",
        owner_title: "Technology Founder",
        location: "Tokyo, Japan",
        car_model: "CC850 Manual",
        chassis_number: "Chassis #7250",
        is_verified_owner: true,
        avatar_url: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200",
        comment: "Cần số gạt tay hở ESS kết hợp hộp số 9 cấp Light Speed mang lại cảm giác lái chân thật đến kinh ngạc. Koenigsegg đã định nghĩa lại khái niệm về siêu xe số sàn.",
        overall_rating: 5,
        performance_rating: 5,
        bespoke_rating: 4,
        handling_rating: 5
    },
    {
        owner_name: "Prince Mansour Al-Saud",
        owner_title: "Royal Collector",
        location: "Riyadh, Saudi Arabia",
        car_model: "Regera Ghost",
        chassis_number: "Chassis #7195",
        is_verified_owner: true,
        avatar_url: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=200",
        comment: "Công nghệ Koenigsegg Direct Drive (KDD) loại bỏ hoàn toàn hộp số truyền thống mang lại sự mượt mà không tưởng ở tốc độ trên 400km/h.",
        overall_rating: 5,
        performance_rating: 5,
        bespoke_rating: 5,
        handling_rating: 4
    }
];

export async function ensureReviewsTable() {
    try {
        await sql`
            CREATE TABLE IF NOT EXISTS public.reviews (
                id SERIAL PRIMARY KEY,
                car_id INT,
                car_model VARCHAR(100) DEFAULT 'Jesko',
                owner_name VARCHAR(100) NOT NULL,
                owner_title VARCHAR(100) DEFAULT 'VIP Collector',
                location VARCHAR(100) DEFAULT 'Global',
                chassis_number VARCHAR(50) NOT NULL,
                is_verified_owner BOOLEAN DEFAULT TRUE,
                avatar_url TEXT,
                comment TEXT NOT NULL,
                overall_rating INT DEFAULT 5,
                performance_rating INT DEFAULT 5,
                bespoke_rating INT DEFAULT 5,
                handling_rating INT DEFAULT 5,
                created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
            )
        `;

        const countRes = await sql`SELECT COUNT(*) as count FROM public.reviews`;
        if (parseInt(countRes[0].count) === 0) {
            for (const r of INITIAL_SEED_REVIEWS) {
                await sql`
                    INSERT INTO public.reviews 
                    (car_model, owner_name, owner_title, location, chassis_number, is_verified_owner, avatar_url, comment, overall_rating, performance_rating, bespoke_rating, handling_rating)
                    VALUES 
                    (${r.car_model}, ${r.owner_name}, ${r.owner_title}, ${r.location}, ${r.chassis_number}, ${r.is_verified_owner}, ${r.avatar_url}, ${r.comment}, ${r.overall_rating}, ${r.performance_rating}, ${r.bespoke_rating}, ${r.handling_rating})
                `;
            }
        }
    } catch (error) {
        console.error('Error ensuring reviews table in Neon DB:', error);
    }
}

export async function fetchReviews(modelFilter = null) {
    try {
        await ensureReviewsTable();
        if (modelFilter && modelFilter !== 'ALL') {
            const rows = await sql`
                SELECT * FROM public.reviews
                WHERE LOWER(car_model) LIKE LOWER(${'%' + modelFilter + '%'})
                ORDER BY created_at DESC
            `;
            return rows;
        }
        const rows = await sql`
            SELECT * FROM public.reviews
            ORDER BY created_at DESC
        `;
        return rows;
    } catch (error) {
        console.error('Error fetching reviews from Neon DB:', error);
        return [];
    }
}

export async function createReview(reviewData) {
    try {
        await ensureReviewsTable();
        const {
            carId, carModel, ownerName, ownerTitle, location,
            chassisNumber, avatarUrl, comment,
            overallRating, performanceRating, bespokeRating, handlingRating
        } = reviewData;

        const defaultAvatar = "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200";

        const result = await sql`
            INSERT INTO public.reviews 
            (car_id, car_model, owner_name, owner_title, location, chassis_number, is_verified_owner, avatar_url, comment, overall_rating, performance_rating, bespoke_rating, handling_rating)
            VALUES 
            (${carId || null}, ${carModel || 'Koenigsegg Hypercar'}, ${ownerName}, ${ownerTitle || 'VIP Owner'}, ${location || 'Global'}, ${chassisNumber || 'Chassis Verified'}, true, ${avatarUrl || defaultAvatar}, ${comment}, ${overallRating || 5}, ${performanceRating || 5}, ${bespokeRating || 5}, ${handlingRating || 5})
            RETURNING *
        `;
        return result[0];
    } catch (error) {
        console.error('Error creating review in Neon DB:', error);
        throw error;
    }
}

