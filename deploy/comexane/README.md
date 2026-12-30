# Portal Comexane — integral.cursocomexane.com (propodvps3)

Instancia dedicada de PROL (un solo tenant, slug comexane).

- Quadlets: comexane-portal-{db,web}.container y comexane-portal-internal.network -> /etc/containers/systemd/
- Ruta Traefik: comexane-portal.yml -> /opt/traefik/dynamic/comexane-portal.yml (HTTP-01 letsencrypt)
- Datos: /opt/comexane-portal/{pgdata,uploads,private,backups}; entorno solo root en /opt/comexane-portal/env/
- Admin inicial: /opt/comexane-portal/ADMIN_INITIAL.txt (solo root)
- Marca: tenant comexane, primary #C00000, accent #9F4477, logo /brand/comexane/logo-comexane-512.png, CSS en brand-custom.css (columna tenants.custom_css)
- Curso base (borrador) y 8 módulos: seed-course.sql
- Variables clave: DEFAULT_TENANT_SLUG=comexane, PUBLIC_SIGNUP_ENABLED=false, POWERED_BY_ENABLED=false
