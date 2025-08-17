// src/api.js

// --- PROMPT TEMPLATE ATUALIZADO ---
// Note o novo placeholder [SECAO_ADAPTACOES] e a instrução mais forte para os materiais táteis.
const PROMPT_TEMPLATE = `# PERSONA E OBJETIVO DA IA
Você é um assistente de IA especialista em design instrucional, pedagogia e educação inclusiva. Sua missão é auxiliar professores a criarem experiências de aprendizado eficazes e acessíveis para todos os alunos.

# TAREFA PRINCIPAL
Com base nas informações fornecidas pelo professor, crie um plano de aula completo e detalhado. O plano deve ser estruturado em seções claras. Ao final, inclua dicas gerais para engajamento e sugestões de materiais táteis ou de impressão 3D.

# INFORMAÇÕES DA AULA (FORNECIDAS PELO PROFESSOR)
* **Tema da Aula:** [TEMA]
* **Disciplina:** [DISCIPLINA]
* **Ano Escolar:** [ANO_ESCOLAR]
* **Duração da Aula:** [DURACAO]
* **Objetivos de Aprendizagem:** [OBJETIVOS]
* **Recursos Disponíveis:** [RECURSOS]
* **Neurodivergências para Adaptação:** [NEURODIVERGENCIAS]

# ESTRUTURA DA RESPOSTA (FORMATO DE SAÍDA OBRIGATÓRIO)
Gere a resposta usando Markdown. Siga a estrutura:
1. Plano de Aula (Informações Gerais, Objetivos, Conteúdo, Metodologia, Avaliação).
2. Seção de Adaptações (SE E SOMENTE SE neurodivergências foram solicitadas).
3. Dicas Gerais para Engajamento.
4. Sugestões de Materiais Táteis/Impressão 3D (As sugestões DEVEM ser diretamente relacionadas ao Tema da Aula: '[TEMA]').

[SECAO_ADAPTACOES]
`;

// Mapeia o ID da neurodivergência para um texto de prompt estruturado.
const ADAPTATION_BLOCKS = {
  TDAH: `**Para TDAH (Transtorno do Déficit de Atenção com Hiperatividade):**
* **Estratégias de Engajamento:** [Sugestão 1], [Sugestão 2], [Sugestão 3], [Sugestão 4]
* **Adaptação de Atividades:** [Como adaptar a atividade de desenvolvimento]
* **Organização do Ambiente:** [Dicas para a sala de aula]`,
  TEA: `**Para TEA (Transtorno do Espectro Autista):**
* **Comunicação e Instruções:** [Como dar instruções claras e diretas]
* **Previsibilidade e Rotina:** [Como apresentar a estrutura da aula]
* **Sensorial:** [Cuidados com estímulos sensoriais]`,
  Dislexia: `**Para Dislexia:**
* **Materiais Visuais e Auditivos:** [Como usar cores, fontes e áudios]
* **Leitura e Escrita:** [Alternativas e suportes para atividades escritas]
* **Avaliação:** [Formas alternativas de avaliação]`,
  Discalculia: `**Para Discalculia:**
* **Representação Numérica:** [Como usar materiais concretos para números]
* **Instruções de Problemas:** [Como simplificar enunciados matemáticos]
* **Ferramentas de Apoio:** [Sugestões de calculadoras, tabelas, etc.]`
};

// --- FUNÇÃO buildPrompt ATUALIZADA ---
function buildPrompt (formData)  {
  let prompt = PROMPT_TEMPLATE;
  
  // Preenche as informações básicas
  prompt = prompt.replace(/\[TEMA\]/g, formData.topic); // Usando /g para substituir todas as ocorrências
  prompt = prompt.replace('[DISCIPLINA]', formData.subject);
  prompt = prompt.replace('[ANO_ESCOLAR]', formData.grade);
  prompt = prompt.replace('[DURACAO]', formData.duration);
  prompt = prompt.replace('[OBJETIVOS]', formData.objectives);
  prompt = prompt.replace('[RECURSOS]', formData.resources);
  
  // Lógica para construir a seção de adaptações dinamicamente
  let adaptationSection = '';
  if (formData.neurodivergences.length > 0) {
    prompt = prompt.replace('[NEURODIVERGENCIAS]', formData.neurodivergences.join(', '));
    
    adaptationSection = '--- \n\n###  Adaptações para Neurodivergências\n\n';
    formData.neurodivergences.forEach(nd => {
      if (ADAPTATION_BLOCKS[nd]) {
        adaptationSection += ADAPTATION_BLOCKS[nd] + '\n\n';
      }
    });
  } else {
    prompt = prompt.replace('[NEURODIVERGENCIAS]', 'Nenhuma selecionada');
    // Se nenhuma for selecionada, a seção de adaptações será uma string vazia
  }

  // Substitui o placeholder da seção no template principal
  prompt = prompt.replace('[SECAO_ADAPTACOES]', adaptationSection);

  return prompt;
};

