/**
 * The OpenCode Go catalog this build ships: pi-ai 1.12.0 carries the current
 * generated OpenCode Go data, including kimi-k3.2-flash and the SubQ Savant
 * 1.4/1.5 entries.
 */
import { describe, expect, it } from 'vitest'
import { Context } from '@deepseek-ai/cordis'
import LlmRuntime from '@deepseek-ai/dsh-llm'
import * as LlmPiAi from '@deepseek-ai/dsh-llm-pi-ai'
import { catalogModels } from '../src/catalog.ts'

describe('OpenCode Go catalog', () => {
  it('carries the models the current models.dev catalog lists', () => {
    const models = catalogModels('opencode-go')

    expect(models.size).toBe(34)
    for (const id of [
      'deepseek-v4.1-flash-fast',
      'glm-5.3-fast',
      'kimi-k3.1-pro-fast',
      'kimi-k3.2-flash',
      'muse-ember-1.1',
      'subq-savant-1.4',
      'subq-savant-1.5',
    ]) expect(models.has(id), id).toBe(true)
    for (const id of [
      'muse-ember-1.1-free',
      'muse-spark-1.2-contributor',
      'muse-spark-1.3-contributor',
      'subq-savant-1.4-free',
    ]) expect(models.has(id), id).toBe(false)

    expect(models.get('deepseek-v4.1-flash')?.name).toBe('DeepSeek V4.1 Flash 1214')
    expect(models.get('deepseek-v4.1-flash-fast')?.name).toBe('DeepSeek V4.1 Flash 1214 Fast')
    expect(models.get('iceman-contributor-free')?.contextWindow).toBe(1_048_576)
    expect(models.get('kimi-k3.2-flash')).toMatchObject({
      name: 'Kimi K3.2 Flash',
      contextWindow: 1_048_576,
      maxTokens: 1_048_576,
      api: 'openai-completions',
    })
    expect(models.get('gemini-4-argon')?.compat).toMatchObject({
      thinkingConfig: 'level',
      requiresToolCallId: true,
      supportsStrictMode: true,
    })
  })

  it('offers the refreshed entries to the configuration picker', async () => {
    const ctx = new Context()
    await ctx.use(LlmRuntime)
    await ctx.use(LlmPiAi, {})
    const listed = await ctx.llm.discoverModels('llm-pi-ai', { provider: 'opencode-go' })

    expect(listed).toHaveLength(34)
    expect(listed.find(model => model.id === 'kimi-k3.2-flash')).toMatchObject({
      name: 'Kimi K3.2 Flash',
      contextWindow: 1_048_576,
      maxTokens: 1_048_576,
      inputModalities: ['text', 'image'],
    })
  })
})
