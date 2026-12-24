import {
  type AstroComponent,
  Clock,
  Code,
  FileText,
  Flag,
  Globe,
  Mail,
  MapPin,
  MessageSquareText,
  Phone,
  SlidersHorizontal,
} from "@lucide/astro";
import InstagramIcon from "../components/ui/InstagramIcon.astro";
import { SITE, whatsappUrl } from "./site";

export const heroProblems = [
  "Pedidos espalhados entre WhatsApp, cadernos e anotações.",
  "Planilhas complicadas e informações difíceis de encontrar.",
  "Tempo perdido com tarefas manuais e processos repetitivos.",
];

export const heroBenefits = [
  "Informações, clientes e processos organizados em um só lugar.",
  "Sistemas que simplificam tarefas e facilitam a gestão.",
  "Mais visibilidade no Google e nas ferramentas de IA para seu negócio ser encontrado por potenciais clientes.",
];

export const facts: { icon: AstroComponent; label: string; value: string }[] = [
  { icon: MapPin, label: "Onde", value: "Salvador, BA" },
  { icon: Globe, label: "Atendimento", value: "Remoto, em todo o Brasil" },
  { icon: Clock, label: "Resposta", value: "Em até 1 dia útil" },
];

export const challenges = [
  {
    title: "Sua empresa não aparece para quem procura",
    text: "Seus potenciais clientes pesquisam no Google e encontram concorrentes, enquanto sua empresa perde oportunidades de ser descoberta.",
  },
  {
    title: "Sua operação depende de processos manuais",
    text: "Informações espalhadas, controles em planilhas e tarefas repetitivas dificultam a rotina e consomem tempo que poderia ser dedicado ao negócio.",
  },
  {
    title: "Seus clientes têm dificuldade para encontrar informações",
    text: "Quem procura seus produtos ou serviços precisa encontrar facilmente o que você oferece, conhecer sua empresa e saber como entrar em contato.",
  },
  {
    title: "Seu site está atualizado e protegido?",
    text: "Sem acompanhamento, seu site pode ficar desatualizado, vulnerável a ataques ou apresentar problemas sem que você perceba. E quando precisa mudar um preço, foto ou horário, você ainda precisa encontrar alguém para fazer isso.",
  },
];

export const solutions = [
  {
    title: "Mais clientes encontrando sua empresa",
    text: "Criamos sites profissionais para apresentar seu negócio e ajudamos sua empresa a aparecer no Google e nas ferramentas de inteligência artificial, atraindo pessoas interessadas no que você oferece.",
  },
  {
    title: "Menos trabalho manual, mais organização",
    text: "Desenvolvemos sistemas sob medida para organizar pedidos, clientes, estoque e outras tarefas, deixando sua rotina mais simples e sua empresa mais organizada.",
  },
  {
    title: "Clientes encontrando o que precisam",
    text: "Apresentamos seus produtos, serviços e informações de forma clara, facilitando a vida de quem quer conhecer sua empresa, tirar dúvidas e entrar em contato pelo WhatsApp.",
  },
  {
    title: "Você cuida do seu negócio. Nós cuidamos da tecnologia.",
    text: "Seu site e seus sistemas permanecem seguros, atualizados e funcionando. Cuidamos de toda a parte técnica e estamos disponíveis sempre que você precisar. Assim, você tem tranquilidade para focar no que realmente importa: seu negócio.",
  },
];

export const steps: { icon: AstroComponent; title: string; text: string }[] = [
  {
    icon: MessageSquareText,
    title: "Entendemos seu negócio",
    text: "Conversa inicial para conhecer suas necessidades e objetivos.",
  },
  {
    icon: FileText,
    title: "Planejamos a solução",
    text: "Definimos estrutura, funcionalidades e direcionamento do projeto.",
  },
  {
    icon: Code,
    title: "Desenvolvemos seu projeto",
    text: "Construímos um projeto funcional, com atenção aos detalhes e às necessidades da sua empresa.",
  },
  {
    icon: SlidersHorizontal,
    title: "Validamos e ajustamos",
    text: "Apresentamos o projeto para você avaliar e realizamos os ajustes necessários.",
  },
  {
    icon: Flag,
    title: "Entrega e suporte",
    text: "Colocamos o projeto no ar e oferecemos suporte contínuo.",
  },
];

