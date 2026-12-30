### Modo desarrollo

1. copiar el .env.template en un archivo .env
2. ejecutar ```npm install```
3. abrir docker y ejecutar el comando ```docker compose up -d``` 
4. ejecutar ```npx prisma init```
5. ejecutar ```npx prisma migrate dev```
6. ejecutar ```npm run dev```
 

### Nota

Faltaron estas 2 funcionalidades:
1. Ingresar mediante Google.
2. Gestionar usuarios con permisos de Administrador o Solo lectura.


Las demas funcionalidades estan correctamente hechas:
1. Ver el total de ventas.
2. Ver la evolución de las ventas mes a mes.
3. Identificar los productos/SKU más vendidos.
4. Ver cuánto ha vendido cada vendedor.
5. Consultar la información de los pedidos.


Dentro de la carpeta public estan las evidencias de la pagina.
Se tiene que subir la data a la BD, yo tengo el backup, tambien lo adjunto en la carpeta public