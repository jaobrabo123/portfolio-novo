export const links = {
  email: 'joaodev.azevedo@gmail.com',
  github: 'https://github.com/jaobrabo123',
  linkedin: 'https://www.linkedin.com/in/jo%C3%A3o-pedro-azevedo-freire-529797324/',
  instagram: 'https://www.instagram.com/joaofreire29/',
}

export const socials = [
  { label: 'GitHub', href: links.github },
  { label: 'LinkedIn', href: links.linkedin },
  { label: 'Instagram', href: links.instagram },
]

export const sections = [
  { id: 'vsrepository', label: 'VSRepository' },
  { id: 'projetos', label: 'Projetos' },
  { id: 'experiencia', label: 'Experiência' },
  { id: 'habilidades', label: 'Habilidades' },
  { id: 'formacao', label: 'Formação' },
  { id: 'contato', label: 'Contato' },
]

export const packages = [
  {
    name: 'Core',
    pkg: 'vsrepo',
    text: 'A classe de repositório, os decorators e o motor que interpreta os nomes dos métodos.',
    href: 'https://github.com/VSRepository/VSRepository',
  },
  {
    name: 'Adapter do Prisma',
    pkg: '@vsrepo/prisma7-adapter',
    text: 'Liga o VSRepository ao Prisma 7.',
    href: 'https://github.com/VSRepository/VSRepoPrisma7Adapter',
  },
  {
    name: 'Adapter do MikroORM',
    pkg: '@vsrepo/mikro-orm-adapter',
    text: 'Liga o VSRepository ao MikroORM 7, em qualquer driver SQL.',
    href: 'https://github.com/VSRepository/VSRepoMikroOrmAdapter',
  },
  {
    name: 'Módulo do NestJS',
    pkg: '@vsrepo/nestjs',
    text: 'Injeta os repositórios e traz @Transactional() para os seus services.',
    href: 'https://github.com/VSRepository/VSRepositoryNestJS',
  },
]

type Project = {
  name: string
  text: string
  tech?: string
  links?: { label: string; href: string }[]
}

export const projects: Project[] = [
  {
    name: 'Contribuições ao @nestjs/authentication',
    text: 'Propus duas mudanças de API que entraram na versão 1.1.0 do pacote oficial de autenticação do NestJS: o campo mfaRequired no login OIDC e o hook validateNewPassword, que valida a nova senha durante a redefinição.',
    links: [
      { label: 'Proposta do mfaRequired', href: 'https://github.com/nestjs/authentication/issues/167' },
      { label: 'Proposta do validateNewPassword', href: 'https://github.com/nestjs/authentication/issues/153' },
    ],
  },
  {
    name: 'MV Estoques',
    text: 'Sistema de controle de estoque e vendas, em desenvolvimento. Os repositórios usam o VSRepository com o adapter do MikroORM.',
    tech: 'TypeScript, NestJS, MikroORM, PostgreSQL e VSRepository',
  },
  {
    name: 'Coworking',
    text: 'API de reserva de salas que criei para treinar autenticação completa no NestJS: MFA, passkeys, login com OIDC e magic link.',
    tech: 'TypeScript, NestJS, MikroORM, PostgreSQL e VSRepository',
    links: [{ label: 'Ver o código', href: 'https://github.com/jaobrabo123/coworking' }],
  },
  {
    name: 'EmpreGo',
    text: 'Plataforma que divulga e recomenda vagas de emprego, com autenticação, chat em tempo real e cache em Redis.',
    tech: 'Node.js, TypeScript, Express, React, PostgreSQL, Redis, Socket.io, Prisma e Azure',
  },
  {
    name: 'Site da HAPS Engenharia',
    text: 'Portfólio institucional da empresa, com formulário de contato.',
    tech: 'Node.js, TypeScript, React, Tailwind CSS e EmailJS',
    links: [{ label: 'Visitar o site', href: 'https://www.hapsengenharia.com.br' }],
  },
]

export const jobs = [
  {
    company: 'Colégio Santanna',
    role: 'Estagiário de Atendimento ao Cliente',
    period: 'Desde novembro de 2026',
    items: [
      'Atendo clientes pelo Chatsac e automatizo parte desse trabalho.',
      'Criei a automação de atendimento com IA em uso hoje: ela responde clientes, transcreve áudios e gera relatórios para o CRM. Usa TypeScript, Bun, Prisma 7, SQLite e as APIs do Chatsac e do Claude.',
      'Criei também a automação que finaliza atendimentos antigos, com transcrição de áudio via Speaches em Docker.',
    ],
  },
  {
    company: 'HAPS Engenharia',
    role: 'Estagiário de TI',
    period: 'Dezembro de 2025 a fevereiro de 2026',
    items: [
      'Desenvolvi projetos web para a empresa.',
      'Configurei e administrei a nuvem.',
      'Dei suporte técnico aos colaboradores.',
    ],
  },
]

export const skills = [
  { name: 'Linguagens', items: 'TypeScript, JavaScript, Java, Python e C#' },
  { name: 'Back-end', items: 'NestJS, Express, Spring Boot, .NET, Socket.io e Swagger' },
  { name: 'ORMs', items: 'Prisma, MikroORM, TypeORM e Drizzle' },
  { name: 'Bancos de dados', items: 'PostgreSQL, SQL Server, MySQL, SQLite e Redis' },
  { name: 'Front-end', items: 'React, Vite e Tailwind CSS' },
  { name: 'Infraestrutura', items: 'Docker, Azure, Bun, Git, DNS, Cloudinary e Postman' },
  { name: 'Fundamentos', items: 'Autenticação, cibersegurança, cache, WebSockets e orientação a objetos' },
]

export const degrees = [
  {
    name: 'Ciência da Computação',
    place: 'Universidade Tiradentes (UNIT)',
    period: 'Conclusão prevista para julho de 2030',
  },
  {
    name: 'Técnico em Desenvolvimento de Sistemas',
    place: 'SENAI-SE',
    period: 'Concluído em dezembro de 2025',
  },
]

export const courses = [
  { name: 'Spring Boot Expert: JPA, REST, JWT, OAuth2 com Docker e AWS', place: 'Udemy', when: 'Cursando' },
  { name: 'NestJS para REST API com TypeORM, Autenticação JWT e Testes', place: 'Udemy, 24h', when: '2026' },
  { name: 'Desenvolvedor Júnior Full Stack', place: 'Jovem Tech, 600h', when: '2026' },
  { name: 'Inteligência Artificial Industrial', place: 'SENAI, 200h', when: '2026' },
  { name: 'Microsoft Power BI, básico', place: 'Senac, 40h', when: '2026' },
  { name: 'Introdução ao Python', place: 'UNIT, 4h', when: '2026' },
  { name: 'Top Notch Fundamentals 1A', place: 'Essential English Course, 60h', when: '2025' },
  { name: 'Fundamentos da Linguagem de Programação Java', place: 'DIO, 2h', when: '2025' },
  { name: 'Introdução ao Java com a Riachuelo', place: 'DIO', when: '2025' },
  { name: 'Estruturas de Controle em Java', place: 'DIO', when: '2025' },
  { name: 'Versionamento de Código com Git e GitHub', place: 'DIO', when: '2024' },
  { name: 'Python Essentials', place: 'SENAI, 40h', when: '2024' },
]
