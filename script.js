/* =====================================================================
   1. DADOS — modelos, escala, regras, perguntas e fontes
   Tudo o que define a recomendação está nesta seção. A lógica (seção 2)
   apenas aplica estes dados.
   ===================================================================== */

/* Dimensão 1: quem paga (Seção 2.4 do TCC) */
const PAGADORES = [
  {id:'B2C',   nome:'Usuário final',            sigla:'B2C',   rel:'Autoatendimento pelo próprio app, suporte por e-mail e conteúdo de ajuda.'},
  {id:'B2B',   nome:'Profissional ou empresa',  sigla:'B2B',   rel:'Venda consultiva, demonstração e suporte próximo ao cliente.'},
  {id:'B2B2C', nome:'Instituição para usuários',sigla:'B2B2C', rel:'Contrato com a instituição, implantação assistida e relatórios para o gestor.'},
  {id:'MULTI', nome:'Plataforma multilateral',  sigla:'Multi', rel:'Comunidade, avaliações e mediação entre os dois lados.'},
  {id:'B2G',   nome:'Governo',                  sigla:'B2G',   rel:'Licitação ou Contrato Público para Solução Inovadora, com relatórios de uso.'}
];

/* Dimensão 2: como se cobra (Seção 2.5 do TCC) */
const COBRANCAS = [
  {id:'unica', nome:'Compra única',          curto:'Única'},
  {id:'assin', nome:'Assinatura',            curto:'Assin.'},
  {id:'freem', nome:'Freemium',              curto:'Freem.'},
  {id:'iap',   nome:'Compras no aplicativo', curto:'No app'},
  {id:'ads',   nome:'Anúncios',              curto:'Anúnc.'},
  {id:'comis', nome:'Comissão',              curto:'Comis.'},
  {id:'uso',   nome:'Cobrança por uso',      curto:'Uso'},
  {id:'lic',   nome:'Licença',               curto:'Licença'},
  {id:'serv',  nome:'Serviços',              curto:'Serviço'}
];

/* Escala de força (Quadro 2 do TCC; Dybå e Dingsøyr, 2008) */
const ESCALAS = {
  padrao:{nome:'1, 2 e 3 (padrão)', Forte:3, Moderada:2, Fraca:1},
  alta:  {nome:'1, 2 e 4',          Forte:4, Moderada:2, Fraca:1},
  igual: {nome:'Pesos iguais',      Forte:1, Moderada:1, Fraca:1}
};

/* Fator de combinação (Seção 3.2.3). "Comum" = combinações do Quadro 1;
   "possível", "rara" e "incompatível" são heurística do autor.            */
const NIVEL = {C:'comum', P:'possível', R:'rara', X:'incompatível'};
const COMBINA = {
  //        unica assin freem iap  ads  comis uso  lic  serv
  B2C:   ['C',  'C',  'C',  'C', 'C', 'R',  'P', 'X', 'R'],
  B2B:   ['P',  'C',  'C',  'R', 'R', 'P',  'C', 'P', 'C'],
  B2B2C: ['R',  'C',  'R',  'R', 'X', 'R',  'C', 'C', 'P'],
  MULTI: ['R',  'P',  'P',  'P', 'P', 'C',  'P', 'R', 'R'],
  B2G:   ['R',  'P',  'X',  'X', 'X', 'X',  'P', 'C', 'C']
};
const FATORES = {
  padrao:{nome:'rara = 0,25 (padrão)', C:1, P:.5, R:.25, X:0},
  zero:  {nome:'rara = 0',             C:1, P:.5, R:0,   X:0},
  meio:  {nome:'rara = 0,5',           C:1, P:.5, R:.5,  X:0}
};

/* Fontes da ferramenta: cada texto é a referência exatamente como está na lista de
   Referências do TCC (ABNT NBR 6023). Ao mudar uma referência no TCC, mude aqui também. */