export const serviceLinks = [
  {
    href: "/criacao-de-sites/",
    title: "Criação de sites e landing pages",
    text: "Escopo, etapas, prazos e suporte",
  },
  {
    href: "/visibilidade-no-google/",
    title: "Visibilidade no Google e em ferramentas de IA",
    text: "Como preparar seu negócio para ser encontrado",
  },
  {
    href: "/sistemas-sob-medida/",
    title: "Sistemas sob medida",
    text: "Organização de processos e funcionalidades",
  },
];

export const guarantees = [
  { title: "Cancele quando quiser", text: "Sem multa, a qualquer momento." },
  {
    title: "O domínio é seu",
    text: "O endereço do seu site continua com você, mesmo se cancelar.",
  },
  {
    title: "Saída combinada desde o início",
    text: "Compra o código pelo valor fixo do contrato ou encerra o site sem custo adicional.",
  },
];

export const faq = [
  {
    question: "Preciso pagar alguma coisa para começar?",
    answer:
      "Para site institucional e landing page, não. Para sistema sob medida, o desenvolvimento é cobrado conforme a proposta.",
  },
  {
    question: "Tem fidelidade?",
    answer: "Não. Você cancela quando quiser, sem multa.",
  },
  {
    question: "O que acontece com meu site se eu cancelar?",
    answer:
      "O domínio continua seu. Você escolhe entre comprar o código pelo valor fixo do contrato ou encerrar o site sem custo adicional.",
  },
  {
    question: "Quanto tempo leva?",
    answer:
      "Uma landing page a partir de um modelo nosso fica pronta em até 5 dias úteis depois que recebemos fotos e textos. Um site feito do zero pode levar até 4 semanas. Sistema sob medida depende do tamanho, e o prazo vem fechado na proposta.",
  },
  {
    question: "Eu preciso entender de tecnologia?",
    answer:
      "Não. Você explica o seu negócio do seu jeito e nós cuidamos do resto, sem termos técnicos.",
  },
  {
    question: "O que vocês precisam de mim para começar?",
    answer:
      "De uma chamada rápida. Para uma landing page, também de fotos e textos do seu negócio: o prazo de até 5 dias úteis conta a partir daí.",
  },
  {
    question: "Dá para tirar a planilha e o WhatsApp do centro do negócio?",
    answer:
      "Dá. É para isso que serve o sistema sob medida: levar o que hoje vive em planilha e em conversa para um lugar só. Prazo e valor vêm fechados na proposta.",
  },
  {
    question: "Atendem fora de Salvador?",
    answer: "Sim. O trabalho é remoto e atendemos em todo o Brasil.",
  },
];

export const contactItems: {
  icon: AstroComponent | typeof InstagramIcon;
  label: string;
  value: string;
  note?: string;
  href: string;
  external?: boolean;
}[] = [
  {
    icon: Mail,
    label: "E-mail",
    value: SITE.email,
    href: `mailto:${SITE.email}`,
  },
  {
    icon: MapPin,
    label: "Localização",
    value: "Salvador, BA",
    note: "Atendimento remoto em todo o Brasil",
    href: "https://www.google.com/maps/search/Salvador+BA",
  },
  {
    icon: Clock,
    label: "Tempo de resposta",
    value: "Até 1 dia útil",
    note: "Diagnóstico inicial em até 48 horas",
    href: whatsappUrl(
      "Olá! Vim pela parte de contato do site da santo.dev e quero conversar.",
    ),
    external: true,
  },
  {
    icon: Phone,
    label: "Telefone",
    value: SITE.phoneDisplay,
    href: `tel:+${SITE.phone}`,
  },
  {
    icon: InstagramIcon,
    label: "Instagram",
    value: "@santo.dev",
    note: "Projetos e bastidores",
    href: SITE.instagramUrl,
  },
];
