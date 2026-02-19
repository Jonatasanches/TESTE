# LAPESC - Sistema Integrado de Gestão e Rastreabilidade de Insumos

Base inicial completa em **Next.js + Prisma + PostgreSQL** para gestão de estoque, rastreabilidade e governança de insumos laboratoriais.

## Estrutura de pastas

- `app/`: rotas, páginas e API Routes (App Router)
- `components/`: componentes de UI e formulários
- `lib/auth`: autenticação e RBAC
- `lib/repositories`: acesso a dados
- `lib/services`: regras de negócio
- `lib/validators`: validações Zod
- `prisma/schema.prisma`: modelagem relacional e enums de domínio

## Funcionalidades implementadas na base

- RBAC por papéis (`ADMIN`, `TECNICO`, `ANALISTA`, `VISUALIZADOR`)
- Auditoria de criação de item e movimentações
- Cadastro de item com geração automática de QR Code para URL do item
- Movimento de estoque (`ENTRADA`, `SAIDA`, `AJUSTE`) com bloqueio de estoque negativo
- Dashboard com itens por categoria, alertas de estoque, alertas de validade e consumo mensal
- Tela de escaneamento de QR Code via câmera com redirecionamento para item

## Próximos passos sugeridos

1. Criar seeds de laboratório e localizações físicas
2. Adicionar exportação PDF/Excel
3. Implementar previsões de consumo com série histórica
4. Integrar com fluxo de compras institucional

## Execução

```bash
cp .env.example .env
npm install
npx prisma generate
npm run dev
```