const FONTES = {
  anvisa:'AGÊNCIA NACIONAL DE VIGILÂNCIA SANITÁRIA (Brasil). Resolução RDC nº 657, de 24 de março de 2022. Dispõe sobre a regularização de software como dispositivo médico (Software as a Medical Device – SaMD). Diário Oficial da União, Brasília, DF, n. 61, 30 mar. 2022.',
  appel:'APPEL, G. et al. On the monetization of mobile apps. International Journal of Research in Marketing, v. 37, n. 1, p. 93-107, 2020. DOI: 10.1016/j.ijresmar.2019.07.007.',
  apple:'APPLE. Apple announces changes to iOS in Brazil. Apple Newsroom, 18 jun. 2026. Disponível em: https://www.apple.com/newsroom/2026/06/apple-announces-changes-to-ios-in-brazil/. Acesso em: 22 nov. 2026.',
  bharosa:'BHAROSA, N. The rise of GovTech: Trojan horse or blessing in disguise? A research agenda. Government Information Quarterly, v. 39, n. 3, 101692, 2022. DOI: 10.1016/j.giq.2022.101692.',
  blank:'BLANK, S. Why the lean start-up changes everything. Harvard Business Review, Boston, p. 63-72, maio 2013.',
  brasil1998:'BRASIL. Lei nº 9.609, de 19 de fevereiro de 1998. Dispõe sobre a proteção da propriedade intelectual de programa de computador, sua comercialização no País, e dá outras providências. Brasília, DF: Presidência da República, 1998.',
  brasil2004:'BRASIL. Lei nº 10.973, de 2 de dezembro de 2004. Dispõe sobre incentivos à inovação e à pesquisa científica e tecnológica no ambiente produtivo e dá outras providências. Brasília, DF: Presidência da República, 2004.',
  lgpd:'BRASIL. Lei nº 13.709, de 14 de agosto de 2018. Lei Geral de Proteção de Dados Pessoais (LGPD). Brasília, DF: Presidência da República, 2018.',
  butcher:'BUTCHER, I. Google reduz taxa de 30% para desenvolvedores. Mobile Time, 4 mar. 2026. Disponível em: https://www.mobiletime.com.br/noticias/04/03/2026/google-play-fim-monopoli/. Acesso em: 22 nov. 2026.',
  chun:'CHUN, S.-H. Cloud services and pricing strategies for sustainable business models: analytical and numerical approaches. Sustainability, v. 12, n. 1, 49, 2020. DOI: 10.3390/su12010049.',
  colab:'COLAB TECNOLOGIA E SERVIÇOS DE INTERNET S.A. Proposta de solução inovadora em conformidade com o Edital nº 001/2024: licitação especial para contratação pública de solução inovadora (CPSI). Brasília, DF: TCU, 2024. Disponível em: https://sites.tcu.gov.br/cpsi/arquivos-pdf-propostas/PropostaPublica-Colab.pdf. Acesso em: 22 nov. 2026.',
  cusumano:'CUSUMANO, M. A. The changing software business: moving from products to services. Computer, v. 41, n. 1, p. 20-27, 2008. DOI: 10.1109/MC.2008.29.',
  duolingo:'DUOLINGO, INC. Q3 2026 shareholder letter. [S. l.]: Duolingo, 3 nov. 2026. Disponível em: https://www.sec.gov/Archives/edgar/data/0001562088/000162828026069474/q3fy26duolingo9-30x26share.htm. Acesso em: 22 nov. 2026.',
  dyba:'DYBÅ, T.; DINGSØYR, T. Strength of evidence in systematic reviews in software engineering. In: ACM-IEEE INTERNATIONAL SYMPOSIUM ON EMPIRICAL SOFTWARE ENGINEERING AND MEASUREMENT, 2., 2008, Kaiserslautern. Proceedings [...]. New York: ACM, 2008. p. 178-187. DOI: 10.1145/1414004.1414034.',
  eagle:'EAGLE, T. et al. "Money doesn\'t buy you happiness": negative consequences of using the freemium model for mental health apps. Proceedings of the ACM on Human-Computer Interaction, v. 6, n. CSCW2, p. 1-38, 2022. DOI: 10.1145/3555155.',
  edwards:'EDWARDS, W.; BARRON, F. H. SMARTS and SMARTER: improved simple methods for multiattribute utility measurement. Organizational Behavior and Human Decision Processes, v. 60, n. 3, p. 306-325, 1994.',
  franklin:'FRANKLIN, M.; GRAYBEAL, P.; COOPER, D. Principles of accounting, volume 2: managerial accounting. Houston: OpenStax, 2019. Disponível em: https://openstax.org/books/principles-managerial-accounting/pages/1-why-it-matters. Acesso em: 28 nov. 2026.',
  gao:'GAO, C. et al. Understanding in-app advertising issues based on large scale app review analysis. Information and Software Technology, v. 142, 106741, 2022. DOI: 10.1016/j.infsof.2021.106741.',
  ghose:'GHOSE, A.; HAN, S. P. Estimating demand for mobile applications in the new economy. Management Science, v. 60, n. 6, p. 1470-1488, 2014. DOI: 10.1287/mnsc.2014.1945.',
  google:'GOOGLE. Service fees. Play Console Help, [2026]. Disponível em: https://support.google.com/googleplay/android-developer/answer/112622. Acesso em: 22 nov. 2026.',
  hagiu:'HAGIU, A.; WRIGHT, J. Multi-sided platforms. International Journal of Industrial Organization, v. 43, p. 162-174, 2015.',
  huckvale:'HUCKVALE, K.; TOROUS, J.; LARSEN, M. E. Assessment of the data sharing and privacy practices of smartphone apps for depression and smoking cessation. JAMA Network Open, v. 2, n. 4, e192542, 2019. DOI: 10.1001/jamanetworkopen.2019.2542.',
  kumar:'KUMAR, V. Making "freemium" work. Harvard Business Review, maio 2014. Disponível em: https://hbr.org/2014/05/making-freemium-work. Acesso em: 14 mar. 2025.',
  mari:'MARI, A. Vittude levanta série A de R$ 35 mi para ajudar empresas a prever adoecimento mental. Startups, 15 mar. 2022. Disponível em: https://startups.com.br/negocios/vittude-levanta-serie-a-de-r35mi-para-ajudar-empresas-a-prever-adoecimento-mental/. Acesso em: 22 nov. 2026.',
  massa:'MASSA, L.; TUCCI, C. L.; AFUAH, A. A critical assessment of business model research. Academy of Management Annals, v. 11, n. 1, p. 73-104, 2017.',
  maurya:'MAURYA, A. Running lean: iterate from plan A to a plan that works. 3. ed. Sebastopol: O\'Reilly Media, 2022.',
  mell:'MELL, P.; GRANCE, T. The NIST definition of cloud computing. Gaithersburg: National Institute of Standards and Technology, 2011. (NIST Special Publication 800-145). DOI: 10.6028/NIST.SP.800-145.',
  naggirinya:'NAGGIRINYA, A. B. et al. Enablers, obstacles, value chain and business models for private digital health business on global goods: a collective case study on private entrepreneurs in Uganda digital health space. BMC Health Services Research, v. 25, 930, 2025. DOI: 10.1186/s12913-025-13087-9.',
  numminen:'NUMMINEN, E.; SÄLLBERG, H.; WANG, S. The impact of app revenue model choices for app revenues: a study of apps since their initial App Store launch. Economic Analysis and Policy, v. 76, p. 325-336, 2022. DOI: 10.1016/j.eap.2022.08.010.',
  osterwalder:'OSTERWALDER, A.; PIGNEUR, Y. Business Model Generation – Inovação em Modelos de Negócios: um guia para visionários, inovadores e revolucionários. Rio de Janeiro: Alta Books, 2011.',
  rochet:'ROCHET, J.-C.; TIROLE, J. Platform competition in two-sided markets. Journal of the European Economic Association, v. 1, n. 4, p. 990-1029, 2003.',
  spotify:'SPOTIFY TECHNOLOGY S.A. Q3 2026 update. [S. l.]: Spotify, 22 out. 2026. Disponível em: https://www.sec.gov/Archives/edgar/data/0001639920/000114036126040435/ef20084028_ex99-1.htm. Acesso em: 22 nov. 2026.',
  suarez:'SUAREZ, F. F.; CUSUMANO, M. A.; KAHL, S. J. Services and the business models of product firms: an empirical analysis of the software industry. Management Science, v. 59, n. 2, p. 420-435, 2013. DOI: 10.1287/mnsc.1120.1634.',
  teece:'TEECE, D. J. Business models, business strategy and innovation. Long Range Planning, v. 43, n. 2-3, p. 172-194, 2010. DOI: 10.1016/j.lrp.2009.07.003.',
  tidhar:'TIDHAR, R.; EISENHARDT, K. M. Get rich or die trying… finding revenue model fit using machine learning and multiple cases. Strategic Management Journal, v. 41, n. 7, p. 1245-1273, 2020. DOI: 10.1002/smj.3142.',
  triantaphyllou:'TRIANTAPHYLLOU, E. Multi-criteria decision making methods: a comparative study. Boston: Springer, 2000. (Applied Optimization, v. 44).',
  tyrvainen:'TYRVÄINEN, O.; KARJALUOTO, H. Willingness to pay for freemium services: addressing the differences between monetization strategies. International Journal of Information Management, v. 77, 102787, 2024. DOI: 10.1016/j.ijinfomgt.2024.102787.',
  weimar:'WEIMAR, S. N.; MARTJAN, R. S.; TERZIDIS, O. Business venturing in regulated markets: taxonomy and archetypes of digital health business models in the European Union. Journal of Medical Internet Research, v. 27, e65725, 2025. DOI: 10.2196/65725.'
};
/* Citação curta usada na interface, na mesma forma usada no texto do TCC. */
const CIT = {
  anvisa:'Agência Nacional de Vigilância Sanitária, 2022',
  appel:'Appel et al., 2020',
  apple:'Apple, 2026',
  bharosa:'Bharosa, 2022',
  blank:'Blank, 2013',
  brasil1998:'Brasil, 1998',
  brasil2004:'Brasil, 2004',
  lgpd:'Brasil, 2018',
  butcher:'Butcher, 2026',
  chun:'Chun, 2020',
  colab:'Colab Tecnologia e Serviços de Internet S.A., 2024',
  cusumano:'Cusumano, 2008',
  duolingo:'Duolingo, Inc., 2026',
  dyba:'Dybå; Dingsøyr, 2008',
  eagle:'Eagle et al., 2022',
  edwards:'Edwards; Barron, 1994',
  franklin:'Franklin; Graybeal; Cooper, 2019',
  gao:'Gao et al., 2022',
  ghose:'Ghose; Han, 2014',
  google:'Google, [2026]',
  hagiu:'Hagiu; Wright, 2015',
  huckvale:'Huckvale; Torous; Larsen, 2019',
  kumar:'Kumar, 2014',
  mari:'Mari, 2022',
  massa:'Massa; Tucci; Afuah, 2017',
  maurya:'Maurya, 2022',
  mell:'Mell; Grance, 2011',
  naggirinya:'Naggirinya et al., 2025',
  numminen:'Numminen; Sällberg; Wang, 2022',
  osterwalder:'Osterwalder; Pigneur, 2011',
  rochet:'Rochet; Tirole, 2003',
  spotify:'Spotify Technology S.A., 2026',
  suarez:'Suarez; Cusumano; Kahl, 2013',
  teece:'Teece, 2010',
  tidhar:'Tidhar; Eisenhardt, 2020',
  triantaphyllou:'Triantaphyllou, 2000',
  tyrvainen:'Tyrväinen; Karjaluoto, 2024',
  weimar:'Weimar; Martjan; Terzidis, 2025'
};

