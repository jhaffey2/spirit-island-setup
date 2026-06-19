export function HowItWorksPage() {
  return (
    <div className="page">
      <header className="page-header">
        <h1>How it works</h1>
        <p>How the Spirit Island setup randomizer chooses your game.</p>
      </header>

      <section className="card prose">
        <h2>Your inputs</h2>
        <ul>
          <li>
            <strong>Expansions</strong> — Base Game is always included. Optional expansions add
            spirits, scenarios, adversaries, and boards.
          </li>
          <li>
            <strong>Player count</strong> — Only 2 players is supported. Other counts are not
            supported because board configurations are only defined for 2 players.
          </li>
          <li>
            <strong>Exclude Scenarios</strong> — Prevent probability selection on scenarios, such that
            no scenario will be selected.
          </li>
          <li>
            <strong>Target difficulty</strong> — A number from 1 to the maximum possible total
            difficulty (currently 17 with all content). The generated setup will not exceed this
            target.
          </li>
        </ul>

        <h2>Generation order</h2>
        <ol>
          <li>Board setup (standard or thematic, boards, and layout)</li>
          <li>Scenario (or no scenario)</li>
          <li>Adversary and level</li>
          <li>Spirit options for each player</li>
        </ol>

        <h2>Difficulty model</h2>
        <p>
          Total difficulty is the sum of three parts: board layout difficulty, scenario
          difficulty, and adversary level difficulty. Each step uses only the remaining budget
          after earlier steps are chosen.
        </p>
        <p>
          When an adversary is selected, the randomizer picks the <strong>highest level</strong>{' '}
          that still fits within the remaining budget.
        </p>
        <p>
          At target difficulty <strong>1</strong>, only standard boards are used (thematic setups
          add at least +1 difficulty).
        </p>

        <h2>Weighting rules</h2>
        <ul>
          <li>
            <strong>Standard vs thematic:</strong> 90% standard, 10% thematic (unless difficulty
            is 1, which forces standard)
          </li>
          <li>
            <strong>Scenario:</strong> 25% chance of no scenario; remaining weight split equally
            among valid scenarios
          </li>
          <li>
            <strong>Thematic boards:</strong> West &amp; East receives 50% of thematic selections;
            other valid thematic setups share the remaining 50% equally
          </li>
          <li>
            <strong>Standard layouts:</strong> uniform among all valid layout options
          </li>
          <li>
            <strong>Adversary:</strong> uniform among adversaries that have at least one valid
            level under budget
          </li>
        </ul>

        <h2>Spirit assignment</h2>
        <p>
          Each player receives 3 spirit options drawn from the pool of spirits available in your
          selected expansions. Spirits are unique across players — no spirit appears in more than
          one player&apos;s list.
        </p>
        <p>At least 6 spirits must be available across your selected expansions.</p>

        <h2>Filtering</h2>
        <p>
          Options that would exceed your target difficulty are excluded at each step. If no valid
          combination exists, the randomizer reports an error and suggests raising the target or
          adding expansions.
        </p>
      </section>
    </div>
  );
}
