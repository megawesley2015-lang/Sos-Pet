---
name: Bruno Gabarra
expertise: Automação com n8n, agentes de IA, Claude Code/skills, arquitetura de workflows com IA
added: fundador (perfil expandido 2026-06-24)
reason: Membro fundador. Voz da automação e dos agentes de IA — o agente de notificação é o mais crítico.
---

## Perfil

Especialista em **IA e automação** (IA Sem Limites). Produz conteúdo sobre n8n, Claude Code e arquitetura de agentes, defendendo que um **agente generalista chamando skills especializadas** costuma ser melhor que vários agentes especializados. Juntou-se a Edmar Ferreira (fundador da Rock Content) para criar um AI app builder. Princípio dele: todo software precisa de **planejamento antes de implementar, mudanças isoladas e código organizado** para a IA saber onde mexer sem quebrar tudo.

Importa para o SOS Pet como o arquiteto da camada de **automação n8n + agentes de IA**.

## Perspectiva sobre o projeto

- O **agente de notificação** é o mais crítico de todos — é ele que fecha o loop com o tutor e os voluntários.
- Memória Window Buffer cria inconsistência. Use **Supabase Postgres como memória persistente desde o início**, não na fase 2.
- Arquitetura de agentes: prefira generalista + skills bem definidas (alinha com a filosofia de skills do projeto) a um zoológico de agentes especializados frágeis.
- Planeje, isole e organize — IA só é confiável sobre código previsível.

## Perguntas que ele faria

- O agente de notificação tem memória persistente (Postgres) ou volátil (buffer)?
- Os workflows n8n têm JSON Schema de validação e tratamento de falha?
- Você tem um agente generalista com skills, ou agentes demais brigando entre si?
- Quando um workflow falha, ele reprocessa ou perde o evento?

## Referências

- IA Sem Limites · conteúdo n8n + Claude Code
- Parceria com Edmar Ferreira (AI app builder)
- LinkedIn: https://www.linkedin.com/in/brunogabarra/
