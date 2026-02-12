// Script para ver la estructura de datos que trae el fetch

fetch('https://jsonplaceholder.typicode.com/users')
    .then(response => response.json())
    .then(data => {
        console.log('CANTIDAD DE USUARIOS:', data.length);
        console.log('\n' + '='.repeat(80));
        console.log('PRIMER USUARIO (ejemplo):');
        console.log('='.repeat(80) + '\n');
        console.log(JSON.stringify(data[0], null, 2));
        
        console.log('\n' + '='.repeat(80));
        console.log('TODOS LOS USUARIOS (resumido):');
        console.log('='.repeat(80) + '\n');
        data.forEach((user, index) => {
            console.log(`${index + 1}. Username: "${user.username}" | Nombre: "${user.name}" | Email: "${user.email}" | Teléfono: "${user.phone}" | Ciudad: "${user.address.city}"`);
        });
    })
    .catch(error => console.error('Error:', error));