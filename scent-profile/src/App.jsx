import { useState } from "react";

const ANTHROPIC_API_URL = "https://api.anthropic.com/v1/messages";

const theme = {
  bg: "#0d0a08",
  surface: "#161210",
  border: "#2a1f1a",
  gold: "#c9a84c",
  goldLight: "#e8c97a",
  cream: "#f0e6d3",
  muted: "#7a6a5a",
  accent: "#8b3a2a",
};

const globalStyles = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=Montserrat:wght@300;400;500&display=swap');

  * { box-sizing: border-box; margin: 0; padding: 0; }

  html, body, #root {
    height: 100%;
    width: 100%;
  }

  body {
    background: ${theme.bg};
    color: ${theme.cream};
    font-family: 'Montserrat', sans-serif;
    font-weight: 300;
    min-height: 100vh;
    -webkit-font-smoothing: antialiased;
  }

  .app {
    min-height: 100vh;
    background:
      radial-gradient(ellipse at 20% 0%, rgba(139,58,42,0.15) 0%, transparent 60%),
      radial-gradient(ellipse at 80% 100%, rgba(201,168,76,0.08) 0%, transparent 60%),
      ${theme.bg};
  }

  .header {
    padding: 48px 40px 32px;
    border-bottom: 1px solid ${theme.border};
    position: relative;
    overflow: hidden;
  }

  .header::before {
    content: '◈';
    position: absolute;
    right: 40px;
    top: 50%;
    transform: translateY(-50%);
    font-size: 120px;
    color: rgba(201,168,76,0.04);
    line-height: 1;
  }

  .header-label {
    font-family: 'Montserrat', sans-serif;
    font-size: 10px;
    letter-spacing: 4px;
    text-transform: uppercase;
    color: ${theme.gold};
    margin-bottom: 12px;
  }

  .header-title {
    font-family: 'Cormorant Garamond', serif;
    font-size: 52px;
    font-weight: 300;
    line-height: 1;
    color: ${theme.cream};
    letter-spacing: -1px;
  }

  .header-title em {
    font-style: italic;
    color: ${theme.gold};
  }

  .header-sub {
    margin-top: 10px;
    font-size: 12px;
    letter-spacing: 2px;
    color: ${theme.muted};
    text-transform: uppercase;
  }

  .main {
    max-width: 900px;
    margin: 0 auto;
    padding: 48px 40px;
  }

  .form-card {
    background: ${theme.surface};
    border: 1px solid ${theme.border};
    padding: 40px;
    position: relative;
  }

  .form-card::before {
    content: '';
    position: absolute;
    top: 0; left: 0; right: 0;
    height: 2px;
    background: linear-gradient(90deg, transparent, ${theme.gold}, transparent);
  }

  .form-section-title {
    font-family: 'Cormorant Garamond', serif;
    font-size: 22px;
    font-weight: 400;
    color: ${theme.cream};
    margin-bottom: 28px;
    letter-spacing: 0.5px;
  }

  .form-row {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 20px;
    margin-bottom: 20px;
  }

  .form-group {
    display: flex;
    flex-direction: column;
    gap: 8px;
    margin-bottom: 20px;
  }

  label {
    font-size: 10px;
    letter-spacing: 3px;
    text-transform: uppercase;
    color: ${theme.gold};
  }

  input, textarea, select {
    background: rgba(255,255,255,0.03);
    border: 1px solid ${theme.border};
    color: ${theme.cream};
    padding: 14px 16px;
    font-family: 'Montserrat', sans-serif;
    font-size: 13px;
    font-weight: 300;
    outline: none;
    transition: border-color 0.2s;
    width: 100%;
  }

  input:focus, textarea:focus, select:focus {
    border-color: ${theme.gold};
    background: rgba(201,168,76,0.03);
  }

  input::placeholder, textarea::placeholder {
    color: ${theme.muted};
    font-size: 12px;
  }

  textarea { resize: vertical; min-height: 80px; }

  select option { background: ${theme.surface}; }

  .era-toggle {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 14px 0;
    cursor: pointer;
  }

  .era-toggle input[type="checkbox"] {
    width: 18px; height: 18px;
    cursor: pointer;
    accent-color: ${theme.gold};
  }

  .era-toggle span {
    font-size: 12px;
    letter-spacing: 1px;
    color: ${theme.muted};
  }

  .era-fields {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 16px;
    margin-top: 12px;
    padding: 20px;
    border: 1px dashed ${theme.border};
    background: rgba(201,168,76,0.02);
  }

  .divider {
    border: none;
    border-top: 1px solid ${theme.border};
    margin: 28px 0;
  }

  .submit-btn {
    width: 100%;
    padding: 18px;
    background: transparent;
    border: 1px solid ${theme.gold};
    color: ${theme.gold};
    font-family: 'Montserrat', sans-serif;
    font-size: 11px;
    letter-spacing: 4px;
    text-transform: uppercase;
    cursor: pointer;
    transition: all 0.3s;
    position: relative;
    overflow: hidden;
    margin-top: 8px;
  }

  .submit-btn::before {
    content: '';
    position: absolute;
    inset: 0;
    background: ${theme.gold};
    transform: scaleX(0);
    transform-origin: left;
    transition: transform 0.3s;
    z-index: 0;
  }

  .submit-btn:hover::before { transform: scaleX(1); }
  .submit-btn:hover { color: ${theme.bg}; }
  .submit-btn span { position: relative; z-index: 1; }

  .submit-btn:disabled {
    border-color: ${theme.muted};
    color: ${theme.muted};
    cursor: not-allowed;
  }

  .submit-btn:disabled::before { display: none; }

  .loading {
    margin-top: 40px;
    text-align: center;
    padding: 48px;
    border: 1px solid ${theme.border};
    background: ${theme.surface};
  }

  .loading-ring {
    width: 48px; height: 48px;
    border: 1px solid ${theme.border};
    border-top-color: ${theme.gold};
    border-radius: 50%;
    animation: spin 1s linear infinite;
    margin: 0 auto 20px;
  }

  @keyframes spin { to { transform: rotate(360deg); } }

  .loading-text {
    font-family: 'Cormorant Garamond', serif;
    font-size: 20px;
    font-weight: 300;
    font-style: italic;
    color: ${theme.muted};
  }

  .loading-step {
    font-size: 11px;
    letter-spacing: 2px;
    color: ${theme.gold};
    margin-top: 8px;
    text-transform: uppercase;
  }

  .results {
    margin-top: 40px;
    animation: fadeUp 0.6s ease both;
  }

  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
  }

  .results-header {
    padding: 32px 40px;
    background: ${theme.surface};
    border: 1px solid ${theme.border};
    border-bottom: none;
    position: relative;
  }

  .results-header::before {
    content: '';
    position: absolute;
    top: 0; left: 0; right: 0;
    height: 2px;
    background: linear-gradient(90deg, transparent, ${theme.gold}, transparent);
  }

  .results-character {
    font-family: 'Cormorant Garamond', serif;
    font-size: 38px;
    font-weight: 300;
    color: ${theme.cream};
    line-height: 1;
  }

  .results-show {
    font-size: 11px;
    letter-spacing: 3px;
    text-transform: uppercase;
    color: ${theme.gold};
    margin-top: 8px;
  }

  .character-bio {
    padding: 28px 40px;
    background: rgba(201,168,76,0.03);
    border: 1px solid ${theme.border};
    border-top: none;
    border-bottom: none;
  }

  .character-bio p {
    font-family: 'Cormorant Garamond', serif;
    font-size: 17px;
    font-weight: 300;
    font-style: italic;
    color: ${theme.muted};
    line-height: 1.7;
  }

  .era-section {
    border: 1px solid ${theme.border};
    margin-bottom: 0;
  }

  .era-section + .era-section { border-top: none; }

  .era-label {
    padding: 16px 40px;
    background: rgba(139,58,42,0.1);
    font-size: 10px;
    letter-spacing: 4px;
    text-transform: uppercase;
    color: ${theme.accent};
    border-bottom: 1px solid ${theme.border};
  }

  .era-label.rich { background: rgba(201,168,76,0.08); color: ${theme.gold}; }

  .fragrance-list {
    background: ${theme.surface};
    border: 1px solid ${theme.border};
    border-top: none;
  }

  .fragrance-item {
    padding: 28px 40px;
    border-bottom: 1px solid ${theme.border};
    display: grid;
    grid-template-columns: 40px 1fr;
    gap: 20px;
    align-items: start;
    transition: background 0.2s;
  }

  .fragrance-item:last-child { border-bottom: none; }
  .fragrance-item:hover { background: rgba(201,168,76,0.02); }

  .fragrance-number {
    font-family: 'Cormorant Garamond', serif;
    font-size: 28px;
    font-weight: 300;
    color: rgba(201,168,76,0.3);
    line-height: 1;
    padding-top: 4px;
  }

  .fragrance-name {
    font-family: 'Cormorant Garamond', serif;
    font-size: 22px;
    font-weight: 400;
    color: ${theme.cream};
    margin-bottom: 6px;
    line-height: 1;
  }

  .fragrance-tag {
    display: inline-block;
    font-size: 9px;
    letter-spacing: 2px;
    text-transform: uppercase;
    color: ${theme.gold};
    border: 1px solid rgba(201,168,76,0.3);
    padding: 3px 8px;
    margin-bottom: 12px;
  }

  .fragrance-reason {
    font-size: 13px;
    font-weight: 300;
    color: ${theme.muted};
    line-height: 1.7;
  }

  .brand-verdict {
    padding: 28px 40px;
    background: rgba(201,168,76,0.04);
    border: 1px solid ${theme.border};
    border-top: 2px solid ${theme.gold};
    margin-top: -1px;
  }

  .verdict-label {
    font-size: 10px;
    letter-spacing: 3px;
    text-transform: uppercase;
    color: ${theme.gold};
    margin-bottom: 10px;
  }

  .verdict-text {
    font-family: 'Cormorant Garamond', serif;
    font-size: 17px;
    font-weight: 300;
    font-style: italic;
    color: ${theme.cream};
    line-height: 1.7;
  }

  .error {
    margin-top: 24px;
    padding: 20px 24px;
    border: 1px solid ${theme.accent};
    background: rgba(139,58,42,0.1);
    color: #e88;
    font-size: 13px;
    line-height: 1.6;
  }

  .new-search-btn {
    margin-top: 24px;
    padding: 14px 28px;
    background: transparent;
    border: 1px solid ${theme.border};
    color: ${theme.muted};
    font-family: 'Montserrat', sans-serif;
    font-size: 10px;
    letter-spacing: 3px;
    text-transform: uppercase;
    cursor: pointer;
    transition: all 0.2s;
  }

  .new-search-btn:hover {
    border-color: ${theme.gold};
    color: ${theme.gold};
  }

  @media (max-width: 640px) {
    .header { padding: 32px 24px 24px; }
    .header-title { font-size: 36px; }
    .header::before { display: none; }
    .main { padding: 24px 16px; }
    .form-card { padding: 24px 20px; }
    .form-row { grid-template-columns: 1fr; gap: 0; }
    .era-fields { grid-template-columns: 1fr; }
    .results-header { padding: 24px 20px; }
    .results-character { font-size: 30px; }
    .character-bio { padding: 20px; }
    .era-label { padding: 14px 20px; }
    .fragrance-item { padding: 20px; gap: 12px; }
    .brand-verdict { padding: 20px; }
    .fragrance-name { font-size: 18px; }
  }
