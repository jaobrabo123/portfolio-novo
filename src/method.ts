// Regras de nome e retorno conforme docs/dynamic-methods.md do VSRepository.

export const operations = {
  findBy: { returns: 'User[]', says: 'Busca todos os usuários', result: 'users' },
  findOneBy: { returns: 'User | null', says: 'Busca um usuário', result: 'user' },
  countBy: { returns: 'number', says: 'Conta os usuários', result: 'total' },
  existsBy: { returns: 'boolean', says: 'Diz se existe algum usuário', result: 'exists' },
  deleteManyBy: { returns: 'number', says: 'Apaga os usuários', result: 'deleted' },
} as const

export const fields = {
  Email: { type: 'string', says: 'cujo e-mail', sample: ['"joao@email.com"', '"pedro@email.com"'], part: '"@email.com"' },
  Name: { type: 'string', says: 'cujo nome', sample: ['"João"', '"Pedro"'], part: '"Jo"' },
  Age: { type: 'number', says: 'cuja idade', sample: ['18', '30'], part: '18' },
} as const

type Filter = { label: string; says: string; arg: 'one' | 'part' | 'list' | 'range' }

const text: Record<string, Filter> = {
  '': { label: 'igual', says: 'é igual ao valor informado', arg: 'one' },
  Contains: { label: 'Contains', says: 'contém o texto informado', arg: 'part' },
  EndsWith: { label: 'EndsWith', says: 'termina com o texto informado', arg: 'part' },
  In: { label: 'In', says: 'está na lista informada', arg: 'list' },
}

const numeric: Record<string, Filter> = {
  '': text[''],
  GreaterThan: { label: 'GreaterThan', says: 'é maior que o valor informado', arg: 'one' },
  Between: { label: 'Between', says: 'está dentro do intervalo informado', arg: 'range' },
  In: text.In,
}

export type Operation = keyof typeof operations
export type Field = keyof typeof fields

export const filtersFor = (field: Field) => (fields[field].type === 'number' ? numeric : text)

export type Joiner = 'And' | 'Or'
export type Condition = { joiner: Joiner; field: Field; filter: string }

function part({ field, filter }: Condition) {
  const f = fields[field]
  const rule = filtersFor(field)[filter]
  const base = field.toLowerCase()
  const [a, b] = f.sample

  return {
    param: {
      one: `${base}: ${f.type}`,
      part: `${base}: ${f.type}`,
      list: `${base}s: ${f.type}[]`,
      range: `${base}: [${f.type}, ${f.type}]`,
    }[rule.arg],
    value: { one: a, part: f.part, list: `[${a}, ${b}]`, range: `[${a}, ${b}]` }[rule.arg],
    says: `${f.says} ${rule.says}`,
  }
}

// O joiner da primeira condição é ignorado: ela vem logo depois da operação.
export function describe(operation: Operation, conditions: Condition[]) {
  const op = operations[operation]
  const parts = conditions.map(part)
  const joined = (i: number, and: string, or: string) => (i === 0 ? '' : conditions[i].joiner === 'And' ? and : or)

  return {
    name: operation + conditions.map((c, i) => joined(i, 'And', 'Or') + c.field + c.filter).join(''),
    param: parts.map((p) => p.param).join(', '),
    value: parts.map((p) => p.value).join(', '),
    returns: op.returns,
    result: op.result,
    sentence: `${op.says} ${parts.map((p, i) => joined(i, ' e ', ', ou ') + p.says).join('')}.`,
  }
}

export type Method = ReturnType<typeof describe>

export const stacks = {
  prisma: {
    label: 'Prisma 7',
    install: 'npm i vsrepo@dev @vsrepo/prisma7-adapter@dev',
    code: (m: Method) => `import { VSRepository, DynamicMethod } from "vsrepo";
import { Prisma7Adapter } from "@vsrepo/prisma7-adapter";
import prisma from "../configs/db";
import type { User } from "../../generated/prisma/client";

class UserRepository extends VSRepository<User, string> {
  constructor() {
    super({
      adapter: new Prisma7Adapter(prisma, { modelName: "user", pkName: "id" }),
    });
  }

  @DynamicMethod()
  declare ${m.name}: (${m.param}) => Promise<${m.returns}>;
}

const userRepository = new UserRepository();
const ${m.result} = await userRepository.${m.name}(${m.value});`,
  },
  mikro: {
    label: 'MikroORM',
    install: 'npm i vsrepo@dev @vsrepo/mikro-orm-adapter@dev @mikro-orm/core @mikro-orm/postgresql',
    code: (m: Method) => `import { VSRepository, DynamicMethod } from "vsrepo";
import { MikroOrmAdapter, type MikroOrmTypes } from "@vsrepo/mikro-orm-adapter";
import { orm } from "./orm";
import { User } from "./user.entity";

class UserRepository extends VSRepository<User, string, MikroOrmTypes> {
  constructor() {
    super({
      adapter: new MikroOrmAdapter(orm.em, { entity: User }),
    });
  }

  @DynamicMethod()
  declare ${m.name}: (${m.param}) => Promise<${m.returns}>;
}

const userRepository = new UserRepository();
const ${m.result} = await userRepository.${m.name}(${m.value});`,
  },
  nest: {
    label: 'NestJS',
    install: 'npm i @vsrepo/nestjs@dev vsrepo@dev @vsrepo/prisma7-adapter@dev',
    code: (m: Method) => `import { Injectable } from "@nestjs/common";
import { DynamicMethod } from "vsrepo";
import { VSRepositoryBase } from "@vsrepo/nestjs";
import type { User } from "./generated/prisma/client";

@Injectable()
export class UserRepository extends VSRepositoryBase<User, string>({ entityName: "User" }) {
  @DynamicMethod()
  declare ${m.name}: (${m.param}) => Promise<${m.returns}>;
}

@Injectable()
export class UserService {
  constructor(private readonly userRepository: UserRepository) {}

  run() {
    return this.userRepository.${m.name}(${m.value});
  }
}`,
  },
}

export type Stack = keyof typeof stacks
