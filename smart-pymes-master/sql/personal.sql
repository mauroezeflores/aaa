--drop database if exists personal;
--create database personal;


create table if not exists empleado(
	dni int,
	nombre text,
	apellido text,
	puesto text,
	id_lineaProd int,
	id_turno int
);

create table if not exists asistencia(
	id_asistencia int,
	horario_ingreso time,
	horario_salida time,
	forma_ingreso text,
	fecha date,
	estado_ausencia text,
	minutos_tarde time,
	id_empleado int
);

create table if not exists turno(
	id_turno int,
	hora_inicio time,
	hora_final time
);


create table if not exists usuario(
	id_usuario int,
	passw text
);

alter table empleado add constraint empleado_pk primary key(dni);
alter table empleado add constraint id_turno_fk foreign key(id_turno) references turno(id_turno);


alter table asistencia add constraint asistencia_pk primary key(id_asistencia);
alter table asistencia add constraint dni_empleado_fk foreign key(dni) references empleado(dni);


alter table turno add constraint turno_pk primary key(id_turno);

alter table usuario add constraint usuario_pk primary key(id_usuario);



insert into empleado values(101, 'Carlos', 'Gomez', 'Operario de Amasadora');
insert into empleado values(102, 'Sofia', 'Rodriguez', 'Operaria de Envasadora');
insert into empleado values(103, 'Matias', 'Fernandez', 'Supervisor de Turno');
insert into empleado values(104, 'Valentina', 'Lopez', 'Analista de Calidad');
insert into empleado values(105, 'Lucas', 'Martinez', 'Operario de Horno');
insert into empleado values(106, 'Camila', 'Perez', 'Operaria de Etiquetado');
insert into empleado values(107, 'Nicolas', 'Sanchez', 'Jefe de Produccion');
insert into empleado values(108, 'Julieta', 'Romero', 'Analista de Calidad');
insert into empleado values(109, 'Franco', 'Diaz', 'Operario de Deposito');
insert into empleado values(110, 'Agustina', 'Suarez', 'Operaria de Envasadora');
insert into empleado values(111, 'Pedro', 'Torres', 'Operario de Maquinaria');
insert into empleado values(112, 'Ana', 'Herrera', 'Analista de Control');
insert into empleado values(113, 'Luis', 'Vargas', 'Supervisor de Línea');
insert into empleado values(114, 'Maria', 'Soto', 'Operaria de Empaque');
insert into empleado values(115, 'Juan', 'Morales', 'Operario de Mantenimiento');
insert into empleado values(116, 'Clara', 'Jimenez', 'Analista de Calidad');
insert into empleado values(117, 'David', 'Castro', 'Jefe de Logística');
insert into empleado values(118, 'Elena', 'Ruiz', 'Operaria de Etiquetado');
insert into empleado values(119, 'Santiago', 'Mendoza', 'Operario de Horno');
insert into empleado values(120, 'Fernanda', 'Diaz', 'Operaria de Envasadora');



