// PipelineView.jsx — presentational hireEZ interviewees pipeline (chrome + funnel + rail + table)

function PipelineView({ candidates, counts, activeStage, setActiveStage, selected, onToggle, onToggleAll, onAdvance, onReject, onOpenProfile }) {
  return (
    <>
      <TopNav />
      <div className="app-scroll nv-scroll">
        <ProjectHeader />
        <div style={{ padding: "8px 28px 4px", background: "#f7f8fa" }}>
          <Funnel counts={counts} active={activeStage} onSelect={(k) => { setActiveStage(k); }} />
        </div>
        <div style={{ display: "flex", minHeight: 0, alignItems: "flex-start" }}>
          <FilterRail activeStage={activeStage} />
          <InterviewTable
            candidates={candidates} activeStage={activeStage} selected={selected}
            onToggle={onToggle} onToggleAll={onToggleAll}
            onAdvance={onAdvance} onReject={onReject} onOpenProfile={onOpenProfile}
          />
        </div>
      </div>
    </>
  );
}

Object.assign(window, { PipelineView });
