import { useState, useRef, useEffect } from "react";

const COMUNICADO = `COMUNICADO IMPORTANTE
Emissão de CIOT e Fluxo Automático

Prezados Transportadores do Grupo Mateus,

Com o objetivo de otimizar os nossos processos logísticos e garantir a conformidade fiscal e regulatória, orientamos que todos realizem uma verificação imediata em sua classificação junto à ANTT (como TAC, ETC ou CTC).

Essa verificação é indispensável para que cada transportador identifique a obrigatoriedade de emissão do CIOT automático no MDF-e.

PRÓXIMOS PASSOS OBRIGATÓRIOS:
• Identifique sua classificação: Verifique seu status e regras de obrigatoriedade perante a ANTT.
• Contrate uma IPEF: Caso sua operação exija o CIOT, entre em contato com uma IPEF para contratar os serviços de emissão.
• Envio para Ativação: Após a contratação com a IPEF, envie os dados e credenciais para a Work Innovation (Work-CTe). Realizaremos a configuração e ativação do fluxo automático.

IPEF PARCEIRA INTEGRADA:
A IPEF Extratta já possui implantação concluída e integrada com a Work Innovation. Outras IPEFs estão em processo de homologação.

AÇÃO NECESSÁRIA:
Acesse o aplicativo ou site da Work Innovation para atualizar cadastros de motoristas, veículos e dados relativos ao CIOT.

Em caso de dúvidas, acesse: https://workinnovation.com.br/

Atenciosamente,
Equipe Work Innovation / Grupo Mateus`;

