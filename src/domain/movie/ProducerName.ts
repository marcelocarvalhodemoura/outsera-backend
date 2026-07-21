import { DomainError } from '../shared/DomainError.js';

/**
 * Value Object: identidade do produtor no contexto dos Razzie Awards.
 */
export class ProducerName {
  private constructor(readonly value: string) {}

  static create(raw: string): ProducerName {
    const value = raw.trim();

    if (!value) {
      throw new DomainError('Producer name cannot be empty');
    }

    return new ProducerName(value);
  }

  /**
   * Separa nomes compostos no CSV (vírgula e "and").
   */
  static parseList(raw: string | null | undefined): ProducerName[] {
    if (!raw || !raw.trim()) {
      return [];
    }

    const names: ProducerName[] = [];

    for (const part of raw.replace(/\s+and\s+/gi, ',').split(',')) {
      const trimmed = part.trim();
      if (trimmed) {
        names.push(ProducerName.create(trimmed));
      }
    }

    return names;
  }

  equals(other: ProducerName): boolean {
    return this.value === other.value;
  }

  toString(): string {
    return this.value;
  }
}