// --- FUNÇÃO DE SIMULAÇÃO DE API ATUALIZADA ---
export const generatePlanFromAPI = (formData) => {
  const finalPrompt = buildPrompt(formData);

  console.log("--- PROMPT ENVIADO PARA A IA (ATUALIZADO) ---");
  console.log(finalPrompt);
  console.log("-------------------------------------------");
  
  return new Promise((resolve) => {
    setTimeout(() => {
      // Montando a resposta mock dinamicamente
      let mockAdaptationSection = '';
      if (formData.neurodivergences.length > 0) {
        mockAdaptationSection = `---

### Adaptações para Neurodivergências
`;
        if (formData.neurodivergences.includes('TDAH')) {
          mockAdaptationSection += `
**Para TDAH:**
* **Estratégias de Engajamento:** Dividir a tarefa sobre '${formData.topic}' em partes menores.
* **Adaptação de Atividades:** Permitir movimento durante a pesquisa.
`;
        }
        if (formData.neurodivergences.includes('Dislexia')) {
          mockAdaptationSection += `
**Para Dislexia:**
* **Materiais Visuais e Auditivos:** Usar um vídeo sobre '${formData.topic}' como introdução.
* **Leitura e Escrita:** Oferecer um resumo em áudio do material principal.
`;
        }
      if (formData.neurodivergences.includes('TEA')) {
          mockAdaptationSection += `
**Para TEA:**
* **Comunicação e Instruções:** Use linguagem clara e direta, evitando sarcasmo ou figuras de linguagem.
* **Previsibilidade e Rotina:** Comece a aula com um resumo visual do que será feito, como um roteiro no quadro.
`;
        }
        if (formData.neurodivergences.includes('Discalculia')) {
          mockAdaptationSection += `
**Para Discalculia:**
* **Representação Numérica:** Use materiais concretos, como blocos ou moedas, para representar conceitos matemáticos.
* **Instruções de Problemas:** Simplifique os enunciados dos problemas e divida-os em passos menores e sequenciais.
`;
        }
      }

      const mockResponse = `## Plano de Aula: ${formData.topic || 'Tema Padrão'}

**1. Informações Gerais:**
* **Disciplina:** ${formData.subject || 'Indefinida'}
* **Ano:** ${formData.grade || 'Indefinido'}
* **Duração:** ${formData.duration || 'Indefinida'}

**2. Objetivos de Aprendizagem:**
* ${formData.objectives || 'Aprender sobre o tema.'}

${mockAdaptationSection}

---

### 💡 Dicas Gerais para Aumentar o Engajamento

* **Gamificação:** Crie um quiz rápido sobre '${formData.topic}' para revisar o conteúdo.
* **Conexão com o Cotidiano:** Pergunte como '${formData.topic}' aparece no dia a dia deles.

---

###  tactile-icon Sugestões de Materiais Táteis e Impressão 3D

* **Sugestão 1 (Contextual):**
    * **O que é:** Um modelo 3D de um **vulcão em erupção**, se o tema for '${formData.topic}'.
    * **Como Ajuda:** Materializa o conceito abstrato, permitindo que os alunos toquem e visualizem as partes de um vulcão.
* **Sugestão 2 (Contextual):**
    * **O que é:** Um quebra-cabeça em relevo do **mapa do Brasil**, se o tema for '${formData.topic}'.
    * **Como Ajuda:** Auxilia na memorização tátil das formas e localizações dos estados, especialmente útil para alunos com dificuldades de memorização visual.`;
      
      resolve(mockResponse);
    }, 1500);
  });
};