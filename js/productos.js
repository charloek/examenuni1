//declaracion de objetos
const contenedorCompras = document.getElementById('contenedorCompras');

//declaracion de funciones

//funcion asincrona para obtener carritos
async function obtenerCarritos(){
    try {
        let url = "https://fakestoreapi.com/carts";
        let response = await fetch(url, { method: 'GET' });
        
        if (!response.ok) {
            throw new Error('Error al obtener carritos');
        }
        
        let data = await response.json();
        return data;
    } catch (error) {
        console.error('Error en obtenerCarritos:', error);
        return [];
    }
}

//funcion para limpiar el contenedor
function limpiarContenedorCompras(){
    contenedorCompras.innerHTML = '';
}

//funcion para restaurar mensaje inicial
function restaurarMensajeInicial(){
    limpiarContenedorCompras();
    const h1 = document.createElement('h1');
    h1.textContent = 'Inicia sesión para ver tus compras';
    h1.style.color = 'blue';
    h1.style.fontSize = 'large';
    contenedorCompras.appendChild(h1);
}

//funcion para crear un div de carrito con createElement
function crearDivCarrito(carrito){
    //crear div principal
    const divCarrito = document.createElement('div');
    divCarrito.style.marginBottom = '20px';
    divCarrito.style.padding = '10px';
    divCarrito.style.backgroundColor = '#f0f0f0';
    divCarrito.style.borderRadius = '5px';
    divCarrito.style.textAlign = 'left';
    divCarrito.style.color = 'black';
    
    //crear label
    const labelCarrito = document.createElement('label');
    labelCarrito.style.color = 'black';
    
    //crear texto del carrito ID
    const textoCarritoId = document.createTextNode(`Carrito ID: ${carrito.id}`);
    labelCarrito.appendChild(textoCarritoId);
    labelCarrito.appendChild(document.createElement('br'));
    
    //crear texto de fecha
    const textoFecha = document.createTextNode(`Fecha: ${carrito.date}`);
    labelCarrito.appendChild(textoFecha);
    labelCarrito.appendChild(document.createElement('br'));
    labelCarrito.appendChild(document.createElement('br'));
    
    //crear lista de productos
    const ul = document.createElement('ul');
    ul.style.color = 'black';
    
    //iterar productos del carrito
    carrito.products.forEach(producto => {
        const li = document.createElement('li');
        const textoProducto = document.createTextNode(`Producto ID: ${producto.productId} | Cantidad: ${producto.quantity}`);
        li.appendChild(textoProducto);
        ul.appendChild(li);
    });
    
    //agregar ul al label
    labelCarrito.appendChild(ul);
    
    //agregar label al div
    divCarrito.appendChild(labelCarrito);
    
    return divCarrito;
}

//funcion para mostrar carritos del usuario
function mostrarCarritos(carritos){
    if(carritos.length === 0){
        const mensajeVacio = document.createElement('p');
        mensajeVacio.textContent = 'No hay compras registradas para este usuario';
        mensajeVacio.style.color = 'black';
        contenedorCompras.appendChild(mensajeVacio);
        return;
    }
    
    //crear un div por cada carrito
    carritos.forEach(carrito => {
        const divCarrito = crearDivCarrito(carrito);
        contenedorCompras.appendChild(divCarrito);
    });
}

//funcion principal asincrona para cargar compras del usuario
async function cargarComprasUsuario(userId){
    //limpiar contenedor
    limpiarContenedorCompras();
    
    //mostrar mensaje de carga
    const mensajeCarga = document.createElement('h2');
    mensajeCarga.textContent = 'Cargando compras...';
    mensajeCarga.style.color = 'white';
    contenedorCompras.appendChild(mensajeCarga);
    
    //obtener todos los carritos
    const todosLosCarritos = await obtenerCarritos();
    
    //filtrar carritos del usuario logueado
    const carritosUsuario = todosLosCarritos.filter(carrito => carrito.userId === userId);
    
    //limpiar mensaje de carga
    limpiarContenedorCompras();
    
    //mostrar carritos
    mostrarCarritos(carritosUsuario);
}
