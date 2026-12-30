INSERT INTO courses (id, tenant_id, professor_id, title, slug, description, price_in_cents, currency, status, category, total_lessons, created_at, updated_at)
VALUES ('cmx_course_integral', 'cmx_tenant_comexane', 'cmx_admin_felix',
 'Curso Integral de Conocimientos en Anestesiología', 'curso-integral',
 'Colegio Mexicano de Anestesiología, A.C. Ocho módulos, sábados del 9 de enero al 27 de febrero de 2027. Modalidad híbrida.',
 280000, 'MXN', 'DRAFT', 'Anestesiología', 0, now(), now())
ON CONFLICT DO NOTHING;
INSERT INTO modules (id, course_id, title, description, position, is_published, created_at, updated_at) VALUES
 ('cmx_mod_1','cmx_course_integral','Módulo 1 · Fundamentos de anestesiología','Sábado 9 de enero de 2027',1,false,now(),now()),
 ('cmx_mod_2','cmx_course_integral','Módulo 2 · Farmacología en anestesia','Sábado 16 de enero de 2027',2,false,now(),now()),
 ('cmx_mod_3','cmx_course_integral','Módulo 3 · Anestesia en obstetricia','Sábado 23 de enero de 2027',3,false,now(),now()),
 ('cmx_mod_4','cmx_course_integral','Módulo 4 · Anestesia en pediatría','Sábado 30 de enero de 2027',4,false,now(),now()),
 ('cmx_mod_5','cmx_course_integral','Módulo 5 · Anestesia por especialidad','Sábado 6 de febrero de 2027',5,false,now(),now()),
 ('cmx_mod_6','cmx_course_integral','Módulo 6 · Tópicos selectos en anestesia','Sábado 13 de febrero de 2027',6,false,now(),now()),
 ('cmx_mod_7','cmx_course_integral','Módulo 7 · Anestesia en alta especialidad','Sábado 20 de febrero de 2027',7,false,now(),now()),
 ('cmx_mod_8','cmx_course_integral','Módulo 8 · SVA, evaluación y clausura','Sábado 27 de febrero de 2027 (título por confirmar con el Colegio)',8,false,now(),now())
ON CONFLICT DO NOTHING;
SELECT c.title, c.status, count(m.id) AS modulos FROM courses c LEFT JOIN modules m ON m.course_id=c.id GROUP BY c.id;