/* Regras (aba "Pesos" da planilha; Apêndice A do TCC).
   efeitos: d = dimensão ('p' quem paga, 'c' como se cobra), alvo, s = +1 ou -1.
   forca: 'Forte' | 'Moderada' | 'Fraca' | 'Veto' | 'Alerta'.               */
const REGRAS = {
  R1:{forca:'Moderada', efeitos:[{d:'p',alvo:'B2C',s:1}],   fontes:['osterwalder','weimar'], evid:'Taxonomia empírica + conceito', porque:'Quem usa é o primeiro candidato a pagar, mas usar não garante pagar.'},
  R2:{forca:'Moderada', efeitos:[{d:'p',alvo:'B2B',s:1}],   fontes:['osterwalder','mell','weimar'], evid:'Conceito + taxonomia', porque:'Quem usa o app no trabalho tende a pagar por ele.'},
  R3:{forca:'Moderada', efeitos:[{d:'p',alvo:'B2B2C',s:1}], fontes:['weimar','naggirinya'], evid:'Taxonomia empírica + estudo de caso', porque:'Arquétipos em que uma organização paga pelo uso de terceiros aparecem em negócios reais.'},
  R4:{forca:'Moderada', efeitos:[{d:'p',alvo:'MULTI',s:1}], fontes:['rochet','hagiu'], evid:'Teoria consolidada', porque:'Dois grupos que se encontram no app definem uma plataforma multilateral.'},
  R5:{forca:'Moderada', efeitos:[{d:'p',alvo:'B2G',s:1}],   fontes:['bharosa','colab'], evid:'Agenda de pesquisa + caso real', porque:'Serviço ao cidadão aponta para o governo como cliente (GovTech).'},
  R6:{forca:'Moderada', efeitos:[], fontes:['teece','massa'], evid:'Conceito (revisões)', porque:'O modelo de negócio leva a pagar quem recebe o valor.'}, // alvo definido pela opção
  R7:{forca:'Moderada', efeitos:[{d:'p',alvo:'B2C',s:-1}],  fontes:['eagle'], evid:'Estudo qualitativo', porque:'Cobrar diretamente de usuários vulneráveis gera danos documentados.'},
  R8:{forca:'Moderada', efeitos:[{d:'p',alvo:'B2B2C',s:1}], fontes:['weimar','naggirinya'], evid:'Taxonomia empírica + estudo de caso', porque:'Quando o usuário não paga, um terceiro pagante é o caminho descrito nos arquétipos.'},
  R9:{forca:'Forte',    efeitos:[{d:'c',alvo:'freem',s:1}], fontes:['tyrvainen'], evid:'Meta-análise (55 estudos)', porque:'O valor percebido na versão gratuita sustenta a conversão de quem paga pouco.'},
  R10:{forca:'Forte',   efeitos:[{d:'c',alvo:'iap',s:1}],   fontes:['numminen','tyrvainen'], evid:'Dados de 330 apps + meta-análise', porque:'Compras pequenas e avulsas rendem bem quando o usuário paga pouco.'},
  R11:{forca:'Moderada',efeitos:[{d:'c',alvo:'ads',s:1}],   fontes:['appel','gao'], evid:'Revisão + estudo empírico', porque:'Anúncios são a saída quando o usuário não paga diretamente.'},
  R12:{forca:'Fraca',   efeitos:[{d:'c',alvo:'assin',s:1}], fontes:['maurya','blank'], evid:'Argumento de prática', porque:'Um concorrente pago indica disposição a pagar de forma recorrente.'},
  R13:{forca:'Alerta',  efeitos:[], fontes:['maurya','blank'], evid:'Argumento de prática', porque:'Mercado a educar: comece com um piloto e espere venda mais lenta.'},
  R14:{forca:'Moderada',efeitos:[{d:'c',alvo:'assin',s:1}], fontes:['tidhar','chun'], evid:'Estudo empírico + modelo analítico', porque:'A assinatura se ajusta a produtos que entregam valor recorrente, e quem usa muito prefere pagar um valor fixo.'},
  R15:{forca:'Fraca',   efeitos:[{d:'c',alvo:'uso',s:1}],   fontes:['chun'], evid:'Modelo analítico', porque:'Uso eventual se ajusta melhor ao pagamento por consumo.'},
  R16:{forca:'Fraca',   efeitos:[{d:'c',alvo:'unica',s:1}], fontes:['numminen','ghose'], evid:'Dado empírico indireto', porque:'Uso único combina com pagar uma vez.'},
  R17:{forca:'Moderada',efeitos:[{d:'c',alvo:'ads',s:1}],   fontes:['appel','gao'], evid:'Revisão + estudo empírico', porque:'Anúncios rendem pouco por usuário e dependem de escala.'},
  R18:{forca:'Moderada',efeitos:[{d:'c',alvo:'freem',s:1}], fontes:['kumar','duolingo'], evid:'Texto de prática + dado oficial', porque:'Poucos convertem (cerca de 8,6% no Duolingo), então o freemium precisa de muitos usuários.'},
  R19:{forca:'Fraca',   efeitos:[{d:'c',alvo:'lic',s:1},{d:'c',alvo:'serv',s:1}], fontes:['cusumano'], evid:'Ensaio', porque:'Poucos clientes grandes favorecem contratos de licença e de serviço.'},
  R20:{forca:'Fraca',   efeitos:[{d:'c',alvo:'uso',s:1}],   fontes:['chun'], evid:'Modelo analítico', porque:'O preço acompanha o custo de atender cada cliente.'},
  R21:{forca:'Fraca',   efeitos:[{d:'c',alvo:'freem',s:-1}],fontes:['kumar'], evid:'Argumento de prática', porque:'Com custo alto por usuário, o plano grátis fica caro.'},
  R22:{forca:'Moderada',efeitos:[{d:'c',alvo:'comis',s:1}], fontes:['rochet','hagiu'], evid:'Teoria consolidada', porque:'Plataformas cobram sobre a interação entre os lados.'},
  R23:{forca:'Moderada',efeitos:[{d:'p',alvo:'MULTI',s:1}], fontes:['rochet','hagiu'], evid:'Teoria consolidada', porque:'Efeitos de rede entre grupos são o centro das plataformas multilaterais.'},
  R24:{forca:'Veto',    efeitos:[{d:'c',alvo:'ads',s:-1}],  fontes:['lgpd','huckvale'], evid:'Norma + estudo empírico', porque:'A LGPD veda o uso compartilhado de dados de saúde para obter vantagem econômica (art. 11, § 4º), e anúncios dependem de enviar dados a redes de publicidade.'},
  R25:{forca:'Veto',    efeitos:[{d:'c',alvo:'ads',s:-1},{d:'c',alvo:'iap',s:-1}], fontes:['lgpd'], evid:'Norma', porque:'Dados de crianças exigem consentimento dos responsáveis e o melhor interesse da criança (LGPD, art. 14).'},
  R26:{forca:'Alerta',  efeitos:[], fontes:['anvisa'], evid:'Norma', porque:'Se o app apoiar diagnóstico ou tratamento, pode ser software como dispositivo médico e exigir regularização na Anvisa. Software só de bem-estar fica fora da norma (RDC nº 657/2022, art. 1º, § 2º, I).'},
  R27:{forca:'Moderada',efeitos:[{d:'c',alvo:'serv',s:1}],  fontes:['cusumano','suarez'], evid:'Ensaio + estudo empírico do setor', porque:'Implantação e integração geram receita de serviços.'},
  R28:{forca:'Fraca',   efeitos:[{d:'c',alvo:'lic',s:1}],   fontes:['cusumano'], evid:'Ensaio', porque:'Marca própria aponta para licença (white-label).'},
  R29:{forca:'Fraca',   efeitos:[{d:'c',alvo:'serv',s:-1},{d:'c',alvo:'lic',s:-1}], fontes:['cusumano','suarez'], evid:'Decisão do autor', porque:'Serviços e licenças consomem horas de atendimento.'},
  R30:{forca:'Alerta',  efeitos:[], fontes:['brasil1998','brasil2004'], evid:'Norma', porque:''}, // texto definido pela opção
  R31:{forca:'Alerta',  efeitos:[], fontes:['apple','google','butcher'], evid:'Fonte oficial', porque:'No Brasil, a App Store cobra 10% (pequenas empresas e assinaturas após 1 ano) ou 21%, mais 5% se o pagamento for da Apple; a Google Play cobra 15% até US$ 1 milhão por ano, 30% acima disso e 15% em assinaturas.'},
  R32:{forca:'Moderada',efeitos:[{d:'c',alvo:'ads',s:-1}],  fontes:['lgpd','huckvale'], evid:'Norma geral + estudo empírico', porque:'Dados financeiros não são sensíveis na LGPD, mas anúncios repassam dados a terceiros.'},
  R33:{forca:'Moderada',efeitos:[{d:'c',alvo:'freem',s:-1}],fontes:['eagle'], evid:'Estudo qualitativo', porque:'O freemium pressiona usuários vulneráveis a pagar por recursos de cuidado.'}
};

