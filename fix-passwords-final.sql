-- تحديث كلمات المرور الصحيحة
UPDATE users 
SET password_hash = '$2b$10$F4MDOn25SXZ.1BhzJgskiO.sn0FuS1h22JsZ37LJliMztq87DWI1O'
WHERE email = 'admin@gatexpress.ma';

UPDATE users 
SET password_hash = '$2b$10$NfNf32hAGkUTifOUaOZW0e47UlzmaYu1Srax7xPjRxl0nRlNJR5pq'
WHERE email = 'client@gatexpress.ma';

UPDATE users 
SET password_hash = '$2b$10$KIcPn09/0dwS0Nc/MlrFcuoxQKoc0MWBhPvCP7xMl/ctCc3qrxGxW'
WHERE email = 'driver@gatexpress.ma';

-- التحقق من النتائج
SELECT email, full_name, user_type, status FROM users 
WHERE email IN ('admin@gatexpress.ma', 'client@gatexpress.ma', 'driver@gatexpress.ma');
