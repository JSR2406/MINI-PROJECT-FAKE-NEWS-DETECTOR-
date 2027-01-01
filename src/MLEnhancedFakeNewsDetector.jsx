import React, { useState } from "react";
import { Shield, Search, Link2, ListChecks, AlertCircle, ClipboardList } from "lucide-react";
import { reviewClaim, MAX_CLAIM_LENGTH, MAX_SOURCE_LENGTH } from "./claimReview";
import { reviewExamples } from "./fixtures/reviewExamples";

export default function MLEnhancedFakeNewsDetector() {
  const [claim, setClaim] = useState("");
  const [source, setSource] = useState("");
  const [result, setResult] = useState(null);
  const [sample, setSample] = useState(null);

  const editClaim = event => { setClaim(event.target.value); setResult(null); setSample(null); };
  const editSource = event => { setSource(event.target.value); setResult(null); setSample(null); };
  const chooseExample = example => {
    setClaim(example.text); setSource(example.source); setResult(null); setSample(example.id);
  };
  const review = event => {
    event.preventDefault();
    setResult(reviewClaim(claim, source));
  };
  const reset = () => { setClaim(""); setSource(""); setResult(null); setSample(null); };

  return (
    <main className="min-h-screen bg-slate-50 py-9 px-4 text-slate-900">
      <div className="max-w-6xl mx-auto">
        <header className="mb-6">
          <div className="flex items-center gap-3 text-blue-700 mb-2">
            <Shield size={28} aria-hidden="true"/>
            <span className="font-bold tracking-wide text-sm">OFFLINE REVIEW ASSISTANT</span>
          </div>
          <h1 className="text-3xl font-bold">Fake News Detector · Claim Review</h1>
          <p className="text-slate-600 mt-2 max-w-3xl">Review a forwarded message or article before deciding what to trust. This tool flags a small set of wording cues and organizes evidence checks; it cannot determine whether a claim is true or false.</p>
        </header>
        <aside className="rounded-xl bg-amber-50 border border-amber-300 p-4 text-amber-900 mb-6" role="note">
          <strong>No trained model or external verification.</strong> Your text and source are processed in this browser only, not uploaded, stored, fact-checked or sent to WhatsApp. Avoid pasting personal or confidential details.
        </aside>
        <div className="grid lg:grid-cols-3 gap-5">
          <section className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
            <h2 className="text-xl font-semibold flex gap-2 items-center"><ClipboardList size={20} aria-hidden="true"/> Review a claim</h2>
            <form onSubmit={review} className="mt-4 space-y-4">
              <div>
                <label htmlFor="claim" className="font-semibold text-sm block mb-2">Claim or forwarded message</label>
                <textarea id="claim" className="w-full p-3 border rounded-xl border-slate-300 focus:ring-2 focus:ring-blue-500" rows={7}
                  placeholder="Paste the claim you want to review…" value={claim} onChange={editClaim} maxLength={MAX_CLAIM_LENGTH}/>
                <p className="text-xs text-slate-500 mt-1">{claim.length} / {MAX_CLAIM_LENGTH} characters</p>
              </div>
              <div>
                <label htmlFor="source" className="font-semibold text-sm block mb-2">Original source URL (optional)</label>
                <input id="source" type="text" inputMode="url" className="w-full p-3 border rounded-xl border-slate-300"
                  placeholder="https://example.invalid/article" value={source} onChange={editSource} maxLength={MAX_SOURCE_LENGTH}/>
                <p className="text-xs text-slate-500 mt-1">URL syntax only; the domain and its contents are not contacted or validated.</p>
              </div>
              <div className="flex flex-wrap gap-3">
                <button type="submit" disabled={!claim.trim()} className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-blue-700 text-white font-semibold disabled:opacity-50"><Search size={17} aria-hidden="true"/> Review claim</button>
                <button type="button" onClick={reset} className="px-4 py-3 rounded-xl border border-slate-300">Clear</button>
              </div>
              {sample && <p className="text-xs text-slate-600">Loaded a fictional practice example, not a verified news item.</p>}
            </form>
            {result && <section className="mt-6 border-t border-slate-200 pt-5" aria-live="polite" aria-label="Review result">
              {!result.ok ? <p role="alert" className="text-red-700">{result.error}</p> : <>
                <div className="bg-amber-50 p-4 rounded-xl border border-amber-200">
                  <h2 className="text-xl font-bold text-amber-900 flex gap-2 items-center"><AlertCircle size={20} aria-hidden="true"/> Unverified</h2>
                  <p className="text-sm text-amber-900 mt-1">No factual verdict, confidence score, credibility rating or source verification is available.</p>
                </div>
                <h3 className="font-semibold mt-5 flex gap-2 items-center"><Link2 size={16} aria-hidden="true"/> Source status</h3>
                <div className="bg-slate-50 p-3 rounded-lg text-sm mt-2">
                  {result.source.status === "missing" && <p>No source link supplied. Find the original publisher and reporting.</p>}
                  {result.source.status === "invalid" && <p>Source link format not accepted. Supply an HTTP or HTTPS link without credentials.</p>}
                  {result.source.status === "supplied_unchecked" && <p>Link supplied: <strong className="break-all">{result.source.hostname}</strong>. Hostname parsed only; not verified.</p>}
                </div>
                <h3 className="font-semibold mt-5">Wording cues — not evidence of misinformation</h3>
                {result.cues.length === 0 ? <p className="text-sm mt-2 text-slate-600">No configured cues matched. This does not mean the claim is reliable.</p> :
                <ul className="mt-2 space-y-2">{result.cues.map(cue=><li className="bg-slate-50 rounded-lg p-3 text-sm" key={cue.id}>
                  <strong>{cue.label}</strong> <span className="text-slate-600">“{cue.excerpt}”</span><p className="mt-1">{cue.guidance}</p>
                </li>)}</ul>}
                <h3 className="font-semibold mt-5 flex gap-2 items-center"><ListChecks size={17} aria-hidden="true"/> Evidence checklist</h3>
                <ol className="list-decimal pl-5 mt-2 space-y-2 text-sm text-slate-700">{result.nextSteps.map(step=><li key={step}>{step}</li>)}</ol>
                <p className="text-xs text-slate-500 mt-4">Small English/Hindi/Hinglish cue list; multilingual coverage is incomplete. Context, quotations, satire and ordinary urgency can produce matches; factual verification requires external evidence.</p>
              </>}
            </section>}
          </section>
          <aside className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm self-start">
            <h2 className="text-xl font-semibold mb-2">Fictional practice examples</h2>
            <p className="text-sm text-slate-600 mb-4">Try an example to explore the workflow. None represents a real claim or carries a true/false label.</p>
            <ul className="space-y-2">{reviewExamples.map(example=><li key={example.id}>
              <button type="button" className={"w-full text-left p-3 rounded-lg border " + (sample===example.id?"border-blue-500 bg-blue-50":"border-slate-200 hover:bg-slate-50")}
                onClick={()=>chooseExample(example)}>{example.title}</button>
            </li>)}</ul>
          </aside>
        </div>
      </div>
    </main>
  );
}