/* Perguntas. Cada opção lista as regras que aciona.
   {r:'R6', alvo:'B2B'} define o alvo de uma regra genérica.
   {r:'R30', texto:'…'} define o texto de um alerta.                      */
const GRUPOS = [
 {titulo:'Quem usa e quem paga', perguntas:[
  {id:'usa', t:'Quem usa o app no dia a dia?', o:[
    {l:'Pessoas, para si mesmas', r:['R1']},
    {l:'Profissionais autônomos, no trabalho', r:['R2']},
    {l:'Equipes de uma empresa ou instituição', r:['R3']},
    {l:'Dois grupos que se encontram no app', r:['R4']},
    {l:'Cidadãos atendidos por um serviço público', r:['R5']}]},
  {id:'ganha', t:'Quem ganha mais quando o problema é resolvido?', o:[
    {l:'O próprio usuário', r:[{r:'R6',alvo:'B2C'}]},
    {l:'Um profissional que atende o usuário', r:[{r:'R6',alvo:'B2B'}]},
    {l:'A empresa ou instituição do usuário', r:[{r:'R6',alvo:'B2B2C'}]},
    {l:'Os dois lados de uma venda ou serviço', r:[{r:'R6',alvo:'MULTI'}]},
    {l:'Um órgão público', r:[{r:'R6',alvo:'B2G'}]}]},
  {id:'paga', t:'O usuário final pode e deve pagar?', o:[
    {l:'Sim, já paga por coisas parecidas', r:[]},
    {l:'Pagaria pouco', r:['R9','R10','R11']},
    {l:'Não deveria: é vulnerável ou outro deve pagar', r:['R7','R8','R33']},
    {l:'Ainda não sei', r:[], dica:'Antes de decidir, converse com potenciais clientes e pergunte quanto gastam hoje com o problema (Blank, 2013).'}]},
  {id:'hoje', t:'Como o problema é resolvido hoje?', o:[
    {l:'Com outra solução paga', r:['R12']},
    {l:'No improviso (papel, planilha, mensagens)', r:[]},
    {l:'Não é resolvido', r:['R13']}]}
 ]},
 {titulo:'Uso, escala e custos', perguntas:[
  {id:'freq', t:'Com que frequência o app é usado?', o:[
    {l:'Todo dia ou toda semana', r:['R14']},
    {l:'Em ciclos (temporada, semestre)', r:[]},
    {l:'Quando surge a necessidade', r:['R15']},
    {l:'Uma vez: resolve e acaba', r:['R16']}]},
  {id:'pub', t:'Quantos clientes pagantes são possíveis?', o:[
    {l:'Massa: centenas de milhares', r:['R17','R18']},
    {l:'Nicho grande: milhares', r:[]},
    {l:'Poucos clientes grandes, ou um só', r:['R19']}]},
  {id:'custo', t:'Quanto custa atender cada usuário a mais?', o:[
    {l:'Quase nada', r:[]},
    {l:'Moderado (nuvem, armazenamento)', r:[]},
    {l:'Alto (IA, SMS, mapas)', r:['R20','R21']}]},
  {id:'trans', t:'Passa dinheiro pelo app (venda, reserva, serviço)?', o:[
    {l:'Sim, com frequência', r:['R22']},
    {l:'Às vezes', r:[]},
    {l:'Não', r:[]}]},
  {id:'rede', t:'O app fica melhor quando mais gente usa?', o:[
    {l:'Sim, conecta grupos diferentes', r:['R23']},
    {l:'Sim, os usuários interagem entre si', r:[]},
    {l:'Não, cada usuário tem valor sozinho', r:[]}]}
 ]},
 {titulo:'Restrições', perguntas:[
  {id:'dados', t:'Que dados o app trata?', o:[
    {l:'Saúde', r:['R24','R26']},
    {l:'Financeiros', r:['R32']},
    {l:'De crianças e adolescentes', r:['R25']},
    {l:'Pessoais comuns', r:[], dica:'Dados pessoais exigem base legal e política de privacidade (Brasil, 2018).'},
    {l:'Nenhum dado pessoal relevante', r:[]}]},
  {id:'custom', t:'O cliente precisa de algo além de baixar e usar?', o:[
    {l:'Implantação ou integração com outros sistemas', r:['R27']},
    {l:'O sistema com a marca dele', r:['R28']},
    {l:'Só configurar e treinar', r:[]},
    {l:'Não: baixa e usa', r:[]}]},
  {id:'sup', t:'Quanto tempo você tem para atender clientes?', o:[
    {l:'Pouco: sou só eu', r:['R29']},
    {l:'Uma pequena equipe', r:[]},
    {l:'Equipe estruturada', r:[]}]},
  {id:'orig', t:'Onde o app foi desenvolvido?', o:[
    {l:'Projeto próprio', r:[]},
    {l:'Na universidade', r:[{r:'R30',texto:'Feito na universidade (disciplina, TCC, bolsa ou projeto): antes de vender, consulte o Núcleo de Inovação Tecnológica sobre titularidade e licenciamento.'}]},
    {l:'Sob contrato para um cliente', r:[{r:'R30',texto:'Feito sob contrato: confira no contrato a quem pertencem os direitos sobre o software.'}]},
    {l:'Como funcionário de empresa', r:[{r:'R30',texto:'Feito como empregado: em regra, o software pertence ao empregador. Negocie antes de explorá-lo.'}]}]},
  {id:'plat', t:'Onde o app roda?', o:[
    {l:'Android ou iOS (lojas)', r:['R31'], loja:true},
    {l:'Web ou PWA', r:[]},
    {l:'Lojas e web', r:['R31'], loja:true}]}
 ]}
];
const PERGUNTAS = GRUPOS.flatMap(g => g.perguntas);

/* Exemplos: o caso do TCC e os casos conhecidos usados no teste 1 (Seções 3.2.4 e 4.5).
   "esperado" lista as combinações que formam o modelo que a empresa adota, segundo a fonte;
   "modelo" descreve esse modelo em palavras. Acerto: todas as combinações entre as 3 primeiras
   recomendações = Sim; parte delas = Parcial; nenhuma = Não.                                  */
