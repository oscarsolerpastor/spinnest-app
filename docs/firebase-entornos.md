# Entornos de Firebase

La app usa dos proyectos de Firebase:

| Proyecto | Para qué | Dónde se configura |
| --- | --- | --- |
| Producción (`spinnest-43c1d`) | La app publicada | Vercel → *Production* |
| Pruebas | Previews de las PR y desarrollo en local | Vercel → *Preview* y `.env.local` |

Así, lo que se prueba en una preview no toca los datos reales. Las variables están en [`.env.example`](../.env.example).

## Crear el proyecto de pruebas

Se hace una vez.

1. **Crear el proyecto.** En la [consola de Firebase](https://console.firebase.google.com/), crea un proyecto nuevo, por ejemplo `spinnest-pruebas`. No hace falta activar Google Analytics.
2. **Authentication.** En *Authentication* → *Sign-in method*, activa **Correo electrónico/contraseña**.
3. **Firestore.** En *Firestore Database* → *Crear base de datos*, en modo producción y en una región europea (por ejemplo `eur3`).
4. **Realtime Database.** En *Realtime Database* → *Crear base de datos*, en modo bloqueado. Solo se usa para el aviso de «está escribiendo» del chat.
5. **App web.** En *Configuración del proyecto* → *Tus apps*, añade una app web. Copia los valores de `firebaseConfig`. El `databaseURL` sale en la página de Realtime Database.
6. **Reglas.** Despliega las reglas del repositorio en el proyecto de pruebas, con tu sesión de Firebase iniciada:

   ```bash
   npx firebase-tools login
   ```

   ```bash
   npx firebase-tools deploy --only firestore,database --project <id-del-proyecto-de-pruebas>
   ```

7. **Dominios autorizados.** Con correo y contraseña no hace falta tocarlos. Si algún día se añade inicio de sesión con Google u otro proveedor, o enlaces por correo, habrá que añadir los dominios de las previews en *Authentication* → *Settings* → *Authorized domains*.

## Configurar Vercel

En *Settings* → *Environment Variables* del proyecto de Vercel:

- Si las variables `VITE_*` de Firebase ya existen para *Production and Preview*, edítalas primero (**Edit**) y quita **Preview**: Vercel no deja tener dos entradas con la misma clave en el mismo entorno.
- Añade las del proyecto de pruebas con **Add Environment Variable** → pega el contenido de `.env.example` relleno, marcando solo **Preview**.
- Vercel avisará de que las variables con prefijo `VITE_` son públicas. Para la configuración web de Firebase es lo esperado: lo que protege los datos son las reglas. Pero nunca pongas ahí un secreto.
- Comprueba que las de **Production** siguen apuntando a `spinnest-43c1d`.
- Haz un *Redeploy* de una preview, sin la caché de compilación, para comprobarlo: la app debe dejar registrarse e iniciar sesión.

## Datos de prueba

El proyecto de pruebas empieza vacío. Regístrate desde una preview o desde local con dos cuentas de prueba para tener usuarios con los que seguir, enviar mensajes y crear colecciones. Esas cuentas no son tus cuentas reales y no deben usar tu contraseña habitual.

## Desplegar reglas en producción

`firebase.json` incluye las reglas de Firestore y de Realtime Database. Antes de desplegar en producción, compara `database.rules.json` con las reglas que tiene ahora Realtime Database en la consola de `spinnest-43c1d`: hasta ahora no estaban en el repositorio y el despliegue las sustituye.