`;

function parseResults(text) {
  try {
    const jsonMatch = text.match(/```json\s*([\s\S]*?)\s*```/) || text.match(/(\{[\s\S]*\})/);
    if (jsonMatch) return JSON.parse(jsonMatch[1]);
  } catch {}
  return null;
}

export default function App() {
  const [form, setForm] = useState({
    character: "",
    show: "",
    brandUrl: "",
    brandName: "",
    eraMode: false,
    era1Label: "When she was rich",
    era2Label: "Now that she's broke",
    extraContext: "",
  });
  const [loading, setLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const update = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const buildPrompt = (fragranceList) => {
    const eraSection = form.eraMode
      ? `IMPORTANT: This character has two distinct eras. Provide separate fragrance picks for:
- Era 1: "${form.era1Label}"
- Era 2: "${form.era2Label}"
For each era, pick 3-5 fragrances from the list with reasoning.`
      : `Pick 3-5 fragrances from the list that best match this character, with detailed reasoning for each.`;

    return `You are a fragrance expert and pop culture analyst. A content creator is building a video series pairing TV/film characters with fragrances from specific brands.

CHARACTER: ${form.character}
SHOW/FILM: ${form.show}
${form.extraContext ? `EXTRA CONTEXT: ${form.extraContext}` : ""}

