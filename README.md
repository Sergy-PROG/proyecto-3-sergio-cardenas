# 🎵 StudioFlow - Gestión de Estudios de Grabación

![Version](https://img.shields.io/badge/version-2.0.0-blue)
![JavaScript](https://img.shields.io/badge/JavaScript-ES2023-yellow)
![License](https://img.shields.io/badge/license-MIT-green)

## 📋 Descripción

Sistema web para la gestión integral de estudios de grabación. Desarrollado con Programación Orientada a Objetos en JavaScript como proyecto formativo SENA.

**Dominio:** #10 - Sistema de gestión de estudios de grabación  
**Autor:** Sergio Alejandro Cárdenas Rozo

---

## ✨ Características Principales

| Módulo | Funcionalidad |
|--------|---------------|
| **🎤 Estudios** | CRUD completo con 4 tipos (Grabación, Mezcla, Masterización, Ensayo) |
| **👥 Clientes** | Registro de músicos, productores y dueños con validación de email |
| **📅 Reservas** | Sistema de reservas con cálculo automático de precios |
| **📊 Estadísticas** | Dashboard en tiempo real con métricas clave |

---

## 🛠️ Tecnologías

- HTML5 semántico
- CSS3 (variables, flexbox, grid, glassmorphism)
- JavaScript ES2023 (POO, módulos)
- LocalStorage para persistencia
- Font Awesome 6 para iconos

---

## 🏗️ Estructura POO
Studio (clase base)
├── RecordingStudio (🎤 grabación)
├── MixingStudio (🎛️ mezcla)
├── MasteringStudio (🎚️ masterización)
└── RehearsalRoom (🥁 ensayo)

Person (clase base)
├── RegularClient (músico)
├── ProducerClient (productor)
└── StudioOwner (dueño)

Booking (reservas)
StudioSystem (clase principal)


---

## 📁 Archivos del Proyecto
📦 studioflow/
├── 📄 index.html # Estructura de la interfaz
├── 📄 styles.css # Diseño y estilos visuales
├── 📄 script.js # Lógica POO del sistema
└── 📄 README.md # Documentación


