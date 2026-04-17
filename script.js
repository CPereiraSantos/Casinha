const API_URL = 'https://script.google.com/macros/s/AKfycbxfYn3_btzOabatuW5q1HalA--MyxHeit10hrTzij_XIRjL78MzmbxYdHS7FWcsLl4M/exec';

async function carregar(){
 const r = await fetch(API_URL);
 const dados = await r.json();
 const tbody = document.getElementById('lista');
 tbody.innerHTML='';
 let total=0;
 dados.forEach(i=>{
   total += Number(i.valor);
   tbody.innerHTML += `<tr><td>${i.data}</td><td>${i.responsavel}</td><td>${i.descricao}</td><td>${i.categoria}</td><td>R$ ${Number(i.valor).toFixed(2)}</td></tr>`;
 });
 document.getElementById('total').innerText='R$ '+total.toFixed(2);
}

form.addEventListener('submit', async(e)=>{
 e.preventDefault();
 const payload={
 data:data.value,responsavel:responsavel.value,descricao:descricao.value,
 categoria:categoria.value,valor:valor.value
 };
 await fetch(API_URL,{method:'POST',body:JSON.stringify(payload)});
 form.reset();
 carregar();
});

carregar();