FRAGRANCE BRAND: ${form.brandName || "the brand"}
FRAGRANCE LIST FROM BRAND:
${fragranceList}

YOUR TASK:
1. Write a brief character breakdown (2-3 sentences) capturing their personality, energy, and aesthetic as it relates to fragrance.
2. ${eraSection}
3. For each fragrance pick: give the name exactly as listed, a short fragrance family/vibe tag (e.g. "Dark Floral Oriental"), and 2-3 sentences explaining WHY this character would wear it — be specific and fun.
4. End with a brand verdict: one sentence on which fragrance would be their absolute signature and why they'd shop from this brand.

ONLY pick fragrances that appear in the provided list. Do not invent names.

Respond ONLY in this exact JSON format, no extra text before or after:
{
  "character": "${form.character}",
  "show": "${form.show}",
  "characterBio": "...",
  "eraMode": ${form.eraMode},
  ${form.eraMode ? `"eras": [
    {
      "label": "${form.era1Label}",
      "picks": [
        { "name": "...", "tag": "...", "reason": "..." }
      ]
    },
    {
      "label": "${form.era2Label}",
      "picks": [
        { "name": "...", "tag": "...", "reason": "..." }
      ]
    }
  ],` : `"picks": [
    { "name": "...", "tag": "...", "reason": "..." }
  ],`}
  "brandVerdict": "..."
}`;
  };

  const fetchFragranceList = async (url) => {
    const res = await fetch(ANTHROPIC_API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model: "claude-sonnet-4-20250514",
        max_tokens: 1000,
        tools: [{ type: "web_search_20250305", name: "web_search" }],
        messages: [{
          role: "user",
          content: `Visit this fragrance brand page and list ALL the fragrance names you find: ${url}

