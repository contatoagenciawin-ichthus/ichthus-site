import type { ReactNode } from "react"
import { AlertTriangle, Pause, Wind, Rewind, Play, MessageSquare, Check } from "lucide-react"
import { MediaBlock, StepFlow } from "./resource-guide"

export type Topic = {
  id: string
  group: string
  title: string
  body: ReactNode
}

export const topics: Topic[] = [
  {
    id: "roteiro",
    group: "antes-de-gravar",
    title: "Antes de gravar, saiba o que você quer dizer",
    body: (
      <>
        <p>Antes de gravar, pare por alguns minutos e defina a ideia principal do vídeo.</p>
        <p>Não tente falar tudo em um único conteúdo.</p>
        <p>Vídeo bom tem direção.</p>
        <p>Ele começa em um ponto, desenvolve uma ideia e termina conduzindo a pessoa para algum lugar.</p>
      </>
    ),
  },
  {
    id: "estrutura",
    group: "antes-de-gravar",
    title: "Use uma estrutura simples",
    body: (
      <>
        <p>Você não precisa decorar um texto inteiro.</p>
        <p>Mas precisa ter um caminho.</p>
        <p>Uma estrutura simples ajuda muito:</p>
        <ul>
          <li><strong>Gancho:</strong> o começo do vídeo, responsável por prender a atenção.</li>
          <li><strong>Identificação:</strong> o momento em que a pessoa percebe que aquele assunto tem relação com ela.</li>
          <li><strong>Aprofundamento:</strong> a explicação do problema, dúvida, erro ou situação.</li>
          <li><strong>Entrega:</strong> a ideia principal, orientação ou verdade que você quer transmitir.</li>
          <li><strong>Fechamento:</strong> o próximo passo, a conclusão ou a chamada para ação.</li>
        </ul>
        <p>Essa estrutura evita que o vídeo fique perdido.</p>
        <p>Ela também ajuda você a falar com mais naturalidade, porque você não precisa decorar palavra por palavra. Só precisa saber a ordem das ideias.</p>
      </>
    ),
  },
  {
    id: "vertical",
    group: "tecnica",
    title: "Grave sempre com o celular na vertical",
    body: (
      <>
        <p>Para redes sociais, grave com o celular em pé.</p>
        <p>Esse é o formato usado em Reels, Shorts, TikTok e stories.</p>
        <p>Quando o vídeo é gravado na horizontal, boa parte da tela se perde. Mesmo que a imagem esteja bonita, o conteúdo fica menos adequado para o formato em que será publicado.</p>
        <p>Antes de gravar, confira:</p>
        <ul>
          <li>O celular está na vertical?</li>
          <li>A imagem está ocupando bem a tela?</li>
          <li>Existe espaço para legendas e títulos?</li>
          <li>O rosto não está muito perto das bordas?</li>
        </ul>
        <p>Parece básico, mas esse é um dos erros mais comuns.</p>
      </>
    ),
  },
  {
    id: "camera-nativa",
    group: "tecnica",
    title: "Grave pela câmera do celular",
    body: (
      <>
        <p>Sempre que possível, grave pela câmera do próprio celular, não direto pelo aplicativo da rede social.</p>
        <p>A câmera nativa costuma preservar melhor a qualidade da imagem.</p>
        <p>Antes de começar:</p>
        <ul>
          <li>Limpe a lente.</li>
          <li>Ative o modo avião ou modo foco.</li>
          <li>Confira a bateria.</li>
          <li>Veja se há espaço disponível no celular.</li>
          <li>Use resolução em 1080p ou 4K, caso seu aparelho permita.</li>
          <li>Evite zoom digital.</li>
          <li>Evite filtros, efeitos e embelezamento exagerado.</li>
          <li>Ative as linhas de grade da câmera, se essa opção estiver disponível.</li>
        </ul>
        <p>As linhas de grade ajudam a manter o celular reto, posicionar melhor o rosto e respeitar os espaços da tela.</p>
        <p>Não precisa dominar todas as configurações do aparelho. Só esses cuidados já melhoram bastante o resultado.</p>
      </>
    ),
  },
  {
    id: "enquadramento",
    group: "tecnica",
    title: "Enquadramento: deixe espaço para o vídeo respirar",
    body: (
      <>
        <p>O celular deve ficar na altura dos olhos.</p>
        <p>Nem muito baixo.</p>
        <p>Nem muito alto.</p>
        <p>Quando a câmera fica baixa demais, o rosto perde proporção e a imagem transmite menos segurança. Quando fica alta demais, o vídeo pode parecer informal ou distante.</p>
        <p>O ideal é olhar para a lente da câmera, não para a sua imagem na tela.</p>
        <p>Isso faz diferença.</p>
        <p>Quem assiste sente mais conexão quando você olha para a lente.</p>

        <h4>Espaço acima da cabeça</h4>
        <p>Deixe um pequeno espaço acima da cabeça.</p>
        <p>Como referência, pense em algo entre 1 e 2 dedos.</p>
        <p>Evite encostar a testa no topo do vídeo.</p>
        <p>Também evite deixar espaço demais acima da cabeça, porque isso joga o rosto para baixo e piora a composição.</p>

        <h4>Laterais</h4>
        <p>Não fique espremido nas laterais.</p>
        <p>Deixe margem dos dois lados para que o vídeo tenha respiro e permita ajustes na edição.</p>

        <h4>Gesticulação segura</h4>
        <p>Deixe espaço suficiente para que cotovelos e mãos apareçam na imagem sem bater nas bordas da tela quando você falar com mais energia.</p>

        <MediaBlock
          title="Área segura para redes sociais"
          description="Além de enquadrar bem o rosto, pense também nos elementos que aparecem na tela depois que o vídeo é publicado. Nome do perfil, legenda, botões laterais, ícones, comentários e informações da publicação ocupam partes importantes da tela. Por isso, mantenha rosto, mãos e informações principais dentro da área central do vídeo."
          images={[
            { src: "area-segura", alt: "Área segura no enquadramento", caption: "Área segura" },
            { src: "area-atencao", alt: "Áreas de atenção no enquadramento", caption: "Áreas de atenção" },
          ]}
        />

        <p>Evite deixar textos, objetos importantes ou gestos principais muito próximos do topo, das laterais ou da parte inferior da tela.</p>
        <p>A área central é onde a mensagem respira melhor e corre menos risco de ser coberta pela interface da rede social.</p>
        <p>Use a área central para o que realmente importa: rosto, olhar, mãos e mensagem principal.</p>
        <p>As bordas e a parte inferior devem ficar mais livres, porque costumam receber botões, legendas e informações da plataforma.</p>
      </>
    ),
  },
  {
    id: "luz",
    group: "tecnica",
    title: "Luz: o rosto precisa aparecer bem",
    body: (
      <>
        <div className="guide-illustrated-intro">
          <div className="guide-prose">
        <p>A luz deve iluminar o seu rosto.</p>
        <p>Sempre que possível, grave de frente para uma janela.</p>
        <p>A luz natural costuma deixar a imagem mais bonita, leve e nítida.</p>
        <p>Mas atenção: a janela deve estar na sua frente, não atrás.</p>
        <p>Quando a luz vem de trás, o rosto escurece e a câmera tenta compensar. O resultado costuma ficar ruim.</p>

          </div>
        <MediaBlock

          title="Luz de frente x luz contra"
          description="A luz deve estar à sua frente. Quando a janela fica atrás, o rosto escurece e a imagem perde qualidade."
          images={[{ src: "topico-luz", alt: "Comparativo de iluminação: janela na frente e janela atrás da pessoa" }]}
        />
        </div>

        <h4>Quando não houver boa luz natural</h4>
        <p>Use uma ring light ou bastão de LED.</p>
        <p>A luz deve ficar na sua frente, próxima ao celular, apontada para o rosto.</p>
        <p>No caso da ring light, o celular geralmente fica no centro ou logo à frente dela.</p>
        <p>Prefira luzes com regulagem de intensidade.</p>
        <p>Também é útil ter ajuste de temperatura de cor, para evitar uma imagem muito branca, amarelada ou artificial.</p>
        <p>Mais importante do que ter uma luz muito forte é conseguir controlar a iluminação.</p>

        <h4>Ring light</h4>
        <p>É prática, fácil de usar e funciona bem para gravações rápidas.</p>
        <p>Ela ilumina o rosto de forma direta e uniforme.</p>
        <p>Pode ser ótima para quem grava sozinho.</p>

        <h4>Bastão ou painel de LED</h4>
        <p>Costuma dar mais controle.</p>
        <p>Pode deixar a imagem mais natural, principalmente quando permite ajustar intensidade e temperatura.</p>
        <p>Também funciona bem quando você quer uma luz menos marcada no rosto.</p>

        <h4>Luz de fundo</h4>
        <p>Uma luz no fundo pode deixar o vídeo mais interessante.</p>
        <p>Pode ser uma luminária, uma luz indireta ou um ponto de iluminação atrás de você.</p>
        <p>Ela ajuda a criar profundidade e separa você do ambiente.</p>
        <p>Não é obrigatório, mas melhora a percepção visual.</p>

        <h4>Evite</h4>
        <ul>
          <li>Gravar contra a janela.</li>
          <li>Gravar em ambiente escuro.</li>
          <li>Usar apenas luz de teto.</li>
          <li>Deixar o rosto sombreado.</li>
          <li>Usar luz forte demais, estourando a pele.</li>
          <li>Misturar luzes muito diferentes sem necessidade.</li>
        </ul>
      </>
    ),
  },
  {
    id: "audio",
    group: "tecnica",
    title: "Áudio: as pessoas toleram imagem simples, mas não toleram áudio ruim",
    body: (
      <>
        <div className="guide-illustrated-intro">
          <div className="guide-prose">
        <p>Áudio ruim derruba qualquer vídeo.</p>
        <p>A pessoa pode até aceitar uma imagem simples quando o conteúdo é bom.</p>
        <p>Mas, se ela precisa fazer esforço para entender o que você está dizendo, ela sai.</p>
        <p>Antes de gravar, escolha um ambiente silencioso.</p>
        <p>Feche portas e janelas, quando necessário.</p>
        <p>Desligue televisão.</p>
        <p>Evite gravar perto de rua movimentada.</p>
        <p>Cuidado com ar-condicionado, ventilador, obra, vento, conversas ao fundo e ambientes com muito eco.</p>

          </div>
        <MediaBlock

          title="Microfone certo para cada formato"
          description="A lapela é prática para gravações individuais. O microfone de mão funciona bem quando combina com o estilo do vídeo."
          images={[{ src: "topico-audio", alt: "Comparativo entre microfone de lapela e microfone de mão" }]}
        />
        </div>

        <h4>Microfone de lapela</h4>
        <p>É uma das melhores opções para quem grava sozinho.</p>
        <p>Deixa a voz mais próxima, mais clara e mais fácil de entender.</p>
        <p>Funciona muito bem para vídeos educativos, explicativos e conteúdos de autoridade.</p>

        <h4>Microfone de mão</h4>
        <p>Também funciona bem.</p>
        <p>Ele passa uma sensação mais opinativa, jornalística ou de comentário.</p>
        <p>Pode ser usado quando combina com o estilo do vídeo.</p>

        <h4>Não grave com música de fundo</h4>
        <p>A música pode parecer baixa no ambiente, mas atrapalhar a voz.</p>
        <p>Além disso, limita o uso do material depois.</p>
        <p>Quando houver trilha, ela deve entrar depois, na edição.</p>

        <h4>Antes de gravar tudo, faça um teste</h4>
        <p>Grave 10 segundos.</p>
        <p>Fale uma frase.</p>
        <p>Assista.</p>
        <p>Confira se o áudio está claro.</p>
        <p>Esse teste rápido evita perder uma gravação inteira por causa de um ruído que você só percebe depois.</p>
      </>
    ),
  },
  {
    id: "ambiente",
    group: "tecnica",
    title: "Ambiente: o fundo não precisa ser bonito, precisa estar sob controle",
    body: (
      <>
        <p>Antes de gravar, olhe para o que aparece atrás de você.</p>
        <p>O fundo também comunica.</p>
        <p>Um ambiente bagunçado, escuro ou com muita informação tira a atenção da mensagem.</p>
        <p>Você não precisa montar um cenário perfeito.</p>
        <p>Mas precisa escolher um fundo limpo, organizado e coerente com a imagem que quer passar.</p>
        <p>Pode ser um escritório.</p>
        <p>Uma parede neutra.</p>
        <p>Uma biblioteca.</p>
        <p>Um consultório.</p>
        <p>Uma sala bem iluminada.</p>
        <p>Um espaço reservado da sua rotina.</p>
        <p>O fundo não precisa chamar atenção.</p>

        <h4>Cuidado com informações sensíveis</h4>
        <p>Antes de gravar, confira se não há informações privadas aparecendo.</p>
        <p>Evite deixar à mostra:</p>
        <ul>
          <li>Prontuários.</li>
          <li>Contratos.</li>
          <li>Nomes de clientes.</li>
          <li>Dados financeiros.</li>
          <li>Telas de computador.</li>
          <li>Documentos.</li>
          <li>Anotações internas.</li>
        </ul>
        <p>Esse cuidado protege outras pessoas e também protege sua imagem profissional.</p>
      </>
    ),
  },
  {
    id: "tripe",
    group: "tecnica",
    title: "Use tripé",
    body: (
      <>
        <div className="guide-illustrated-intro">
          <div className="guide-prose">
        <p>Evite gravar segurando o celular com a mão quando o vídeo for educativo, institucional ou explicativo.</p>
        <p>Vídeo tremido passa sensação de improviso.</p>
        <p>Use um tripé com boa altura e suporte firme para celular.</p>
        <p>O ideal é que ele permita posicionar a câmera na altura dos olhos, sem depender de apoios improvisados.</p>
        <p>Um bom tripé não precisa ser caro.</p>
        <p>Mas precisa ser estável, ajustável e compatível com o seu celular.</p>

          </div>
        <MediaBlock

          title="Celular estável e na altura dos olhos"
          description="O tripé ajuda a manter o enquadramento firme e evita a sensação de vídeo improvisado."
          images={[{ src: "topico-tripe", alt: "Celular no tripé posicionado na altura dos olhos" }]}
        />
        </div>

        <h4>Kit básico recomendado</h4>
        <div className="guide-kit">
          <div className="guide-kit-card">
            <h5>Kit básico</h5>
            <ul>
              <li>Tripé com regulagem de altura.</li>
              <li>Suporte firme para celular.</li>
              <li>Microfone de lapela sem fio.</li>
              <li>Ring light ou bastão de LED.</li>
              <li>Controle bluetooth para iniciar e pausar a gravação.</li>
              <li>Carregador por perto.</li>
            </ul>
            <p>Esse kit já resolve a maior parte dos problemas de gravação.</p>
          </div>
          <div className="guide-kit-card">
            <h5>Equipamentos opcionais</h5>
            <ul>
              <li>Teleprompter para celular.</li>
              <li>Segundo ponto de luz.</li>
              <li>Microfone de mão.</li>
              <li>Painel de LED com ajuste de temperatura.</li>
              <li>Suporte de mesa para vídeos mais próximos.</li>
            </ul>
          </div>
        </div>
        <p>Comece pelo básico bem feito.</p>
        <p>Depois, evolua conforme sua rotina de gravação.</p>
      </>
    ),
  },
  {
    id: "errar",
    group: "tecnica",
    title: "Quando errar, não pare a gravação",
    body: (
      <>
        <p>Esse ponto é importante.</p>
        <p>Muita gente erra uma palavra, para a gravação e começa outro arquivo.</p>
        <p>Depois erra de novo.</p>
        <p>Para de novo.</p>
        <p>Começa outro vídeo.</p>
        <p>No final, o conteúdo fica dividido em muitos arquivos pequenos, o raciocínio perde ritmo e o material fica menos organizado.</p>
        <p>O melhor caminho é manter a gravação rodando.</p>
        <StepFlow
          title="Passo a passo"
          steps={[
            { icon: AlertTriangle, label: "Errou?" },
            { icon: Pause, label: "Pare 2s" },
            { icon: Wind, label: "Respire" },
            { icon: Rewind, label: "Volte à última frase" },
            { icon: Play, label: "Continue" },
          ]}
        />
        <p>Não precisa pedir desculpas.</p>
        <p>Não precisa explicar que errou.</p>
        <p>Não precisa recomeçar tudo do início.</p>
        <p>Só respire e siga.</p>
        <p>Esse pequeno hábito deixa a gravação mais natural e ajuda o vídeo a ter um acabamento mais fluido depois.</p>
      </>
    ),
  },
  {
    id: "segundos",
    group: "tecnica",
    title: "Deixe alguns segundos no início e no final",
    body: (
      <>
        <p>Não comece a falar no mesmo instante em que aperta o botão de gravação.</p>
        <p>Aperte para gravar. Olhe para a câmera. Respire. Só então comece.</p>
        <p>Quando terminar, também não desligue imediatamente. Finalize a frase, mantenha o olhar por dois ou três segundos e depois pare a gravação.</p>
        <StepFlow
          title="Ritmo da gravação"
          steps={[
            { icon: Play, label: "Gravar" },
            { icon: Wind, label: "Respire" },
            { icon: MessageSquare, label: "Fale" },
            { icon: Check, label: "Finalize" },
            { icon: Wind, label: "Respire" },
            { icon: Pause, label: "Pare" },
          ]}
        />
        <p>Esse respiro evita cortes bruscos e deixa o vídeo mais fácil de finalizar com elegância.</p>
        <p>Parece detalhe.</p>
        <p>Mas faz diferença.</p>
      </>
    ),
  },
  {
    id: "primeiros-segundos",
    group: "comunicacao",
    title: "Os primeiros segundos decidem se a pessoa continua",
    body: (
      <>
        <p>No feed, ninguém te deve atenção.</p>
        <p>A pessoa começa a assistir e, nos primeiros segundos, decide se continua ou não.</p>
        <p>Essa decisão acontece rápido.</p>
        <p>Por isso, o começo do vídeo precisa dar contexto imediatamente.</p>
        <p>A pessoa precisa entender do que você está falando e por que aquilo tem relação com ela.</p>
        <p>Não demore para chegar no assunto.</p>
        <p>Evite começar todos os vídeos com:</p>
        <ul>
          <li>“Oi, pessoal, tudo bem?”</li>
          <li>“Meu nome é…”</li>
          <li>“Hoje eu queria falar sobre…”</li>
          <li>“Passando aqui para…”</li>
        </ul>
        <p>Essas aberturas atrasam o ponto principal.</p>
        <p>Em muitos casos, quando você chega no assunto, a pessoa já foi embora.</p>
        <p>Comece pelo que importa: um gancho forte, direto e relacionado ao tema do vídeo.</p>
        <p>Pode ser uma dúvida.</p>
        <p>Um erro.</p>
        <p>Uma situação comum.</p>
        <p>Uma frase que gere identificação.</p>
        <p>Uma afirmação que desperte curiosidade.</p>
        <p>Uma visão diferente sobre um tema que o seu público já conhece.</p>
      </>
    ),
  },
  {
    id: "gancho",
    group: "comunicacao",
    title: "O gancho precisa falar com alguém específico",
    body: (
      <>
        <p>Gancho bom não é frase bonita.</p>
        <p>É frase direcionada.</p>
        <p>Ele precisa conversar com a pessoa que você quer atingir.</p>
        <p>Quando o gancho é genérico, ele parece servir para todo mundo. E o que serve para todo mundo, muitas vezes, não prende ninguém.</p>
        <p>Um bom gancho mostra rapidamente que aquele conteúdo tem relação com a realidade da pessoa.</p>
        <p>Depois disso, o vídeo precisa sustentar a atenção.</p>
        <p>A sequência pode seguir este caminho:</p>
        <ul>
          <li>Primeiro, o gancho chama a atenção.</li>
          <li>Depois, a identificação faz a pessoa se sentir representada.</li>
          <li>Em seguida, você aprofunda o problema, a dúvida ou a dor.</li>
          <li>Só então entrega a ideia principal.</li>
        </ul>
        <p>Essa entrega pode ser uma orientação, uma explicação, uma verdade incômoda, uma mudança de perspectiva ou um próximo passo.</p>
        <p>O objetivo não é fazer suspense sem motivo.</p>
        <p>É conduzir a pessoa até a compreensão.</p>

        <h4>Bons ganchos costumam</h4>
        <ul>
          <li>Falar diretamente com uma dor do público.</li>
          <li>Apontar um erro comum.</li>
          <li>Questionar uma crença repetida.</li>
          <li>Trazer uma visão contrária ao que muita gente diz.</li>
          <li>Criar curiosidade.</li>
          <li>Mostrar uma consequência.</li>
          <li>Abrir uma história.</li>
          <li>Revelar uma ideia por etapas.</li>
          <li>Prometer clareza sobre um ponto específico.</li>
        </ul>

        <h4>Ganchos fracos costumam</h4>
        <ul>
          <li>Ser genéricos demais.</li>
          <li>Demorar para chegar no assunto.</li>
          <li>Começar com apresentação longa.</li>
          <li>Usar frases que poderiam servir para qualquer tema.</li>
          <li>Prometer muito e entregar pouco.</li>
          <li>Parecer desconectados do conteúdo real do vídeo.</li>
        </ul>
      </>
    ),
  },
  {
    id: "gancho-visual",
    group: "comunicacao",
    title: "Gancho visual: movimento também chama atenção",
    body: (
      <>
        <p>O gancho não precisa estar apenas na frase.</p>
        <p>O início do vídeo também pode prender atenção pelo movimento da cena.</p>
        <p>Um gesto simples, uma entrada em quadro, o ajuste da câmera, um objeto na mão, uma tela aberta ou um livro sobre a mesa podem fazer a pessoa parar por alguns segundos para entender o que está acontecendo.</p>
        <p>Esse movimento quebra o padrão do feed e ajuda o vídeo a sair da mesmice.</p>
        <p>Mas ele precisa combinar com o assunto e com a sua forma de comunicar.</p>
        <p>Se o movimento rouba mais atenção do que a mensagem, ele atrapalha.</p>

        <MediaBlock

          title="Exemplos de gancho visual"
          description="Movimentos simples no começo do vídeo ajudam a quebrar o padrão do feed e a prender atenção nos primeiros segundos."
          images={[
            { src: "gancho-entrando-1", alt: "Entrando em cena" },
            { src: "gancho-ajustando-1", alt: "Ajustando o celular" },
            { src: "gancho-objeto", alt: "Segurando um objeto relacionado ao tema" },
          ]}
        />

        <h4>Ideias de gancho visual</h4>
        <ul>
          <li>Entrar em cena já começando a fala.</li>
          <li>Sentar na cadeira enquanto inicia o assunto.</li>
          <li>Ajustar o celular e começar com uma frase direta.</li>
          <li>Segurar um objeto relacionado ao tema.</li>
          <li>Mostrar rapidamente algo no computador, sem expor informações sensíveis.</li>
          <li>Pegar um livro, documento genérico, relatório ou anotação.</li>
          <li>Aproximar-se da câmera para uma frase importante.</li>
          <li>Começar fora do quadro e entrar na cena.</li>
          <li>Gravar caminhando em um ambiente profissional, desde que a imagem esteja estável.</li>
          <li>Usar o carro como cenário para uma reflexão rápida, quando o contexto permitir.</li>
        </ul>

        <h4>Use com cuidado</h4>
        <p>Movimento ajuda.</p>
        <p>Excesso de movimento atrapalha.</p>
        <p>Para profissionais de áreas como saúde, direito, finanças, educação e consultoria, o ideal é manter elegância e coerência.</p>
        <p>O movimento deve ajudar a pessoa a entrar no conteúdo, não disputar atenção com o que você está dizendo.</p>
      </>
    ),
  },
  {
    id: "clareza",
    group: "comunicacao",
    title: "Fale com clareza, não com pressa",
    body: (
      <>
        <p>Na câmera, a fala costuma mudar.</p>
        <p>Às vezes, a pessoa acha que está falando normalmente, mas no vídeo parece apagada.</p>
        <p>Outras vezes, tenta terminar rápido e acaba atropelando as ideias.</p>
        <p>O melhor caminho é falar com calma, articulação e energia suficiente para sustentar a atenção de quem assiste.</p>
        <p>Não precisa teatralizar.</p>
        <p>Não precisa endurecer.</p>
        <p>Só evite gravar como se estivesse lendo uma obrigação.</p>
        <p>Olhe para a lente.</p>
        <p>Respire entre as ideias.</p>
        <p>Use frases mais curtas.</p>
        <p>Termine uma ideia antes de começar outra.</p>
        <p>Evite ler o texto inteiro com os olhos presos na tela.</p>
        <p>Você pode usar tópicos de apoio.</p>
        <p>Mas o vídeo não deve parecer uma leitura.</p>
        <p>A melhor gravação é aquela em que a pessoa sente que você está falando com ela, não lendo para ela.</p>
      </>
    ),
  },
  {
    id: "cta",
    group: "comunicacao",
    title: "Chamada para ação: termine com direção",
    body: (
      <>
        <p>Todo vídeo precisa terminar com algum tipo de direção.</p>
        <p>A chamada para ação não precisa ser agressiva.</p>
        <p>Também não precisa ser sempre “curta, comente e compartilhe”.</p>
        <p>Esse tipo de pedido pode funcionar em alguns conteúdos, mas não deve virar padrão.</p>
        <p>A chamada precisa combinar com o objetivo do vídeo.</p>
        <p>Às vezes, o melhor caminho é pedir para salvar.</p>
        <p>Às vezes, compartilhar.</p>
        <p>Às vezes, comentar.</p>
        <p>Às vezes, enviar uma mensagem.</p>
        <p>Às vezes, continuar acompanhando a sequência.</p>
        <p>O importante é não terminar o vídeo de forma solta.</p>
        <p>Quando você termina sem direção, perde a chance de conduzir a próxima ação de quem assistiu.</p>

        <h4>Antes de gravar, defina</h4>
        <ul>
          <li>Quero que a pessoa salve?</li>
          <li>Quero que ela compartilhe?</li>
          <li>Quero que ela reflita?</li>
          <li>Quero que ela envie uma mensagem?</li>
          <li>Quero que ela procure orientação?</li>
          <li>Quero que ela acompanhe os próximos conteúdos?</li>
        </ul>
        <p>A CTA certa depende do objetivo do vídeo.</p>
        <p>Não use chamada genérica por hábito.</p>
        <p>Use uma chamada que tenha função.</p>
      </>
    ),
  },
  {
    id: "capa",
    group: "comunicacao",
    title: "Faça uma foto para a capa",
    body: (
      <>
        <p>Depois de gravar, faça uma foto vertical no mesmo ambiente.</p>
        <p>Essa imagem pode ser usada como capa ou referência visual para o conteúdo.</p>
        <ul>
          <li>Use a mesma luz.</li>
          <li>Mantenha o fundo organizado.</li>
          <li>Olhe para a câmera.</li>
          <li>Faça mais de uma opção.</li>
          <li>Deixe espaço na imagem para inserir título, caso seja necessário.</li>
        </ul>
        <p>A foto não precisa parecer artificial.</p>
        <p>Ela só precisa ter boa qualidade e combinar com o tema do vídeo.</p>
        <p>Esse cuidado simples pode melhorar bastante a apresentação final do conteúdo.</p>
      </>
    ),
  },
  {
    id: "envio",
    group: "comunicacao",
    title: "Organize o envio do material",
    body: (
      <>
        <p>Quando enviar o vídeo, identifique o assunto principal.</p>
        <p>Isso evita confusão, principalmente quando há mais de um conteúdo gravado.</p>
        <h4>Use nomes simples, como:</h4>
        <ul>
          <li>Vídeo sobre contrato.</li>
          <li>Vídeo sobre exame.</li>
          <li>Vídeo sobre planejamento.</li>
          <li>Vídeo sobre erro comum.</li>
          <li>Vídeo sobre bastidor.</li>
        </ul>
        <p>Quando houver mais de uma versão, indique qual deve ser usada.</p>
        <p>Quando houver uma parte que precisa sair, informe de forma objetiva.</p>
        <p>Quando tiver foto para capa, envie junto.</p>
        <p>Quanto mais organizado vier o material, mais fácil fica preservar a ideia original do conteúdo.</p>
      </>
    ),
  },
];

