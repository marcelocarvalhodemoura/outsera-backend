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

    return raw
      .replace(/\s+and\s+/gi, ',')
      .split(',')
      .map((part) => part.trim())
      .filter(Boolean)
      .map((name) => ProducerName.create(name));
  }

  equals(other: ProducerName): boolean {
    return this.value === other.value;
  }

  toString(): string {
    return this.value;
  }
}
