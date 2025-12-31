-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- Users Table
create table users (
  id uuid default uuid_generate_v4() primary key,
  name text not null,
  email text not null,
  phone text not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Courses Table
create table courses (
  course_id uuid default uuid_generate_v4() primary key,
  course_name text not null,
  description text,
  status text check (status in ('active', 'inactive')) default 'active',
  skill_level text check (skill_level in ('Beginner', 'Intermediate', 'Advanced'))
);

-- VACs Table (Value Added Certificates)
create table vacs (
  vac_id uuid default uuid_generate_v4() primary key,
  vac_name text not null
);

-- Enrollments Table
create table enrollments (
  enrollment_id uuid default uuid_generate_v4() primary key,
  user_id uuid references users(id) on delete cascade not null,
  plan_type text check (plan_type in ('Individual', 'Basic', 'Standard', 'Premium')) not null,
  selected_courses jsonb, -- Array of course IDs
  selected_vac uuid references vacs(vac_id),
  payment_proof_url text,
  amount integer,
  status text check (status in ('pending', 'approved', 'rejected')) default 'pending',
  submitted_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Seed Data (Optional but helpful)
insert into courses (course_name, description, skill_level) values
('Web Development Bootcamp', 'Full stack web development', 'Beginner'),
('Data Science Fundamentals', 'Introduction to Python and Data', 'Intermediate'),
('Digital Marketing 101', 'SEO, SEM, and Social Media', 'Beginner'),
('Advanced Graphic Design', 'Photoshop, Illustrator, InDesign', 'Advanced'),
('Cyber Security Basics', 'Network security and ethical hacking', 'Intermediate'),
('App Development with Flutter', 'Build iOS and Android apps', 'Advanced'),
('Project Management', 'Agile and Scrum methodologies', 'Beginner'),
('Business Analytics', 'Data-driven decision making', 'Intermediate'),
('Cloud Computing with AWS', 'AWS services and deployment', 'Advanced'),
('Machine Learning A-Z', 'Hands-on Python & R', 'Advanced');

insert into vacs (vac_name) values
('Communication Skills'),
('Leadership Workshop'),
('Resume Building'),
('Interview Preparation');