const KB = {
  "quem deve emitir": {
    title: "Quem deve emitir o CIOT?",
    content: `Regra principal: Quem contrata o TAC emite o CIOT. Quem é contratado (TAC) normalmente NÃO é o responsável pela emissão.

**Responsáveis pela emissão:**
• Embarcador — empresa ou pessoa que contrata o transporte de carga
• Operador de Transporte Multimodal (OTM)
• Agenciador de cargas / Freight broker
• Cooperativa de transportadores (quando contrata o caminhoneiro autônomo)
• Empresa de transporte rodoviário de cargas (ETC) — quando subcontrata um TAC

**Classificação por quantidade de caminhões:**
• 1 caminhão — Categoria TAC (Transportador Autônomo de Cargas)
• 2 caminhões — Categoria TAC
• 3 caminhões — Categoria TAC
• 4 caminhões — Categoria ETC (Empresa de Transporte de Cargas)
• 5 ou mais — Categoria ETC

**Base legal:** Resolução ANTT nº 4.799/2015, Lei nº 11.442/2007 e Resolução ANTT 6.078/2026 (vigência 24/05/2026).`
  },
  "geracao ciot": {
    title: "Quando e como o CIOT é gerado?",
    content: `O CIOT deve ser gerado antes da emissão do MDF-e, pois o número precisa estar disponível para compor o vínculo da operação de transporte.

**Fluxo correto de geração:**
• 1º — Cadastro e validação da operação
• 2º — Geração do CIOT junto à IPEF
• 3º — Emissão do CT-e (Conhecimento de Transporte Eletrônico)
• 4º — Vinculação do CIOT ao MDF-e
• 5º — Emissão do MDF-e

**Fluxo para CT-e Avulso (cliente Extratta):**
• O sistema realiza a geração do CIOT junto à IPEF automaticamente
• O número retornado é armazenado na operação
• Na emissão do MDF-e, o CIOT é automaticamente vinculado ao manifesto
• O vínculo ocorre com base na operação registrada

Atenção: O CIOT não pode ser gerado após o início do transporte. Deve ser obtido antes da saída do veículo.`
  },
  "vinculos mdf cte": {
    title: "Vínculo do CIOT com MDF-e e CT-e",
    content: `O CIOT está diretamente ligado ao MDF-e (Manifesto Eletrônico de Documentos Fiscais) e ao CT-e (Conhecimento de Transporte Eletrônico).

**O que é o MDF-e:**
• Documento fiscal eletrônico obrigatório para transporte de cargas
• Agrupa os CT-e de uma viagem
• Contém informações do veículo, motorista e rota

**Como o CIOT se vincula:**
• O número do CIOT é informado no grupo de pagamento do MDF-e
• Identifica que o transportador é um TAC contratado
• Garante rastreabilidade do pagamento do frete

**Campos do CIOT no MDF-e:**
• Número do CIOT (gerado pela IPEF/ANTT)
• CPF/CNPJ do responsável pela geração
• Data de geração

**Pontos de atenção:**
• Sem CIOT válido, o MDF-e pode ser rejeitado
• CIOT vencido torna a operação irregular
• Um CIOT por operação/viagem`
  },
  "dados cadastro": {
    title: "Dados necessários para cadastro",
    content: `Para se cadastrar no sistema de emissão do CIOT (via ANTT/IPEF), você precisará dos seguintes dados:

**Pessoa Jurídica (empresa contratante — ETC):**
• CNPJ da empresa
• Razão social completa
• Endereço completo (logradouro, número, bairro, município, UF, CEP)
• Telefone e e-mail de contato
• Nome completo e CPF do responsável legal
• RNTRC válido da empresa

**Pessoa Física (TAC — Transportador Autônomo):**
• CPF válido
• Nome completo (igual ao documento)
• Data de nascimento
• Endereço completo com CEP
• Telefone e e-mail
• RNTRC válido (individual)

**Dados do veículo:**
• Placa do veículo trator (cavalo mecânico)
• Placa(s) da(s) carreta(s)/reboque(s)
• RNTRC do veículo
• Tipo de carroceria (baú, graneleiro, tanque, etc.)
• Capacidade de carga (tara e PBTC)

**Dados da operação de transporte:**
• Município e UF de origem e destino
• Valor do frete contratado (R$)
• Tipo e natureza da carga
• Peso estimado em toneladas
• Data prevista de início e término da viagem`
  },
  "como emitir": {
    title: "Como emitir o CIOT",
    content: `Existem três formas de emitir o CIOT:

**1. Portal da ANTT/IPEF (site):**
• Acesse: www.antt.gov.br, seção Serviços > CIOT
• Faça login com CPF/CNPJ e senha
• Preencha os dados da operação
• O código de 20 dígitos é gerado automaticamente
• Imprima ou salve o comprovante

**2. Acesso pelo celular (mobile):**
• Use o portal responsivo pelo navegador do celular
• Compatível com Android e iOS
• Salve o site nos favoritos para acesso rápido

**3. Integração via WebService/API — Work Innovation (Work-CTe):**
• Sistemas como o Work-CTe realizam a geração automática antes do MDF-e
• Necessário contrato e credenciais com uma IPEF
• Envie as credenciais para a equipe Work Innovation para ativação

**Após gerar o CIOT:**
• Informe o número ao motorista antes da saída
• Registre o número no MDF-e
• Guarde o comprovante por pelo menos 5 anos`
  },
  "acesso celular": {
    title: "Acesso pelo celular — Passo a passo",
    content: `Para acessar o sistema CIOT pelo celular:

**Passo 1 — Acesse o portal:**
• URL: https://ciot.antt.gov.br
• Use Chrome ou Firefox atualizados

**Passo 2 — Faça o login:**
• Informe CPF (pessoa física) ou CNPJ (empresa)
• Digite a senha cadastrada
• Clique em Entrar

**Passo 3 — Primeiro acesso (novo usuário):**
• Clique em Cadastrar ou Primeiro Acesso
• Informe CPF ou CNPJ e preencha seus dados
• Crie uma senha com mínimo 8 caracteres (letras e números)
• Confirme pelo link enviado ao e-mail

**Problemas comuns e soluções:**
• Página não abre — Limpe o cache do navegador e tente novamente
• Senha esquecida — Clique em Recuperar senha e acesse o e-mail cadastrado
• RNTRC inválido — Verifique se está dentro do prazo de validade (renova a cada 5 anos)
• CPF não reconhecido — Faça o cadastro inicial no portal da ANTT
• Tela em branco — Desative extensões do navegador e recarregue
• Código não chega no e-mail — Verifique a caixa de spam`
  },
  "rntrc": {
    title: "RNTRC — Registro Nacional de Transportadores",
    content: `O RNTRC é o registro obrigatório para transportar cargas no Brasil. Sem ele, o CIOT não pode ser emitido.

**Quem precisa de RNTRC:**
• Todo TAC (transportador autônomo de cargas)
• Empresas de transporte (ETC)
• Cooperativas de transporte (CTC)

**Como obter o RNTRC:**
• 1º — Acesse: rntrc.antt.gov.br
• 2º — Clique em Novo Registro
• 3º — Informe CPF (física) ou CNPJ (jurídica)
• 4º — Preencha dados do veículo (placa, tipo, capacidade)
• 5º — Pague a taxa quando aplicável
• 6º — Aguarde aprovação (imediata ou em até 48h)

**Informações importantes:**
• Validade: 5 anos — renove antes do vencimento
• Custo: Gratuito para TAC com até 1 veículo
• O RNTRC aparece na CNH do TAC (código no verso)
• RNTRC vencido = infração e impossibilidade de emitir CIOT`
  },
  "ipef": {
    title: "O que é a IPEF e qual seu papel?",
    content: `A IPEF (Instituição de Pagamento Eletrônico de Frete) é a entidade credenciada pela ANTT responsável pela geração e gerenciamento dos CIOTs.

**Funções da IPEF:**
• Gerar e validar os códigos CIOT
• Armazenar o histórico de operações
• Integrar com sistemas de transportadoras e embarcadores
• Garantir a rastreabilidade do pagamento do frete

**IPEF parceira do Grupo Mateus:**
• Extratta — implantação concluída e integrada com a Work Innovation
• Outras IPEFs estão em processo de homologação

**Para ativar o fluxo automático:**
• 1º — Contrate uma IPEF
• 2º — Receba as credenciais de acesso
• 3º — Envie os dados para a Work Innovation (Work-CTe)
• 4º — A equipe realiza a configuração e ativação no sistema

Acesse: https://workinnovation.com.br/`
  },
  "valor multa": {
    title: "Multas e penalidades",
    content: `A falta de emissão do CIOT sujeita o contratante a penalidades severas:

**Principais infrações e multas:**
• Contratar TAC sem emissão do CIOT — R$ 550,00 por operação
• Não pagar frete via meio rastreável — multa adicional
• Contratar TAC com RNTRC vencido — infração para contratante e transportador
• CIOT com dados incorretos — infração por adulteração

**Responsável pela multa:**
• Sempre o contratante (embarcador ou ETC que subcontratou o TAC)
• O TAC não é multado pela falta do CIOT — ele pode e deve exigi-lo

**Quem fiscaliza:**
• PRF (Polícia Rodoviária Federal) nos postos rodoviários
• ANTT em rodovias federais
• Secretarias estaduais de transporte

Guarde todos os CIOTs emitidos por no mínimo 5 anos para fins de auditoria fiscal.`
  },
  "pagamento frete": {
    title: "Pagamento do frete e vale-pedágio",
    content: `O CIOT está diretamente ligado ao controle e rastreabilidade do pagamento do frete:

**Meios de pagamento aceitos (rastreáveis):**
• PIX com chave CPF do motorista (mais recomendado)
• TED ou DOC (transferência bancária)
• TAF (Transferência Automática de Frete) via banco credenciado

**Vale-pedágio (obrigatório):**
• Deve ser pago antes do início da viagem
• Calculado com base na distância e tipo de rodovia
• Tabela de valores disponível no site da ANTT

**Prazos de pagamento:**
• Frete no ato da entrega: mais comum entre autônomos
• Prazo de até 30 dias: comum em contratos empresariais
• Prazo acima de 30 dias: deve estar previsto em contrato escrito

Prefira sempre meios rastreáveis para sua proteção legal.`
  },
  "cadastro motorista": {
    title: "Como acessar os cadastros no sistema",
    content: `Todos os cadastros ficam no menu lateral do Work Transport, dentro de Cadastros Gerais:

• Motorista: Cadastros Gerais > Motoristas > botão Novo Motorista
• Veículo: Cadastros Gerais > Veículos > botão Novo Veículo
• CIOT: Cadastros Gerais > Cadastro CIOT > botão Novo

Os formulários são divididos em etapas (no topo da tela). Use os botões Próximo e Voltar para navegar. O botão Salvar só aparece na última etapa. Campos marcados com * são obrigatórios.`
  },
  "cadastro motorista dados": {
    title: "Cadastro de Motorista — Passo a passo",
    content: `O cadastro de motorista tem 4 etapas: Vínculo, Dados Pessoais, CNH e Status.

**Etapa 1 — Vínculo:**
• Participante Vinculado* — transportador ao qual o motorista pertence (se só há um, já vem selecionado)
• Tipo de Contrato* — Frota, Cooperado, Agregado ou Terceiro
• Para trocar o participante de um motorista já cadastrado, exclua e cadastre novamente

**Etapa 2 — Dados Pessoais:**
• CPF* — somente números; o sistema valida automaticamente
• Nome* — nome completo (convertido para maiúsculas)
• RG / Órgão Expedidor* — número do RG e órgão emissor (ex.: SSP)
• Sexo* — Masculino ou Feminino
• E-mail / Celular — contato do motorista (opcionais)
• CEP* — ao sair do campo, Logradouro, Bairro, UF e Cidade são preenchidos automaticamente
• Número / Complemento — use "SN" para sem número
• Selecione a UF antes da Cidade (a lista de cidades depende do estado)

**Etapa 3 — CNH:**
• Número da CNH* — somente números
• Categoria* — A, B, C, D, E ou combinações (AB, AC...)
• Validade* — data de validade da CNH

**Etapa 4 — Status:**
• Motorista ativo — marcado = disponível para operações; desmarque para inativar
• Clique em Salvar Motorista para concluir`
  },
  "cadastro veiculo": {
    title: "Cadastro de Veículo — Passo a passo",
    content: `O cadastro de veículo tem 5 etapas: Identificação, Características, Propriedade, Documentos e Status.

**Etapa 1 — Identificação:**
• Placa* — 7 caracteres; clique em Buscar para localizar e preencher os dados automaticamente
• Renavam / Chassi — identificação do veículo
• Marca / Modelo / Cor / Ano Fabricação / Combustível
• Tipo do Veículo — Principal (automotor) ou Reboque (implemento)
• É obrigatório clicar em Buscar antes de avançar. Não é permitido cadastrar a mesma placa duas vezes para o mesmo transportador.

**Etapa 2 — Características:**
• Quantidade de eixos — Automotor: 2 a 4; Reboque: 1 a 4
• Tara / Capacidade — peso do veículo, capacidade em kg e m³
• Tipo de Rodado / Rodagem — Truck, Toco, Cavalo etc.
• Tipo de Carroceria — Aberta, Fechada (baú), Graneleira, Porta Container, Sider...
• UF / Cidade de Licenciamento — local de licenciamento (CRLV)

**Etapa 3 — Propriedade e Vínculo:**
• Tipo de Propriedade — Próprio ou Terceiro/Agregado
• Proprietário (se não próprio) — busque pelo CPF/CNPJ; se já existir, os dados são carregados
• Para veículo próprio, não é necessário informar proprietário

**Etapa 4 — Documentos:**
• CRLV — documento do veículo (PDF, JPG ou PNG)
• Apólice de Seguro — comprovante do seguro
• RNTRC (ANTT) — registro na ANTT
• Foto do Veículo — imagem (JPG/PNG)
• Outros Documentos — anexos adicionais

**Etapa 5 — Status e Observações:**
• Ativo — define se o veículo está disponível
• Observações — campo livre para anotações
• Clique em Salvar para concluir`
  },
  "cadastro ciot sistema": {
    title: "Cadastro de CIOT no Work Transport — Passo a passo",
    content: `O CIOT é obrigatório para operações de transporte rodoviário de carga (Resolução ANTT 6.078/2026, vigência 24/05/2026).

Há duas modalidades: com geração de CIOT (5 etapas) ou cadastro simples sem CIOT (3 etapas).

**Etapa 1 — Dados do Veículo:**
• Placa* — use o botão Buscar para localizar o veículo
• RNTRC — registro ANTT do veículo
• Proprietário* / CPF-CNPJ* — identificação do proprietário
• Tipo do Veículo* — classificação do veículo
• Tipo do Transportador* — categoria do transportador (TAC, ETC, CTC)

**Etapa 2 — Repasse e IPEF (somente ao gerar CIOT):**
• Tipo de Repasse — Automático por Participação (%), Automático por Valor Fixo, ou Manual
• Percentual / Valor Fixo — informe conforme o tipo escolhido
• IPEF — selecione a Instituição de Pagamento Eletrônico de Frete (ex.: Extratta)

**Etapa 3 — Pagamento (somente ao gerar CIOT):**
• Forma de Pagamento — PIX, Depósito Bancário ou Conta Pagamento
• PIX — tipo da chave, chave PIX e nome do favorecido
• Depósito Bancário — banco, tipo de conta, agência, conta, titular e CPF/CNPJ
• Conta Pagamento — conta e titular

**Etapa 4 — Transportador:**
• Buscar Transportador — localize por nome ou CPF/CNPJ e selecione

**Etapa 5 — Confirmação:**
• Revise todos os dados informados e finalize o cadastro

No cadastro simples (sem gerar CIOT), após os Dados do Veículo você vai direto para Transportador e Confirmação.`
  }
};

