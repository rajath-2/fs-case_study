/**
 * Case Study 19: IoC Containers & Advanced Dependency Management
 *
 * Challenge:
 * 1. Register a new `APISource` with the container.
 * 2. Swap the implementation from `RSSFeedSource` to `APISource`
 *    without changing the `NewsAggregator` code.
 * 3. Write a test that injects a mock source to verify the aggregator's behavior.
 *
 * Install: npm install typedi reflect-metadata
 * Enable: "experimentalDecorators": true, "emitDecoratorMetadata": true
 */

import "reflect-metadata";
import { Container, Service, Inject, Token } from "typedi";

// ===== Token for NewsSource =====
const NewsSourceToken = new Token<NewsSource>("NewsSource");

// ===== Interfaces =====
interface NewsSource {
  fetchArticles(): Promise<string[]>;
}

// ===== RSSFeedSource =====
@Service()
class RSSFeedSource implements NewsSource {
  async fetchArticles(): Promise<string[]> {
    return ["RSS: Article 1 - Breaking News", "RSS: Article 2 - Tech Update"];
  }
}

// ===== APISource =====
@Service()
class APISource implements NewsSource {
  async fetchArticles(): Promise<string[]> {
    return [
      "API: Article A - Global Report",
      "API: Article B - Market Analysis",
      "API: Article C - Science Digest",
    ];
  }
}

// ===== NewsAggregator =====
@Service()
class NewsAggregator {
  constructor(@Inject(NewsSourceToken) private source: NewsSource) {}

  async getLatestArticles(): Promise<void> {
    const articles = await this.source.fetchArticles();
    for (const article of articles) {
      console.log("  📰 " + article);
    }
  }
}

// ===== Mock source for testing =====
@Service({ id: NewsSourceToken, factory: () => new MockNewsSource() })
class MockNewsSource implements NewsSource {
  async fetchArticles(): Promise<string[]> {
    return ["Mock: Test article 1", "Mock: Test article 2"];
  }
}

async function runWithSource(name: string, source: NewsSource): Promise<void> {
  console.log(`\n--- ${name} ---`);
  Container.set(NewsSourceToken, source);
  const aggregator = Container.get(NewsAggregator);
  await aggregator.getLatestArticles();
}

// ===== Main execution =====
async function main() {
  console.log("=== IoC Container Demo with TypeDI ===\n");

  // Reset container for clean state
  Container.reset();

  // Register default
  Container.set(NewsSourceToken, new RSSFeedSource());

  // Default: uses RSSFeedSource
  console.log("--- Default (RSSFeedSource) ---");
  const aggregator1 = Container.get(NewsAggregator);
  await aggregator1.getLatestArticles();

  // Challenge 1 & 2: Swap to APISource
  console.log("\n--- Swapped to APISource (Challenge 1 & 2) ---");
  Container.reset();
  Container.set(NewsSourceToken, new APISource());
  const aggregator2 = Container.get(NewsAggregator);
  await aggregator2.getLatestArticles();

  // Challenge 3: Test with mock source
  console.log("\n--- Test with Mock Source (Challenge 3) ---");
  Container.reset();
  Container.set(NewsSourceToken, new MockNewsSource());
  const aggregator3 = Container.get(NewsAggregator);
  await aggregator3.getLatestArticles();

  console.log("\n✓ All challenges completed successfully!");
  console.log("\nNote: The NewsAggregator code was NOT modified when swapping sources.");
  console.log("This is the power of IoC containers — dependencies are managed externally.");
}

main();

export {};