export const checklists = [
  {
    "title": "Checklist antes de gravar",
    "items": [
      "O celular está na vertical?",
      "A lente está limpa?",
      "A bateria está carregada?",
      "Há espaço disponível no celular?",
      "O modo avião ou modo foco está ativado?",
      "A câmera está na altura dos olhos?",
      "A luz está vindo de frente?",
      "O ambiente está silencioso?",
      "O microfone foi testado?",
      "O fundo está organizado?",
      "Não há informações sensíveis aparecendo?",
      "A ideia central do vídeo está clara?",
      "O gancho foi pensado?",
      "O fechamento está definido?"
    ]
  },
  {
    "title": "Checklist durante a gravação",
    "items": [
      "Olhe para a lente.",
      "Fale com clareza.",
      "Respire entre as ideias.",
      "Não pare a gravação quando errar.",
      "Retome da última frase completa.",
      "Não peça desculpas pelo erro.",
      "Não explique o erro.",
      "Evite mexer demais no celular.",
      "Não leia o tempo todo.",
      "Dê alguns segundos de respiro no início e no final."
    ]
  },
  {
    "title": "Checklist antes de enviar",
    "items": [
      "Assista ao vídeo.",
      "Confira se o áudio está claro.",
      "Veja se a imagem não está escura.",
      "Confira se o vídeo está na vertical.",
      "Veja se a fala principal foi gravada até o final.",
      "Verifique se não há informações sensíveis no fundo.",
      "Envie a foto para capa, quando tiver.",
      "Identifique o arquivo com o tema principal.",
      "Avise se houver alguma orientação importante sobre o conteúdo."
    ]
  }
]