const MENU_GRUPOS = [
  {
    grupo: "Obrigatoriedade e Emissão",
    itens: [
      { id: "quem deve emitir", label: "Quem deve emitir o CIOT?" },
      { id: "geracao ciot", label: "Quando e como o CIOT é gerado?" },
      { id: "vinculos mdf cte", label: "Vínculo do CIOT com MDF-e e CT-e" },
      { id: "valor multa", label: "Multas e penalidades" },
    ]
  },
  {
    grupo: "Cadastro no Work Transport",
    itens: [
      { id: "cadastro motorista", label: "Como acessar os cadastros no sistema" },
      { id: "cadastro motorista dados", label: "Cadastro de Motorista — passo a passo" },
      { id: "cadastro veiculo", label: "Cadastro de Veículo — passo a passo" },
      { id: "cadastro ciot sistema", label: "Cadastro de CIOT no sistema — passo a passo" },
    ]
  },
  {
    grupo: "Dados e Documentação",
    itens: [
      { id: "dados cadastro", label: "Dados necessários para cadastro" },
      { id: "rntrc", label: "RNTRC — como obter e renovar" },
      { id: "ipef", label: "O que é a IPEF?" },
    ]
  },
  {
    grupo: "Acesso e Pagamento",
    itens: [
      { id: "como emitir", label: "Como emitir o CIOT" },
      { id: "acesso celular", label: "Acesso pelo celular — passo a passo" },
      { id: "pagamento frete", label: "Pagamento do frete e vale-pedágio" },
    ]
  }
];

