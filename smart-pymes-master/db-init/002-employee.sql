drop table if exists employee;
create table if not exists employee(
    dni int primary key,
    first_name text,
    last_name text,
    photo_url text,
    embedding vector
);

CREATE TYPE attendance_status AS ENUM ('present', 'absent', 'late', 'justified');

drop table if exists attendance;
create table if not exists attendance(
  id serial primary key,
  employee_dni int not null references employee(dni),
  check_in_at timestamp not null,
  check_out_at timestamp null,
  status attendance_status NOT NULL DEFAULT 'present',
  notes text
);