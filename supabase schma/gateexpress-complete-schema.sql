-- GateExpress Logistics - Complete Database Schema for Supabase
-- نظام قاعدة بيانات شامل ومحسن لشركة GateExpress للتوصيل
-- Created: August 2025

-- Enable necessary extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "postgis" CASCADE;

-- ================================================
-- Core Tables
-- ================================================

-- Users table (العملاء والسائقين والإدارة)
CREATE TABLE IF NOT EXISTS users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    full_name VARCHAR(255) NOT NULL,
    phone VARCHAR(20) NOT NULL,
    address TEXT NOT NULL,
    city VARCHAR(100) NOT NULL,
    postal_code VARCHAR(10),
    national_id VARCHAR(20),
    user_type VARCHAR(20) CHECK (user_type IN ('CLIENT', 'DRIVER', 'ADMIN', 'WAREHOUSE_MANAGER')) NOT NULL,
    status VARCHAR(20) CHECK (status IN ('ACTIVE', 'INACTIVE', 'PENDING', 'SUSPENDED', 'BANNED')) DEFAULT 'PENDING',
    profile_image_url TEXT,
    date_of_birth DATE,
    gender VARCHAR(10) CHECK (gender IN ('MALE', 'FEMALE')),
    
    -- Driver specific fields
    license_number VARCHAR(50),
    license_expiry DATE,
    license_category VARCHAR(10), -- B, C, D, etc.
    vehicle_type VARCHAR(50),
    vehicle_plate VARCHAR(20),
    vehicle_model VARCHAR(100),
    vehicle_year INTEGER,
    vehicle_color VARCHAR(30),
    bank_account VARCHAR(50),
    rib VARCHAR(24), -- RIB marocain
    emergency_contact VARCHAR(255),
    emergency_phone VARCHAR(20),
    rating DECIMAL(3,2) DEFAULT 0.0,
    total_deliveries INTEGER DEFAULT 0,
    is_available BOOLEAN DEFAULT false,
    current_location GEOGRAPHY(POINT, 4326),
    
    -- Security
    email_verified BOOLEAN DEFAULT false,
    phone_verified BOOLEAN DEFAULT false,
    two_factor_enabled BOOLEAN DEFAULT false,
    
    -- Timestamps
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    last_login TIMESTAMP WITH TIME ZONE,
    email_verified_at TIMESTAMP WITH TIME ZONE,
    phone_verified_at TIMESTAMP WITH TIME ZONE
);

