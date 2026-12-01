import { createClient } from "@/lib/supabase-server";
import { NextResponse } from "next/server";

// POST /api/conectar/guia-meta
// Disparado quando o cliente clica em "Não tenho conta Meta Business" no /conectar.
// Além de abrir o guia na tela, REENVIA o guia por e-mail (e, futuramente, por
// mensagem) junto com a mensagem oficial de que a Farol é parceira oficial da Meta
// e opera pela API oficial. Best-effort: nunca trava a UI.

const GUIA_HTML = `
  <div style="font-family:system-ui,Arial,sans-serif;max-width:560px;margin:0 auto;color:#1a1a1a">
    <h2 style="margin:0 0 12px">Como criar sua conta Meta Business</h2>
    <p style="font-size:14px;line-height:1.6">
      A <b>Farol IA é parceira oficial da Meta</b> e trabalha com a <b>API oficial</b>
      do WhatsApp Business. Para começar, você cria a sua própria conta Meta Business
      e conecta — é um processo simples e guiado, e é o que mantém o seu número e os
      seus dados sob a sua titularidade.
    </p>
    <!-- GUIA PASSO-A-PASSO: o conteúdo detalhado (com as telas reais da Meta) será
         inserido aqui. Manter este bloco como o ponto único de edição do guia. -->
    <p style="font-size:14px;line-height:1.6">
      Em instantes você recebe aqui o passo a passo completo, com cada tela e botão.
      Qualquer dúvida, é só responder este e-mail.
    </p>
    <p style="font-size:12px;color:#888;margin-top:20px">
      Farol IA — atendimento por WhatsApp com inteligência artificial · farolia.store
    </p>
  </div>
`;

export async function POST() {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user?.email) return NextResponse.json({ erro: "Não autenticado." }, { status: 401 });

  const RESEND_KEY = process.env.RESEND_API_KEY;
  if (!RESEND_KEY) return NextResponse.json({ ok: true, enviado: false });

  try {
    await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${RESEND_KEY}`,
      },
      body: JSON.stringify({
        from: "Farol IA <onboarding@farolia.store>",
        to: [user.email],
        subject: "Como criar sua conta Meta Business — guia Farol IA",
        html: GUIA_HTML,
      }),
    });
  } catch (e) {
    console.error("[guia-meta] resend:", e instanceof Error ? e.message : e);
    return NextResponse.json({ ok: true, enviado: false });
  }

  // TODO(canal de mensagem): reenviar o mesmo guia por mensagem (WhatsApp/SMS) quando
  // o canal for definido. Nesse ponto o cliente ainda não conectou o WhatsApp, então
  // depende de um provedor de SMS ou de um número da própria Farol para WhatsApp.
  return NextResponse.json({ ok: true, enviado: true });
}