function findAnswer(text) {
  const t = text.toLowerCase();
  if (t.includes("como acessar") || (t.includes("menu") && t.includes("cadastr"))) return KB["cadastro motorista"];
  if (t.includes("cadastro") && t.includes("motorista")) return KB["cadastro motorista dados"];
  if (t.includes("cadastro") && (t.includes("veículo") || t.includes("veiculo") || t.includes("placa"))) return KB["cadastro veiculo"];
  if (t.includes("cadastro") && t.includes("ciot") && (t.includes("sistema") || t.includes("work") || t.includes("passo"))) return KB["cadastro ciot sistema"];
  if (t.includes("ipef") || t.includes("institui") || t.includes("work innovation") || t.includes("extratta")) return KB["ipef"];
  if ((t.includes("quando") || t.includes("momento") || t.includes("antes")) && (t.includes("gera") || t.includes("emit"))) return KB["geracao ciot"];
  if (t.includes("mdf") || t.includes("ct-e") || t.includes("cte") || t.includes("manifest") || t.includes("vinc")) return KB["vinculos mdf cte"];
  if (t.includes("quem") && (t.includes("emit") || t.includes("obrig"))) return KB["quem deve emitir"];
  if (t.includes("tac") || t.includes("etc") || t.includes("ctc") || t.includes("caminhão") || t.includes("caminhao") || t.includes("categoria")) return KB["quem deve emitir"];
  if (t.includes("cadastr") || (t.includes("dados") && !t.includes("veículo") && !t.includes("veiculo"))) return KB["dados cadastro"];
  if (t.includes("como") && t.includes("emit")) return KB["como emitir"];
  if (t.includes("celular") || t.includes("app") || t.includes("mobile") || t.includes("acesso") || t.includes("login") || t.includes("senha")) return KB["acesso celular"];
  if (t.includes("rntrc") || t.includes("registro")) return KB["rntrc"];
  if (t.includes("multa") || t.includes("penalid") || t.includes("infra")) return KB["valor multa"];
  if (t.includes("frete") || t.includes("pagam") || t.includes("valor") || t.includes("pedágio") || t.includes("pedagio")) return KB["pagamento frete"];
  if (t.includes("gera") || t.includes("fluxo") || t.includes("process")) return KB["geracao ciot"];
  if (t.includes("ciot")) return KB["quem deve emitir"];
  return null;
}

