# QR SaaS - Generador de Códigos QR Dinámicos

Una aplicación SaaS moderna y visualmente atractiva para crear códigos QR personalizados con soporte para QR dinámicos y estáticos.

## ✨ Características Principales

### 🎨 Personalización Completa
- **Patrones de Puntos**: 6 estilos diferentes (dots, rounded, classy, classy-rounded, square, extra-rounded)
- **Esquinas Personalizables**: Estilos y colores independientes para cuadrados y puntos de esquinas
- **Colores**: Selector de color para puntos, esquinas y fondo
- **Logo Personalizado**: Sube tu propio logo para el centro del QR
- **Texto Inferior**: Agrega texto editable debajo del QR (ej: "Escanéame")
- **Color de Texto**: Personaliza el color del texto inferior

### ⚡ QR Dinámicos vs Estáticos

#### QR Estático
- El código QR apunta directamente a tu URL
- No se puede modificar después de crearlo
- Ideal para URLs permanentes

#### QR Dinámico ✨
- Crea una URL corta que redirige a tu destino
- **Puedes actualizar la URL de destino sin cambiar el código QR**
- Rastrea clicks y estadísticas
- Perfecto para campañas de marketing

### 💾 Exportación
- Descarga en **PNG**, **JPG** o **SVG**
- La exportación incluye el QR completo con texto inferior
- Alta calidad para impresión

## 🚀 Cómo Usar

1. **Elige el Tipo de QR**
   - Selecciona "Static" para un QR tradicional
   - Selecciona "Dynamic" para un QR editable

2. **Ingresa tu URL o Texto**
   - Escribe la URL de destino
   - Personaliza el texto inferior

3. **Personaliza el Diseño**
   - Elige colores para puntos y esquinas
   - Selecciona el patrón de puntos
   - Sube un logo (opcional)

4. **Guarda o Descarga**
   - Click en "Create Dynamic QR" para QR dinámicos
   - Click en "Save QR" para QR estáticos
   - Descarga en el formato deseado (PNG/JPG/SVG)

## 🔧 Tecnologías Utilizadas

- **Next.js 16** - Framework React con App Router
- **TypeScript** - Tipado estático
- **qr-code-styling** - Generación de códigos QR personalizados
- **html-to-image** - Exportación de imágenes
- **Lucide React** - Iconos modernos
- **CSS Vanilla** - Estilos personalizados sin frameworks

## 📦 Instalación

```bash
# Instalar dependencias
npm install

# Ejecutar en desarrollo
npm run dev

# Compilar para producción
npm run build

# Ejecutar en producción
npm start
```

## 🌐 Estructura del Proyecto

```
qr-app/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── qr/          # API para QR dinámicos
│   │   ├── r/[id]/          # Redirección de QR dinámicos
│   │   ├── page.tsx         # Página principal
│   │   └── globals.css      # Estilos globales
│   ├── components/
│   │   ├── QRCodeGenerator.tsx  # Componente de generación de QR
│   │   └── Controls.tsx         # Panel de controles
│   └── lib/
│       └── qr-storage.ts    # Almacenamiento en memoria
└── public/
```

## 🔐 Próximas Funcionalidades

- [ ] Autenticación con Google OAuth
- [ ] Autenticación con Email/Password
- [ ] Base de datos persistente
- [ ] Dashboard de usuario
- [ ] Historial de QR codes creados
- [ ] Plantillas predefinidas
- [ ] Estadísticas de clicks
- [ ] Edición de QR dinámicos existentes
- [ ] API pública

## 📝 Notas

- Los QR dinámicos actualmente se almacenan en memoria (se pierden al reiniciar el servidor)
- Para producción, se recomienda usar una base de datos como PostgreSQL o MongoDB
- El almacenamiento de imágenes de logos es temporal

## 🎯 Uso de la API

### Crear QR Dinámico
```typescript
POST /api/qr
Content-Type: application/json

{
  "url": "https://example.com"
}

Response:
{
  "id": "abc123",
  "shortUrl": "http://localhost:3000/r/abc123"
}
```

### Obtener QR Dinámico
```typescript
GET /api/qr/[id]

Response:
{
  "id": "abc123",
  "url": "https://example.com",
  "createdAt": "2025-11-29T...",
  "clicks": 42
}
```

### Actualizar QR Dinámico
```typescript
PUT /api/qr/[id]
Content-Type: application/json

{
  "url": "https://new-url.com"
}

Response:
{
  "success": true
}
```

## 📄 Licencia

MIT