const EXEMPLOS = {
  diario:{nome:'Diário de Emoções (estudo de caso)', fonte:null,
    r:{usa:3,ganha:1,paga:2,hoje:1,freq:0,pub:1,custo:1,trans:2,rede:0,dados:0,custom:2,sup:1,orig:1,plat:2},
    pe:{cf:3000,preco:39,cv:3,taxa:15}},
  spotify:{nome:'Spotify', fonte:'spotify', esperado:[['B2C','freem']], modelo:'Freemium: plano gratuito com anúncios e assinatura Premium',
    r:{usa:0,ganha:0,paga:1,hoje:0,freq:0,pub:0,custo:1,trans:2,rede:1,dados:3,custom:3,sup:2,orig:0,plat:2}},
  duolingo:{nome:'Duolingo', fonte:'duolingo', esperado:[['B2C','freem']], modelo:'Freemium: versão gratuita e assinatura paga',
    r:{usa:0,ganha:0,paga:1,hoje:1,freq:0,pub:0,custo:0,trans:2,rede:1,dados:3,custom:3,sup:2,orig:0,plat:2}},
  vittude:{nome:'Vittude (empresas)', fonte:'mari', esperado:[['B2B2C','assin']], modelo:'A empresa contrata e oferece terapia aos colaboradores',
    r:{usa:2,ganha:2,paga:2,hoje:0,freq:0,pub:1,custo:1,trans:2,rede:2,dados:0,custom:2,sup:2,orig:0,plat:2}},
  colab:{nome:'Colab (governos)', fonte:'colab', esperado:[['B2G','assin'],['B2G','serv']], modelo:'Solução no formato SaaS com serviço de assessoria técnica',
    r:{usa:4,ganha:4,paga:2,hoje:1,freq:2,pub:2,custo:1,trans:2,rede:1,dados:3,custom:0,sup:2,orig:0,plat:2}}
};

/* =====================================================================
   2. LÓGICA — soma ponderada, vetos, normalização e fator de combinação
   ===================================================================== */

/* Regras acionadas por um conjunto de respostas. */
function regrasAcionadas(resp){
  const lista = [];
  for (const q of PERGUNTAS){
    const i = resp[q.id]; if (i === undefined) continue;
    const op = q.o[i];
    for (const item of op.r){
      const ref = typeof item === 'string' ? {r:item} : item;
      const base = REGRAS[ref.r];
      const efeitos = ref.alvo ? [{d:'p', alvo:ref.alvo, s:1}] : base.efeitos;
      lista.push({id:ref.r, pergunta:q, opcao:op, ...base, efeitos, porque:ref.texto || base.porque});
    }
  }
  return lista;
}

/* Calcula a nota de cada combinação.
   nota = (pontos de quem paga / máximo da dimensão + pontos da cobrança / máximo da dimensão) × fator */
function calcular(resp, escalaId='padrao', fatorId='padrao'){
  const esc = ESCALAS[escalaId], fat = FATORES[fatorId];
  const regras = regrasAcionadas(resp);
  const P = Object.fromEntries(PAGADORES.map(m => [m.id, 0]));
  const M = Object.fromEntries(COBRANCAS.map(m => [m.id, 0]));
  const vetos = new Set();
  for (const rg of regras){
    if (rg.forca === 'Veto'){ rg.efeitos.forEach(e => vetos.add(e.alvo)); continue; }
    if (rg.forca === 'Alerta') continue;
    for (const e of rg.efeitos) (e.d === 'p' ? P : M)[e.alvo] += e.s * esc[rg.forca];
  }
  const maxP = Math.max(...Object.values(P)), maxM = Math.max(...Object.values(M));
  const nP = id => maxP > 0 ? P[id] / maxP : 0;
  const nM = id => maxM > 0 ? M[id] / maxM : 0;
  const celulas = [];
  PAGADORES.forEach(p => COBRANCAS.forEach((c, j) => {
    const nivel = COMBINA[p.id][j];
    const vetada = vetos.has(c.id);
    const nota = vetada ? null : Math.max(0, (nP(p.id) + nM(c.id)) * fat[nivel]);
    celulas.push({p, c, nivel, vetada, nota});
  }));
  const ranking = celulas.filter(x => x.nota !== null && x.nota > 0).sort((a, b) => b.nota - a.nota);
  return {regras, P, M, vetos, celulas, ranking, top:ranking.slice(0, 3)};
}

/* Ponto de equilíbrio: custos fixos ÷ margem de contribuição por cliente. */
function pontoEquilibrio({cf, preco, cv, taxa}){
  const margem = preco * (1 - taxa / 100) - cv;
  return {margem, clientes: margem > 0 ? Math.ceil(cf / margem) : null};
}

/* =====================================================================
   3. INTERFACE
   ===================================================================== */