Return ONLY a plain numbered list of fragrance names. No descriptions, no prices, no extra text. Just the names.`
        }]
      })
    });
    const data = await res.json();
    const text = data.content
      .filter(b => b.type === "text")
      .map(b => b.text)
      .join("\n");
    return text;
  };

  const handleSubmit = async () => {
    if (!form.character || !form.show || !form.brandUrl) return;
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      setLoadingStep("Fetching fragrance catalog...");
      const fragranceList = await fetchFragranceList(form.brandUrl);

      setLoadingStep(`Building ${form.character}'s scent profile...`);
      const prompt = buildPrompt(fragranceList);

      const res = await fetch(ANTHROPIC_API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          messages: [{ role: "user", content: prompt }]
        })
      });

      const data = await res.json();
      const text = data.content?.find(b => b.type === "text")?.text || "";
      const parsed = parseResults(text);

      if (parsed) {
        setResult(parsed);
      } else {
        setError("Couldn't parse the response. Please try again.");
      }
    } catch (e) {
      setError("Something went wrong: " + e.message);
    } finally {
      setLoading(false);
      setLoadingStep("");
    }
  };

  const reset = () => { setResult(null); setError(null); };

  return (
    <>
      <style>{globalStyles}</style>
      <div className="app">
        <div className="header">
          <div className="header-label">Fragrance Intelligence</div>
          <div className="header-title">Scent <em>Profile</em></div>
          <div className="header-sub">Character × Fragrance Matching Engine</div>
        </div>

        <div className="main">
          {!result && !loading && (
            <div className="form-card">
              <div className="form-section-title">Character Details</div>

              <div className="form-row">
                <div className="form-group">
                  <label>Character Name</label>
                  <input
                    value={form.character}
                    onChange={e => update("character", e.target.value)}
                    placeholder="e.g. Blair Waldorf"
                  />
                </div>
                <div className="form-group">
                  <label>Show / Film</label>
                  <input
                    value={form.show}
                    onChange={e => update("show", e.target.value)}
                    placeholder="e.g. Gossip Girl"
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Extra Context (optional)</label>
                <textarea
                  value={form.extraContext}
                  onChange={e => update("extraContext", e.target.value)}
                  placeholder="e.g. Season 2 Blair, post-Chuck breakup. Colder, more calculated..."
                />
              </div>

              <hr className="divider" />
              <div className="form-section-title">Fragrance Brand</div>

              <div className="form-row">
                <div className="form-group">
                  <label>Brand Name</label>
                  <input
                    value={form.brandName}
                    onChange={e => update("brandName", e.target.value)}
                    placeholder="e.g. Lattafa"
                  />
                </div>
                <div className="form-group">
                  <label>Brand Catalog URL</label>
                  <input
                    value={form.brandUrl}
                    onChange={e => update("brandUrl", e.target.value)}
                    placeholder="https://www.fragrantica.com/designers/Lattafa..."
                  />
                </div>
              </div>

              <hr className="divider" />
              <div className="form-section-title">Era Mode</div>

              <label className="era-toggle">
                <input
                  type="checkbox"
                  checked={form.eraMode}
                  onChange={e => update("eraMode", e.target.checked)}
                />
                <span>This character has two distinct eras (e.g. rich → broke, before → after)</span>
              </label>

              {form.eraMode && (
                <div className="era-fields">
                  <div className="form-group" style={{ marginBottom: 0 }}>
                    <label>Era 1 Label</label>
                    <input
                      value={form.era1Label}
                      onChange={e => update("era1Label", e.target.value)}
                      placeholder="e.g. When she was rich"
                    />
                  </div>
                  <div className="form-group" style={{ marginBottom: 0 }}>
                    <label>Era 2 Label</label>
                    <input
                      value={form.era2Label}
                      onChange={e => update("era2Label", e.target.value)}
                      placeholder="e.g. Now that she's broke"
                    />
                  </div>
                </div>
              )}

              <button
                className="submit-btn"
                onClick={handleSubmit}
                disabled={!form.character || !form.show || !form.brandUrl}
                style={{ marginTop: 32 }}
              >
                <span>Generate Fragrance Profile</span>
              </button>

              {error && <div className="error">{error}</div>}
            </div>
          )}

          {loading && (
            <div className="loading">
              <div className="loading-ring" />
              <div className="loading-text">Curating the perfect scent profile</div>
              <div className="loading-step">{loadingStep}</div>
            </div>
          )}

          {result && !loading && (
            <div className="results">
              <div className="results-header">
                <div className="results-character">{result.character}</div>
                <div className="results-show">{result.show} · {form.brandName || "Fragrance Profile"}</div>
              </div>

              {result.characterBio && (
                <div className="character-bio">
                  <p>{result.characterBio}</p>
                </div>
              )}

              {result.eraMode && result.eras ? (
                result.eras.map((era, ei) => (
                  <div key={ei}>
                    <div className="era-section">
                      <div className={`era-label ${ei === 0 ? "rich" : ""}`}>
                        {ei === 0 ? "✦ " : "◆ "}{era.label}
                      </div>
                    </div>
                    <div className="fragrance-list">
                      {era.picks?.map((pick, i) => (
                        <div className="fragrance-item" key={i}>
                          <div className="fragrance-number">{String(i + 1).padStart(2, "0")}</div>
                          <div>
                            <div className="fragrance-name">{pick.name}</div>
                            {pick.tag && <div className="fragrance-tag">{pick.tag}</div>}
                            <div className="fragrance-reason">{pick.reason}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))
              ) : (
                <div className="fragrance-list">
                  {result.picks?.map((pick, i) => (
                    <div className="fragrance-item" key={i}>
                      <div className="fragrance-number">{String(i + 1).padStart(2, "0")}</div>
                      <div>
                        <div className="fragrance-name">{pick.name}</div>
                        {pick.tag && <div className="fragrance-tag">{pick.tag}</div>}
                        <div className="fragrance-reason">{pick.reason}</div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {result.brandVerdict && (
                <div className="brand-verdict">
                  <div className="verdict-label">Brand Verdict</div>
                  <div className="verdict-text">{result.brandVerdict}</div>
                </div>
              )}

              <button className="new-search-btn" onClick={reset}>
                ← New Character
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
