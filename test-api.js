async function test() {
  const url = 'http://localhost:3000/api/contacto';
  const data = {
    nome: 'Teste Local',
    email: 'teste@mensana.pt',
    contexto: 'clinico-privado',
    razao: 'curiosidade',
    mensagem: 'Isto é um teste automático',
    consentimentoContacto: true,
    consentimentoNewsletter: false,
    website: ''
  };

  console.log('--- TEST 1: Normal Submit ---');
  let res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-forwarded-for': '1.2.3.4' },
    body: JSON.stringify(data)
  });
  console.log(res.status, await res.json());

  console.log('--- TEST 2: Honeypot ---');
  res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-forwarded-for': '2.2.2.2' },
    body: JSON.stringify({ ...data, website: 'bot-filled' })
  });
  console.log(res.status, await res.json());

  console.log('--- TEST 3: Rate Limit ---');
  for(let i=0; i<4; i++) {
    res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-forwarded-for': '3.3.3.3' },
      body: JSON.stringify(data)
    });
    console.log(`Req ${i+1}:`, res.status, await res.json());
  }
}
test();
