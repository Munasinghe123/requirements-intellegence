import json
from graph.state import GraphState
from modules.extraction.extract import (
    extract_requirements,
    extract_evidence,
    normalize_evidence,
    classify_requirements,
    run_deterministic_quality_checks,
    assemble_canonical_requirements,
)
from modules.extraction.analyze_requirements import analyze_extracted_requirements
from modules.extraction.classify_specified_requirements import reclassify_requirements


def extract_evidence_node(state: GraphState):
    transcript = state.get("transcript") or ""
    evidence_candidates = extract_evidence(transcript)
    return {"evidence_candidates": evidence_candidates}


def normalize_requirements_node(state: GraphState):
    evidence_candidates = state.get("evidence_candidates") or []
    normalized_reqs = normalize_evidence(evidence_candidates)
    return {"normalized_requirements": normalized_reqs}


def classify_requirements_node(state: GraphState):
    normalized_reqs = state.get("normalized_requirements") or []
    classified_reqs = classify_requirements(normalized_reqs)
    return {"classified_requirements": classified_reqs}


def deterministic_quality_checks_node(state: GraphState):
    evidence_candidates = state.get("evidence_candidates") or []
    classified_reqs = state.get("classified_requirements") or []
    valid_requirements, report = run_deterministic_quality_checks(
        evidence_candidates,
        classified_reqs,
    )
    requirements = assemble_canonical_requirements(
        valid_requirements,
        evidence_candidates,
        report,
    )
    print("\n========== EXTRACTION QUALITY REPORT ==========")
    print(json.dumps(report, indent=4, ensure_ascii=False))
    print("===============================================")
    return {
        "requirements": requirements,
        "extraction_quality_report": report,
    }


def extraction_node(state: GraphState):
    """Facade node running the full 4-stage extraction pipeline."""
    requirements = extract_requirements(state.get("transcript") or "")
    print("\n========== EXTRACTION NODE RESULT ==========")
    print(json.dumps(requirements, indent=4, ensure_ascii=False))
    print("============================================")
    return {
        "requirements": requirements,
        "evidence_candidates": requirements.get("evidence_candidates"),
        "extraction_quality_report": requirements.get("extraction_quality_report"),
    }


def reclassify_requirements_node(state: GraphState):
    requirements = state.get("requirements") or {}
    specified = requirements.get("specified_requirements")
    if not specified:
        return {"requirements": requirements}
    corrected_specified = reclassify_requirements(specified)
    updated_requirements = {**requirements, "specified_requirements": corrected_specified}
    print("updated requirements", updated_requirements)
    return {"requirements": updated_requirements}


def analyze_requirements_node(state: GraphState):
    """Analyzes extracted requirements for vagueness, incompleteness, and contradictions."""
    reqs = state.get("requirements") or {}
    analysis = analyze_extracted_requirements(reqs)
    return {"requirement_analysis": analysis}
