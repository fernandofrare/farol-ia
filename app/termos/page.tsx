import Link from "next/link";

export const metadata = {
  title: "Termos de Uso — Farol IA",
  description: "Termos e condições de uso da plataforma Farol IA.",
};

export default function TermosPage() {
  const atualizacao = "30 de novembro de 2026";

  return (
    <main className="legal">
      <div className="legal-wrap">
        <Link href="/" className="legal-back">
          ← Voltar para o site
        </Link>

        <header className="legal-head">
          <h1>Termos de Uso</h1>
          <p className="legal-date">Última atualização: {atualizacao}</p>
        </header>

        <div className="legal-intro">
          <p>
            Bem-vindo à Farol IA. Estes Termos de Uso regem o acesso e a
            utilização da nossa plataforma de atendimento automatizado por
            WhatsApp com inteligência artificial. Ao contratar ou usar o
            serviço, você concorda integralmente com as condições abaixo. Leia
            com atenção — especialmente os itens 3, 4 e 7, que tratam da
            conexão oficial com o WhatsApp, das suas responsabilidades e dos
            limites do serviço.
          </p>
        </div>

        <section className="legal-sec">
          <h2>1. Quem somos</h2>
          <p>
            A Farol IA é um serviço operado por FERNANDO CLAUS FRARE
            DESENVOLVIMENTO DE PROGRAMAS LTDA, pessoa jurídica de direito privado
            inscrita no CNPJ sob o nº 69.420.755/0001-41, sediada em Guaporé, Rio
            Grande do Sul, Brasil. Para qualquer comunicação relativa a estes
            Termos, utilize os canais oficiais informados no site farolia.store.
          </p>
        </section>

        <section className="legal-sec">
          <h2>2. O que é o serviço</h2>
          <p>
            A Farol IA fornece um assistente de inteligência artificial que
            responde automaticamente, em seu nome, às mensagens recebidas no seu
            WhatsApp Business. O assistente é configurado por você e responde
            apenas a contatos que iniciaram a conversa. O serviço inclui painel
            de configuração, registro de conversas e ferramentas de gestão de
            contatos.
          </p>
          <p>
            A conexão com o WhatsApp é feita por meio da{" "}
            <strong>WhatsApp Business Platform (API oficial da Meta)</strong>,
            conforme descrito no item 3.
          </p>
        </section>

        <section className="legal-sec legal-highlight">
          <h2>3. Conexão oficial com o WhatsApp (Provedor de Tecnologia)</h2>
          <p>
            A Farol IA conecta-se ao WhatsApp exclusivamente pela{" "}
            <strong>API oficial do WhatsApp Business (Cloud API)</strong>{" "}
            fornecida pela Meta Platforms, Inc. A Farol IA atua como{" "}
            <strong>Provedor de Tecnologia (Tech Provider)</strong> perante a
            Meta, e não como titular do seu número ou da sua conta.
          </p>
          <p>
            Durante a ativação, por meio de um fluxo oficial da Meta (Embedded
            Signup), <strong>você cria e passa a ser titular</strong> da sua
            própria Conta do WhatsApp Business (WABA) e do número conectado. A
            Farol IA opera essa conta <strong>em seu nome e sob sua
            autorização</strong>, para viabilizar o atendimento automatizado.
          </p>
          <p>
            O uso do WhatsApp fica sujeito aos termos e às políticas da Meta,
            incluindo as Políticas do WhatsApp Business e de Comércio. WhatsApp e
            Meta são marcas da Meta Platforms, Inc., que não possui relação,
            patrocínio ou endosso com a Farol IA.
          </p>
          <p>
            As tarifas que a Meta cobra pelo envio e recebimento de mensagens
            (conforme a tabela vigente da Meta) são de responsabilidade e
            titularidade sua, pagas diretamente à Meta. A assinatura da Farol IA
            é cobrada à parte e cobre o software e o processamento de inteligência
            artificial.
          </p>
        </section>

        <section className="legal-sec legal-highlight">
          <h2>4. Responsabilidade sobre a conta e o número de WhatsApp</h2>
          <p>
            A Conta do WhatsApp Business (WABA) e o número conectados à plataforma
            são de sua exclusiva titularidade e responsabilidade. Você é o único
            responsável por:
          </p>
          <ul>
            <li>
              garantir que possui autorização para usar o número e para
              automatizar o atendimento nele;
            </li>
            <li>
              cumprir os termos e as políticas da Meta e do WhatsApp Business,
              incluindo as regras sobre modelos de mensagem (templates) e
              qualidade do número;
            </li>
            <li>
              o conteúdo das configurações, mensagens e instruções fornecidas à
              inteligência artificial;
            </li>
            <li>
              a conformidade do seu atendimento com a legislação aplicável,
              incluindo normas de defesa do consumidor e de proteção de dados;
            </li>
            <li>
              não utilizar o serviço para envio de mensagens não solicitadas
              (spam), conteúdo ilícito, enganoso, discriminatório ou que viole
              direitos de terceiros.
            </li>
          </ul>
          <p>
            Recomendamos fortemente o uso de um número dedicado ao atendimento,
            separado do seu número pessoal.
          </p>
        </section>

        <section className="legal-sec legal-highlight">
          <h2>5. Decisões da Meta sobre a sua conta</h2>
          <p>
            Ainda que a conexão seja feita pela API oficial, a Meta pode, a seu
            critério e com base em suas próprias políticas, aplicar restrições,
            suspensões ou banimentos à sua conta ou ao seu número — por exemplo,
            em caso de baixa qualidade do número, denúncias de usuários ou
            violação das políticas do WhatsApp Business.
          </p>
          <p>
            A Farol IA <strong>não controla e não se responsabiliza</strong> por
            decisões da Meta a respeito da sua conta, e{" "}
            <strong>não garante</strong> a continuidade ininterrupta da conexão.
            Como a conta é de sua titularidade, eventuais medidas da Meta ficam
            restritas à sua própria conta, sem afetar os demais clientes da Farol
            IA. Suas configurações e seu histórico no painel da Farol IA
            permanecem preservados. Eventuais prejuízos comerciais decorrentes da
            indisponibilidade do número são de sua responsabilidade.
          </p>
        </section>

        <section className="legal-sec">
          <h2>6. Comportamento da inteligência artificial</h2>
          <p>
            A inteligência artificial gera respostas automaticamente com base nas
            instruções e no contexto que você fornece. Embora trabalhemos para
            que as respostas sejam úteis e adequadas, a IA pode, ocasionalmente,
            produzir informações imprecisas ou inadequadas. Você é responsável
            por revisar e ajustar a configuração do assistente e por monitorar o
            atendimento. A Farol IA não responde por decisões, acordos ou
            informações transmitidas automaticamente aos seus clientes.
          </p>
          <p>
            Para tornar a conversa mais natural, o sistema pode aguardar alguns
            segundos antes de responder cada mensagem. Esse comportamento é
            intencional. A Farol IA não realiza disparo em massa: o atendimento
            é sempre uma resposta a quem inicia o contato.
          </p>
        </section>

        <section className="legal-sec legal-highlight">
          <h2>7. Limite de uso justo (fair use)</h2>
          <p>
            A assinatura inclui um limite de uso justo do processamento de
            inteligência artificial de <strong>10.000 mensagens respondidas por
            mês</strong>. Esse limite é mais do que suficiente para a ampla maioria
            das empresas e profissionais autônomos. As tarifas de mensagem
            cobradas pela Meta são separadas e pagas por você diretamente à Meta,
            conforme o item 3.
          </p>
          <p>
            Caso o uso ultrapasse esse volume de forma recorrente, entraremos em
            contato para avaliar a melhor solução, que poderá incluir ajuste de
            plano. Reservamo-nos o direito de limitar ou suspender usos que
            caracterizem abuso, automação de disparo em massa ou tentativa de
            burlar as proteções do serviço.
          </p>
          <p>
            É <strong>expressamente proibido</strong> usar a plataforma para: envio de
            mensagens em massa ou não solicitadas (spam/disparo); golpes, fraudes,
            phishing, falsas cobranças ou falsos prêmios; se passar por outra pessoa,
            empresa, instituição financeira ou órgão público; oferta de produtos ou
            serviços ilícitos; ou qualquer conduta que viole a lei ou as políticas do
            WhatsApp e da Meta.
          </p>
          <p>
            Havendo indício de uso ilícito ou fraudulento, poderemos{" "}
            <strong>suspender o atendimento imediatamente</strong>, sem aviso prévio, para
            proteger os usuários finais e a conformidade com a Meta; a confirmação do uso
            indevido enseja o encerramento definitivo. Quando o volume ultrapassar o plano
            de forma legítima, poderemos propor uma assinatura mais robusta compatível com
            o uso.
          </p>
        </section>

        <section className="legal-sec">
          <h2>8. Planos, pagamento e cancelamento</h2>
          <p>
            O serviço é oferecido por assinatura mensal, sem fidelidade e sem
            taxa de instalação. A primeira mensalidade é cobrada em condição
            promocional (atualmente R$47) e, a partir do segundo mês, aplica-se o
            valor vigente informado no site no momento da contratação (atualmente
            R$247 por mês). As tarifas de mensagem da Meta não estão incluídas na
            assinatura e são pagas por você diretamente à Meta. A Farol IA pode
            reajustar o valor da assinatura periodicamente, a seu critério, em
            razão de custos de mercado, variação de tributos e custos operacionais
            e de fornecedores; os reajustes são comunicados com antecedência
            razoável pelos canais oficiais e, caso você não concorde com o novo
            valor, pode cancelar antes da sua vigência. Você pode cancelar a
            qualquer momento; o cancelamento encerra a renovação seguinte e não
            gera multa.
          </p>
        </section>

        <section className="legal-sec">
          <h2>9. Disponibilidade e suporte</h2>
          <p>
            Empenhamo-nos para manter o serviço disponível de forma contínua,
            mas ele pode sofrer interrupções por manutenção, falhas técnicas,
            indisponibilidade de terceiros (incluindo a própria Meta/WhatsApp) ou
            causas fora do nosso controle. O serviço é fornecido "no estado em
            que se encontra", sem garantias de resultado comercial específico.
          </p>
        </section>

        <section className="legal-sec">
          <h2>10. Proteção de dados (LGPD)</h2>
          <p>
            O tratamento de dados pessoais segue a Lei nº 13.709/2018 (LGPD) e
            está detalhado na nossa{" "}
            <Link href="/privacidade" className="legal-link">
              Política de Privacidade
            </Link>
            , que é parte integrante destes Termos. Ao usar o serviço, você atua
            como controlador dos dados dos seus próprios clientes e é
            responsável por possuir base legal adequada para o atendimento
            automatizado.
          </p>
        </section>

        <section className="legal-sec">
          <h2>11. Limitação de responsabilidade</h2>
          <p>
            Na máxima extensão permitida pela lei, a responsabilidade total da
            Farol IA perante você fica limitada ao valor efetivamente pago pelo
            serviço nos três meses anteriores ao evento que originou a demanda.
            Não respondemos por danos indiretos, lucros cessantes ou perda de
            oportunidades de negócio.
          </p>
        </section>

        <section className="legal-sec">
          <h2>12. Alterações destes Termos</h2>
          <p>
            Podemos atualizar estes Termos periodicamente. Mudanças relevantes
            serão comunicadas pelos canais oficiais. O uso continuado do serviço
            após a atualização representa concordância com a nova versão.
          </p>
        </section>

        <section className="legal-sec">
          <h2>13. Foro</h2>
          <p>
            Estes Termos são regidos pelas leis brasileiras. Fica eleito o foro
            da comarca de Guaporé, Rio Grande do Sul, para dirimir questões
            decorrentes deste contrato, salvo disposição legal em contrário
            aplicável a relações de consumo.
          </p>
        </section>

        <footer className="legal-foot">
          <p>
            Ao contratar ou utilizar a Farol IA, você declara ter lido,
            compreendido e aceito estes Termos de Uso.
          </p>
          <Link href="/privacidade" className="legal-link">
            Ler a Política de Privacidade →
          </Link>
        </footer>
      </div>
    </main>
  );
}