const $ = id => document.getElementById(id);
const fmt = (n, d=0) => n.toLocaleString('pt-BR', {minimumFractionDigits:d, maximumFractionDigits:d});
const pct = n => fmt(n / 2 * 100) + '%';           // nota máxima = 2
const cite = ids => ids.map(k => CIT[k]).join('; ');
const esc = s => String(s).replace(/[&<>"]/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[ch]));

let respostas = {};
let aba = 'resultado';
let pe = {cf:3000, preco:39, cv:3, taxa:15};
let combEscolhida = 0;
let filtroRegras = 'todas';

function montarQuestionario(){
  let n = 0;
  $('quiz').innerHTML = GRUPOS.map(g => `
    <div class="group"><h2>${g.titulo}</h2>
    ${g.perguntas.map(q => { n++; return `
      <fieldset id="fs-${q.id}">
        <legend><span class="n">${String(n).padStart(2,'0')}</span>${q.t}</legend>
        <div class="opts">${q.o.map((o, i) => `
          <label class="opt"><input type="radio" name="${q.id}" id="${q.id}-${i}" value="${i}">${o.l}</label>`).join('')}
        </div><p class="hint" id="hint-${q.id}" hidden></p>
      </fieldset>`;}).join('')}
    </div>`).join('');
  $('quiz').addEventListener('change', e => {
    respostas[e.target.name] = +e.target.value;
    $('exnote').textContent = '';
    $('preset').value = '';
    atualizar();
  });
}

function marcarRespostas(){
  for (const q of PERGUNTAS){
    q.o.forEach((_, i) => { const el = $(`${q.id}-${i}`); el.checked = respostas[q.id] === i; });
    const h = $(`hint-${q.id}`), op = q.o[respostas[q.id]];
    h.hidden = !(op && op.dica); if (op && op.dica) h.textContent = op.dica;
  }
}

const ABAS = [
  ['resultado','Resultado'], ['regras','Por quê'], ['matriz','Matriz'],
  ['equilibrio','Ponto de equilíbrio'], ['canvas','Canvas'], ['testes','Testes'], ['todas','Regras'], ['metodo','Método e fontes']
];
function montarAbas(){
  $('tabs').innerHTML = ABAS.map(([id, nome]) =>
    `<button role="tab" id="tab-${id}" aria-selected="${id === aba}" data-aba="${id}">${nome}</button>`).join('');
  $('tabs').onclick = e => { const b = e.target.closest('button'); if (!b) return; aba = b.dataset.aba; montarAbas(); atualizar(); };
}

function atualizar(){
  marcarRespostas();
  const feitas = Object.keys(respostas).length;
  $('count').textContent = `${feitas} de ${PERGUNTAS.length}`;
  $('barfill').style.width = (feitas / PERGUNTAS.length * 100) + '%';
  const res = calcular(respostas);
  $('panel').innerHTML = ({resultado, regras:vistaRegras, matriz, equilibrio, canvas, testes, todas:vistaTodas, metodo})[aba](res);
  ligarEventosPainel(res);
}

/* ---------- Abas ---------- */
function resultado(res){
  if (!Object.keys(respostas).length) return `<h3>Comece pelo diagnóstico</h3><p class="muted">Responda às perguntas ao lado ou carregue um exemplo. A recomendação aparece aqui e se atualiza a cada resposta.</p>`;
  const alertas = res.regras.filter(r => r.forca === 'Alerta');
  const vetos = res.regras.filter(r => r.forca === 'Veto');
  const tops = res.top.map((t, i) => {
    const rp = res.regras.filter(r => r.forca !== 'Alerta' && r.forca !== 'Veto' &&
      r.efeitos.some(e => (e.d === 'p' && e.alvo === t.p.id) || (e.d === 'c' && e.alvo === t.c.id)));
    const fav = rp.filter(r => r.efeitos.some(e => e.s > 0)).map(r => r.id);
    return `<div class="rec ${i === 0 ? 'first' : ''}">
      <span class="rank">${i + 1}º</span>
      <h4>${t.p.nome} · ${t.c.nome}${t.nivel !== 'C' ? `<span class="chip ${t.nivel === 'R' ? 'rare' : ''}">combinação ${NIVEL[t.nivel]}</span>` : ''}</h4>
      <span class="score">${pct(t.nota)}</span>
      <div class="meter"><i style="width:${t.nota / 2 * 100}%"></i></div>
      <span class="why">${fav.length ? 'Sustentada por ' + fav.join(', ') + '.' : 'Sem regra favorável direta: a nota vem da outra dimensão.'}</span>
    </div>`;
  }).join('');
  const faltam = PERGUNTAS.length - Object.keys(respostas).length;
  return `<h3>Combinações recomendadas</h3>
    <p class="muted small">${faltam ? `Faltam ${faltam} respostas; a recomendação pode mudar.` : 'Diagnóstico completo.'} A nota vai de 0% a 100%: soma dos pontos normalizados de quem paga e de como se cobra, multiplicada pelo fator de combinação.</p>
    ${tops || '<p>Nenhuma combinação recebeu pontos ainda.</p>'}
    <div class="notes">
      ${vetos.map(v => `<div class="note veto"><b>Veto ${v.id}: ${v.efeitos.map(e => COBRANCAS.find(c => c.id === e.alvo).nome).join(' e ')} fora da lista</b>${v.porque}<span class="src">${cite(v.fontes)}</span></div>`).join('')}
      ${alertas.map(a => `<div class="note alert"><b>Alerta ${a.id}</b>${a.porque}<span class="src">${cite(a.fontes)}</span></div>`).join('')}
    </div>`;
}

function vistaRegras(res){
  const pontuam = res.regras.filter(r => r.forca !== 'Alerta');
  if (!pontuam.length) return `<h3>Regras acionadas</h3><p class="muted">Nenhuma regra acionada ainda.</p>`;
  const nome = e => e.d === 'p' ? PAGADORES.find(m => m.id === e.alvo).sigla : COBRANCAS.find(m => m.id === e.alvo).nome;
  const linhas = pontuam.map(r => r.efeitos.map(e => {
    const pts = r.forca === 'Veto' ? 'veto' : (e.s > 0 ? '+' : '−') + ESCALAS.padrao[r.forca];
    return `<tr><td><span class="tag">${r.id}</span></td><td>${esc(r.opcao.l)}</td><td>${nome(e)}</td>
      <td class="num ${r.forca === 'Veto' || e.s < 0 ? 'neg' : 'pos'}">${pts}</td>
      <td>${r.forca}<br><span class="muted small">${r.evid}</span></td><td class="small">${cite(r.fontes)}</td></tr>`;
  }).join('')).join('');
  const soma = (obj, lista, chave) => lista.map(m => `<tr><td>${m[chave]}</td><td class="num">${obj[m.id] > 0 ? '+' : ''}${obj[m.id]}</td></tr>`).join('');
  return `<h3>Por que essa recomendação</h3>
    <p class="muted small">Cada resposta aciona regras. O peso de cada regra vem do tipo de evidência que a sustenta: forte = 3, moderada = 2, fraca = 1.</p>
    <div class="scroll"><table><thead><tr><th>Regra</th><th>Resposta</th><th>Modelo</th><th>Pontos</th><th>Força</th><th>Fontes</th></tr></thead><tbody>${linhas}</tbody></table></div>
    <h3 style="margin-top:22px">Pontos por dimensão</h3>
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:16px">
      <div class="scroll"><table><thead><tr><th>Quem paga</th><th class="num">Pontos</th></tr></thead><tbody>${soma(res.P, PAGADORES, 'nome')}</tbody></table></div>
      <div class="scroll"><table><thead><tr><th>Como se cobra</th><th class="num">Pontos</th></tr></thead><tbody>${soma(res.M, COBRANCAS, 'nome')}</tbody></table></div>
    </div>`;
}

function matriz(res){
  const max = Math.max(0.0001, ...res.celulas.map(c => c.nota || 0));
  const topKeys = new Set(res.top.map(t => t.p.id + t.c.id));
  const cel = c => {
    if (c.vetada) return `<div class="cell vetoed" title="${c.p.nome} · ${c.c.nome}: vetada">×</div>`;
    if (!c.nota) return `<div class="cell zero" title="${c.p.nome} · ${c.c.nome}: ${NIVEL[c.nivel]}">·</div>`;
    const a = .12 + .88 * (c.nota / max);
    const claro = a > .55;
    return `<div class="cell ${topKeys.has(c.p.id + c.c.id) ? 'top' : ''}" title="${c.p.nome} · ${c.c.nome}: ${pct(c.nota)} (${NIVEL[c.nivel]})"
      style="background:color-mix(in srgb, var(--accent) ${Math.round(a * 100)}%, var(--surface));color:${claro ? 'var(--surface)' : 'var(--ink)'}">${Math.round(c.nota / 2 * 100)}</div>`;
  };
  return `<h3>Matriz quem paga × como se cobra</h3>
    <p class="muted small">Nota de cada combinação, de 0 a 100. As três melhores aparecem contornadas.</p>
    <div class="scroll"><div class="matrix">
      <div></div>${COBRANCAS.map(c => `<div class="h">${c.curto}</div>`).join('')}
      ${PAGADORES.map(p => `<div class="r">${p.sigla}</div>` + res.celulas.filter(c => c.p.id === p.id).map(cel).join('')).join('')}
    </div></div>
    <div class="legend"><span>× vetada por norma</span><span>· sem pontos ou combinação incompatível</span><span>cor mais forte = nota maior</span></div>
    <h3 style="margin-top:22px">Fator de combinação</h3>
    <p class="muted small">Comum = 1 (Quadro 1 do TCC); possível = 0,5; rara = 0,25; incompatível = 0. Os três últimos níveis são heurística do autor.</p>`;
}

function equilibrio(res){
  const t = res.top[combEscolhida] || res.top[0];
  const {margem, clientes} = pontoEquilibrio(pe);
  const opcoes = res.top.map((x, i) => `<option value="${i}" ${i === combEscolhida ? 'selected' : ''}>${x.p.nome} · ${x.c.nome}</option>`).join('');
  return `<h3>Ponto de equilíbrio</h3>
    <p class="muted small">Quantos clientes pagantes cobrem os custos fixos do mês. Os valores são parâmetros declarados por você, não previsões.</p>
    ${t ? `<div class="fields" style="margin-bottom:12px"><label for="pe-comb">Combinação<select id="pe-comb">${opcoes}</select></label></div>` : ''}
    <div class="fields">
      <label for="pe-cf">Custos fixos por mês (R$)<input id="pe-cf" type="number" min="0" step="50" value="${pe.cf}"></label>
      <label for="pe-preco">Receita por cliente pagante por mês (R$)<input id="pe-preco" type="number" min="0" step="1" value="${pe.preco}"></label>
      <label for="pe-cv">Custo variável por cliente por mês (R$)<input id="pe-cv" type="number" min="0" step="0.5" value="${pe.cv}"></label>
      <label for="pe-taxa">Taxas sobre a receita (%)<input id="pe-taxa" type="number" min="0" max="99" step="1" value="${pe.taxa}"></label>
    </div>
    <p class="small muted">Taxas no Brasil: App Store 10% ou 21% (+5% se o pagamento for da Apple); Google Play 15% até US$ 1 milhão por ano e em assinaturas, 30% acima disso (${cite(['apple','google'])}). Fora das lojas, use a taxa do meio de pagamento.</p>
    <div class="big">${clientes === null ? '—' : fmt(clientes)}</div>
    <p>${clientes === null ? 'A margem por cliente é zero ou negativa: o preço não cobre taxas e custos variáveis.' : `clientes pagantes por mês para empatar, com margem de R$ ${fmt(margem, 2)} por cliente.`}</p>
    <div class="formula">clientes = custos fixos ÷ (receita × (1 − taxa) − custo variável)<br>= ${fmt(pe.cf)} ÷ (${fmt(pe.preco, 2)} × ${fmt(1 - pe.taxa / 100, 2)} − ${fmt(pe.cv, 2)})</div>
    <p class="small muted">Fórmula do ponto de equilíbrio em unidades: custos fixos divididos pela margem de contribuição por cliente (${cite(['franklin'])}). A taxa das lojas entra como custo variável, porque incide sobre cada venda.</p>`;
}

function canvas(res){
  const t = res.top[0];
  if (!t) return `<h3>Rascunho do Business Model Canvas</h3><p class="muted">Responda ao diagnóstico para gerar o rascunho.</p>`;
  const L = id => respostas[id] === undefined ? null : PERGUNTAS.find(q => q.id === id).o[respostas[id]].l;
  const loja = PERGUNTAS.find(q => q.id === 'plat').o[respostas.plat]?.loja;
  const blocos = {
    cs:['Segmentos de clientes', `Quem paga: ${t.p.nome.toLowerCase()}. Quem usa: ${(L('usa') || 'a definir').toLowerCase()}.`],
    vp:['Proposta de valor', `Resolver o problema para quem ganha mais com ele: ${(L('ganha') || 'a definir').toLowerCase()}.`],
    ch:['Canais', loja ? 'Lojas de aplicativos e site do produto.' : (L('plat') ? 'Acesso pela web e venda direta.' : 'A definir.')],
    cr:['Relacionamento', t.p.rel],
    rs:['Fontes de receita', `${t.c.nome} paga por ${t.p.nome.toLowerCase()}.${res.top[1] ? ` Alternativa: ${res.top[1].c.nome.toLowerCase()}.` : ''}`],
    kr:['Recursos principais', 'O aplicativo, a infraestrutura em nuvem e os dados dos usuários, protegidos conforme a LGPD.'],
    ka:['Atividades-chave', 'Desenvolver e manter o app, atender clientes e conquistar novos pagantes.'],
    kp:['Parcerias principais', [loja && 'Lojas de aplicativos', 'Provedor de nuvem', t.p.id === 'B2B2C' && 'Instituições contratantes', t.p.id === 'B2G' && 'Órgãos públicos', t.p.id === 'MULTI' && 'O lado subsidiado da plataforma'].filter(Boolean).join('; ') + '.'],
    co:['Estrutura de custos', `Custos fixos de R$ ${fmt(pe.cf)} por mês, custo variável de R$ ${fmt(pe.cv, 2)} por cliente e taxas de ${fmt(pe.taxa)}% sobre a receita.`]
  };
  return `<h3>Rascunho do Business Model Canvas</h3>
    <p class="muted small">Gerado a partir das respostas e da 1ª combinação. É um ponto de partida para revisar, não o canvas final.</p>
    <div class="bmc">${Object.entries(blocos).map(([k, [t1, tx]]) => `<div class="${k}"><b>${t1}</b>${esc(tx)}</div>`).join('')}</div>`;
}

function testes(res){
  // Teste 1: casos conhecidos
  const casos = Object.entries(EXEMPLOS).filter(([, e]) => e.esperado).map(([k, e]) => {
    const r = calcular(e.r), t3 = r.top.map(t => [t.p.id, t.c.id]);
    const achadas = e.esperado.filter(([p, c]) => t3.some(([a, b]) => a === p && b === c)).length;
    const acerto = achadas === e.esperado.length ? 'Sim' : achadas > 0 ? 'Parcial' : 'Não';
    const top3 = r.top.map((t, i) => `${i + 1}º ${t.p.sigla} · ${t.c.nome}`).join('<br>') || '—';
    const combos = e.esperado.map(([p, c]) => {
      const dentro = t3.some(([a, b]) => a === p && b === c);
      return `${PAGADORES.find(x => x.id === p).sigla} · ${COBRANCAS.find(x => x.id === c).nome}${dentro ? '' : ' <span class="muted">(fora do top 3)</span>'}`;
    }).join('<br>');
    return `<tr><td>${e.nome}<br><span class="muted small">${cite([e.fonte])}</span></td><td>${e.modelo}<br><span class="small">${combos}</span></td>
      <td>${top3}</td><td class="${acerto === 'Sim' ? 'ok' : acerto === 'Parcial' ? 'warn' : 'fail'}">${acerto}</td></tr>`;
  }).join('');
  // Teste 2: sensibilidade das respostas atuais
  let sens = '<p class="muted">Responda ao diagnóstico para testar a sensibilidade.</p>';
  if (res.top[0]){
    const base = res.top[0].p.id + res.top[0].c.id; let iguais = 0, total = 0;
    const linhas = Object.keys(ESCALAS).flatMap(e => Object.keys(FATORES).map(f => {
      const r = calcular(respostas, e, f), t = r.top[0]; total++;
      const igual = t && (t.p.id + t.c.id) === base; if (igual) iguais++;
      return `<tr><td>${ESCALAS[e].nome}</td><td>${FATORES[f].nome}</td><td>${t ? `${t.p.sigla} · ${t.c.nome}` : '—'}</td><td class="${igual ? 'ok' : 'fail'}">${igual ? 'Mantém' : 'Muda'}</td></tr>`;
    })).join('');
    sens = `<p><strong>${iguais} de ${total}</strong> variações mantêm a 1ª recomendação (${res.top[0].p.sigla} · ${res.top[0].c.nome}).</p>
      <div class="scroll"><table><thead><tr><th>Escala</th><th>Fator rara</th><th>1ª recomendação</th><th>Resultado</th></tr></thead><tbody>${linhas}</tbody></table></div>`;
  }
  return `<h3>Teste 1: casos conhecidos</h3>
    <p class="muted small">A ferramenta é respondida como se fosse cada empresa. <strong>Sim</strong>: todas as combinações do modelo adotado aparecem entre as 3 primeiras recomendações; <strong>Parcial</strong>: só parte delas; <strong>Não</strong>: nenhuma.</p>
    <div class="scroll"><table><thead><tr><th>Caso e fonte</th><th>Modelo adotado</th><th>3 primeiras recomendações</th><th>Acerto</th></tr></thead><tbody>${casos}</tbody></table></div>
    <p class="muted small">As respostas de cada caso foram preenchidas pelo autor a partir das fontes indicadas.</p>
    <h3 style="margin-top:22px">Teste 2: sensibilidade</h3>
    <p class="muted small">Recalcula as respostas atuais com outras escalas de peso e outro fator para combinações raras (Seção 3.2.4).</p>${sens}`;
}

/* Onde cada fonte é usada na ferramenta: método, regras, casos de teste e ponto de equilíbrio. */
const USO_METODO = {dyba:'escala de pesos', edwards:'pesos simples', triantaphyllou:'soma ponderada e sensibilidade'};
const USO_EQUILIBRIO = {franklin:'fórmula', apple:'taxas da App Store', google:'taxas da Google Play', butcher:'taxas da Google Play'};
function usosDasFontes(){
  const usos = {};
  const add = (k, txt) => { (usos[k] = usos[k] || []).push(txt); };
  Object.entries(USO_METODO).forEach(([k, t]) => add(k, `Método (${t})`));
  Object.keys(REGRAS).sort((a, b) => +a.slice(1) - +b.slice(1)).forEach(id => REGRAS[id].fontes.forEach(k => {
    const u = usos[k] && usos[k].find(x => x.startsWith('Regras'));
    if (u) usos[k][usos[k].indexOf(u)] = u + ', ' + id; else add(k, 'Regras ' + id);
  }));
  Object.values(EXEMPLOS).filter(e => e.fonte).forEach(e => add(e.fonte, `Teste (${e.nome.replace(/ \(.*\)/, '')})`));
  Object.entries(USO_EQUILIBRIO).forEach(([k, t]) => add(k, `Ponto de equilíbrio (${t})`));
  return usos;
}

function metodo(){
  const usos = usosDasFontes();
  const chaves = Object.keys(usos).sort((a, b) => FONTES[a].localeCompare(FONTES[b], 'pt-BR'));
  return `<h3>Como a recomendação é calculada</h3>
    <p>A escolha é tratada como decisão multicritério e resolvida por <strong>soma ponderada</strong> (${cite(['triantaphyllou'])}). Cada resposta aciona regras tiradas da literatura, e o peso de cada regra depende do tipo de evidência que a sustenta (${cite(['dyba'])}).</p>
    <div class="scale">
      <b>Forte</b><span>Estudo empírico com dados de aplicativos ou meta-análise</span><span class="p">3</span>
      <b>Moderada</b><span>Revisão de literatura ou concordância entre vários autores</span><span class="p">2</span>
      <b>Fraca</b><span>Modelo teórico, argumento de prática, exemplo isolado ou decisão do autor</span><span class="p">1</span>
      <b>Veto</b><span>Norma que impede o modelo: ele sai da lista</span><span class="p">—</span>
      <b>Alerta</b><span>Cuidado que não muda a nota</span><span class="p">—</span>
    </div>
    <div class="formula">nota = ( pontos de quem paga ÷ maior valor da dimensão<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;+ pontos da cobrança ÷ maior valor da dimensão ) × fator de combinação</div>
    <p class="small muted">Dividir pelo maior valor de cada dimensão evita que a dimensão com mais perguntas domine. A nota máxima é 2, exibida como 100%. Notas negativas viram zero.</p>
    <p class="small muted">Pesos simples, tirados só da ordem de importância, dão resultados próximos aos de métodos mais complexos (${cite(['edwards'])}). A aba Testes verifica se a conclusão depende dessa escolha.</p>
    <h3 style="margin-top:22px">Referências</h3>
    <p class="small muted">${chaves.length} fontes, em ordem alfabética e no formato da ABNT NBR 6023, iguais às Referências do TCC. Abaixo de cada uma, onde ela é usada na ferramenta.</p>
    <ol class="refs">${chaves.map(k => `<li>${esc(FONTES[k])}<br><span class="small muted">${usos[k].join(' · ')}</span></li>`).join('')}</ol>`;
}

/* Aba Regras: lista completa das regras, com o que aciona cada uma */
function gatilhos(id){
  const lista = [];
  PERGUNTAS.forEach((q, n) => q.o.forEach(op => op.r.forEach(item => {
    const ref = typeof item === 'string' ? {r:item} : item;
    if (ref.r === id) lista.push({n:n + 1, q, op, ref});
  })));
  return lista;
}
const nomeAlvo = e => e.d === 'p' ? PAGADORES.find(m => m.id === e.alvo).nome : COBRANCAS.find(m => m.id === e.alvo).nome;

function vistaTodas(res){
  const acionadas = new Set(res.regras.map(r => r.id));
  const ids = Object.keys(REGRAS).sort((a, b) => +a.slice(1) - +b.slice(1));
  const filtros = [['todas','Todas'], ['acionadas','Acionadas agora'], ['pontuam','Somam pontos'], ['normas','Vetos e alertas']];
  const lista = ids.filter(id => {
    const f = REGRAS[id].forca, norma = f === 'Veto' || f === 'Alerta';
    if (filtroRegras === 'acionadas') return acionadas.has(id);
    if (filtroRegras === 'pontuam') return !norma;
    if (filtroRegras === 'normas') return norma;
    return true;
  });
  const cartao = id => {
    const r = REGRAS[id], g = gatilhos(id), pts = ESCALAS.padrao[r.forca];
    const efeito =
      r.forca === 'Alerta' ? 'Mostra um aviso; não altera a nota' :
      r.forca === 'Veto' ? 'Retira da recomendação: ' + r.efeitos.map(nomeAlvo).join(' e ') :
      g.some(x => x.ref.alvo) ? `+${pts} para quem paga indicado na resposta` :
      r.efeitos.map(e => `${e.s > 0 ? '+' : '−'}${pts} ${nomeAlvo(e)}`).join(' · ');
    const quando = g.map(x => `<li>${x.n}. ${esc(x.q.t)} → <strong>${esc(x.op.l)}</strong>${x.ref.alvo ? ` <span class="muted">(${PAGADORES.find(p => p.id === x.ref.alvo).nome})</span>` : ''}</li>`).join('');
    const porque = r.porque || g.map(x => x.ref.texto).filter(Boolean).join(' ');
    return `<article class="rule ${acionadas.has(id) ? 'on' : ''}">
      <header><span class="tag">${id}</span><span class="force f-${r.forca}">${r.forca}</span>${acionadas.has(id) ? '<span class="chip">acionada</span>' : ''}</header>
      <p class="eff">${efeito}</p>
      <ul class="when">${quando}</ul>
      <p>${esc(porque)}</p>
      <p class="small muted">Evidência: ${esc(r.evid)}. Fontes: ${cite(r.fontes)}.</p>
    </article>`;
  };
  return `<h3>Regras</h3>
    <p class="muted small">Todas as ${ids.length} regras da Bússola: a resposta que aciona cada uma, o efeito na nota, a justificativa, o tipo de evidência e as fontes. Pontos na escala padrão (forte = 3, moderada = 2, fraca = 1). As regras acionadas pelas respostas atuais aparecem destacadas.</p>
    <div class="filters" role="group" aria-label="Filtrar regras">${filtros.map(([k, l]) =>
      `<button type="button" class="btn ${filtroRegras === k ? 'on' : ''}" data-filtro="${k}" aria-pressed="${filtroRegras === k}">${l}</button>`).join('')}</div>
    <p class="small muted">${lista.length} ${lista.length === 1 ? 'regra' : 'regras'}</p>
    ${lista.map(cartao).join('') || '<p class="muted">Nenhuma regra neste filtro.</p>'}`;
}

function ligarEventosPainel(res){
  document.querySelectorAll('[data-filtro]').forEach(b => b.onclick = () => { filtroRegras = b.dataset.filtro; atualizar(); });
  ['cf','preco','cv','taxa'].forEach(k => {
    const el = $('pe-' + k); if (!el) return;
    el.onchange = () => { pe[k] = Math.max(0, +el.value || 0); atualizar(); };
  });
  const sel = $('pe-comb'); if (sel) sel.onchange = () => { combEscolhida = +sel.value; atualizar(); };
}

/* ---------- Exemplos ---------- */
function carregarExemplo(id){
  const e = EXEMPLOS[id]; if (!e) return;
  respostas = {...e.r};
  if (e.pe) pe = {...e.pe};
  $('exnote').innerHTML = `Exemplo carregado: <strong>${e.nome}</strong>. As respostas são ilustrativas; altere qualquer uma para ver o efeito.`;
  combEscolhida = 0;
  atualizar();
}
$('preset').innerHTML += Object.entries(EXEMPLOS).map(([k, e]) => `<option value="${k}">${e.nome}</option>`).join('');
$('preset').onchange = e => carregarExemplo(e.target.value);
$('clear').onclick = () => { respostas = {}; $('exnote').textContent = ''; $('preset').value = ''; atualizar(); };

montarQuestionario();
montarAbas();
carregarExemplo('diario');
$('preset').value = 'diario';
