CREATE TABLE classes (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL CHECK (length(trim(name)) >= 2),
  category VARCHAR(30) NOT NULL CHECK (category IN ('strength', 'cardio', 'functional', 'mobility')),
  level VARCHAR(30) NOT NULL CHECK (level IN ('Beginner', 'Intermediate', 'Advanced', 'All levels')),
  duration INTEGER NOT NULL CHECK (duration > 0),
  price INTEGER NOT NULL CHECK (price > 0),
  image VARCHAR(100) NOT NULL CHECK (image ~ '^img/img0([1-9]|10)[.]jpg$'),
  description TEXT NOT NULL CHECK (length(trim(description)) BETWEEN 1 AND 500)
);

CREATE TABLE bookings (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL CHECK (length(trim(name)) >= 2),
  email VARCHAR(254) NOT NULL CHECK (email LIKE '_%@_%.__%'),
  plan VARCHAR(20) NOT NULL CHECK (plan IN ('1 Month', '3 Months', '1 Year')),
  visit_date DATE NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);
