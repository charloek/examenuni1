//declaracion de objetos

const inputUser = document.getElementById('user');
const inputPassword = document.getElementById('password');
const btnIngresar = document.querySelector('button');
const Error = document.getElementById('Error');
const labelUsuario = document.getElementById('usuario');

//declaracion de funciones
function mandarError(mensaje, tiempo){
    Error.style.color = 'red';
    Error.textContent = mensaje;
    setTimeout(() => {
        Error.textContent = '';
    }, tiempo);
}

function mandarExito(mensaje, tiempo){
    Error.style.color = 'green';
    Error.textContent = mensaje;
    setTimeout(() => {
        Error.textContent = '';
    }, tiempo);
}

function limpiarCampos(){
    labelUsuario.innerHTML = '';
}

function mostrarUsuario(data){
    labelUsuario.innerHTML = `
        <strong>Nombre:</strong> ${data.name}<br>
        <strong>Email:</strong> ${data.email}<br>
        <strong>Teléfono:</strong> ${data.phone}<br>
        <strong>Ciudad:</strong> ${data.address.city}
    `;
}

function validarLogin(){
    //validar que los campos no esten vacios
    let username = inputUser.value;
    let password = inputPassword.value;

    if(!username || !password){
        limpiarCampos();
        mandarError('Usuario o contraseña incorrectos', 5000);
        
        //restaurar mensaje inicial en contenedor de compras
        if(typeof restaurarMensajeInicial === 'function'){
            restaurarMensajeInicial();
        }
        return;
    }

    //hacer peticion
    let url = "https://jsonplaceholder.typicode.com/users";
    fetch(url, { method: 'GET' })
    .then(response => {
        if (!response.ok) {
            throw new Error('Error en la solicitud');
        }
        return response.json();
    })
    .then(data => {
        //buscar usuario en el array que coincida con el username
        let usuarioEncontrado = data.find(user => user.username === username);
        
        if (!usuarioEncontrado) {
            throw new Error('Usuario o contraseña incorrectos');
        }
        
        limpiarCampos();
        mandarExito('Usuario encontrado', 3000);
        mostrarUsuario(usuarioEncontrado);
        
        //cargar compras del usuario
        if(typeof cargarComprasUsuario === 'function'){
            cargarComprasUsuario(usuarioEncontrado.id);
        }
    })
    .catch(() => {
        limpiarCampos();
        mandarError('Usuario o contraseña incorrectos', 5000);
        
        //restaurar mensaje inicial en contenedor de compras
        if(typeof restaurarMensajeInicial === 'function'){
            restaurarMensajeInicial();
        }
    });
}

//asignacion de eventos
btnIngresar.addEventListener('click', validarLogin);
