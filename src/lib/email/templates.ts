interface ContactNotificationParams {
  nome: string;
  email: string;
  contexto: string;
  razao: string;
  mensagem?: string;
  timestamp: string;
}

export function renderContactNotification({
  nome,
  email,
  contexto,
  razao,
  mensagem,
  timestamp
}: ContactNotificationParams) {
  const subject = `[Mensana] ${razao} · ${contexto} · ${nome}`;
  
  const map: Record<string, string> = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    "'": '&#39;',
    '"': '&quot;'
  };

  const sanitize = (str: string) => str.replace(/[&<>'"]/g, tag => map[tag] || tag);

  const safeNome = sanitize(nome);
  const safeEmail = sanitize(email);
  const safeContexto = sanitize(contexto);
  const safeRazao = sanitize(razao);
  const safeMensagem = mensagem ? sanitize(mensagem).replace(/\n/g, '<br/>') : '<em>Sem mensagem.</em>';

  const html = `
    <!DOCTYPE html>
    <html lang="pt-PT">
    <head>
      <meta charset="utf-8">
      <title>${subject}</title>
      <style>
        body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #ffffff; color: #1c2331; line-height: 1.6; margin: 0; padding: 0; }
        .container { max-width: 600px; margin: 0 auto; padding: 40px 20px; }
        .header { margin-bottom: 32px; border-bottom: 1px solid #e5e7eb; padding-bottom: 16px; }
        .logo { font-size: 24px; font-weight: bold; color: #0f4c5c; letter-spacing: -0.5px; }
        .content { margin-bottom: 32px; }
        .field { margin-bottom: 16px; }
        .label { font-size: 12px; text-transform: uppercase; color: #6b7280; font-weight: 600; letter-spacing: 0.5px; display: block; margin-bottom: 4px; }
        .value { font-size: 16px; }
        .message-box { background-color: #f9fafb; border: 1px solid #e5e7eb; border-radius: 6px; padding: 16px; margin-top: 8px; font-size: 15px; }
        .footer { font-size: 12px; color: #9ca3af; border-top: 1px solid #e5e7eb; padding-top: 16px; text-align: center; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <div class="logo">Mensana</div>
        </div>
        <div class="content">
          <div class="field">
            <span class="label">Razão do Contacto</span>
            <span class="value">${safeRazao}</span>
          </div>
          <div class="field">
            <span class="label">Contexto</span>
            <span class="value">${safeContexto}</span>
          </div>
          <div class="field">
            <span class="label">Nome</span>
            <span class="value">${safeNome}</span>
          </div>
          <div class="field">
            <span class="label">Email</span>
            <span class="value"><a href="mailto:${safeEmail}" style="color: #0f4c5c;">${safeEmail}</a></span>
          </div>
          <div class="field">
            <span class="label">Data/Hora</span>
            <span class="value">${timestamp}</span>
          </div>
          <div class="field" style="margin-top: 24px;">
            <span class="label">Mensagem</span>
            <div class="message-box">
              ${safeMensagem}
            </div>
          </div>
        </div>
        <div class="footer">
          Enviado via mensana.pt
        </div>
      </div>
    </body>
    </html>
  `;

  const text = `
Nova mensagem de ${nome} (${email})

Razão: ${razao}
Contexto: ${contexto}
Nome: ${nome}
Email: ${email}
Data/Hora: ${timestamp}

Mensagem:
${mensagem || 'Sem mensagem.'}
  `.trim();

  return { subject, html, text };
}

interface ContactAutoReplyParams {
  nome: string;
}

export function renderContactAutoReply({ nome }: ContactAutoReplyParams) {
  const subject = "Recebemos a tua mensagem · Mensana";
  
  const map: Record<string, string> = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    "'": '&#39;',
    '"': '&quot;'
  };

  const sanitize = (str: string) => str.replace(/[&<>'"]/g, tag => map[tag] || tag);
  
  const safeNome = sanitize(nome);

  const html = `
    <!DOCTYPE html>
    <html lang="pt-PT">
    <head>
      <meta charset="utf-8">
      <title>${subject}</title>
      <style>
        body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #ffffff; color: #1c2331; line-height: 1.6; margin: 0; padding: 0; }
        .container { max-width: 600px; margin: 0 auto; padding: 40px 20px; }
        .content { font-size: 16px; margin-bottom: 32px; }
        .signature { font-size: 15px; color: #4b5563; border-top: 1px solid #e5e7eb; padding-top: 24px; margin-top: 32px; }
        .brand { font-weight: 600; color: #0f4c5c; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="content">
          <p>Olá ${safeNome},</p>
          <p>A tua mensagem chegou bem. Respondemos em 48 horas úteis.</p>
          <p>Obrigado pelo cuidado que tiveste em escrever.</p>
          <p>— A equipa Mensana</p>
        </div>
        <div class="signature">
          <a href="mailto:contacto@mensana.pt" style="color: #0f4c5c; text-decoration: none;">contacto@mensana.pt</a> · <a href="https://mensana.pt" style="color: #0f4c5c; text-decoration: none;" class="brand">mensana.pt</a>
        </div>
      </div>
    </body>
    </html>
  `;

  const text = `
Olá ${nome},

A tua mensagem chegou bem. Respondemos em 48 horas úteis.
Obrigado pelo cuidado que tiveste em escrever.

— A equipa Mensana

contacto@mensana.pt · mensana.pt
  `.trim();

  return { subject, html, text };
}
