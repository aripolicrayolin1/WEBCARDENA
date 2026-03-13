# **App Name**: AgroTech Hidalgo

## Core Features:

- Secure User Authentication: Sistema de autenticación robusto con soporte para inicio de sesión vía email/password y con proveedores sociales como Google y Facebook (usando Firebase Auth).
- Real-time Sensor Dashboard: Visualización intuitiva en tiempo real de datos de sensores (Humedad, Temperatura, Punto de Rocío y Evapotranspiración) presentados en tarjetas informativas.
- AI Predictive Analysis Tool: Un tool avanzado que utiliza Gemini 1.5 Flash a través de Genkit para analizar los datos de los sensores. Proporciona una evaluación de riesgos de plagas, identifica posibles tipos de plagas y genera recomendaciones técnicas para insecticidas y tratamientos de tierras.
- Community Marketplace: Una sección dedicada donde los agricultores pueden crear 'Tiendas' para listar, vender y/o intercambiar productos e insumos agrícolas. Los datos se persisten en Firebase Firestore.
- Job Board for Farm Assistance: Módulo de bolsa de trabajo para publicar y encontrar oportunidades como ayudantes en campos agrícolas específicos. Los datos de las ofertas y postulaciones se almacenan en Firebase Firestore.
- Farm Management: Sección personalizable que permite a los usuarios registrar y visualizar diferentes parcelas o terrenos ('Fincas') que poseen, con capacidad de guardar información detallada en Firebase Firestore.

## Style Guidelines:

- Palette is inspired by the vibrant green of cultivated fields and professional utility. Primary color: Deep forest green (#2e7d32). This anchors the brand, conveying growth and reliability. The overall scheme is light to ensure clarity and professionalism for data presentation.
- Background color: A very subtle and desaturated light green (#F2FAF2), providing a clean canvas that subtly echoes the primary hue without overwhelming the content.
- Accent color: A lively, analogous lime green (#9BE143) used for calls to action, highlights, and interactive elements. It offers strong contrast against the primary and background colors, ensuring visual prominence where needed.
- Headline font: 'Space Grotesk' (sans-serif) for its modern, slightly technical feel, ideal for showcasing data and feature titles. Body font: 'Inter' (sans-serif), chosen for its excellent readability and neutrality, suitable for extended text in dashboards and community posts.
- Clean, line-based icons with an agricultural or technical motif. Use universal symbols for data, authentication, marketplace items, and job listings, ensuring clarity and an international appeal appropriate for the target audience.
- A card-based, modular layout structure (enabled by Tailwind CSS) will be used for the Sensor Dashboard and community sections. This provides a clear, organized, and scalable display of information, suitable for professional tools.
- Subtle, functional animations for data updates in the Sensor Dashboard and smooth transitions between community sections, enhancing user experience without distracting from core information.