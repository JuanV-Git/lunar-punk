# 📤 Instrucciones para Subir el Proyecto a GitHub/GitLab

## ✅ Estado Actual

- ✅ Repositorio Git inicializado
- ✅ Commit inicial creado (113 archivos, 25,009 líneas)
- ✅ Archivos sensibles protegidos (.env.local, node_modules, etc.)
- ✅ Listo para subir a repositorio remoto

---

## 🚀 Opción 1: GitHub

### Paso 1: Crear Repositorio en GitHub

1. Ve a [GitHub.com](https://github.com) e inicia sesión
2. Haz clic en el botón **"+"** (arriba a la derecha) → **"New repository"**
3. Configura el repositorio:
   - **Name**: `lunar-punk` (o el nombre que prefieras)
   - **Description**: "Plataforma blockchain para eventos de música electrónica"
   - **Visibility**: Público o Privado (según prefieras)
   - **NO marques** "Initialize with README" (ya tenemos uno)
4. Haz clic en **"Create repository"**

### Paso 2: Conectar y Subir

Ejecuta estos comandos en la terminal (desde la carpeta `Lunar Punk`):

```bash
# Agregar el repositorio remoto (reemplaza USERNAME con tu usuario de GitHub)
git remote add origin https://github.com/USERNAME/lunar-punk.git

# Cambiar a la rama main (si es necesario)
git branch -M main

# Subir el código
git push -u origin main
```

**Nota**: GitHub te pedirá autenticación. Puedes usar:
- Token de acceso personal (recomendado)
- GitHub CLI
- Credenciales de Git

---

## 🔷 Opción 2: GitLab

### Paso 1: Crear Proyecto en GitLab

1. Ve a [GitLab.com](https://gitlab.com) e inicia sesión
2. Haz clic en **"New project"** → **"Create blank project"**
3. Configura el proyecto:
   - **Project name**: `lunar-punk`
   - **Project slug**: `lunar-punk`
   - **Visibility Level**: Público o Privado
   - **NO marques** "Initialize repository with a README"
4. Haz clic en **"Create project"**

### Paso 2: Conectar y Subir

Ejecuta estos comandos:

```bash
# Agregar el repositorio remoto (reemplaza USERNAME con tu usuario de GitLab)
git remote add origin https://gitlab.com/USERNAME/lunar-punk.git

# Cambiar a la rama main
git branch -M main

# Subir el código
git push -u origin main
```

---

## 🔐 Autenticación

### GitHub - Token de Acceso Personal

1. Ve a GitHub → Settings → Developer settings → Personal access tokens → Tokens (classic)
2. Genera un nuevo token con permisos `repo`
3. Copia el token
4. Al hacer `git push`, usa el token como contraseña

### GitLab - Token de Acceso Personal

1. Ve a GitLab → Preferences → Access Tokens
2. Crea un token con permisos `write_repository`
3. Usa el token como contraseña al hacer push

---

## 📋 Comandos Rápidos

### Verificar estado:
```bash
git status
```

### Ver commits:
```bash
git log --oneline
```

### Ver remoto configurado:
```bash
git remote -v
```

### Si necesitas cambiar la URL del remoto:
```bash
git remote set-url origin NUEVA_URL
```

---

## 🔄 Actualizaciones Futuras

Cuando hagas cambios en el proyecto:

```bash
# Ver qué archivos cambiaron
git status

# Agregar cambios
git add .

# Hacer commit
git commit -m "Descripción de los cambios"

# Subir cambios
git push
```

---

## 📤 Compartir el Repositorio

Una vez subido, comparte el link del repositorio:

- **GitHub**: `https://github.com/USERNAME/lunar-punk`
- **GitLab**: `https://gitlab.com/USERNAME/lunar-punk`

### Para clonar el proyecto (quien lo reciba):

```bash
git clone https://github.com/USERNAME/lunar-punk.git
cd lunar-punk
npm install
```

Luego seguir las instrucciones en `QUICKSTART.md`

---

## ✅ Checklist Final

- [ ] Repositorio creado en GitHub/GitLab
- [ ] Repositorio remoto agregado (`git remote add origin`)
- [ ] Código subido (`git push`)
- [ ] Link del repositorio listo para compartir
- [ ] Documentación actualizada si es necesario

---

## 🆘 Solución de Problemas

### Error: "remote origin already exists"
```bash
git remote remove origin
git remote add origin NUEVA_URL
```

### Error: "failed to push some refs"
```bash
git pull origin main --allow-unrelated-histories
git push -u origin main
```

### Cambiar nombre de usuario/email para este repositorio:
```bash
git config user.name "Tu Nombre"
git config user.email "tu@email.com"
```

---

**¡Listo para compartir!** 🎉