function MenuModal({ onSelect, onClose }) {
  return (
    <div style={{
      position: "fixed", inset: 0, background: "rgba(10,30,70,0.45)",
      display: "flex", alignItems: "flex-end", justifyContent: "center",
      zIndex: 100, animation: "fadeIn 0.2s ease"
    }} onClick={onClose}>
      <div onClick={e => e.stopPropagation()} style={{
        background: "#fff", borderRadius: "20px 20px 0 0",
        width: "100%", maxWidth: "500px", maxHeight: "80vh",
        overflowY: "auto", padding: "0 0 24px",
        boxShadow: "0 -8px 40px rgba(20,80,160,0.2)",
        animation: "slideUp 0.25s ease"
      }}>
        <div style={{
          position: "sticky", top: 0, background: "#fff",
          padding: "16px 20px 12px", borderBottom: "1px solid #e8f0fa",
          display: "flex", justifyContent: "space-between", alignItems: "center",
          borderRadius: "20px 20px 0 0"
        }}>
          <span style={{ fontWeight: 700, color: "#1a3a5c", fontSize: "15px" }}>O que você deseja saber?</span>
          <button onClick={onClose} style={{
            background: "#f0f4fa", border: "none", borderRadius: "8px",
            width: "30px", height: "30px", cursor: "pointer",
            fontSize: "16px", color: "#5a7a9a", display: "flex",
            alignItems: "center", justifyContent: "center"
          }}>✕</button>
        </div>

        <div style={{ padding: "12px 20px 0" }}>
          {MENU_GRUPOS.map((grupo, gi) => (
            <div key={gi} style={{ marginBottom: "16px" }}>
              <p style={{
                fontSize: "11px", fontWeight: 700, color: "#1565c0",
                textTransform: "uppercase", letterSpacing: "0.8px",
                marginBottom: "8px", paddingLeft: "2px"
              }}>{grupo.grupo}</p>
              <ol start={MENU_GRUPOS.slice(0, gi).reduce((a, g) => a + g.itens.length, 1)} style={{ paddingLeft: "22px", margin: 0 }}>
                {grupo.itens.map((item, ii) => (
                  <li key={item.id} style={{ marginBottom: "8px" }}>
                    <button onClick={() => { onSelect(item.label); onClose(); }} style={{
                      background: "none", border: "none", color: "#1565c0",
                      cursor: "pointer", fontSize: "13.5px", fontWeight: 500,
                      textAlign: "left", padding: "4px 0", fontFamily: "inherit",
                      lineHeight: "1.4", width: "100%"
                    }}>
                      {item.label}
                    </button>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function renderContent(text) {
  if (text === "__COMUNICADO__") {
    const lines = COMUNICADO.split('\n');
    return (
      <div>
        {lines.map((line, i) => {
          const isTitle = line.trim() === "COMUNICADO IMPORTANTE";
          const isSection = /^[A-ZÁÉÍÓÚÂÊÎÔÛÃÕÇ\s]+:$/.test(line.trim()) && line.trim().length > 3;
          if (line.startsWith('• ')) return (
            <li key={i} style={{ marginLeft: "16px", marginBottom: "4px", fontSize: "13px", lineHeight: "1.6", color: "#5a4000" }}>{line.slice(2)}</li>
          );
          if (line === '') return <div key={i} style={{ height: "5px" }} />;
          if (isTitle) return <p key={i} style={{ fontWeight: 800, color: "#b45000", fontSize: "14px", marginBottom: "4px" }}>{line}</p>;
          if (isSection) return <p key={i} style={{ fontWeight: 700, color: "#7a4500", fontSize: "12.5px", textTransform: "uppercase", letterSpacing: "0.5px", margin: "10px 0 4px" }}>{line}</p>;
          if (line.startsWith('http')) return <a key={i} href={line} target="_blank" rel="noreferrer" style={{ color: "#1565c0", fontSize: "13px", display: "block", marginTop: "4px" }}>{line}</a>;
          return <p key={i} style={{ fontSize: "13px", lineHeight: "1.65", color: "#5a4000", marginBottom: "3px" }}>{line}</p>;
        })}
      </div>
    );
  }

  const lines = text.split('\n');
  const elements = [];
  let listItems = [];

  const flushList = (key) => {
    if (listItems.length > 0) {
      elements.push(<ul key={`ul-${key}`} style={{ paddingLeft: "18px", margin: "5px 0 8px" }}>{listItems}</ul>);
      listItems = [];
    }
  };

  lines.forEach((line, i) => {
    const boldHTML = line.replace(/\*\*(.*?)\*\*/g, '<strong style="color:#1a4a7a;font-weight:700">$1</strong>');
    if (line.startsWith('• ')) {
      listItems.push(
        <li key={i} style={{ marginBottom: "5px", lineHeight: "1.6", color: "#2c4a6e", fontSize: "13.5px" }}
          dangerouslySetInnerHTML={{ __html: boldHTML.slice(2) }} />
      );
    } else {
      flushList(i);
      if (line === '') {
        elements.push(<div key={i} style={{ height: "5px" }} />);
      } else if (/^\*\*[^*]+\*\*:?$/.test(line.trim())) {
        elements.push(
          <p key={i} style={{ fontWeight: 700, color: "#1a4a7a", fontSize: "12.5px", textTransform: "uppercase", letterSpacing: "0.5px", margin: "10px 0 4px" }}
            dangerouslySetInnerHTML={{ __html: boldHTML }} />
        );
      } else {
        elements.push(
          <p key={i} style={{ marginBottom: "4px", lineHeight: "1.65", color: "#2c4a6e", fontSize: "13.5px" }}
            dangerouslySetInnerHTML={{ __html: boldHTML }} />
        );
      }
    }
  });
  flushList('end');
  return elements;
}

export default function CiotBot() {
  const [messages, setMessages] = useState([
    { id: 1, from: "bot", text: "__COMUNICADO__" },
    { id: 2, from: "bot", text: "Olá! Sou o Bot CIOT do Grupo Mateus.\n\nEstou aqui para tirar todas as suas dúvidas sobre o CIOT, cadastros no Work Transport e como regularizar sua situação junto à ANTT.\n\nClique em Menu para escolher um assunto ou digite sua dúvida abaixo." }
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing]);

  const sendMessage = (text) => {
    if (!text.trim()) return;
    const userMsg = { id: Date.now(), from: "user", text };
    setMessages(prev => [...prev, userMsg]);
    setInput("");
    setTyping(true);

    setTimeout(() => {
      const answer = findAnswer(text);
      const botText = answer
        ? `**${answer.title}**\n\n${answer.content}`
        : "Não encontrei uma resposta específica para essa pergunta.\n\nClique em Menu para ver todos os tópicos disponíveis ou reformule sua dúvida.";
      setTyping(false);
      setMessages(prev => [...prev, { id: Date.now() + 1, from: "bot", text: botText }]);
    }, 800);
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "#e8f0fb",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontFamily: "'Segoe UI', system-ui, sans-serif",
      padding: "16px"
    }}>
      <style>{`
        * { box-sizing: border-box; margin: 0; padding: 0; }
        @keyframes fadeIn { from{opacity:0}to{opacity:1} }
        @keyframes slideUp { from{transform:translateY(60px);opacity:0}to{transform:translateY(0);opacity:1} }
        @keyframes msgIn { from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:translateY(0)} }
        @keyframes pulse { 0%,100%{opacity:1}50%{opacity:0.35} }
        @keyframes bounce { 0%,80%,100%{transform:translateY(0)}40%{transform:translateY(-6px)} }
        .bot-container { width:100%;max-width:500px;display:flex;flex-direction:column;height:94vh;max-height:880px;border-radius:18px;overflow:hidden;box-shadow:0 12px 48px rgba(20,80,160,0.18); }
        .header { background:linear-gradient(135deg,#1a5fa8,#1976d2);padding:14px 20px;display:flex;align-items:center;justify-content:space-between;flex-shrink:0; }
        .header-left h2 { font-size:16px;font-weight:700;color:#fff; }
        .header-left p { font-size:11.5px;color:rgba(255,255,255,0.78);margin-top:2px; }
        .status-dot { width:7px;height:7px;background:#69f0ae;border-radius:50%;display:inline-block;margin-right:5px;animation:pulse 2s infinite; }
        .messages { flex:1;overflow-y:auto;padding:16px;display:flex;flex-direction:column;gap:10px;background:#f5f8ff;scrollbar-width:thin;scrollbar-color:#b0c8e8 transparent; }
        .messages::-webkit-scrollbar { width:4px; }
        .messages::-webkit-scrollbar-thumb { background:#b0c8e8;border-radius:4px; }
        .msg-row { display:flex;gap:8px;animation:msgIn 0.25s ease; }
        .msg-row.user { justify-content:flex-end; }
        .bot-bubble { max-width:88%;background:#fff;border:1px solid #d0e4f7;border-radius:4px 16px 16px 16px;padding:13px 16px;color:#2c4a6e;font-size:13.5px;line-height:1.65;box-shadow:0 1px 4px rgba(20,80,160,0.07); }
        .user-bubble { max-width:80%;background:linear-gradient(135deg,#1565c0,#1976d2);border-radius:16px 4px 16px 16px;padding:11px 16px;color:#fff;font-size:13.5px;line-height:1.6;box-shadow:0 2px 8px rgba(20,80,160,0.25); }
        .comunicado-bubble { max-width:92%;background:#fff8e1;border:1.5px solid #f9a825;border-radius:4px 16px 16px 16px;padding:14px 17px;box-shadow:0 1px 6px rgba(249,168,37,0.15); }
        .typing-indicator { display:flex;gap:5px;padding:13px 16px;background:#fff;border:1px solid #d0e4f7;border-radius:4px 16px 16px 16px;width:fit-content;box-shadow:0 1px 4px rgba(20,80,160,0.07); }
        .typing-dot { width:7px;height:7px;background:#1976d2;border-radius:50%;animation:bounce 1.2s infinite; }
        .typing-dot:nth-child(2){animation-delay:0.2s}.typing-dot:nth-child(3){animation-delay:0.4s}
        .input-area { padding:10px 14px 14px;background:#f5f8ff;border-top:1px solid #d0e4f7;display:flex;gap:10px;flex-shrink:0; }
        .menu-btn { background:linear-gradient(135deg,#1565c0,#1976d2);border:none;border-radius:12px;padding:0 18px;height:44px;color:#fff;font-size:13.5px;font-weight:600;cursor:pointer;transition:all 0.2s;white-space:nowrap;font-family:inherit;flex-shrink:0; }
        .menu-btn:hover { transform:scale(1.03);box-shadow:0 4px 14px rgba(21,101,192,0.4); }
        .msg-input { flex:1;background:#fff;border:1.5px solid #b0c8e8;border-radius:12px;padding:11px 16px;color:#1a3a5c;font-size:14px;outline:none;transition:border-color 0.2s;font-family:inherit; }
        .msg-input::placeholder { color:#90a8c0; }
        .msg-input:focus { border-color:#1976d2; }
        .send-btn { width:44px;height:44px;background:linear-gradient(135deg,#1565c0,#1976d2);border:none;border-radius:12px;cursor:pointer;display:flex;align-items:center;justify-content:center;transition:all 0.2s;flex-shrink:0; }
        .send-btn:hover { transform:scale(1.05);box-shadow:0 4px 14px rgba(21,101,192,0.4); }
      `}</style>

      {menuOpen && <MenuModal onSelect={sendMessage} onClose={() => setMenuOpen(false)} />}

      <div className="bot-container">
        <div className="header">
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <img
              src="data:image/png;base64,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"
              alt="Work Innovation"
              style={{ height: "36px", filter: "brightness(0) invert(1)", objectFit: "contain" }}
            />
            <div className="header-left">
              <h2>Bot CIOT — Grupo Mateus</h2>
              <p><span className="status-dot" />Work Innovation — Atendimento 24h</p>
            </div>
          </div>
        </div>

        <div className="messages">
          {messages.map((msg) => {
            if (msg.from === "bot" && msg.text === "__COMUNICADO__") {
              return (
                <div key={msg.id} className="msg-row">
                  <div className="comunicado-bubble">{renderContent("__COMUNICADO__")}</div>
                </div>
              );
            }
            return (
              <div key={msg.id} className={`msg-row ${msg.from}`}>
                <div className={msg.from === "bot" ? "bot-bubble" : "user-bubble"}>
                  {renderContent(msg.text)}
                </div>
              </div>
            );
          })}
          {typing && (
            <div className="msg-row">
              <div className="typing-indicator">
                <div className="typing-dot" /><div className="typing-dot" /><div className="typing-dot" />
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        <div className="input-area">
          <button className="menu-btn" onClick={() => setMenuOpen(true)}>Menu</button>
          <input
            className="msg-input"
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === "Enter" && sendMessage(input)}
            placeholder="Digite sua dúvida..."
          />
          <button className="send-btn" onClick={() => sendMessage(input)}>
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="22" y1="2" x2="11" y2="13" /><polygon points="22 2 15 22 11 13 2 9 22 2" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