-- Companies table (للعملاء المؤسسيين)
CREATE TABLE IF NOT EXISTS companies (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(255) NOT NULL,
    trade_register VARCHAR(50),
    tax_id VARCHAR(50),
    industry VARCHAR(100),
    address TEXT NOT NULL,
    city VARCHAR(100) NOT NULL,
    postal_code VARCHAR(10),
    phone VARCHAR(20) NOT NULL,
    email VARCHAR(255),
    website VARCHAR(255),
    contact_person VARCHAR(255),
    contact_phone VARCHAR(20),
    credit_limit DECIMAL(12,2) DEFAULT 0,
    payment_terms INTEGER DEFAULT 30, -- days
    discount_rate DECIMAL(5,2) DEFAULT 0,
    status VARCHAR(20) CHECK (status IN ('ACTIVE', 'INACTIVE', 'SUSPENDED')) DEFAULT 'ACTIVE',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- User-Company relationship (ربط العملاء بالشركات)
CREATE TABLE IF NOT EXISTS user_companies (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    company_id UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
    role VARCHAR(50) NOT NULL, -- 'ADMIN', 'MANAGER', 'USER'
    is_primary BOOLEAN DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(user_id, company_id)
);

-- Storage Zones/Warehouses (المستودعات)
CREATE TABLE IF NOT EXISTS storage_zones (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    code VARCHAR(20) UNIQUE NOT NULL,
    name VARCHAR(255) NOT NULL,
    address TEXT NOT NULL,
    city VARCHAR(100) NOT NULL,
    postal_code VARCHAR(10),
    location GEOGRAPHY(POINT, 4326),
    capacity INTEGER NOT NULL,
    current_load INTEGER DEFAULT 0,
    area_sqm DECIMAL(10,2), -- مساحة المستودع
    temperature_controlled BOOLEAN DEFAULT FALSE,
    min_temperature DECIMAL(5,2),
    max_temperature DECIMAL(5,2),
    security_level VARCHAR(20) CHECK (security_level IN ('LOW', 'MEDIUM', 'HIGH', 'MAXIMUM')) DEFAULT 'MEDIUM',
    manager_id UUID REFERENCES users(id) ON DELETE SET NULL,
    operating_hours JSONB, -- {"monday": {"open": "08:00", "close": "18:00"}, ...}
    contact_phone VARCHAR(20),
    status VARCHAR(20) CHECK (status IN ('ACTIVE', 'INACTIVE', 'MAINTENANCE')) DEFAULT 'ACTIVE',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Package Categories (فئات الطرود)
CREATE TABLE IF NOT EXISTS package_categories (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(100) NOT NULL,
    name_ar VARCHAR(100) NOT NULL,
    description TEXT,
    base_price DECIMAL(10,2) NOT NULL,
    price_per_kg DECIMAL(10,2) NOT NULL,
    max_weight DECIMAL(10,2),
    max_dimensions VARCHAR(50), -- "L x W x H"
    special_handling BOOLEAN DEFAULT false,
    fragile BOOLEAN DEFAULT false,
    hazardous BOOLEAN DEFAULT false,
    temperature_sensitive BOOLEAN DEFAULT false,
    icon_url TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Packages table (الطرود)
CREATE TABLE IF NOT EXISTS packages (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tracking_number VARCHAR(50) UNIQUE NOT NULL,
    
    -- Sender information
    sender_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    sender_company_id UUID REFERENCES companies(id) ON DELETE SET NULL,
    
    -- Receiver information
    receiver_name VARCHAR(255) NOT NULL,
    receiver_phone VARCHAR(20) NOT NULL,
    receiver_email VARCHAR(255),
    receiver_address TEXT NOT NULL,
    receiver_city VARCHAR(100) NOT NULL,
    receiver_postal_code VARCHAR(10),
    receiver_location GEOGRAPHY(POINT, 4326),
    
    -- Package details
    package_category_id UUID REFERENCES package_categories(id) ON DELETE SET NULL,
    package_type VARCHAR(100) NOT NULL,
    content_description TEXT NOT NULL,
    weight DECIMAL(10,2) NOT NULL,
    length DECIMAL(8,2),
    width DECIMAL(8,2),
    height DECIMAL(8,2),
    volume DECIMAL(10,3), -- calculated field
    declared_value DECIMAL(12,2),
    insurance_value DECIMAL(12,2),
    
    -- Pickup information
    pickup_address TEXT NOT NULL,
    pickup_city VARCHAR(100) NOT NULL,
    pickup_postal_code VARCHAR(10),
    pickup_location GEOGRAPHY(POINT, 4326),
    pickup_date TIMESTAMP WITH TIME ZONE NOT NULL,
    pickup_time_slot VARCHAR(20), -- "09:00-12:00"
    
    -- Delivery information
    delivery_date TIMESTAMP WITH TIME ZONE,
    estimated_delivery TIMESTAMP WITH TIME ZONE,
    delivery_time_slot VARCHAR(20),
    
    -- Status and tracking
    status VARCHAR(20) CHECK (status IN ('PENDING', 'CONFIRMED', 'PICKED_UP', 'IN_WAREHOUSE', 'IN_TRANSIT', 'OUT_FOR_DELIVERY', 'DELIVERED', 'CANCELLED', 'RETURNED', 'LOST', 'DAMAGED')) DEFAULT 'PENDING',
    driver_id UUID REFERENCES users(id) ON DELETE SET NULL,
    storage_zone_id UUID REFERENCES storage_zones(id) ON DELETE SET NULL,
    
    -- Special requirements
    special_instructions TEXT,
    fragile BOOLEAN DEFAULT false,
    signature_required BOOLEAN DEFAULT false,
    id_verification_required BOOLEAN DEFAULT false,
    photo_proof_required BOOLEAN DEFAULT true,
    
    -- Pricing
    base_price DECIMAL(10,2) NOT NULL,
    weight_price DECIMAL(10,2) DEFAULT 0,
    distance_price DECIMAL(10,2) DEFAULT 0,
    special_handling_price DECIMAL(10,2) DEFAULT 0,
    insurance_price DECIMAL(10,2) DEFAULT 0,
    total_price DECIMAL(10,2) NOT NULL,
    currency VARCHAR(3) DEFAULT 'MAD',
    
    -- Payment
    payment_method VARCHAR(20) CHECK (payment_method IN ('CASH', 'CARD', 'TRANSFER', 'CREDIT')) DEFAULT 'CASH',
    payment_status VARCHAR(20) CHECK (payment_status IN ('PENDING', 'PAID', 'REFUNDED', 'CANCELLED')) DEFAULT 'PENDING',
    cod_amount DECIMAL(10,2) DEFAULT 0, -- Cash on Delivery
    
    -- Metadata
    priority VARCHAR(10) CHECK (priority IN ('LOW', 'NORMAL', 'HIGH', 'URGENT')) DEFAULT 'NORMAL',
    service_type VARCHAR(20) CHECK (service_type IN ('STANDARD', 'EXPRESS', 'SAME_DAY', 'NEXT_DAY')) DEFAULT 'STANDARD',
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Package Status History (تاريخ حالة الطرد)
CREATE TABLE IF NOT EXISTS package_status_history (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    package_id UUID NOT NULL REFERENCES packages(id) ON DELETE CASCADE,
    status VARCHAR(20) NOT NULL,
    location VARCHAR(255),
    coordinates GEOGRAPHY(POINT, 4326),
    notes TEXT,
    user_id UUID REFERENCES users(id) ON DELETE SET NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Delivery Routes (مسارات التوصيل)
CREATE TABLE IF NOT EXISTS delivery_routes (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(255) NOT NULL,
    driver_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    vehicle_plate VARCHAR(20),
    route_date DATE NOT NULL,
    start_time TIMESTAMP WITH TIME ZONE,
    end_time TIMESTAMP WITH TIME ZONE,
    start_location GEOGRAPHY(POINT, 4326),
    end_location GEOGRAPHY(POINT, 4326),
    total_distance DECIMAL(10,2), -- in kilometers
    estimated_duration INTEGER, -- in minutes
    actual_duration INTEGER,
    status VARCHAR(20) CHECK (status IN ('PLANNED', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED')) DEFAULT 'PLANNED',
    notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Route Packages (ربط الطرود بالمسارات)
CREATE TABLE IF NOT EXISTS route_packages (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    route_id UUID NOT NULL REFERENCES delivery_routes(id) ON DELETE CASCADE,
    package_id UUID NOT NULL REFERENCES packages(id) ON DELETE CASCADE,
    sequence_order INTEGER NOT NULL,
    estimated_arrival TIMESTAMP WITH TIME ZONE,
    actual_arrival TIMESTAMP WITH TIME ZONE,
    delivery_status VARCHAR(20) CHECK (delivery_status IN ('PENDING', 'ATTEMPTED', 'DELIVERED', 'FAILED')) DEFAULT 'PENDING',
    delivery_notes TEXT,
    delivery_proof TEXT, -- URL to proof image
    signature_image TEXT, -- URL to signature image
    recipient_name VARCHAR(255),
    recipient_id_number VARCHAR(20),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Delivery Attempts (محاولات التوصيل)
CREATE TABLE IF NOT EXISTS delivery_attempts (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    package_id UUID NOT NULL REFERENCES packages(id) ON DELETE CASCADE,
    driver_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    attempt_number INTEGER NOT NULL,
    attempt_date TIMESTAMP WITH TIME ZONE NOT NULL,
    status VARCHAR(20) CHECK (status IN ('SUCCESSFUL', 'FAILED', 'RESCHEDULED')) NOT NULL,
    failure_reason VARCHAR(100),
    notes TEXT,
    location GEOGRAPHY(POINT, 4326),
    proof_images TEXT[], -- Array of image URLs
    next_attempt_date TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Customer Feedback (آراء العملاء)
CREATE TABLE IF NOT EXISTS customer_feedback (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    package_id UUID NOT NULL REFERENCES packages(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    driver_id UUID REFERENCES users(id) ON DELETE SET NULL,
    rating INTEGER CHECK (rating >= 1 AND rating <= 5) NOT NULL,
    service_rating INTEGER CHECK (service_rating >= 1 AND service_rating <= 5),
    delivery_speed_rating INTEGER CHECK (delivery_speed_rating >= 1 AND delivery_speed_rating <= 5),
    packaging_rating INTEGER CHECK (packaging_rating >= 1 AND packaging_rating <= 5),
    comments TEXT,
    would_recommend BOOLEAN,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Notifications table (الإشعارات)
CREATE TABLE IF NOT EXISTS notifications (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    title VARCHAR(255) NOT NULL,
    message TEXT NOT NULL,
    type VARCHAR(20) CHECK (type IN ('INFO', 'WARNING', 'ERROR', 'SUCCESS', 'DELIVERY_UPDATE', 'PAYMENT', 'PROMOTION')) DEFAULT 'INFO',
    priority VARCHAR(10) CHECK (priority IN ('LOW', 'MEDIUM', 'HIGH')) DEFAULT 'MEDIUM',
    is_read BOOLEAN DEFAULT FALSE,
    action_url TEXT,
    expires_at TIMESTAMP WITH TIME ZONE,
    sent_via VARCHAR(20) CHECK (sent_via IN ('APP', 'EMAIL', 'SMS', 'PUSH')) DEFAULT 'APP',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Payment Transactions (المعاملات المالية)
CREATE TABLE IF NOT EXISTS payment_transactions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    transaction_number VARCHAR(50) UNIQUE NOT NULL,
    package_id UUID REFERENCES packages(id) ON DELETE SET NULL,
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    company_id UUID REFERENCES companies(id) ON DELETE SET NULL,
    
    amount DECIMAL(12,2) NOT NULL,
    currency VARCHAR(3) DEFAULT 'MAD',
    transaction_type VARCHAR(20) CHECK (transaction_type IN ('PAYMENT', 'REFUND', 'COD', 'CREDIT')) NOT NULL,
    payment_method VARCHAR(20) CHECK (payment_method IN ('CASH', 'CARD', 'BANK_TRANSFER', 'MOBILE_PAYMENT', 'CREDIT')) NOT NULL,
    
    status VARCHAR(20) CHECK (status IN ('PENDING', 'PROCESSING', 'COMPLETED', 'FAILED', 'CANCELLED', 'REFUNDED')) DEFAULT 'PENDING',
    
    -- Payment gateway details
    gateway_name VARCHAR(50),
    gateway_transaction_id VARCHAR(100),
    gateway_response JSONB,
    
    -- References
    reference_number VARCHAR(100),
    description TEXT,
    notes TEXT,
    
    processed_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Pricing Rules (قواعد التسعير)
CREATE TABLE IF NOT EXISTS pricing_rules (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(255) NOT NULL,
    rule_type VARCHAR(20) CHECK (rule_type IN ('WEIGHT', 'DISTANCE', 'ZONE', 'SERVICE', 'CATEGORY')) NOT NULL,
    
    -- Conditions
    min_weight DECIMAL(10,2),
    max_weight DECIMAL(10,2),
    min_distance DECIMAL(10,2),
    max_distance DECIMAL(10,2),
    source_city VARCHAR(100),
    destination_city VARCHAR(100),
    service_type VARCHAR(20),
    category_id UUID REFERENCES package_categories(id) ON DELETE CASCADE,
    
    -- Pricing
    base_price DECIMAL(10,2) NOT NULL,
    price_per_unit DECIMAL(10,2) DEFAULT 0,
    minimum_charge DECIMAL(10,2),
    maximum_charge DECIMAL(10,2),
    
    -- Validity
    valid_from DATE NOT NULL,
    valid_to DATE,
    is_active BOOLEAN DEFAULT true,
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Promotions and Discounts (العروض والخصومات)
CREATE TABLE IF NOT EXISTS promotions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    code VARCHAR(50) UNIQUE NOT NULL,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    
    discount_type VARCHAR(20) CHECK (discount_type IN ('PERCENTAGE', 'FIXED_AMOUNT', 'FREE_SHIPPING')) NOT NULL,
    discount_value DECIMAL(10,2) NOT NULL,
    max_discount_amount DECIMAL(10,2),
    
    min_order_amount DECIMAL(10,2),
    max_uses INTEGER,
    used_count INTEGER DEFAULT 0,
    uses_per_user INTEGER DEFAULT 1,
    
    valid_from TIMESTAMP WITH TIME ZONE NOT NULL,
    valid_to TIMESTAMP WITH TIME ZONE NOT NULL,
    is_active BOOLEAN DEFAULT true,
    
    -- Conditions
    applicable_cities TEXT[],
    applicable_categories UUID[],
    new_customers_only BOOLEAN DEFAULT false,
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Promotion Usage (استخدام العروض)
CREATE TABLE IF NOT EXISTS promotion_usage (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    promotion_id UUID NOT NULL REFERENCES promotions(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    package_id UUID NOT NULL REFERENCES packages(id) ON DELETE CASCADE,
    discount_amount DECIMAL(10,2) NOT NULL,
    used_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- System Settings table (إعدادات النظام)
CREATE TABLE IF NOT EXISTS system_settings (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    category VARCHAR(50) NOT NULL,
    key VARCHAR(100) NOT NULL,
    value TEXT NOT NULL,
    data_type VARCHAR(20) CHECK (data_type IN ('STRING', 'INTEGER', 'DECIMAL', 'BOOLEAN', 'JSON')) DEFAULT 'STRING',
    description TEXT,
    is_public BOOLEAN DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(category, key)
);

-- Audit Logs table (سجل المراجعة)
CREATE TABLE IF NOT EXISTS audit_logs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id) ON DELETE SET NULL,
    action VARCHAR(100) NOT NULL,
    entity_type VARCHAR(50) NOT NULL,
    entity_id UUID NOT NULL,
    old_values JSONB,
    new_values JSONB,
    ip_address INET,
    user_agent TEXT,
    session_id VARCHAR(100),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ================================================
-- Indexes for Performance
-- ================================================

-- Users indexes
CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
CREATE INDEX IF NOT EXISTS idx_users_phone ON users(phone);
CREATE INDEX IF NOT EXISTS idx_users_user_type ON users(user_type);
CREATE INDEX IF NOT EXISTS idx_users_status ON users(status);
CREATE INDEX IF NOT EXISTS idx_users_city ON users(city);
CREATE INDEX IF NOT EXISTS idx_users_location ON users USING GIST(current_location);

-- Companies indexes
CREATE INDEX IF NOT EXISTS idx_companies_name ON companies(name);
CREATE INDEX IF NOT EXISTS idx_companies_city ON companies(city);

-- Packages indexes
CREATE INDEX IF NOT EXISTS idx_packages_tracking_number ON packages(tracking_number);
CREATE INDEX IF NOT EXISTS idx_packages_sender_id ON packages(sender_id);
CREATE INDEX IF NOT EXISTS idx_packages_driver_id ON packages(driver_id);
CREATE INDEX IF NOT EXISTS idx_packages_status ON packages(status);
CREATE INDEX IF NOT EXISTS idx_packages_pickup_date ON packages(pickup_date);
CREATE INDEX IF NOT EXISTS idx_packages_delivery_date ON packages(delivery_date);
CREATE INDEX IF NOT EXISTS idx_packages_receiver_city ON packages(receiver_city);
CREATE INDEX IF NOT EXISTS idx_packages_pickup_city ON packages(pickup_city);
CREATE INDEX IF NOT EXISTS idx_packages_service_type ON packages(service_type);
CREATE INDEX IF NOT EXISTS idx_packages_created_at ON packages(created_at);

-- Geospatial indexes
CREATE INDEX IF NOT EXISTS idx_packages_pickup_location ON packages USING GIST(pickup_location);
CREATE INDEX IF NOT EXISTS idx_packages_receiver_location ON packages USING GIST(receiver_location);
CREATE INDEX IF NOT EXISTS idx_storage_zones_location ON storage_zones USING GIST(location);

-- Route indexes
CREATE INDEX IF NOT EXISTS idx_delivery_routes_driver_id ON delivery_routes(driver_id);
CREATE INDEX IF NOT EXISTS idx_delivery_routes_date ON delivery_routes(route_date);
CREATE INDEX IF NOT EXISTS idx_route_packages_route_id ON route_packages(route_id);
CREATE INDEX IF NOT EXISTS idx_route_packages_package_id ON route_packages(package_id);

-- Notification indexes
CREATE INDEX IF NOT EXISTS idx_notifications_user_id ON notifications(user_id);
CREATE INDEX IF NOT EXISTS idx_notifications_is_read ON notifications(is_read);
CREATE INDEX IF NOT EXISTS idx_notifications_type ON notifications(type);
CREATE INDEX IF NOT EXISTS idx_notifications_created_at ON notifications(created_at);

-- Payment indexes
CREATE INDEX IF NOT EXISTS idx_payment_transactions_user_id ON payment_transactions(user_id);
CREATE INDEX IF NOT EXISTS idx_payment_transactions_package_id ON payment_transactions(package_id);
CREATE INDEX IF NOT EXISTS idx_payment_transactions_status ON payment_transactions(status);
CREATE INDEX IF NOT EXISTS idx_payment_transactions_created_at ON payment_transactions(created_at);

-- Audit logs indexes
CREATE INDEX IF NOT EXISTS idx_audit_logs_user_id ON audit_logs(user_id);
CREATE INDEX IF NOT EXISTS idx_audit_logs_entity_type ON audit_logs(entity_type);
CREATE INDEX IF NOT EXISTS idx_audit_logs_entity_id ON audit_logs(entity_id);
CREATE INDEX IF NOT EXISTS idx_audit_logs_created_at ON audit_logs(created_at);

-- ================================================
-- Functions and Triggers
-- ================================================

-- Function to generate tracking numbers
CREATE OR REPLACE FUNCTION generate_tracking_number()
RETURNS VARCHAR(50) AS $$
DECLARE
    prefix VARCHAR(2) := 'GX';
    year_part VARCHAR(4);
    day_part VARCHAR(3);
    time_part VARCHAR(6);
    random_part VARCHAR(4);
    tracking_num VARCHAR(50);
    exists_check INTEGER;
BEGIN
    year_part := EXTRACT(YEAR FROM NOW())::text;
    day_part := LPAD(EXTRACT(DOY FROM NOW())::text, 3, '0');
    time_part := LPAD(EXTRACT(HOUR FROM NOW())::text, 2, '0') || 
                 LPAD(EXTRACT(MINUTE FROM NOW())::text, 2, '0') ||
                 LPAD(EXTRACT(SECOND FROM NOW())::text, 2, '0');
    
    LOOP
        random_part := LPAD((RANDOM() * 9999)::integer::text, 4, '0');
        tracking_num := prefix || year_part || day_part || time_part || random_part;
        
        SELECT COUNT(*) INTO exists_check 
        FROM packages 
        WHERE tracking_number = tracking_num;
        
        EXIT WHEN exists_check = 0;
    END LOOP;
    
    RETURN tracking_num;
END;
$$ LANGUAGE plpgsql;

-- Function to calculate package volume
CREATE OR REPLACE FUNCTION calculate_package_volume()
RETURNS TRIGGER AS $$
BEGIN
    IF NEW.length IS NOT NULL AND NEW.width IS NOT NULL AND NEW.height IS NOT NULL THEN
        NEW.volume := NEW.length * NEW.width * NEW.height / 1000; -- Convert to cubic meters
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Function for updated_at timestamps
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Function to update storage zone load
CREATE OR REPLACE FUNCTION update_storage_zone_load()
RETURNS TRIGGER AS $$
BEGIN
    IF TG_OP = 'INSERT' THEN
        UPDATE storage_zones 
        SET current_load = current_load + 1 
        WHERE id = NEW.storage_zone_id;
        RETURN NEW;
    ELSIF TG_OP = 'UPDATE' THEN
        IF OLD.storage_zone_id IS DISTINCT FROM NEW.storage_zone_id THEN
            -- Remove from old zone
            IF OLD.storage_zone_id IS NOT NULL THEN
                UPDATE storage_zones 
                SET current_load = current_load - 1 
                WHERE id = OLD.storage_zone_id;
            END IF;
            -- Add to new zone
            IF NEW.storage_zone_id IS NOT NULL THEN
                UPDATE storage_zones 
                SET current_load = current_load + 1 
                WHERE id = NEW.storage_zone_id;
            END IF;
        END IF;
        RETURN NEW;
    ELSIF TG_OP = 'DELETE' THEN
        IF OLD.storage_zone_id IS NOT NULL THEN
            UPDATE storage_zones 
            SET current_load = current_load - 1 
            WHERE id = OLD.storage_zone_id;
        END IF;
        RETURN OLD;
    END IF;
    RETURN NULL;
END;
$$ LANGUAGE plpgsql;

-- Create triggers
CREATE TRIGGER trigger_calculate_package_volume 
    BEFORE INSERT OR UPDATE ON packages 
    FOR EACH ROW EXECUTE FUNCTION calculate_package_volume();

CREATE TRIGGER trigger_update_users_updated_at 
    BEFORE UPDATE ON users 
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER trigger_update_packages_updated_at 
    BEFORE UPDATE ON packages 
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER trigger_update_storage_zones_updated_at 
    BEFORE UPDATE ON storage_zones 
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER trigger_update_delivery_routes_updated_at 
    BEFORE UPDATE ON delivery_routes 
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER trigger_update_system_settings_updated_at 
    BEFORE UPDATE ON system_settings 
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER trigger_update_storage_zone_load 
    AFTER INSERT OR UPDATE OR DELETE ON packages 
    FOR EACH ROW EXECUTE FUNCTION update_storage_zone_load();

-- ================================================
-- Views for Common Queries
-- ================================================

-- Active packages view
CREATE OR REPLACE VIEW active_packages AS
SELECT 
    p.*,
    u.full_name as sender_name,
    u.phone as sender_phone,
    c.name as sender_company_name,
    d.full_name as driver_name,
    d.phone as driver_phone,
    sz.name as storage_zone_name
FROM packages p
LEFT JOIN users u ON p.sender_id = u.id
LEFT JOIN companies c ON p.sender_company_id = c.id
LEFT JOIN users d ON p.driver_id = d.id
LEFT JOIN storage_zones sz ON p.storage_zone_id = sz.id
WHERE p.status NOT IN ('DELIVERED', 'CANCELLED', 'RETURNED');

-- Driver performance view
CREATE OR REPLACE VIEW driver_performance AS
SELECT 
    u.id,
    u.full_name,
    u.phone,
    u.rating,
    u.total_deliveries,
    COUNT(p.id) as current_packages,
    COUNT(CASE WHEN p.status = 'DELIVERED' THEN 1 END) as delivered_packages,
    COUNT(CASE WHEN p.status IN ('PICKED_UP', 'IN_TRANSIT', 'OUT_FOR_DELIVERY') THEN 1 END) as in_transit_packages,
    AVG(CASE WHEN cf.rating IS NOT NULL THEN cf.rating END) as avg_customer_rating
FROM users u
LEFT JOIN packages p ON u.id = p.driver_id AND p.created_at >= CURRENT_DATE - INTERVAL '30 days'
LEFT JOIN customer_feedback cf ON u.id = cf.driver_id AND cf.created_at >= CURRENT_DATE - INTERVAL '30 days'
WHERE u.user_type = 'DRIVER'
GROUP BY u.id, u.full_name, u.phone, u.rating, u.total_deliveries;

-- Daily statistics view
CREATE OR REPLACE VIEW daily_statistics AS
SELECT 
    DATE(created_at) as date,
    COUNT(*) as total_packages,
    COUNT(CASE WHEN status = 'DELIVERED' THEN 1 END) as delivered_packages,
    COUNT(CASE WHEN status = 'CANCELLED' THEN 1 END) as cancelled_packages,
    SUM(total_price) as total_revenue,
    AVG(total_price) as avg_package_value
FROM packages
WHERE created_at >= CURRENT_DATE - INTERVAL '30 days'
GROUP BY DATE(created_at)
ORDER BY date DESC;

-- ================================================
-- Insert Default Data
-- ================================================

-- Insert default package categories
INSERT INTO package_categories (name, name_ar, description, base_price, price_per_kg, max_weight, fragile) VALUES
    ('Documents', 'وثائق', 'Documents and papers', 15.00, 0.00, 2.0, false),
    ('Small Package', 'طرد صغير', 'Small packages up to 5kg', 25.00, 3.00, 5.0, false),
    ('Medium Package', 'طرد متوسط', 'Medium packages 5-15kg', 35.00, 4.00, 15.0, false),
    ('Large Package', 'طرد كبير', 'Large packages 15-30kg', 50.00, 5.00, 30.0, false),
    ('Fragile Items', 'أشياء قابلة للكسر', 'Fragile and delicate items', 40.00, 6.00, 20.0, true),
    ('Electronics', 'إلكترونيات', 'Electronic devices and gadgets', 45.00, 7.00, 25.0, true),
    ('Food Items', 'مواد غذائية', 'Food and perishable items', 30.00, 4.00, 20.0, false)
ON CONFLICT DO NOTHING;

-- Insert default admin user (password: admin123)
INSERT INTO users (
    email, 
    password_hash, 
    full_name, 
    phone, 
    address, 
    city, 
    user_type,
    status,
    email_verified,
    phone_verified
) VALUES (
    'admin@gateexpress.com',
    '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LesBAABCLcBGAMzaK',
    'مدير النظام',
    '+212600000000',
    'المكتب الرئيسي - شارع محمد الخامس',
    'الرباط',
    'ADMIN',
    'ACTIVE',
    true,
    true
) ON CONFLICT (email) DO NOTHING;

-- Insert default system settings
INSERT INTO system_settings (category, key, value, description, is_public) VALUES
    ('company', 'name', 'GateExpress Logistics', 'اسم الشركة', true),
    ('company', 'phone', '+212 537 123 456', 'هاتف الشركة', true),
    ('company', 'email', 'info@gateexpress.com', 'بريد الشركة الإلكتروني', true),
    ('company', 'address', 'شارع محمد الخامس، الرباط، المغرب', 'عنوان الشركة', true),
    ('delivery', 'max_package_weight', '50', 'الوزن الأقصى للطرد (كيلو)', false),
    ('pricing', 'delivery_base_price', '25', 'السعر الأساسي للتوصيل (درهم)', false),
    ('pricing', 'price_per_kg', '5', 'السعر لكل كيلو إضافي (درهم)', false),
    ('pricing', 'express_surcharge', '15', 'رسوم إضافية للتوصيل السريع (درهم)', false),
    ('pricing', 'same_day_surcharge', '30', 'رسوم إضافية للتوصيل نفس اليوم (درهم)', false),
    ('app', 'maintenance_mode', 'false', 'وضع الصيانة', false),
    ('app', 'max_daily_packages_per_driver', '25', 'أقصى عدد طرود يومياً للسائق', false),
    ('notifications', 'sms_enabled', 'true', 'تفعيل الرسائل النصية', false),
    ('notifications', 'email_enabled', 'true', 'تفعيل الإيميل', false),
    ('security', 'max_login_attempts', '5', 'عدد محاولات تسجيل الدخول القصوى', false),
    ('security', 'session_timeout', '3600', 'انتهاء صلاحية الجلسة (ثانية)', false)
ON CONFLICT (category, key) DO NOTHING;

-- Insert sample storage zones
INSERT INTO storage_zones (code, name, address, city, capacity, temperature_controlled, security_level, contact_phone) VALUES
    ('RBT001', 'مستودع الرباط المركزي', 'المنطقة الصناعية حي الرياض، الرباط', 'الرباط', 1000, true, 'HIGH', '+212537111111'),
    ('CAS001', 'مستودع الدار البيضاء الرئيسي', 'المنطقة الصناعية عين السبع، الدار البيضاء', 'الدار البيضاء', 1500, false, 'HIGH', '+212522222222'),
    ('MAR001', 'مستودع مراكش', 'المنطقة الصناعية جيليز، مراكش', 'مراكش', 800, false, 'MEDIUM', '+212524333333'),
    ('TNG001', 'مستودع طنجة', 'المنطقة الحرة، طنجة', 'طنجة', 600, true, 'HIGH', '+212539444444'),
    ('FES001', 'مستودع فاس', 'المدينة الجديدة، فاس', 'فاس', 700, false, 'MEDIUM', '+212535555555'),
    ('AGD001', 'مستودع أكادير', 'المنطقة الصناعية، أكادير', 'أكادير', 500, false, 'MEDIUM', '+212528666666')
ON CONFLICT (code) DO NOTHING;

-- Create sample pricing rules
INSERT INTO pricing_rules (name, rule_type, source_city, destination_city, service_type, base_price, price_per_unit, valid_from, is_active) VALUES
    ('داخل المدينة - الرباط', 'ZONE', 'الرباط', 'الرباط', 'STANDARD', 20.00, 2.00, CURRENT_DATE, true),
    ('داخل المدينة - الدار البيضاء', 'ZONE', 'الدار البيضاء', 'الدار البيضاء', 'STANDARD', 25.00, 2.50, CURRENT_DATE, true),
    ('بين المدن - قريبة', 'DISTANCE', NULL, NULL, 'STANDARD', 40.00, 3.00, CURRENT_DATE, true),
    ('بين المدن - بعيدة', 'DISTANCE', NULL, NULL, 'STANDARD', 60.00, 4.00, CURRENT_DATE, true),
    ('التوصيل السريع', 'SERVICE', NULL, NULL, 'EXPRESS', 35.00, 5.00, CURRENT_DATE, true),
    ('نفس اليوم', 'SERVICE', NULL, NULL, 'SAME_DAY', 80.00, 8.00, CURRENT_DATE, true)
ON CONFLICT DO NOTHING;

-- Final success message
DO $$ 
BEGIN 
    RAISE NOTICE 'GateExpress Logistics Database Schema has been successfully created!';
    RAISE NOTICE 'Default admin user: admin@gateexpress.com (password: admin123)';
    RAISE NOTICE 'Total tables created: %', (SELECT COUNT(*) FROM information_schema.tables WHERE table_schema = 'public' AND table_type = 'BASE TABLE');
END $$;
