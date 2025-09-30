# Link: https://danycabrera.github.io/HomeworkS9/
# Explorador de personajes de Rick y Morty

Una aplicación web dinámica que muestra y filtra personajes del universo de Rick y Morty utilizando la API de Rick y Morty.

## 🚀 Características

- Obtiene datos de personajes de la API de Rick y Morty
- Muestra tarjetas de personajes con imágenes e información
- Función de filtrado de búsqueda en tiempo real
- Diseño de tarjetas adaptable

## 🛠️ Implementación Técnica

### Integración con la API
- Utiliza el punto final de la API de Rick y Morty: `https://rickandmortyapi.com/api/character`
- Obtención de datos asíncrona con gestión de errores

### Funciones Clave

#### `makeCard(character)`
- Crea tarjetas de personajes individuales
- Muestra:
- Imagen del personaje
- Nombre del personaje
- Estado del personaje
- Utiliza el estilo de tarjeta de Bootstrap

#### `getCharacters()`
- Obtiene datos de personajes de la API
- Almacena personajes en memoria
- Inicializa la primera representación de tarjetas

#### `renderCards(characters)`
- Gestiona la visualización dinámica de tarjetas de personajes
- Limpia y actualiza el contenedor con datos filtrados Resultados

#### `Funcionalidad de búsqueda`
- Filtrado de búsqueda en tiempo real
- Búsqueda sin distinción entre mayúsculas y minúsculas
- Filtros basados ​​en nombres de personajes

## 🔧 Tecnologías utilizadas

- JavaScript (ES6+)
- API Fetch
- Manipulación del DOM
- Bootstrap (para estilos)
- API de Rick y Morty
- HTML/CSS

## 💻 Cómo usar
1. Click derecho index.html y `Open with Live Server`
2. Carga la página para ver todos los personajes
3. Usa la entrada de búsqueda para filtrar caracteres por nombre
4. Los caracteres se filtrarán en tiempo real a medida que escribes

## 📝 Notas

- Todos los datos de los caracteres se almacenan en memoria para un filtrado eficiente
- La aplicación utiliza funciones modernas de JavaScript, incluyendo:
- Async/await
- Funciones de flecha
- Desestructuración
- Literales de plantilla

## 🔍 Implementación de búsqueda
La funcionalidad de búsqueda se actualiza en tiempo real sin necesidad de recargar la página ni llamadas adicionales a la API, lo que proporciona una experiencia de usuario fluida.
