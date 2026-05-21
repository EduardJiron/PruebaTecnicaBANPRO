# 🧪 PruebaTecnicaBANPRO

> Framework de Automatización de Pruebas UI — Módulo de Autenticación

[![Playwright](https://img.shields.io/badge/Framework-Playwright-2EAD33?logo=playwright&logoColor=white)](https://playwright.dev/)
[![TypeScript](https://img.shields.io/badge/Language-TypeScript-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Node.js](https://img.shields.io/badge/Runtime-Node.js%20%3E%3D18-339933?logo=node.js&logoColor=white)](https://nodejs.org/)
[![CI](https://img.shields.io/badge/CI-GitHub%20Actions-2088FF?logo=github-actions&logoColor=white)](https://github.com/features/actions)

Este repositorio contiene el framework de pruebas automatizadas diseñado para la validación del módulo de inicio de sesión de la plataforma. La solución se ha desarrollado utilizando **Playwright con TypeScript**, adoptando un enfoque de desarrollo guiado por datos (*Data-Driven Testing*) y estructurado bajo patrones de diseño de nivel empresarial.

El diseño del framework cumple de manera estricta con todos los criterios de evaluación del proceso técnico, asegurando **modularidad**, **robustez ante cambios en la interfaz** y una **ejecución eficiente**.

---

## 📐 1. Arquitectura y Buenas Prácticas de Ingeniería

La solución de automatización implementa los siguientes pilares de arquitectura de software:

| Pilar | Descripción |
|---|---|
| **Page Object Model (POM)** | Desacoplamiento absoluto entre la interfaz de usuario (selectores DOM y acciones de interacción) y la lógica de control de los escenarios de prueba. |
| **Fábrica de Reglas Dinámicas** | Centralización de las expectativas comerciales en el componente `getLoginRules`. Evalúa el set de credenciales y altera programáticamente el comportamiento de las aserciones, aplicando el principio *DRY*. |
| **Esperas Explícitas Estratificadas** | Eliminación total de pausas estáticas (`sleep`). La sincronización se gestiona mediante esperas condicionadas nativas (`waitFor`) atadas al estado de visibilidad del DOM y la interactividad de los elementos. |
| **Ejecución Paralela Cross-Browser** | Configuración de hilos concurrentes (*Workers*) para procesar simultáneamente la suite completa en Chromium y Firefox, reduciendo el tiempo global de ejecución. |

---

## 📁 2. Estructura del Repositorio

```text
├── .github/
│   └── workflows/
│       └── playwright.yml       # Pipeline de Integración Continua (CI)
├── pages/
│   └── login.page.ts            # Capa de Abstracción: Page Object Model (POM)
├── rules/
│   ├── loginRules.ts            # Fábrica de Reglas de Negocio
│   └── loginRules.interface.ts  # Contratos de Datos y Tipado Estricto (Interfaces)
├── tests/
│   └── login.spec.ts            # Suite de Pruebas Dinámica (Data-Driven)
├── utils/
│    └── envValidator.ts         # Validar variables de entorno
├── .env.example                 # Plantilla pública de variables de entorno
├── .gitignore                   # Exclusión de archivos locales y reportes
├── package.json                 # Scripts y gestión de dependencias
├── playwright.config.ts         # Configuración global del motor de Playwright
└── README.md                    # Documentación técnica del framework
```

---

## ⚙️ 3. Requisitos Previos

Antes de proceder con el despliegue del entorno, asegúrese de contar con las siguientes herramientas:

- **[Node.js](https://nodejs.org/)** — Versión LTS `18.0.0` o superior *(obligatorio)*
- **npm** — Gestor de paquetes nativo de Node.js

---

## 🚀 4. Configuración del Entorno de Pruebas

Siga este procedimiento de forma secuencial para inicializar el framework localmente:

### Paso 1 — Clonar el repositorio

```bash
git clone (https://github.com/EduardJiron/PruebaTecnicaBANPRO.git)
cd pruebatecnicabanpro
```

### Paso 2 — Instalar dependencias y binarios

Instale los paquetes requeridos y descargue los navegadores controlados por el framework:

```bash
npm install
npx playwright install
```

### Paso 3 — Configurar variables de entorno

El framework consume variables del sistema para evitar referencias directas de URL en el código fuente.

Genere una copia local del archivo de referencia:

```bash
cp .env.example .env
```

Edite el archivo `.env` resultante y asegúrese de que la clave `BASE_URI` apunte al entorno de pruebas:

```env
BASE_URI=https://practicetestautomation.com/practice-test-login/
```

---

## ▶️ 5. Ejecución de la Suite de Pruebas

### Ejecución estándar — Modo Headless y Cross-Browser

Procesa en paralelo los **15 escenarios combinatorios** (casos felices y escenarios negativos de control de seguridad) sobre Chromium y Firefox:

```bash
npx playwright test
```

### Ejecución interactiva — Modo UI

Despliega la consola gráfica de Playwright para depuraciones paso a paso, inspeccionando el DOM, los selectores y las llamadas de red:

```bash
npx playwright test --ui
```

### Ejecución de un escenario específico

Filtra por identificador de caso de prueba (ejemplo: Caso Feliz `TC1`):

```bash
npx playwright test -g "TC1"
```

---

## 📊 6. Gestión de Evidencias y Reportes de Calidad

El framework implementa una política inteligente de manejo de evidencias para optimizar el rendimiento y el almacenamiento en disco:

- **📸 Capturas bajo demanda (`only-on-failure`):** Durante una ejecución exitosa no se generan imágenes redundantes. Si una aserción falla, el motor captura instantáneamente el estado visual del navegador en el momento exacto del error y lo incrusta de forma automatizada en el reporte.
- **🔍 Trazas del Sistema:** Conservación de logs de consola y estados de red enlazados directamente al elemento fallido.

### Visualizar el reporte local

```bash
npx playwright show-report
```

---

## 🔄 7. Pipeline de Integración Continua (GitHub Actions)

Este repositorio incluye soporte nativo para DevOps a través de **GitHub Actions**. El flujo de trabajo definido en `.github/workflows/playwright.yml` se activa ante cualquier evento de `push` o `pull_request` dirigido a las ramas `main` o `master`.

### Capacidades del Pipeline

- ✅ Provisión de un contenedor virtual limpio sobre `ubuntu-latest`
- ✅ Aislamiento del entorno mediante instalación limpia vía `npm ci`
- ✅ Inyección segura de la variable `BASE_URI` en tiempo de ejecución
- ✅ Procesamiento de la suite completa en paralelo
- ✅ **Persistencia de Artefactos:** Si el pipeline detecta un escenario fallido en la nube, empaqueta el directorio de reportes junto con las capturas de pantalla y los publica como artefacto descargable en GitHub, garantizando total visibilidad en el proceso de auditoría de calidad.
