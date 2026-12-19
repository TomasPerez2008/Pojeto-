# Ficha del producto: Pojeto Detailing

## La frase
Pojeto Detailing es una web de reservas de detallado y protección de carros para conductores de Bogotá que quieren su carro como nuevo, sin perder tiempo cuadrando la cita por mensajes.

## El problema
Hoy los clientes llegan por Instagram, preguntan precios por WhatsApp y cuadran la fecha con muchos mensajes. Muchos se cansan y no agendan, y las reservas se pierden entre chats.

## Para quién es
Personas en Bogotá que cuidan su carro (nuevo o clásico) y quieren protegerlo (cerámico, porcelanizado 3M, Liquid Cristal), arreglar rines o pintura, o dejarlo brillando.

## La acción principal (función estrella del MVP)
Agendar una cita de detallado en 1 minuto: escoger servicio, carro y fecha.

## Pantallas (del boceto)
Referencia: el Instagram @pojeto_detailing (logo de fibra de carbono, fotos de trabajos reales).
1. Lo que ve alguien al entrar: foto grande de un carro brillando, título, botón "Agendar cita", servicios con fotos y galería de trabajos.
2. La acción principal: escoger servicio (cerámico, porcelanizado 3M, Liquid Cristal, pintura, rines, interior), datos del carro (marca, modelo, placa) y fecha y hora.
3. Qué pasa después: "¡Cita recibida! Te confirmamos por WhatsApp" y en "Mi garaje" el cliente ve sus citas y su estado (pendiente, confirmada, lista).

## Cómo usa cada herramienta
- **Landing (GitHub + Vercel):** servicios, galería de trabajos reales, botón de WhatsApp y ubicación en Bogotá.
- **Cuentas (WorkOS):** entrar con Google para agendar y ver Mi garaje.
- **Datos (Supabase):** se guardan las citas y los carros de cada cliente. Cada cliente ve solo lo suyo; el dueño ve todas las citas en un panel para confirmarlas.
- **Métricas (PostHog):** cuántos entran, cuántos tocan "Agendar cita", cuántos la terminan y qué servicio se agenda más.
- **Agente de voz (ElevenLabs):** asistente amable que responde dudas de los servicios y lleva a agendar.

## Marca
- Nombre: Pojeto Detailing
- Colores: principal #111111 · secundario #D62828
- Estilo: premium y elegante, fondo oscuro tipo fibra de carbono, fotos grandes de carros brillando, textos cortos.

## Ruta por capas
- Capa 1 · Landing: servicios, galería, WhatsApp y botón "Agendar cita".
- Capa 2 · Cuentas: login con Google y "Mi garaje".
- Capa 3 · Datos: citas y carros guardados; panel del dueño para confirmar.
- Capa 4 · Métricas: visitas, toques en "Agendar cita", citas terminadas, servicio más pedido.
- Capa 5 · Agente de voz: responde dudas de servicios y lleva a agendar.

## Qué sigue (fuera del MVP)
- Recordatorio automático de mantenimiento del cerámico o porcelanizado.
- Pagos en línea.
- Cupones por referir amigos.
- Reseñas de clientes reales.
- Planes mensuales de lavado.

## Pendiente
- Precios de cada servicio: los da el dueño. Mientras tanto la web dice "Cotiza gratis" y el agente dice que el precio depende del carro (no inventa precios).

## Preguntas que responde el agente de voz
1. ¿Qué servicio necesita mi carro?
2. ¿Qué diferencia hay entre el cerámico y el porcelanizado?
3. ¿Cuánto dura la protección y cada cuánto se hace mantenimiento?
4. ¿Dónde están y cómo agendo?
5. ¿Cuánto tiempo se demora el trabajo?
