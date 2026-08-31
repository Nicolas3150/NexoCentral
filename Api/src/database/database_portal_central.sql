-- Centro de Sistemas de Salud: esquema y datos iniciales para MySQL
CREATE DATABASE IF NOT EXISTS portal_central
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE portal_central;
SET NAMES utf8mb4;

DROP TABLE IF EXISTS telefono;
DROP TABLE IF EXISTS botone;
DROP TABLE IF EXISTS subservicio;
DROP TABLE IF EXISTS ubicacion;
DROP TABLE IF EXISTS servicio;
DROP TABLE IF EXISTS sistema;
DROP TABLE IF EXISTS usuario;

CREATE TABLE usuario (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(80) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

CREATE TABLE sistema (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(120) NOT NULL UNIQUE,
  descripcion VARCHAR(255) NOT NULL,
  slug VARCHAR(80) NOT NULL UNIQUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

CREATE TABLE servicio (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(120) NOT NULL UNIQUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

CREATE TABLE ubicacion (
  id INT AUTO_INCREMENT PRIMARY KEY,
  planta VARCHAR(100) NOT NULL,
  bloque VARCHAR(100) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY unique_ubicacion (planta, bloque)
) ENGINE=InnoDB;

CREATE TABLE subservicio (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(160) NOT NULL,
  servicio_id INT NOT NULL,
  ubicacion_id INT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY unique_subservicio (nombre, servicio_id),
  FOREIGN KEY (servicio_id) REFERENCES servicio(id) ON DELETE CASCADE,
  FOREIGN KEY (ubicacion_id) REFERENCES ubicacion(id) ON DELETE SET NULL
) ENGINE=InnoDB;

CREATE TABLE boton (
  id INT AUTO_INCREMENT PRIMARY KEY,
  descripcion VARCHAR(255) NOT NULL,
  link VARCHAR(500) NOT NULL DEFAULT '#',
  icono VARCHAR(40) NOT NULL DEFAULT 'layout-grid',
  abre_nueva_pestana BOOLEAN NOT NULL DEFAULT FALSE,
  orden INT NOT NULL,
  sistema_id INT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (sistema_id) REFERENCES sistema(id) ON DELETE CASCADE,
  UNIQUE KEY unique_orden_sistema (sistema_id, orden),
  INDEX idx_botones_sistema_orden (sistema_id, orden)
) ENGINE=InnoDB;

CREATE TABLE telefono (
  id INT AUTO_INCREMENT PRIMARY KEY,
  ip VARCHAR(45),
  numero VARCHAR(20) NOT NULL,
  detalle VARCHAR(255),
  subservicio_id INT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (subservicio_id) REFERENCES subservicio(id) ON DELETE SET NULL,
  INDEX idx_telefonos_numero (numero)
) ENGINE=InnoDB;

INSERT INTO sistema (id, nombre, descripcion, slug) VALUES
  (1, 'Sistemas del centro', 'Herramientas clínicas y administrativas del hospital.', 'sistemas-internos'),
  (2, 'Servicios regionales', 'Plataformas y servicios compartidos de salud.', 'sistemas-provinciales'),
  (3, 'Infraestructura', 'Recursos técnicos, soporte y conectividad.', 'area-informatica');

INSERT INTO servicio (id, nombre) VALUES
  (1, 'Operaciones'), (2, 'Administración'), (3, 'Soporte técnico'),
  (4, 'Atención'), (5, 'Dirección');

INSERT INTO ubicacion (id, planta, bloque) VALUES
  (1, 'Planta baja', 'A'), (2, 'Planta baja', 'B'),
  (3, 'Primer piso', 'A'), (4, 'Primer piso', 'B');

INSERT INTO subservicio (id, nombre, servicio_id, ubicacion_id) VALUES
  (1, 'Recepción', 1, 1), (2, 'Mesa de entradas', 2, 2),
  (3, 'Mesa de ayuda', 3, 3), (4, 'Informes', 4, 1),
  (5, 'Oficina general', 5, 4);

-- Cambiar iconos para md, fi o fa de librerias de react-icons, por ejemplo: 'md:MdHome', 'fi:FiSettings', 'fa:FaUser'.
INSERT INTO boton (descripcion, link, icono, abre_nueva_pestana, orden, sistema_id) VALUES
  ('Historias clínicas', '#', 'lu:LuClipboardList', FALSE, 1, 1),
  ('Imágenes médicas', '#', 'lu:LuImage', FALSE, 2, 1),
  ('Agenda de internos', '/telefonos-internos', 'lu:LuPhone', FALSE, 3, 1),
  ('Laboratorio', '#', 'lu:LuFlaskConical', FALSE, 4, 1),
  ('Turnos y admisión', '#', 'lu:LuCalendarDays', FALSE, 5, 1),
  ('Internación', '#', 'lu:LuBedDouble', FALSE, 6, 1),
  ('Farmacia', '#', 'lu:LuPill', FALSE, 7, 1),
  ('Quirófanos', '#', 'lu:LuScissors', FALSE, 8, 1),
  ('Diagnóstico', '#', 'lu:LuStethoscope', FALSE, 9, 1),
  ('Nutrición', '#', 'lu:LuApple', FALSE, 10, 1),
  ('Mantenimiento edilicio', '#', 'lu:LuWrench', FALSE, 11, 1),
  ('Agenda de reuniones', '#', 'lu:LuUsers', FALSE, 12, 1),
  ('Portal regional', '#', 'lu:LuGlobe2', TRUE, 1, 2),
  ('Receta digital', '#', 'lu:LuFileText', TRUE, 2, 2),
  ('Vigilancia epidemiológica', '#', 'lu:LuActivity', TRUE, 3, 2),
  ('Estadísticas sanitarias', '#', 'lu:LuChartNoAxesCombined', TRUE, 4, 2),
  ('Capacitación', '#', 'lu:LuGraduationCap', TRUE, 5, 2),
  ('Gestión de personal', '#', 'lu:LuUser', TRUE, 6, 2),
  ('Mesa de ayuda', '/ticket-informatica', 'lu:LuLifeBuoy', FALSE, 1, 3),
  ('Recursos técnicos', '#', 'lu:LuSettings2', FALSE, 2, 3),
  ('Inventario tecnológico', '#', 'lu:LuPackageSearch', FALSE, 3, 3),
  ('Conectividad', '#', 'lu:LuNetwork', FALSE, 4, 3),
  ('Documentación', '#', 'lu:LuFiles', FALSE, 5, 3),
  ('Estado de servicios', '#', 'lu:LuMonitorCheck', FALSE, 6, 3);

INSERT INTO telefono (ip, numero, detalle, subservicio_id) VALUES
  ('192.168.1.10', '100', 'Recepción general', 1),
  ('192.168.1.11', '120', 'Mesa de entradas', 2),
  ('192.168.1.12', '220', 'Soporte de primer nivel', 3),
  ('192.168.1.13', '300', 'Informes', 4),
  ('192.168.1.14', '410', 'Oficina general', 5),
  ('192.168.1.15', '115', 'Admisión de pacientes', 1),
  ('192.168.1.16', '125', 'Archivo y documentación', 2),
  ('192.168.1.17', '225', 'Soporte de segundo nivel', 3),
  ('192.168.1.18', '305', 'Turnos', 4),
  ('192.168.1.19', '415', 'Dirección', 5),
  ('192.168.1.20', '130', 'Internación general', 1),
  ('192.168.1.21', '230', 'Redes y conectividad', 3),
  ('192.168.1.22', '315', 'Facturación', 2),
  ('192.168.1.23', '425', 'Recursos humanos', 5),
  ('192.168.1.24', '140', 'Guardia administrativa', 1),
  ('192.168.1.25', '240', 'Mantenimiento', 3),
  ('192.168.1.26', '320', 'Compras', 2),
  ('192.168.1.27', '430', 'Sala de reuniones', 5),
  ('192.168.1.28', '150', 'Consultorios externos', 4),
  ('192.168.1.29', '250', 'Telefonía', 3),
  ('192.168.1.30', '330', 'Tesorería', 2),
  ('192.168.1.31', '440', 'Coordinación', 5);
