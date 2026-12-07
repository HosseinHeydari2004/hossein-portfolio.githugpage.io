export default function Pipeline() {
  return (
    <figure className="pipeline" aria-label="TeamDocs AI question routing and citation workflow">
      <figcaption className="pipeline-caption">
        <span><i aria-hidden="true" /> TeamDocs AI</span>
        <span>System workflow</span>
      </figcaption>
      <div className="pipeline-board">
        <div className="pipeline-node pipeline-input">Engineering question</div>
        <div className="pipeline-line" aria-hidden="true" />
        <div className="pipeline-node pipeline-router">
          Query router <small>Route by intent</small>
        </div>
        <div className="pipeline-branch" aria-hidden="true" />
        <div className="pipeline-split">
          <div className="pipeline-node">Document search <small>Dense + BM25</small></div>
          <div className="pipeline-node">GitHub MCP <small>Read-only access</small></div>
        </div>
        <div className="pipeline-branch pipeline-merge" aria-hidden="true" />
        <div className="pipeline-node pipeline-output">Answer with citations</div>
      </div>
    </figure>
  )
}
